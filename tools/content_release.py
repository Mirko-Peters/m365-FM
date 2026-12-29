#!/usr/bin/env python3
"""Stage and compare-and-swap a validated edition. No sync, listing or deletion of pages/."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit
import argparse
import gzip
import io
import json
import os
import re
import secrets
import shutil
import sys
import time
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "tools"))
import r2_common
from site_publish import Edition, load_state, packed, safe_relative, url_of

PREFIX = "meta/editions/"
HEAD = PREFIX + "current.json"
QUEUE = PREFIX + "queue.json"
ID = re.compile(r"[0-9a-f]{24}")
SITE = "https://www.m365.fm"
PART = 100


class Store:
    def __init__(self, client, bucket):
        self.client, self.bucket = client, bucket

    def get(self, key, optional=False):
        try:
            obj = self.client.get_object(Bucket=self.bucket, Key=key)
        except Exception as e:
            code = str(getattr(e, "response", {}).get("Error", {}).get("Code"))
            if optional and code in ("NoSuchKey", "NotFound", "404"):
                return None, None
            raise
        return obj["Body"].read(), obj["ETag"]

    def read(self, key, optional=False):
        raw, etag = self.get(key, optional)
        return (json.loads(raw) if raw is not None else None), etag

    def put(self, key, body, mime="application/json", **conditions):
        if not key.startswith(PREFIX):
            raise ValueError("Außerhalb des Veröffentlichungspfads")
        self.client.put_object(Bucket=self.bucket, Key=key, ContentType=mime, CacheControl="no-store",
                               Body=body if isinstance(body, bytes) else packed(body), **conditions)

    def head(self):
        record, etag = self.read(HEAD, True)
        if record is None:
            return {}, None
        if not (record.get("format") == 1 and ID.fullmatch(record.get("id", ""))):
            raise ValueError("Ungültige aktive Fassung")
        return record, etag

    def switch(self, record, etag):
        conditions = {"IfMatch": etag} if etag else {"IfNoneMatch": "*"}
        self.put(HEAD, record, **conditions)


def directory(key):
    if not ID.fullmatch(key):
        raise ValueError("Ungültige Versionskennung")
    return PREFIX + key + "/"


def reserve(store):
    """Read both tokens before fetching any editorial inputs, including on weekly builds."""
    head, etag = store.head()
    queue, _ = store.read(QUEUE, True)
    return dict(previous=head, etag=etag, queue=queue or {}, candidate=secrets.token_hex(12))


def save_arrivals(store, ticket, path):
    """Keep approved feed entries that have not reached the regular sync yet."""
    previous = ticket["previous"]
    arrivals = {}
    if previous:
        raw, _ = store.get(directory(previous["id"]) + "state.json.gz")
        state = load_state(io.BytesIO(raw))
        arrivals = {k: state.get(k, {}) for k in ("feed_inputs", "live_inputs", "live_slugs")}
        pending = arrivals["feed_inputs"].get("main", {})
        arrivals["inputs"] = {"main": {slug: row for slug, row in state.get("inputs", {}).get("main", {}).items()
                                       if row[1] in pending}}
    path.write_bytes(gzip.compress(packed(arrivals), compresslevel=2))


def candidate_path():
    run = os.environ.get("GITHUB_RUN_ID", "")
    attempt = os.environ.get("GITHUB_RUN_ATTEMPT", "1")
    if not run.isdigit() or not attempt.isdigit():
        raise ValueError("Kein GitHub-Lauf")
    return PREFIX + f"weekly/{run}-{attempt}.json"


def stage_weekly(store, ticket, path):
    state = load_state(path)
    if state["base"] != SITE or set(state["languages"]) != set(all_languages()):
        raise RuntimeError("Nur vollständige Live-Bauten als Wochenbasis")
    prefix = directory(ticket["candidate"])
    store.put(prefix + "parent.json", {"id": ticket["previous"].get("id")}, IfNoneMatch="*")
    store.put(prefix + "state.json.gz", path.read_bytes(), "application/gzip")
    store.put(prefix + "routes.json", {})
    store.put(prefix + "search.json.gz", gzip.compress(b"{}", 1), "application/gzip")
    store.put(candidate_path(), {**ticket, "fetched": state["fetched"], "watch": state.get("watch", {})})


def all_languages():
    from site_i18n import ALL_COMM_LANGS
    return ALL_COMM_LANGS


def upload_illustrations(client, bucket):
    """Weekly and delta templates use the same content-addressed keys."""
    from site_portal import illustrations
    files = [(key, path, "") for key, path in illustrations()]
    _, failed = r2_common.upload(client, bucket, files, retries=2, cache_control="public, max-age=31536000, immutable")
    if failed:
        raise RuntimeError("Portal-Grafiken konnten nicht vollständig in R2 gespeichert werden")


def recent_timings(store, current, now):
    """Keep 90 days of aggregate queue timings, never authors, URLs or content."""
    data = store.read(directory(current["id"]) + "timings.json", True)[0] if current else []
    return [[t, delay] for t, delay in data or [] if now - 90 * 86400 < t <= now and delay >= 0]


def publish(store, ticket, record, *, measure):
    history = recent_timings(store, ticket["previous"], record["committed"])
    available = int(ticket["queue"].get("available") or 0)
    if (measure and 0 < available <= record["committed"] and record["token"]
            and record["token"] != ticket["previous"].get("token")):
        history.append([record["committed"], record["committed"] - available])
    store.put(directory(record["id"]) + "timings.json", history)
    store.switch(record, ticket["etag"])


def complete_weekly(store, ticket):
    # A delta committed since the snapshot wins. Its active pages, search
    # entries and tombstones keep precedence until a later full reconciliation.
    current, etag = store.head()
    if etag != ticket["etag"]:
        print("Neuere Teilfassung ist aktiv, Umschalten des Wochenstands ausgelassen")
        return False
    version = ticket["candidate"]
    record = dict(format=1, id=version, weekly=version, revision=current.get("revision", 0) + 1,
                  fetched=ticket["fetched"], committed=int(time.time()), parts=0,
                  token=ticket["queue"].get("token", ""), watch=ticket.get("watch", {}))
    publish(store, ticket, record, measure=bool(current))
    return True


def render_cards(edition):
    """Render only changed share images. No scripts or outbound requests may
    run in a browser handling user-supplied titles. Files are staged privately.
    """
    if not edition.cards:
        return {}
    from playwright.sync_api import sync_playwright
    from generate_og import card
    output = edition.path.parent / "release-cards"
    output.mkdir(exist_ok=True, parents=True)
    paths = {}
    exe = shutil.which("google-chrome") or shutil.which("chromium")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=exe)
        try:
            page = browser.new_page(viewport={"width": 1200, "height": 630}, java_script_enabled=False)
            page.route("**/*", lambda route: route.abort())
            for key, item in edition.cards.items():
                if key != item["path"] or not key.startswith("og/") or not key.endswith(".png") or not safe_relative(key):
                    raise ValueError(f"Unzulässiges Teilen-Bild {key}")
                page.set_content(card(item), timeout=10000)
                data = page.screenshot(type="png", timeout=10000)
                if data[:8] != b"\x89PNG\r\n\x1a\n" or data[16:24] != b"\x00\x00\x04\xb0\x00\x00\x02\x76":
                    raise ValueError(f"Ungültiges Teilen-Bild {key}")
                img = output / f"{len(paths)}.png"
                img.write_bytes(data)
                paths[key] = img
        finally:
            browser.close()
    print("Geänderte Teilen-Bilder", len(paths))
    return paths


def stage_delta(store, ticket, edition, workers=12):
    """Write all versioned files first. A failed PUT leaves the old pointer untouched."""
    previous = ticket["previous"]
    if not previous or not ticket["etag"]:
        raise RuntimeError("Wochenbasis fehlt")
    if store.head()[1] != ticket["etag"]:
        raise RuntimeError("PreconditionFailed: Der Ausgangsstand hat sich geändert")
    old = directory(previous["id"])
    version = ticket["candidate"]
    prefix = directory(version)
    # Reserve the immutable prefix itself, too. Replaying a ticket must never
    # overwrite the data of a pointer that already won its compare-and-swap.
    store.put(prefix + "parent.json", {"id": previous["id"]}, IfNoneMatch="*")
    routes, _ = store.read(old + "routes.json")
    search = json.loads(gzip.decompress(store.get(old + "search.json.gz")[0]))
    for rel in set(edition.new) | edition.dropped:
        if not safe_relative(rel):
            raise ValueError(f"Unzulässiger Pfad {rel}")
    cards = render_cards(edition)
    def write(item):
        rel, file = item
        store.put(prefix + "public/" + rel, file.read_bytes(), r2_common.ctype(rel))
        return rel
    def write_card(item):
        key, file = item
        store.put(prefix + "cards/" + key, file.read_bytes(), "image/png")
        return "@" + key
    with ThreadPoolExecutor(max_workers=workers) as pool:
        for rel in pool.map(write, edition.new.items()):
            routes[rel] = version
        for key in pool.map(write_card, cards.items()):
            routes[key] = version
    for rel in edition.dropped:
        routes[rel] = "-"
    for key in edition.card_drops:
        routes["@" + key] = "-"
    for doc in edition.search["docs"]:
        search[doc["id"]] = dict(doc=doc, fetched=edition.state["fetched"])
    for key in edition.search["remove"]:
        search[key] = dict(remove=key, fetched=edition.state["fetched"])
    # Cumulative history since the preceding complete edition. Even an importer
    # that missed several pointers can rebuild its overlay from the latest one.
    parts = 0
    def priority(row):
        # Process withdrawals, new articles and new language versions before
        # related topic/listing updates that can fill several minutes of batches.
        doc = row.get("doc", {})
        url = doc.get("url")
        return (row["fetched"], "remove" in row, bool(url and url not in edition.old_urls),
                doc.get("type") in ("blog", "episode", "dub_episode", "event"))
    values = sorted(search.values(), key=priority, reverse=True)
    for i in range(0, len(values), PART):
        parts += 1
        store.put(prefix + f"search-{parts}.json", {"id": version, "rows": values[i:i + PART]})
    store.put(prefix + "search.json.gz", gzip.compress(packed(search), 1), "application/gzip")
    store.put(prefix + "routes.json", routes)
    store.put(prefix + "state.json.gz", edition.path.read_bytes(), "application/gzip")
    # A transport failure after a successful switch must not hold subsequent
    # approvals hostage. Carry unacknowledged URLs into the next receipt.
    waiting = {}
    if previous["id"] != previous["weekly"] and store.get(old + "notified.json", True)[0] is None:
        waiting, _ = store.read(old + "notify.json")
    notice = {"purge": sorted(set(edition.new) | edition.dropped | set(waiting.get("purge", []))),
              "submit": sorted(set(edition.notifications) | set(waiting.get("submit", [])))}
    store.put(prefix + "notify.json", notice)
    record = dict(format=1, id=version, weekly=previous["weekly"], revision=previous["revision"] + 1,
                  fetched=edition.state["fetched"], committed=int(time.time()), parts=parts,
                  token=ticket["queue"].get("token", previous.get("token", "")), watch=edition.state.get("watch", {}))
    publish(store, ticket, record, measure=bool(edition.new or edition.dropped))
    return record


def notify(store, record):
    """Idempotent receipt makes a failed purge or IndexNow request retryable."""
    import purge_changed as purge
    from content_hash import indexnow_batches
    if not record or record["id"] == record["weekly"]:
        return
    folder = directory(record["id"])
    if store.get(folder + "notified.json", True)[0] is not None:
        return
    changes = store.read(folder + "notify.json")[0]
    paths = ["/" + p.removesuffix("index.html") for p in changes["purge"]]
    if paths:
        if not os.environ.get("CLOUDFLARE_API_TOKEN"):
            raise RuntimeError("Token für gezieltes Cache-Leeren fehlt")
        zone = purge.zone_id()
        if not zone:
            raise RuntimeError("Cloudflare-Zone fehlt")
        urls = [SITE + purge.q(path) for path in paths] + purge.r2_urls(paths)
        for i in range(0, len(urls), purge.BATCH):
            response = purge.cf(f"/zones/{zone}/purge_cache", {"files": urls[i:i + purge.BATCH]})
            if not response.get("success"):
                raise RuntimeError("Gezieltes Cache-Leeren fehlgeschlagen")
    if changes["submit"]:
        key = os.environ.get("INDEXNOW_KEY")
        if not key:
            raise RuntimeError("IndexNow-Schlüssel fehlt")
        if not all(u.startswith(SITE + "/") for u in changes["submit"]):
            raise ValueError("Fremde IndexNow-Adresse")
        for part in indexnow_batches([SITE + purge.q(u[len(SITE):]) for u in changes["submit"]]):
            body = packed({"host": urlsplit(SITE).hostname, "key": key, "keyLocation": f"{SITE}/{key}.txt", "urlList": part})
            req = urllib.request.Request("https://api.indexnow.org/indexnow", body, {"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=30) as resp:
                if resp.status not in (200, 202):
                    raise RuntimeError(f"IndexNow HTTP {resp.status}")
    store.put(folder + "notified.json", {"time": int(time.time())})
    print(f"Cache für {len(paths)} Pfade geleert, {len(changes['submit'])} IndexNow-Adressen")


def render(store, ticket, out, *, dry=False):
    previous = ticket["previous"]
    if not previous:
        raise RuntimeError("Zuerst einen vollständigen, geprüften Wochenbau freigeben")
    raw, _ = store.get(directory(previous["id"]) + "state.json.gz")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(raw)
    state = load_state(out)
    if state.get("base") != SITE or set(state["languages"]) != set(all_languages()):
        raise RuntimeError("Kein vollständiger Live-Stand")
    os.environ["SITE_BASE"] = SITE
    os.environ["CONTENT_FRESH"] = "1"
    edition = Edition(out, state)
    from tools.release_feeds import refresh, live
    with ThreadPoolExecutor(max_workers=2) as pool:
        videos = pool.submit(live, state)
        edition.state["feed_inputs"] = refresh(state)
        edition.state["live_inputs"] = videos.result()
    import generate_site
    generate_site.build(edition)
    if dry:
        render_cards(edition)
        print("Nur Prüfung, keine Veröffentlichung")
        return
    if (not any(edition.changed.values()) and ticket["queue"].get("token", "") == previous.get("token", "")
            and previous.get("watch") == edition.state.get("watch")):
        notify(store, previous)
        return
    record = stage_delta(store, ticket, edition)
    print("Teilfassung aktiv", record["id"])
    notify(store, record)
    available = int(ticket["queue"].get("available") or 0)
    if available and (edition.new or edition.dropped) and record["token"] != previous.get("token"):
        print("Sekunden von Verfügbarkeit bis Veröffentlichung", max(0, record["committed"] - available))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=["reserve", "stage-weekly", "complete-weekly", "delta", "check", "retry", "poll", "assets", "timings"])
    parser.add_argument("--state", type=Path, default=Path("work/content-state.json.gz"))
    args = parser.parse_args()
    if os.environ.get("GITHUB_REF") != "refs/heads/main" or os.environ.get("GITHUB_REPOSITORY") != "Mirko-Peters/m365-FM":
        raise RuntimeError("Nur aus dem autorisierten Hauptzweig")
    s3, bucket = r2_common.client()
    if not s3:
        raise RuntimeError("R2-Zugang fehlt")
    store = Store(s3, bucket)
    ticket_file = args.state.with_name("content-parent.json")
    if args.command == "assets":
        upload_illustrations(s3, bucket)
    elif args.command == "timings":
        rows = recent_timings(store, store.head()[0], int(time.time()))
        args.state.parent.mkdir(exist_ok=True, parents=True)
        args.state.write_bytes(packed([seconds for _, seconds in rows]))
    elif args.command == "reserve":
        ticket_file.parent.mkdir(exist_ok=True, parents=True)
        ticket = reserve(store)
        ticket_file.write_bytes(packed(ticket))
        save_arrivals(store, ticket, args.state.with_name("content-arrivals.json.gz"))
    elif args.command == "stage-weekly":
        stage_weekly(store, json.loads(ticket_file.read_bytes()), args.state)
    elif args.command == "complete-weekly":
        complete_weekly(store, store.read(candidate_path())[0])
    elif args.command == "retry":
        notify(store, store.head()[0])
    else:
        ticket = reserve(store)
        if args.command == "poll" and ticket["queue"].get("token", "") == ticket["previous"].get("token", ""):
            notify(store, ticket["previous"])
            return
        render(store, ticket, args.state, dry=args.command == "check")


if __name__ == "__main__":
    main()
