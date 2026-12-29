"""Input snapshots and dependency selection for fast editions of the static site.

The weekly generator and the delta renderer use the same writers. An owner is
the smallest collection we can rebuild completely. Only missing paths of owners
that were *actually rebuilt* may be retired. Never run r2_site_sync on a delta.
"""
from collections import defaultdict
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlsplit
import gzip
import json
import re
import time

ROOT = Path(__file__).parent
VERSION = 1
# Keep public directory fields, never HTML or editable drafts. The actual
# article is always rendered anew from its approved source.
LIST_FIELDS = ("id", "slug", "handle", "name", "lang", "title", "summary", "published", "updated",
               "created", "topics", "votes", "coauthors", "tr_of", "tr_index", "legacy", "ai_tr", "src_lang", "_original_title", "post_thumb")
EXPORTS = {"blog": "items", "entity": "items", "qa": "items", "profiles": "people", "events": "events",
           "podcast": "items", "library": "items", "feed": "items", "video": "items", "show": "items",
           "guests": "items", "notes": "notes"}
FILE_GROUPS = {
    "courses": ("data/course*.json", "imports/courses/**/*", "data/course*/**/*"),
    "pillars": ("data/pillar*.json", "imports/pillars/**/*", "data/pillars_i18n/**/*"),
    "learn": ("data/learn*.json", "data/glossary.json"),
    "live": ("data/live.json",),
    "video-extra": ("data/articles/*.json", "data/covers/*.json"),
    "blog-config": ("data/blog_tr.json",),
    "episode-config": ("data/podpage/guests.json*", "data/slug_renames.json"),
}


def packed(x):
    return json.dumps(x, ensure_ascii=False, separators=(",", ":"), sort_keys=True).encode("utf-8")


def fingerprint(x):
    return sha256(packed(x)).hexdigest()[:24]


def digest_file(p):
    with p.open("rb") as file:
        return sha256(file.read()).hexdigest()[:24]


def output_digest(path, owner):
    """Compare the public payload without the calendar writer's wall clock."""
    if owner == "events" and path.name == "event.ics":
        # ics_for emits a fresh UTC DTSTAMP per VEVENT on every build. Keep the
        # published file (including its original timestamp) until a real field
        # changes. This only affects comparison, never the bytes sent to R2.
        data = re.sub(rb"(?m)^DTSTAMP:[0-9]{8}T[0-9]{6}Z(?=\r?$)", b"DTSTAMP:", path.read_bytes())
        return sha256(data).hexdigest()[:24]
    return digest_file(path)


def differences(before, after):
    return {k for k in before.keys() | after.keys() if before.get(k) != after.get(k)}


def neighbors(sequence, wanted):
    return {other for n, key in enumerate(sequence) if key in wanted
            for other in sequence[max(0, n - 1):n + 2]}


def post_key(p):
    return p["handle"] + "/" + p["slug"]


def rel_of(url):
    path = urlsplit(url).path.lstrip("/")
    return path + "index.html" if not path or path.endswith("/") else path


def url_of(base, rel):
    return base + "/" + rel.removesuffix("index.html")


def load_state(f):
    with gzip.open(f, "rt", encoding="utf-8") as file:
        data = json.load(file)
    if data["format"] != VERSION or not data["outputs"] or not data["sitemap"]:
        raise ValueError("Keine vollständige Ausgangsfassung")
    return data


def write_state(f, state):
    f = Path(f)
    f.parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(f, "wt", encoding="utf-8", compresslevel=2) as out:
        json.dump(state, out, ensure_ascii=False, separators=(",", ":"))


def public_inputs(api, languages):
    """Read exactly the generator's point-in-time exports, never an editor endpoint."""
    import site_fetch as SF
    sources = {}
    def snapshot(key, rows):
        if not isinstance(rows, list):
            raise ValueError(f"Unvollständiger Export {key}")
        group = sources.setdefault(key, {})
        for row in rows:
            slug = str(row.get("id") or row.get("handle") or row.get("eid") or row.get("slug") or "")
            if key == "blog":
                slug = post_key(row)
            if key == "claims":
                slug = row["eid"]
            if key == "qa":
                slug = row["eid"] + "/" + fingerprint(row.get("q", ""))
            if not slug:
                slug = fingerprint(row)
            # Some translations share the original's id.
            ident = (row.get("lang") or "") + ":" + slug
            subset = {k: v for k, v in row.items() if k not in ("views", "votes", "downloads", "followers", "synced")}
            # Social counters/activity do not invalidate every article by a creator.
            if key in ("profiles", "orgs"):
                subset = {k: v for k, v in subset.items() if k not in ("items", "channels")}
            eid = row.get("entity") if key == "events" else row.get("eid")
            group[ident] = [fingerprint(subset), row.get("topics") or [], row.get("handle") or "", eid or ""]
    for key, field in EXPORTS.items():
        data = SF.fetch(f"{api}/api/{key}/export")
        if not isinstance(data, dict):
            raise ValueError(f"Export fehlt {key}")
        if key == "notes" and isinstance(data.get(field), dict):
            sources[key] = {lg + ":" + sid: fingerprint(note) for lg, by_id in data[field].items()
                            for sid, note in by_id.items()}
        else:
            snapshot(key, data.get(field))
        if key == "profiles":
            snapshot("orgs", data.get("orgs"))
    claims = SF.fetch(f"{api}/api/entity/claims")
    snapshot("claims", (claims or {}).get("claims"))
    sources["wiki"] = {}
    for lang in languages:
        pages = SF.fetch(f"{api}/api/wiki/export?lang={lang}")
        if not isinstance(pages, dict) or not isinstance(pages.get("items"), list):
            raise ValueError(f"Wiki-Export fehlt {lang}")
        for item in pages["items"]:
            sources["wiki"][lang + ":" + item["term"]] = fingerprint(item)
        for kind in ("lblog", "episode", "notes"):
            if lang == "en":
                continue
            data = SF.fetch(f"{api}/api/i18n/overrides?kind={kind}&lang={lang}")
            if not isinstance(data, dict) or not isinstance(data.get("items"), dict):
                raise ValueError(f"Sprachfassung fehlt {kind}/{lang}")
            group = sources.setdefault(kind + "-edits", {})
            for key, row in data["items"].items():
                group[lang + ":" + str(key)] = fingerprint(row)
    bad = [u for u, status in SF.states().items() if status != "frisch" and u.startswith(api + "/api/")]
    if bad:
        raise ValueError(f"Teilbau benötigt frische Daten, {len(bad)} Exporte fehlen oder sind veraltet")
    return sources


def translation_files(languages, previous, root=ROOT):
    """Re-open only changed compressed partitions. Record individual article
    hashes so one new translation never rebuilds an entire language."""
    files, rows = {}, {}
    for lang in languages:
        for f in sorted((root / "data/blog_i18n" / lang).glob("*.json.gz")):
            key = lang + "/" + f.name
            digest = digest_file(f)
            if previous.get(key, {}).get("digest") == digest:
                files[key] = previous[key]
            else:
                with gzip.open(f, "rt", encoding="utf-8") as src:
                    records = json.load(src)
                files[key] = {"digest": digest, "items": {k: fingerprint(v) for k, v in records.items()}}
            rows.update({lang + ":" + slug: h for slug, h in files[key]["items"].items()})
    return files, rows


def repository_inputs(languages, previous, root=ROOT):
    files, trans = translation_files(languages, previous, root)
    guide_file = root / "data/guide_answers.json"
    guides = json.loads(guide_file.read_bytes()) if guide_file.is_file() else {}
    metadata_file = root / "data/article_metadata.json"
    metadata = json.loads(metadata_file.read_bytes()) if metadata_file.is_file() else {}
    src = {"translations": trans, "guides": {slug: fingerprint(row) for slug, row in guides.items()}, "legacy": {}}
    src["metadata"] = {slug: fingerprint({lang: row for lang, row in rows.items() if lang in languages})
                       for slug, rows in metadata.items() if any(lang in languages for lang in rows)}
    # The archive is a single compressed file with thousands of independent posts.
    # Use the same plain/gzip precedence as site_podpage.load.
    for file in (root / "data/podpage/blog_posts.json", root / "data/podpage/blog_posts.json.gz"):
        if not file.is_file():
            continue
        key = "archive/" + file.name
        digest = digest_file(file)
        if previous.get(key, {}).get("digest") == digest:
            files[key] = previous[key]
        else:
            with (gzip.open if file.suffix == ".gz" else open)(file, "rt", encoding="utf-8") as fh:
                hashes = {p["slug"]: fingerprint(p) for p in json.load(fh) if p.get("title") and p.get("html")}
            files[key] = {"digest": digest, "items": hashes}
        src["legacy"] = files[key]["items"]
        break
    for group, patterns in FILE_GROUPS.items():
        src[group] = {f.relative_to(root).as_posix(): digest_file(f)
                      for pattern in patterns for f in root.glob(pattern) if f.is_file()}
    # Crossing an announced release time is itself a source change, even if
    # no one edited the recording in Git during the interval.
    if "data/live.json" in src["live"]:
        from site_availability import media
        streams = json.loads((root / "data/live.json").read_bytes()).get("streams", [])
        for item in streams:
            if item.get("id") and not media.recording(item):
                src["live"]["scheduled:" + item["id"]] = True
    # A video has its own dub URL. Neither the live stream page nor the
    # archive filename reflects an edited title, chapter or upload date.
    video_file = root / "data/videos.json"
    src["video-dates"] = {k: fingerprint(v) for k, v in json.loads(video_file.read_bytes()).items()} if video_file.is_file() else {}
    enabled = root / "data/video_seo_live.json"
    live = json.loads(enabled.read_bytes() or b"{}") if enabled.is_file() else {}
    src["video-text"] = {}
    for lang in set(live.get("langs") or []) & set(languages):
        f = root / "data/video_seo" / (lang + ".json.gz")
        if not f.is_file():
            continue
        key = "seo/" + f.name
        digest = digest_file(f)
        if previous.get(key, {}).get("digest") == digest:
            files[key] = previous[key]
        else:
            with gzip.open(f, "rt", encoding="utf-8") as fh:
                files[key] = {"digest": digest, "items": {k: fingerprint(v) for k, v in json.load(fh).items()}}
        src["video-text"].update({lang + ":" + k: v for k, v in files[key]["items"].items()})
    src["packages"] = {f.parent.name + ":" + f.stem: digest_file(f)
                       for f in (root / "imports/blog").glob("*/*.md") if not f.stem.startswith("_")}
    for d, group in (("podpage_i18n", "episode-text"), ("podpage_i18n", "localized-notes"), ("show_notes", "episode-notes")):
        src[group] = {}
        for f in (root / "data" / d).glob("*.json"):
            lg = f.stem.removeprefix("notes_") if group == "localized-notes" else f.stem
            if lg not in languages or (group == "localized-notes" and lg == f.stem):
                continue
            data = json.loads(f.read_bytes())
            if d == "show_notes":
                data = data.get("episodes", {})
            src[group].update({lg + ":" + k: fingerprint(v) for k, v in data.items()})
    for group, records in (("platform-links", "episode_links.json"), ("episode-sections", "episode_sections/part-*.json")):
        src[group] = {k: fingerprint(v) for f in sorted((root / "data").glob(records))
                      for k, v in json.loads(f.read_bytes()).items()}
    src["transcripts"] = {f.relative_to(root).as_posix(): digest_file(f) for pattern in
                          ("shownotes/site/*.md", "shownotes/entities/*.json", "transcripts/podcast/*", "transcripts/??/*.vtt")
                          for f in root.glob(pattern) if f.is_file()}
    return files, src


class Edition:
    """One generator invocation. Empty baseline means weekly capture, never an empty delta."""
    def __init__(self, path, previous=None):
        self.path = Path(path)
        self.old = previous or {}
        self.fast = previous is not None
        self.started = int(time.time())
        self.state = {"format": VERSION, "started": self.started}
        self.state["live_slugs"] = self.old.get("live_slugs", {})
        # An unrelated release does not visit the directory renderer. Keep
        # the last complete set until a directory pass replaces it.
        self.state["directory_pages"] = self.old.get("directory_pages", {})
        self.inputs = {}
        self.changed = {}
        self.touched = set()
        self.writes = {}
        self.scope = ""
        self.articles, self.entities, self.shows, self.dubs = set(), set(), set(), set()
        self.primary_articles = set()
        self.locales, self.authors = set(), set()
        self.rebuild = set()
        self.dropped = set()
        self.new = {}
        self.search = {"docs": [], "remove": []}
        self.cards, self.card_drops = {}, set()
        self.notifications = []
        self.pending = {}
        self.old_urls = {entry[0] for entry in self.old.get("sitemap", [])}

    def changed_any(self, *groups):
        return not self.fast or any(g in self.rebuild or self.changed.get(g) for g in groups)

    def needs(self, group, id_):
        if not self.fast:
            return True
        return id_ in {"blog": self.articles, "entity": self.entities, "show": self.shows, "dub": self.dubs}[group]

    def read(self, api, base, languages):
        from tools.release_feeds import watch
        self.api, self.base, self.langs = api, base, list(languages)
        if self.fast and (self.old.get("base") != base or self.old.get("languages") != self.langs):
            raise ValueError("Basis-URL oder Sprachen unterscheiden sich vom vollständigen Bau")
        self.state.update(base=base, languages=self.langs, watch=watch())
        self.inputs = public_inputs(api, self.langs)
        files, source = repository_inputs(self.langs, self.old.get("buckets", {}))
        self.state["buckets"] = files
        self.inputs.update(source)
        self.state["inputs"] = self.inputs
        import site_fetch
        fetched = min(self.started, site_fetch.data_time() or self.started)
        self.state["fetched"] = datetime.fromtimestamp(fetched, timezone.utc).isoformat()

    def compare(self, episodes, dubs, originals, topics_by_episode):
        """All changes since *publication*, not since a workflow or Git commit."""
        import site_podpage as PP
        rows = {r["slug"]: r for r in PP.load("episodes") if r.get("published") not in (False, "False") and r.get("hidden") not in (True, "True")}
        self.inputs["main"] = {it["slug"]: [fingerprint([rows.get(it["slug"]), it]), str(it.get("sid") or ""),
                                           topics_by_episode.get(str(it.get("sid")), [])] for it in episodes}
        self.inputs["dub"] = {lg + ":" + vid: [fingerprint(item), str(item["eid"]), originals.get(vid, ""),
                                                topics_by_episode.get(str(item["eid"]), [])] for (vid, lg), item in dubs.items()}
        self.state["order"] = [x["slug"] for x in episodes]
        from site_availability import media
        if media.next_due is not None:
            self.state.setdefault("watch", {})["nextDue"] = media.next_due
        old = self.old.get("inputs", {})
        if not self.fast:
            return
        self.changed = {k: differences(old.get(k, {}), rows) for k, rows in self.inputs.items()}
        self.select(old)
        print("Geänderte Quellen", {k: len(v) for k, v in self.changed.items() if v})

    def select(self, old):
        for key in self.changed["wiki"]:
            lang, term = key.split(":", 1)
            self.entities.add(term)
            self.locales.add(lang)
        for kind in ("blog", "events", "entity", "claims", "qa", "library", "feed", "video", "show", "podcast", "profiles", "orgs", "guests"):
            for key in self.changed[kind]:
                lang, item = key.split(":", 1)
                if kind == "blog":
                    self.articles.add(item)
                if kind == "entity":
                    self.entities.add(item)
                for source in (old, self.inputs):
                    if key not in source.get(kind, {}):
                        continue
                    _, topics, handle, eid = source[kind][key]
                    self.entities.update(t for t in topics if isinstance(t, str))
                    if handle:
                        self.authors.add(handle)
                        if kind == "events":
                            self.entities.add(handle)
                    if eid:
                        self.entities.add(eid)
        for group in ("translations", "lblog-edits", "packages"):
            for key in self.changed[group]:
                lang, slug = key.split(":", 1)
                self.articles.add("mirko-p/" + slug.removeprefix("content/"))
                self.locales.add(lang)
        for slug in self.changed["guides"] | self.changed["legacy"] | self.changed["metadata"]:
            self.articles.add("mirko-p/" + slug)
        if self.changed["blog-config"]:
            self.articles.update(post_key(p) for p in self.old["posts"] if p["handle"] == "mirko-p")
        if self.changed_any("profiles", "orgs"):
            # Profile visibility changes must invalidate every credited page.
            self.rebuild.update(("events", "podcast", "library", "feed", "video", "show", "guests", "profiles"))
            self.articles.update(post_key(p) for p in self.old["posts"]
                                 if p["handle"] in self.authors or any(c.get("handle") in self.authors for c in p.get("coauthors") or []))
        # A neighbour or referring article needs its own body refreshed, but
        # does not change all its topics or its neighbours in turn.
        self.primary_articles = self.articles.copy()
        # Formerly missing cross-links and removed targets invalidate the sources as well.
        for slug in tuple(self.articles):
            self.articles.update(self.old.get("inbound", {}).get(slug, ()))
        # A contextual link first becomes visible when its destination is
        # approved. Before that moment there is no inbound link to follow.
        if self.articles:
            from site_guides import ANSWERS
            targets = self.articles.copy()
            self.articles.update("mirko-p/" + key for key, guide in ANSWERS.items()
                                 if guide.get("next") and "mirko-p/" + guide["next"] in targets)
        self.shows.update(self.changed["main"])
        self.shows.update(self.changed["episode-sections"])
        for group in ("episode-text", "episode-edits", "localized-notes"):
            self.shows.update(k.split(":", 1)[1] for k in self.changed[group])
            self.locales.update(k.split(":", 1)[0] for k in self.changed[group])
        self.dubs.update(k.split(":", 1)[1] for k in self.changed["dub"])
        videos = {k.split(":", 1)[1] for k in self.changed["video-text"]} | self.changed["video-dates"]
        videos.update(Path(k).stem for k in self.changed["video-extra"])
        if any(k.startswith("data/articles/") for k in self.changed["video-extra"]):
            self.rebuild.add("learn")  # Course quizzes can use questions stored in the episode.
        ids = {k.split(":", 1)[1] for kind in ("episode-notes", "notes", "notes-edits") for k in self.changed[kind]}
        ids.update(key.split(":", 1)[0] for key in self.changed["platform-links"])
        ids.update(Path(key).stem for key in self.changed["transcripts"])
        for src in (old, self.inputs):
            if self.changed["episode-config"]:
                self.shows.update(src["main"])
            for slug, (_, sid, _) in src["main"].items():
                if slug in ids or (sid and sid in ids):
                    self.shows.add(slug)
            for key, (_, sid, original, _) in src["dub"].items():
                if sid in ids or original in self.shows or key.split(":")[1] in ids or key.split(":")[1] in videos:
                    self.dubs.add(key.split(":")[1])
        for order in (self.old["order"], self.state["order"]):
            self.shows.update(neighbors(order, self.shows))
        for src in (old, self.inputs):
            for key, (_, sid, original, topics) in src["dub"].items():
                if key.split(":")[1] in self.dubs:
                    self.entities.update(topics)
                    self.locales.add(key.split(":")[0])
                    if original:
                        self.shows.add(original)
            for slug, (_, sid, topics) in src["main"].items():
                if slug in self.shows:
                    self.entities.update(topics)
        if self.changed_any("events", "profiles", "feed", "video", "podcast", "library", "show", "main", "live", "courses", "pillars", "learn"):
            self.locales.update(self.langs)
        if self.articles or self.dubs or self.shows:
            self.locales.add("en")
        for family, ids in (("article", self.articles), ("entity", self.entities), ("episode", self.shows), ("dub", self.dubs)):
            self.touched.update(family + ":" + x for x in ids)

    def start(self, scope):
        self.scope = scope
        if scope:
            self.touched.add(scope)

    def dub_dependencies(self, by_lang, hits):
        """Invalidate both neighbours and topics that stop matching a renamed episode."""
        order = {lang: [it["vid"] for it in rows] for lang, rows in by_lang.items()}
        self.state["dub_order"] = order
        about = dict(self.old.get("dub_about", {}))
        if self.fast:
            changed = set(self.dubs)
            for group in (self.old.get("dub_order", {}), order):
                for rows in group.values():
                    self.dubs.update(neighbors(rows, changed))
            for vid in self.dubs:
                self.entities.update(about.pop(vid, ()))
            self.touched.update("dub:" + vid for vid in self.dubs)
        topics = defaultdict(set)
        for lang, rows in by_lang.items():
            for item in rows:
                if not self.fast or item["vid"] in self.dubs:
                    topics[item["vid"]].update(hits(lang, item))
        for vid, ids in topics.items():
            about[vid] = sorted(ids)
            if self.fast:
                self.entities.update(ids)
        self.state["dub_about"] = about

    def show_dependencies(self, about):
        self.state["ep_about"] = about
        if not self.fast:
            return
        before = self.old.get("ep_about", {})
        for slug in self.shows:
            self.entities.update(before.get(slug, ()))
            self.entities.update(about.get(slug, ()))
        # A top-12 list can also displace an episode that was not itself edited.
        if before:
            self.shows.update(differences(before, about))
        self.touched.update("episode:" + slug for slug in self.shows)
        self.touched.update("entity:" + eid for eid in self.entities)

    def track(self, write):
        def run(rel, content):
            if self.scope:
                self.writes[rel] = self.scope
            return write(rel, content)
        return run

    def post_selection(self, rows):
        """Include previous/next siblings for page navigation and all linked translations."""
        if not self.fast:
            return None
        import site_milestones
        old_posts = self.old["posts"]
        language_changes = {tuple(k.split(":", 1)) for group in ("packages", "translations", "lblog-edits")
                            for k in self.changed[group]}
        translated = {slug.removeprefix("content/") for _, slug in language_changes}
        # The public API only contains community originals. Merge the archive
        # into the new ordering and project new translations onto their
        # original's date so both adjacent pages are available for rendering.
        current = {(p["lang"], post_key(p)): p for p in rows}
        for p in old_posts:
            if p.get("legacy"):
                key = post_key(p)
                if p.get("tr_of") and ("en", key) in current:
                    p = dict(p, published=current["en", key].get("published"))
                current.setdefault((p["lang"], key), p)
        originals = defaultdict(list)
        for (lang, key), p in current.items():
            if lang == "en" and p["slug"] in translated:
                originals[p["slug"]].append(key)
        for lang, slug in language_changes:
            for key in originals[slug.removeprefix("content/")]:
                current.setdefault((lang, key), dict(current["en", key], lang=lang))
        for p in (*old_posts, *rows):
            if p["slug"] in translated:
                self.primary_articles.add(post_key(p))
        self.articles.update(self.primary_articles)
        for seq in (old_posts, current.values()):
            groups = defaultdict(list)
            for p in seq:
                key = post_key(p)
                groups[(p.get("lang", "en"), p["handle"], site_milestones.is_milestone(p))].append(p)
                if key in self.articles:
                    self.locales.add(p["lang"])
                if key in self.primary_articles:
                    self.entities.update(p.get("topics") or [])
                    self.authors.add(p["handle"])
            affected = set()
            for group in groups.values():
                keys = [post_key(p) for p in sorted(group, key=lambda x: (x.get("published") or 0, x["slug"]), reverse=True)]
                affected.update(neighbors(keys, self.primary_articles))
            self.articles.update(affected)
        return {key.split("/", 1)[1] for key in self.articles}

    def remember(self, posts):
        # Fast editions omit the HTML of unchanged imports. Keep only the
        # resolved public thumbnail so their hub cards still match a full build.
        from site_post_media import source_image
        for p in posts:
            if p.get("html"):
                p.pop("post_thumb", None)
                if image := source_image(p):
                    p["post_thumb"] = image
        self.state["posts"] = [{k: p[k] for k in LIST_FIELDS if k in p} for p in posts]
        if self.fast:
            keys = {(p.get("lang"), post_key(p)) for p in posts}
            for p in posts:
                if post_key(p) in self.articles:
                    self.locales.add(p["lang"])
                if post_key(p) in self.primary_articles:
                    self.entities.update(p.get("topics") or [])
            # New English content can displace an English fallback on any home.
            if any((p["lang"], post_key(p)) not in keys for p in self.old["posts"]) or self.changed["blog"]:
                self.locales.update(self.langs)
            self.touched.update("entity:" + eid for eid in self.entities)

    def scope_file(self, rel, group=None):
        if group:
            self.writes[rel] = group
            self.touched.add(group)
        elif self.scope:
            self.writes[rel] = self.scope

    def store(self):
        write_state(self.path, self.state)

    def is_rendered(self, url):
        return rel_of(url) in self.writes

    def transcripts(self, registry):
        """Retain transcripts of untouched episodes, including links on translated pages."""
        if self.fast:
            retained = []
            for entry in self.old.get("transcripts", []):
                rel = rel_of(entry["page"])
                owner = self.old["outputs"].get(rel, [""])[0]
                if owner not in self.touched and rel not in self.writes:
                    retained.append(entry)
            registry.entries.extend(retained)
        registry.entries.sort(key=lambda e: (e["lang"], e["page"]))
        self.state["transcripts"] = registry.entries

    def unchanged(self):
        self.state = dict(self.old, **{key: self.state[key] for key in ("watch", "feed_inputs", "live_inputs")
                                      if key in self.state})
        self.store()
        print("Keine Inhaltsänderung")
        return self

    def collect(self, roots):
        """Compare generated bytes after link normalization, not source timestamps."""
        outputs = dict(self.old.get("outputs", {}))
        for rel, (owner, _) in list(outputs.items()):
            if owner in self.touched and rel not in self.writes:
                if owner == "live" and not re.fullmatch(r"(?:de/)?live/(?:[\w-]+/)?index\.html", rel):
                    raise ValueError(f"Fremde Datei im Videoarchiv {rel}")
                del outputs[rel]
                self.dropped.add(rel)
        for rel, owner in self.writes.items():
            f = self.file(roots, rel)
            digest = output_digest(f, owner)
            if self.fast and (rel not in outputs or outputs[rel][1] != digest):
                self.new[rel] = f
            outputs[rel] = [owner, digest]
        self.state["outputs"] = outputs
        for path in self.dropped:
            self.state.get("titles", {}).pop("/" + path.removesuffix("index.html"), None)
        self.state["paths"] = sorted((set(self.old.get("paths", [])) - self.dropped) | set(outputs))
        return outputs

    @staticmethod
    def file(roots, rel):
        if not safe_relative(rel):
            raise ValueError(f"Unerlaubter Ausgabepfad {rel}")
        f = next((r / rel for r in roots if (r / rel).is_file()), None)
        if f is None:
            raise FileNotFoundError(rel)
        return f

    def remember_links(self, report):
        # Deferred references have no clickable anchor until their target exists.
        # Keep the dependency until its source page has actually been rebuilt.
        inbound = defaultdict(set)
        for target, sources in self.old.get("inbound", {}).items():
            inbound[target].update(k for k in sources if k not in self.articles)
        for field in ("deferred_articles", "linked_articles"):
            for path, refs in report.get(field, {}).items():
                target = article_key(path)
                if target:
                    inbound[target].update(filter(None, (article_key(ref) for ref in refs)))
        self.state["inbound"] = {k: sorted(v) for k, v in inbound.items() if v}

    def check_sources(self):
        """Check lazy inputs too, such as the HTML chunks and profile directory."""
        import site_fetch
        bad = [u for u, status in site_fetch.states().items()
               if u.startswith(self.api + "/api/") and status != "frisch"]
        if bad:
            raise RuntimeError(f"Unvollständige oder veraltete Quellen im Seitenbau ({len(bad)})")

    def share_cards(self, items, roots):
        """Track the public cards used by this edition, including translated
        pages that share the English original. The weekly OG bucket stays
        untouched. Private versioned PNGs switch with the approved HTML.
        """
        urls = {row[0] for row in self.state["sitemap"]}
        old = self.old.get("cards", {})
        now = dict(old)
        active = set(self.old.get("card_overlays", ()))
        for url in self.old_urls - urls:
            path = "og/" + (urlsplit(url).path.strip("/") or "index") + ".png"
            if path in now:
                now.pop(path)
                self.card_drops.add(path)
                active.discard(path)
        for item in items:
            url = item.get("seed")
            if url not in urls:
                continue  # never render drafts, admin pages or invitation cards
            key = "og/" + (urlsplit(url).path.strip("/") or "index") + ".png"
            if key != item["path"] or not safe_relative(key):
                raise ValueError(f"Unzulässiges Teilen-Bild {key}")
            if self.fast and rel_of(url) not in self.writes:
                continue
            digest = fingerprint(item)
            now[key] = digest
            if self.fast and old.get(key) != digest and ("cards" in self.old or url not in self.old_urls):
                self.cards[key] = item
                active.add(key)
        self.state["cards"] = now
        self.state["card_overlays"] = sorted(active)
        if not active:
            return
        # Rewrite the OG, Twitter and structured image together; untouched
        # titles and every hand-picked image keep their original URLs.
        prefix = b"https://img.m365.fm/"
        pattern = re.compile(rb'https://img\.m365\.fm/(og/[^"<> \t\r\n]+?\.png)(?=\\"|["<>\s])')
        def image(match):
            key = match[1]
            return prefix + b"release-share/" + key[3:] if key.decode("utf-8") in active else match[0]
        for path in self.writes:
            if path.endswith(".html") or re.fullmatch(r"(?:[a-z]{2}/)?hub-[\w-]+\.json", path):
                page = self.file(roots, path)
                body = page.read_bytes()
                final = pattern.sub(image, body)
                if body != final:
                    page.write_bytes(final)

    def capture(self, roots, sitemap, report, *, cards=()):
        """Capture a weekly inventory, outside both public roots."""
        if self.fast:
            raise ValueError("Ein Teilbau darf keine Ausgangsfassung ersetzen")
        self.check_sources()
        self.state["sitemap"] = list(sitemap)
        self.share_cards(cards, roots)
        self.collect(roots)
        self.state["paths"] = sorted({f.relative_to(root).as_posix() for root in roots for f in root.rglob("*") if f.is_file()})
        self.state["redirects"] = json.loads(self.file(roots, "show/redirects.json").read_bytes())
        self.remember_links(report)
        self.store()
        print("Ausgangsfassung für Teilbauten", len(self.writes), "Dateien")

    def verified_sitemaps(self, roots, removed, redirects):
        """Only reuse a published sitemap when its bytes and link targets are stable.

        A retired page or a new redirect can invalidate an unchanged XML link.
        Day-to-day changes to JSON pagination chunks cannot affect sitemap URLs.
        Always scan the index, feeds and changed files.
        """
        from site_size import sitemap_lang

        if redirects != self.old["redirects"] or any(not p.endswith(".json") for p in removed):
            return set()
        verified = set()
        for rel, owner in self.writes.items():
            if owner != "sitemaps" or not sitemap_lang(rel):
                continue
            previous = self.old["outputs"].get(rel)
            if previous and previous[0] == owner:
                path = self.file(roots, rel)
                if digest_file(path) == previous[1]:
                    verified.add(path)
        return verified

    def finish(self, roots, sitemap, today, langs, write, switches, finish_hreflang, *, cards=()):
        """Merge only rebuilt paths into the complete sitemap. Derive search from
        the exact HTML being switched live. No incomplete tree reaches R2."""
        import site_images
        import site_links
        import site_sitemaps
        self.check_sources()
        removed = {path for path, (owner, _) in self.old["outputs"].items() if owner in self.touched and path not in self.writes}
        replaced = removed | self.writes.keys()
        keep = [r for r in self.old["sitemap"] if rel_of(r[0]) not in replaced]
        # A language group repeats the same set of peers up to 15 times.
        # Resolve each distinct peer once, including unchanged translations.
        peers = {pair for _, _, alts in keep if alts for pair in alts.items()}
        known = {(lang, url) for lang, url in peers if rel_of(url) not in replaced}
        del peers
        n = len(switches)
        switches.extend((lg, u, False, True, None, None) for lg, u in known)
        try:
            _, _, clusters = finish_hreflang(roots, rendered=n)
        finally:
            del switches[n:]
        delta_rows = [(u, lm, a or clusters.get(u)) for u, lm, a in sitemap if self.is_rendered(u)]
        redirects = roots[0] / "show" / "redirects.json"
        table = json.loads(redirects.read_bytes()) if redirects.exists() else self.old["redirects"]
        self.state["redirects"] = table
        rows, _ = site_sitemaps.drop_redirected(keep + delta_rows, table)
        self.state["sitemap"] = rows
        self.share_cards(cards, roots)
        self.start("sitemaps")
        images = site_images.build(rows, roots, self.base, langs, write, today, edition=self)
        site_sitemaps.write_all(rows, write, self.base, langs, today, extra=images)
        self.start("")
        # New hashed JS/CSS are delivered atomically alongside their first references.
        for f in (roots[0] / "assets").glob("*.*.*"):
            if re.fullmatch(r"[\w-]+\.[0-9a-f]{10}\.(?:css|js)", f.name):
                rel = "assets/" + f.name
                if rel not in self.old["paths"]:
                    self.writes[rel] = "asset:" + f.name
        present = (set(self.old["paths"]) - removed) | self.writes.keys()
        class PublishedSite(site_links.Site):
            def _f(self, folder, rel):
                return rel in present
        # A Site without roots means "redirects only" to the resolver. Bind
        # the roots so it also checks existence in the merged inventory.
        resolver = site_links.Resolver(table, PublishedSite(*roots))
        stats = site_links.Stats()
        verified = self.verified_sitemaps(roots, removed, table)
        site_links.fix_tree(roots, resolver, stats, verified_sitemaps=verified)
        self.remember_links(stats.report())
        self.collect(roots)
        self.validate(roots, langs, resolver, verified_sitemaps=verified)
        self.store()
        print(f"Teilbau geprüft, {len(self.new)} Dateien geändert, {len(self.dropped)} entfernt, "
              f"{len(self.search['docs'])} Suchdokumente, Dauer {time.time() - self.started:.1f} s")
        return self

    def validate(self, roots, langs, resolver, *, verified_sitemaps=()):
        from xml.etree import ElementTree as ET
        import site_links
        import site_search
        import site_sitemaps
        urls = {row[0] for row in self.state["sitemap"]}
        present = set(self.state["paths"])
        pending = self.old_urls - urls
        retired = pending.copy()
        # Match the full search import. Thin speaker/topic pages can belong in
        # internal search even though search engines must not index them.
        ent_langs = site_search.entity_languages(urls, langs)
        old_ent_langs = site_search.entity_languages(self.old_urls, langs)
        def extra_entity(rel, eligible):
            match = re.fullmatch(r"(?:([a-z]{2})/)?entity/[^/]+/index\.html", rel)
            return bool(match and (match[1] or "en") in eligible)

        retired.update(url_of(self.base, rel) for rel in self.dropped if extra_entity(rel, old_ent_langs))
        for u, _, alts in self.state["sitemap"]:
            path = rel_of(u)
            if not u.startswith(self.base + "/") or path in self.dropped:
                raise ValueError(f"Ungültige Sitemap-Adresse {u}")
            if path in self.writes:
                for v in (alts or {}).values():
                    if v.startswith(self.base + "/") and rel_of(v) not in present:
                        raise ValueError(f"Sprachziel fehlt {v}")
        if len(urls) < len(self.old_urls) * .95 and len(self.old_urls) > 100:
            raise ValueError("Unerwarteter Verlust von über fünf Prozent der Sitemap")
        # A partial sitemap is never a release candidate.
        if "sitemap.xml" not in self.writes:
            raise ValueError("Sitemap-Index fehlt")
        for rel, path in sorted(self.new.items()):
            if rel.endswith((".xml", ".xsl")):
                ET.parse(path)
                continue
            if rel.endswith(".json"):
                json.loads(path.read_bytes())
                continue
            if not rel.endswith("/index.html") and rel != "index.html":
                continue
            url = url_of(self.base, rel)
            page = path.read_text("utf-8")
            if "\ufffd" in page or "</html>" not in page or not re.search(r"<title>[^<]+</title>", page):
                raise ValueError(f"Unvollständige Seite {rel}")
            for data in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', page, re.S):
                json.loads(data)
            if url not in urls and not extra_entity(rel, ent_langs):
                continue
            lang, typ = site_sitemaps.classify(urlsplit(url).path, langs)
            if url not in urls:
                doc = site_search.extract(url, page, lang, typ, allow_noindex=True)
                if doc:
                    self.search["docs"].append(doc)
                    retired.discard(url)
                elif extra_entity(rel, old_ent_langs):
                    retired.add(url)
                continue
            if f'<link rel="canonical" href="{url}">' not in page or 'content="noindex' in page:
                raise ValueError(f"Ungültiges Indexsignal {url}")
            if len(re.findall(r"<h1\b", page, re.I)) != 1:
                raise ValueError(f"Keine eindeutige H1 {rel}")
            doc = site_search.extract(url, page, lang, typ)
            if not doc and re.search(r"/page/\d+/$", url):
                continue  # The full search import excludes paginated listings.
            if not doc:
                raise ValueError(f"Kein Suchdokument für {rel}")
            self.search["docs"].append(doc)
            pending.add(url)
        for url in sorted(retired):
            lang, _ = site_sitemaps.classify(urlsplit(url).path, langs)
            self.search["remove"].append(f"{lang}:{urlsplit(url).path}")
        _, bad = site_links.verify_tree(roots, resolver, verified_sitemaps=verified_sitemaps)
        if bad:
            raise ValueError(f"Teilbau enthält ungültige Navigationsziele {bad[:3]}")
        self.notifications = sorted(pending)


def article_key(path):
    match = re.fullmatch(r"/(?:[a-z]{2}/)?community/u/([\w-]+)/blog/([\w-]+)/", path)
    return "/".join(match.groups()) if match else None


def safe_relative(rel):
    return (isinstance(rel, str) and 0 < len(rel.encode("utf-8")) < 950
            and not any(s in ("", ".", "..") for s in rel.split("/"))
            and not re.search(r"[\x00-\x1f\\?#%]", rel)
            and not rel.startswith(("meta/", "__", "admin/", "search/", ".git", "blog-import/", "blog-content/")))
