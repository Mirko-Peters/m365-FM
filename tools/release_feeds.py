"""Read the same public feeds as the weekly import, without OAuth or Git writes.

Persist just the items not yet in the repository. A later checkout must not
silently withdraw a new episode merely because an RSS request timed out.
"""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from email.utils import format_datetime
from pathlib import Path
import gzip
import json
import re
import time
import urllib.request

from tools import new_episodes_check as check
from sync_show_notes import parse_feed

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads(path.read_bytes()) if path.exists() else {}


def save(path, data):
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), "utf-8")


def request(url):
    req = urllib.request.Request(url, headers=check.UA)
    for attempt in range(2):
        try:
            with urllib.request.urlopen(req, timeout=12) as response:
                return response.read().decode("utf-8", "replace")
        except Exception:
            if attempt:
                raise
            time.sleep(1)


def feed(show):
    return request(check.FEED.format(sid=int(show)))


def watch(root=ROOT):
    """Public channel identifiers only. No configured URLs or feed content in the pointer."""
    shows = read(root / "config.json").get("show_map") or {}
    pending = check.pending_dubs(root)
    youtube = read(root / "data/live.json").get("channel") or ""
    return {"shows": sorted(int(shows[lg]) for lg in pending if str(shows.get(lg)).isdigit()),
            "youtube": youtube if re.fullmatch(r"UC[\w-]{22}", youtube) else ""}


def restore(path, root=ROOT):
    """After the normal weekly sync, carry over only still-unmerged public arrivals."""
    with gzip.open(path, "rt", encoding="utf-8") as file:
        previous = json.load(file)
    if not previous:
        return {}
    return {"feed_inputs": refresh(previous, root, fetch=None),
            "live_inputs": live(previous, root, fetch=None),
            "live_slugs": previous.get("live_slugs", {})}


def live(previous, root=ROOT, fetch=request, now=None):
    """Merge newly available recordings into the weekly archive. Keep
    uncommitted arrivals across short feed windows and provider failures."""
    from sync_live import existing, parse_rss
    from site_text import fix_tree
    from site_publish import fingerprint
    now = now or datetime.now(timezone.utc)
    path = root / "data/live.json"
    archive = read(path)
    channel = archive.get("channel") or ""
    if not re.fullmatch(r"UC[\w-]{22}", channel):
        return {}
    originals = {row["id"]: row for row in archive.get("streams", [])}
    def base(key):
        return fingerprint(originals[key]) if key in originals else None
    current = dict(originals)
    for key, cached in previous.get("live_inputs", {}).items():
        if cached["base"] == base(key):
            current[key] = cached["row"]
    try:
        rows = parse_rss(fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + channel)) if fetch else []
    except Exception as exc:
        print("Video-Feed nicht erreichbar, gesicherte Fassung bleibt", type(exc).__name__)
        rows = []
    known = existing(current.values())
    for row in rows:
        if not (re.fullmatch(r"[a-zA-Z0-9_-]{11}", row["id"]) and row["title"] and row["published"]):
            continue
        try:
            instant = datetime.fromisoformat(row["published"]).replace(tzinfo=timezone.utc)
        except ValueError:
            continue
        if instant > now:
            continue
        # A re-fetch for an unrelated approval must not invalidate the entire
        # archive for changes in YouTube's public view counters.
        key = row["id"]
        old = known.get(key, {})
        row["views"] = old.get("views", row["views"])
        if all(row[k] == old.get(k) for k in ("title", "description", "published")):
            continue
        current[key] = {**old, **row}
    if current == originals:
        return {}
    combined = sorted(current.values(),
                      key=lambda x: x.get("start") or x.get("published") or "", reverse=True)[:300]
    archive["streams"] = fix_tree(combined)
    save(path, archive)
    return {s["id"]: {"base": base(s["id"]), "row": s} for s in archive["streams"] if s != originals.get(s["id"])}


def refresh(previous, root=ROOT, fetch=feed, now=None):
    now = now or datetime.now(timezone.utc)
    shows = read(root / "config.json")["show_map"]
    staged = previous.get("feed_inputs", {})
    data = root / "data"
    slugs = read(data / "episode_slugs.json")
    for slug, (_, sid, _) in previous.get("inputs", {}).get("main", {}).items():
        if sid and sid in staged.get("main", {}):
            slugs.setdefault(sid, slug)
    if slugs:
        save(data / "episode_slugs.json", slugs)
    english = read(data / "en_episodes.json")
    known = check.known_main_ids(root)
    published = read(data / "published.json")
    pending = check.pending_dubs(root)
    available = {"main": {}, "notes": {}, "dub": {}}
    langs = set(pending) | {"en"} | staged.get("notes", {}).keys()

    def load(lang):
        if not fetch:
            return lang, [], {}
        try:
            xml = fetch(shows[lang])
            return lang, check.feed_items(xml), parse_feed(xml, include_guid=lang == "en")
        except Exception as exc:
            print("Feed nicht erreichbar, gesicherte Fassung bleibt", lang, type(exc).__name__)
            return lang, [], {}

    with ThreadPoolExecutor(max_workers=5) as pool:
        for lang, rows, notes in pool.map(load, sorted(langs)):
            file = data / "show_notes" / (lang + ".json")
            bundle = read(file) or {"show": shows.get(lang), "lang": lang, "episodes": {}}
            repo = bundle["episodes"]
            extra = {sid: value for sid, value in staged.get("notes", {}).get(lang, {}).items() if sid not in repo}
            for item in rows:
                sid = check.spreaker_id(item["audio"], item["guid"])
                if not sid or not item["pub"] or item["pub"] > now or not item["title"]:
                    continue
                note = notes.get(sid) or {}
                if lang == "en":
                    if sid in known or not str(note.get("markup") or "").strip():
                        continue
                    available["main"][sid] = {"spreaker_id": sid, "guid": item["guid"], "title": item["title"],
                                              "audio": item["audio"], "pub": format_datetime(item["pub"])}
                else:
                    key = pending.get(lang, {}).get(check.norm_title(item["title"]))
                    if not key:
                        continue
                    available["dub"][key] = {"episode_id": int(sid), "at": item["pub"].isoformat()}
                if note and sid not in repo:
                    extra[sid] = note
            if extra:
                available["notes"][lang] = extra
                repo.update(extra)
                save(file, bundle)
    for sid, row in staged.get("main", {}).items():
        if sid not in known:
            available["main"].setdefault(sid, row)
    for sid, row in available["main"].items():
        key = check.norm_title(row["title"])
        if key in english:
            key += " " + sid
        english[key] = row
    allowed = {key for mapping in pending.values() for key in mapping.values()}
    for key, row in staged.get("dub", {}).items():
        if key in allowed and key not in published:
            available["dub"].setdefault(key, row)
    if available["main"]:
        save(data / "en_episodes.json", english)
    if available["dub"]:
        published.update(available["dub"])
        save(data / "published.json", published)
    return available
