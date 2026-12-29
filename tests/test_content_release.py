import gzip
import io
import json
import os
from datetime import datetime, timezone
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from tools import content_release as release
from tools import release_feeds
import site_publish as pub
from site_i18n import ALL_COMM_LANGS


class Missing(Exception):
    response = {"Error": {"Code": "NoSuchKey"}}


class FakeR2:
    """Reject stale or unconditional pointer writes like the production store."""
    def __init__(self):
        self.items = {}
        self.count = 0
        self.fail = None

    def get_object(self, *, Key, Bucket):
        if Key not in self.items:
            raise Missing()
        body, tag = self.items[Key]
        return {"Body": io.BytesIO(body), "ETag": tag}

    def put_object(self, *, Key, Body, Bucket, IfMatch=None, IfNoneMatch=None, **kw):
        if self.fail and self.fail in Key:
            raise IOError("upload failed")
        if IfNoneMatch == "*" and Key in self.items:
            raise RuntimeError("PreconditionFailed")
        if Key == release.HEAD:
            if IfMatch:
                if self.items[Key][1] != IfMatch:
                    raise RuntimeError("PreconditionFailed")
            elif IfNoneMatch != "*" or Key in self.items:
                raise RuntimeError("PreconditionFailed")
        self.count += 1
        self.items[Key] = (Body, f'"v{self.count}"')


class PublishTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.state = self.root / "state.json.gz"
        self.store = release.Store(FakeR2(), "private")
        self.base = dict(format=pub.VERSION, base=release.SITE, languages=list(ALL_COMM_LANGS),
                         fetched="2026-12-28T07:00:00+00:00", outputs={"index.html": ["home", "abc"]},
                         sitemap=[[release.SITE + "/", "2026-12-28", None]])
        pub.write_state(self.state, self.base)
        self.env = patch.dict(os.environ, GITHUB_RUN_ID="125", GITHUB_RUN_ATTEMPT="1")
        self.env.start()
        self.addCleanup(self.env.stop)
        release.stage_weekly(self.store, release.reserve(self.store), self.state)
        self.assertTrue(release.complete_weekly(self.store, self.store.read(release.candidate_path())[0]))

    def delta(self, name):
        item = pub.Edition(self.state, self.base)
        item.state.update(fetched="2026-12-28T08:00:00+00:00")
        page = self.root / name
        page.write_text(name)
        item.new = {name + "/index.html": page}
        item.dropped = {"gone/index.html"}
        item.notifications = [release.SITE + "/" + name + "/"]
        item.search = {"docs": [{"id": "en:/" + name + "/"}], "remove": ["en:/gone/"]}
        return item

    def test_first_search_chunk_prioritises_withdrawals_and_new_articles(self):
        edit = self.delta("new")
        for n in range(140):
            url = release.SITE + f"/entity/topic-{n}/"
            edit.old_urls.add(url)
            edit.search["docs"].append({"id": f"en:/entity/topic-{n}/", "type": "entity", "url": url})
        edit.search["docs"].append({"id": "de:/de/neuer-artikel/", "type": "blog", "url": release.SITE + "/de/neuer-artikel/"})
        record = release.stage_delta(self.store, release.reserve(self.store), edit)
        self.assertEqual(record["parts"], 2)
        first = self.store.read(release.directory(record["id"]) + "search-1.json")[0]["rows"]
        self.assertEqual(first[0]["remove"], "en:/gone/")
        self.assertEqual(first[1]["doc"]["id"], "de:/de/neuer-artikel/")

    def test_update_does_not_expand_to_neighbours_of_referring_articles(self):
        rows = [dict(handle="mirko-p", slug=f"p{n}", lang="en", topics=[f"topic-{n}"], published=n)
                for n in range(1, 8)]
        edit = pub.Edition(self.state, dict(self.base, posts=rows))
        edit.changed = {k: set() for k in ("packages", "translations", "lblog-edits", "blog")}
        edit.primary_articles = {"mirko-p/p2"}
        edit.articles = {"mirko-p/p2", "mirko-p/p6"}
        self.assertEqual(edit.post_selection(rows), {"p1", "p2", "p3", "p6"})
        edit.remember(rows)
        self.assertEqual(edit.entities, {"topic-2"})

    def test_inserted_translation_updates_both_local_neighbours(self):
        rows = [dict(handle="author", slug=f"p{n}", lang="en", published=n) for n in range(1, 8)]
        de = [dict(rows[i], lang="de", tr_of=i + 1, legacy=True) for i in (0, 5)]
        edit = pub.Edition(self.state, dict(self.base, posts=rows + de))
        edit.changed = {"packages": set(), "translations": {"de:content/p3"}, "lblog-edits": set()}
        self.assertEqual(edit.post_selection(rows), {"p1", "p2", "p3", "p4", "p6"})
        self.assertIn("de", edit.locales)

    def test_partial_blog_fetch_keeps_scored_topics_only_for_untouched_articles(self):
        import site_blog
        rows = [dict(id=n, handle="mirko-p", slug=f"p{n}", lang="en", published=n,
                     has_html=True, topics=["source"]) for n in range(1, 5)]
        previous = [dict(p, topics=[f"scored-{p['id']}"], post_thumb=f"https://img.m365.fm/i/{p['id']}.webp") for p in rows]
        previous.append(dict(previous[0], lang="de", topics=["de"]))
        edit = pub.Edition(self.state, dict(self.base, posts=previous))
        edit.changed = {k: set() for k in ("packages", "translations", "lblog-edits", "blog")}
        edit.primary_articles = {"mirko-p/p4"}
        edit.articles = edit.primary_articles.copy()
        bodies = [dict(id=n, html=f"<p>{n}</p>") for n in (3, 4)]
        with patch.object(site_blog, "_fetch_json", side_effect=[{"items": rows}, {"items": bodies}]) as http:
            posts = site_blog.fetch_posts("https://example.test", edit)
        self.assertEqual(http.call_args.args[0], "https://example.test/api/blog/html?ids=3,4")
        self.assertEqual([p["topics"] for p in posts], [["scored-1"], ["scored-2"], ["source"], ["source"]])
        self.assertEqual([p.get("html") for p in posts], [None, None, "<p>3</p>", "<p>4</p>"])
        self.assertEqual([p.get("post_thumb") for p in posts],
                         ["https://img.m365.fm/i/1.webp", "https://img.m365.fm/i/2.webp", None, None])
        self.assertEqual(rows[0]["topics"], ["source"])

    def test_cards_share_the_public_visibility_window_with_their_articles(self):
        state = dict(self.base, cards={})
        edit = pub.Edition(self.state, state)
        url = release.SITE + "/de/article/"
        item = {"path": "og/de/article.png", "lang": "de", "title": "Artikel", "seed": url, "portal": 1}
        private = dict(item, seed=release.SITE + "/draft/", path="og/draft.png")
        rel = pub.rel_of(url)
        html = self.root / rel
        html.parent.mkdir(parents=True)
        img = "https://img.m365.fm/og/de/article.png"
        body = f'<meta property="og:image" content="{img}"><script>{{"image":"{img}"}}</script>'
        html.write_text(body)
        hub = "de/hub-0123456789abcdef-blog-1.json"
        (self.root / hub).write_text(json.dumps({"cards": [f'<img class="hub-pic" src="{img}">']}))
        edit.writes[hub] = "home:de"
        edit.state["sitemap"] = [*state["sitemap"], [url, "2026-12-28", None]]
        edit.writes[rel] = "article:publisher/article"
        edit.share_cards([item, private], [self.root])
        self.assertEqual(edit.cards, {item["path"]: item})
        self.assertEqual(html.read_text().count("https://img.m365.fm/release-share/de/article.png"), 2)
        self.assertIn('src="https://img.m365.fm/release-share/de/article.png"', json.loads((self.root / hub).read_text())["cards"][0])
        again = pub.Edition(self.state, edit.state)
        again.state.update(edit.state)
        again.writes[rel] = "article:publisher/article"
        html.write_text(body)
        again.share_cards([item], [self.root])
        self.assertFalse(again.cards)
        self.assertIn("release-share/", html.read_text())
        retired = pub.Edition(self.state, again.state)
        retired.state["sitemap"] = state["sitemap"]
        retired.share_cards([], [self.root])
        self.assertEqual(retired.card_drops, {item["path"]})
        self.assertFalse(retired.state["card_overlays"])
        self.assertEqual(retired.state["cards"], {})

    def test_weekly_cards_do_not_need_a_new_render_until_the_title_changes(self):
        item = dict(seed=release.SITE + "/", path="og/index.png", title="Help", lang="en")
        weekly = pub.Edition(self.state)
        weekly.state["sitemap"] = self.base["sitemap"]
        weekly.share_cards([item], [])
        self.assertFalse(weekly.cards)
        edit = pub.Edition(self.state, weekly.state)
        edit.state["sitemap"] = self.base["sitemap"]
        edit.writes["index.html"] = "home:en"
        edit.share_cards([item], [])
        self.assertFalse(edit.cards)
        (self.root / "index.html").write_text("<p>Test</p>")
        edit.share_cards([dict(item, title="Microsoft 365 help")], [self.root])
        self.assertIn("og/index.png", edit.cards)
        with self.assertRaises(ValueError):
            edit.share_cards([dict(item, path="og/../meta.png")], [self.root])

    def test_card_failures_keep_the_previous_edition_live(self):
        head = self.store.head()
        edit = self.delta("probe")
        with patch.object(release, "render_cards", side_effect=ValueError("broken image")):
            with self.assertRaises(ValueError):
                release.stage_delta(self.store, release.reserve(self.store), edit)
        self.assertEqual(head, self.store.head())
        with patch.object(release, "render_cards", return_value={"og/probe.png": self.root / "probe"}):
            record = release.stage_delta(self.store, release.reserve(self.store), edit)
        prefix = release.directory(record["id"])
        self.assertEqual(self.store.read(prefix + "routes.json")[0]["@og/probe.png"], record["id"])
        self.assertEqual(self.store.get(prefix + "cards/og/probe.png")[0], b"probe")
        edit.card_drops = {"og/probe.png"}
        new = release.stage_delta(self.store, release.reserve(self.store), edit)
        self.assertEqual(self.store.read(release.directory(new["id"]) + "routes.json")[0]["@og/probe.png"], "-")

    def test_partial_upload_does_not_change_live_pointer(self):
        before = self.store.head()
        self.store.client.fail = "routes.json"
        with self.assertRaises(IOError):
            release.stage_delta(self.store, release.reserve(self.store), self.delta("probe"))
        self.assertEqual(self.store.head(), before)
        self.assertTrue(all(path.startswith(release.PREFIX) for path in self.store.client.items))

    def test_weekly_recovers_approved_feed_entries_that_the_regular_sync_missed(self):
        release_feeds.save(self.root / "config.json", {"show_map": {"en": 1234}})
        release_feeds.save(self.root / "data/live.json", {"channel": "UC" + "k" * 22, "streams": []})
        path = self.root / "arrivals.gz"
        release.save_arrivals(self.store, {"previous": {}}, path)
        self.assertEqual(release_feeds.restore(path, self.root), {})
        episode = dict(title="New recording", spreaker_id="12345678", pub="Mon, 28 Dec 2026 10:00:00 GMT")
        notes = {"en": {"12345678": {"id": 12345678, "markup": "Released notes"}}}
        video = {"id": "abcdefghijk", "title": "New video", "published": "2026-12-27T09:00:00"}
        pub.write_state(self.state, dict(self.base, feed_inputs={"main": {"12345678": episode}, "notes": notes},
                                         live_inputs={"abcdefghijk": {"base": None, "row": video}},
                                         live_slugs={"abcdefghijk": "abcdefghijk-new-video"},
                                         inputs={"main": {"original-slug": ["hash", "12345678", []]}}))
        release.stage_delta(self.store, release.reserve(self.store), self.delta("weekly"))
        release.save_arrivals(self.store, release.reserve(self.store), path)
        with patch("urllib.request.urlopen", side_effect=AssertionError("no second feed request")):
            kept = release_feeds.restore(path, self.root)
        self.assertEqual(kept["feed_inputs"]["main"]["12345678"], episode)
        self.assertEqual(kept["live_inputs"]["abcdefghijk"]["row"]["title"], "New video")
        self.assertEqual(kept["live_slugs"]["abcdefghijk"], "abcdefghijk-new-video")
        self.assertEqual(release_feeds.read(self.root / "data/episode_slugs.json"), {"12345678": "original-slug"})
        # A regular sync has now caught up. Its fields take precedence.
        release_feeds.save(self.root / "data/en_episodes.json", {"a": dict(episode, title="Reviewed")})
        self.assertFalse(release_feeds.restore(path, self.root)["feed_inputs"]["main"])
        self.assertEqual(release_feeds.read(self.root / "data/en_episodes.json")["a"]["title"], "Reviewed")

    def test_staged_episode_and_recording_wait_for_their_utc_instant(self):
        from site_availability import media, timestamp
        import site_podpage as pp
        current = timestamp("2026-12-28T15:00:00+01:00")
        self.addCleanup(media.begin)
        media.begin(current)
        recording = {"id": "abcdefghijk", "published": "2026-12-28T14:00:40Z"}
        self.assertFalse(media.recording(recording))
        self.assertTrue(media.recording(dict(recording, live_status="is_upcoming")))
        self.assertFalse(media.due(timestamp("2026-12-28 14:00:50")))
        f = self.root / "data"
        release_feeds.save(f / "en_episodes.json", {"test": {"spreaker_id": "12345678", "title": "New",
                                                            "pub": "Mon, 28 Dec 2026 14:00:03 GMT"}})
        release_feeds.save(f / "show_notes/en.json", {"episodes": {"12345678": {"id": 12345678, "markup": "Notes"}}})
        archive = [{"slug": "old", "name": "Old", "published": "2026-01-01T10:00:00Z"}]
        with patch.object(pp, "D", f), patch.object(pp, "_SLUGS_F", f / "episode_slugs.json"), \
                patch.object(pp, "spreaker_id", return_value=""):
            self.assertEqual(pp._build_extra(archive), [])
            self.assertEqual(media.next_due, current + 3)
            media.begin(current + 3)
            self.assertEqual(pp._build_extra(archive)[0]["spreaker_id"], "12345678")
            self.assertIsNone(media.next_due)

    def test_concurrent_releases_and_weekly_finish(self):
        self.store.put(release.QUEUE, {"token": "1" * 24})
        weekly, ticket = release.reserve(self.store), release.reserve(self.store)
        release.stage_weekly(self.store, weekly, self.state)
        self.store.put(release.QUEUE, {"token": "2" * 24})
        winner = release.stage_delta(self.store, ticket, self.delta("new"))
        self.assertEqual(winner["token"], "1" * 24)
        self.assertNotEqual(winner["token"], release.reserve(self.store)["queue"]["token"])
        self.assertFalse(release.complete_weekly(self.store, self.store.read(release.candidate_path())[0]))
        with self.assertRaisesRegex(RuntimeError, "PreconditionFailed"):
            release.stage_delta(self.store, ticket, self.delta("stale"))
        self.assertEqual(self.store.head()[0], winner)
        live = release.stage_delta(self.store, release.reserve(self.store), self.delta("next"))
        self.assertEqual(live["token"], "2" * 24)
        root = release.directory(live["id"])
        routes = self.store.read(root + "routes.json")[0]
        self.assertEqual(routes, {"new/index.html": winner["id"], "next/index.html": live["id"], "gone/index.html": "-"})
        self.assertEqual(len(self.store.read(root + "notify.json")[0]["submit"]), 2)
        search = json.loads(gzip.decompress(self.store.get(root + "search.json.gz")[0]))
        self.assertEqual(set(search), {"en:/new/", "en:/next/", "en:/gone/"})
        self.assertEqual(self.store.read(root + "search-1.json")[0]["rows"][0]["remove"], "en:/gone/")
        self.assertFalse(any(key.startswith("pages/") for key in self.store.client.items))

    def test_timing_history_is_private_and_deduplicated_across_weeklies(self):
        then = 1798500000
        self.store.put(release.QUEUE, {"token": "3" * 24, "available": then - 164})
        with patch("tools.content_release.time.time", return_value=then):
            release.stage_delta(self.store, release.reserve(self.store), self.delta("probe"))
            release.stage_delta(self.store, release.reserve(self.store), self.delta("other"))
            ticket = release.reserve(self.store)
            release.stage_weekly(self.store, ticket, self.state)
            with self.assertRaisesRegex(RuntimeError, "PreconditionFailed"):
                release.stage_weekly(self.store, ticket, self.state)
            release.complete_weekly(self.store, self.store.read(release.candidate_path())[0])
        current = self.store.head()[0]
        self.assertEqual(release.recent_timings(self.store, current, then), [[then, 164]])
        self.assertFalse(release.recent_timings(self.store, current, then + 90 * 86400))

    def test_purge_and_indexnow_receipt_can_retry(self):
        import purge_changed
        record = release.stage_delta(self.store, release.reserve(self.store), self.delta("new"))
        with patch.dict(os.environ, CLOUDFLARE_API_TOKEN="test", INDEXNOW_KEY="example"), \
             patch.object(purge_changed, "zone_id", return_value="site"), \
             patch.object(purge_changed, "cf", return_value={"success": True}) as purge, \
             patch("urllib.request.urlopen") as post:
            post.return_value.__enter__.return_value.status = 429
            with self.assertRaisesRegex(RuntimeError, "429"):
                release.notify(self.store, record)
            post.return_value.__enter__.return_value.status = 202
            release.notify(self.store, record)
            release.notify(self.store, record)
            self.assertEqual(post.call_count, 2)
            self.assertEqual(purge.call_count, 2)
            self.assertEqual(json.loads(post.call_args.args[0].data)["urlList"], [release.SITE + "/new/"])
            self.assertIn(release.SITE + "/gone/", purge.call_args.args[1]["files"])
            self.assertNotIn("purge_everything", purge.call_args.args[1])

    def test_only_complete_live_baseline_and_public_keys(self):
        for key in ("../abc", "foo/%2e%2e/a", "/abs", "search/part-1.json", "meta/state", "admin/file", "a\\b", "foo//b"):
            self.assertFalse(pub.safe_relative(key), key)
        self.assertTrue(pub.safe_relative("de/themen/gerät/index.html"))
        pub.write_state(self.state, {**self.base, "languages": ["en", "de"]})
        with self.assertRaises(RuntimeError):
            release.stage_weekly(self.store, release.reserve(self.store), self.state)
        with self.assertRaises(ValueError):
            self.store.put("pages/anything", b"unsafe")

    def test_only_touched_owners_can_remove_urls(self):
        old = {**self.base, "outputs": {"de/old.html": ["post:a", "old"], "en/other.html": ["post:b", "unchanged"]}}
        item = pub.Edition(self.state, old)
        item.start("post:a")
        item.track(lambda rel, raw: (self.root / rel).write_text(raw))("index.html", "neu")
        item.collect([self.root])
        self.assertEqual(item.dropped, {"de/old.html"})
        self.assertIn("en/other.html", item.state["outputs"])
        self.assertEqual(list(item.new), ["index.html"])

    def test_rebuild_keeps_noindex_people_searchable_and_retires_old_rows(self):
        base = release.SITE
        out = self.root / "docs"
        out.mkdir()
        indexed = base + "/de/entity/expert/"
        thin = base + "/de/entity/guest/"
        dropped = base + "/de/entity/retired/"
        previous = dict(self.base, redirects={}, paths=[pub.rel_of(u) for u in (indexed, thin, dropped)],
                        outputs={pub.rel_of(u): ["entity:people", "old"] for u in (indexed, thin, dropped)},
                        sitemap=[[u, "2026-12-27", None] for u in (indexed, thin)])
        edit = pub.Edition(self.state, previous)
        edit.base, edit.api = base, "https://example.test"
        def save(rel, data):
            dest = out / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(data, encoding="utf-8")
        write = edit.track(save)
        edit.start("entity:people")
        for u in (indexed, thin, base + "/fr/entity/guest/", base + "/de/entity/second/"):
            robots = "index,follow" if u == indexed else "noindex,follow"
            write(pub.rel_of(u), f'<html><title>Test</title><link rel="canonical" href="{u}">'
                  f'<meta name="robots" content="{robots}"><h1>Test</h1></html>')
        with patch("site_fetch.states", return_value={}):
            edit.finish([out], [(indexed, "2026-12-28", None)], "2026-12-28", ["de", "fr", "en"],
                        write, [], lambda roots, *, rendered: (0, 0, {}))
        self.assertEqual({d["url"] for d in edit.search["docs"]}, {indexed, thin, base + "/de/entity/second/"})
        self.assertEqual(edit.search["remove"], ["de:/de/entity/retired/"])
        self.assertEqual(set(edit.notifications), {thin, indexed})  # lost indexability, never new noindex pages
        self.assertEqual({r[0] for r in pub.load_state(self.state)["sitemap"]}, {indexed})

    def test_article_link_follows_missing_published_and_retired_targets_in_partial_tree(self):
        prefix = release.SITE + "/community/u/user/blog/"
        source, target, kept = (prefix + name + "/" for name in ("source", "pending", "kept"))
        state = dict(self.base, redirects={}, paths=["index.html", pub.rel_of(kept)])
        state["outputs"][pub.rel_of(kept)] = ["article:user/kept", "stable"]
        html = (f'<p><a href="{kept}">Unchanged page</a> and '
                f'<a href="{target}"><strong>Next step</strong></a></p>')
        for n, live in enumerate((False, True, False)):
            roots = [self.root / str(n) / folder for folder in ("docs", "r2out")]
            for root in roots:
                root.mkdir(parents=True)
            edit = pub.Edition(self.state, state)
            edit.base, edit.api = release.SITE, "https://example.test"
            edit.articles.update(("user/source", "user/pending"))

            def save(rel, data):
                path = roots[1 if rel.endswith(".html") else 0] / rel
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(data, encoding="utf-8")

            write = edit.track(save)
            edit.start("article:user/pending")
            rows = []
            for url in ([target, source] if live else [source]):
                edit.start("article:" + pub.article_key(url.removeprefix(release.SITE)))
                write(pub.rel_of(url), f'<html><title>Article</title><link rel="canonical" href="{url}">'
                      f'<main><h1>Article</h1>{html if url == source else "Published"}</main></html>')
                rows.append([url, "2026-12-28", None])
            edit.finish(roots, rows, "2026-12-28", ["en"], write, [], lambda roots, *, rendered: (0, 0, {}))
            state = pub.load_state(self.state)
            page = (roots[1] / pub.rel_of(source)).read_text(encoding="utf-8")
            self.assertEqual(f'href="{target}"' in page, live)
            self.assertIn(f'href="{kept}"', page)
            self.assertIn("<strong>Next step</strong>", page)
            self.assertEqual(state["inbound"]["user/pending"], ["user/source"])

    def test_calendar_creation_clock_does_not_replace_unchanged_events(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            name = "de/community/events/konferenz/event.ics"
            file = root / name
            file.parent.mkdir(parents=True)

            def render(stamp, title, previous=None):
                event = "BEGIN:VEVENT\r\nUID:{}\r\nDTSTAMP:" + stamp + "\r\nSUMMARY:{}\r\nEND:VEVENT\r\n"
                payload = event.format(1, "Konferenz") + event.format(2, title)
                file.write_bytes(payload.encode())
                run = pub.Edition(root / "state", previous)
                run.writes[name] = "events"
                run.collect([root])
                self.assertEqual(file.read_bytes(), payload.encode())
                return run

            first = render("20261201T080000Z", "Teams")
            later = render("20261201T110001Z", "Teams", first.state)
            self.assertEqual(later.new, {})
            changed = render("20261201T120000Z", "Neue Session", later.state)
            self.assertEqual(changed.new, {name: file})
            self.assertEqual(pub.output_digest(file, "library"), pub.digest_file(file))
            self.assertNotEqual(pub.output_digest(file, "events"), pub.digest_file(file))

    def test_reuse_only_identical_published_sitemaps_with_stable_destinations(self):
        import site_links
        out = self.root / "docs"
        out.mkdir()
        names = ["sitemap.xml", "sitemap-en-blog.xml", "sitemap-fr-blog.xml",
                 "sitemap-de-other.xml", "rss.xml", "sitemap-en-events.xml"]
        outputs = {}
        for name in names:
            path = out / name
            path.write_text("<urlset/>", encoding="utf-8")
            outputs[name] = ["sitemaps", pub.digest_file(path)]
        outputs.pop(names[-1])
        outputs["sitemap-de-other.xml"][0] = "feed"
        edited = out / "sitemap-fr-blog.xml"
        edited.write_text("<urlset><url><loc>https://www.m365.fm/fr/</loc></url></urlset>", encoding="utf-8")
        previous = dict(self.base, redirects={}, outputs=outputs)
        edit = pub.Edition(self.state, previous)
        edit.writes = {name: "sitemaps" for name in names}
        safe = edit.verified_sitemaps([out], {"home/old.json"}, {})
        self.assertEqual(safe, {out / "sitemap-en-blog.xml"})
        self.assertEqual(set(site_links._files(out, safe)), {out / n for n in names} - safe)
        self.assertFalse(edit.verified_sitemaps([out], {"retired/index.html"}, {}))
        self.assertFalse(edit.verified_sitemaps([out], set(), {"/old/": "/new/"}))

    def test_live_archive_cannot_retire_a_different_section(self):
        wrong = "de/bildlizenz/index.html"
        previous = dict(self.base, outputs={wrong: ["live", "old"]})
        edit = pub.Edition(self.state, previous)
        edit.start("live")
        with self.assertRaisesRegex(ValueError, "Fremde Datei"):
            edit.collect([self.root])
        self.assertNotIn(wrong, edit.dropped)

    def test_episode_navigation_tracks_removed_and_new_topics(self):
        state = dict(self.base, ep_about={"old": ["teams"], "other": ["sharepoint"]},
                     dub_order={"de": ["a", "removed", "b", "c"]}, dub_about={"removed": ["security"]})
        edit = pub.Edition(self.state, state)
        edit.dubs.add("removed")
        edit.shows.update(["old", "new"])
        edit.dub_dependencies({"de": [{"vid": k} for k in ("a", "b", "c")]}, lambda lang, item: ["entra-id"])
        edit.show_dependencies({"new": ["azure"], "other": ["sharepoint"]})
        self.assertEqual(edit.entities, {"security", "entra-id", "teams", "azure"})
        self.assertEqual(edit.dubs, {"a", "b", "removed"})
        self.assertEqual(edit.shows, {"old", "new"})
        self.assertNotIn("removed", edit.state["dub_about"])
        self.assertIn("entity:teams", edit.touched)

    def test_bucket_diff_selects_one_translation(self):
        path = self.root / "data/blog_i18n/de/ab.json.gz"
        path.parent.mkdir(parents=True)
        records = {"first": {"title": "Eins"}, "second": {"title": "Zwei"}}
        path.write_bytes(gzip.compress(pub.packed(records)))
        buckets, before = pub.translation_files(["de"], {}, self.root)
        with patch("gzip.open", side_effect=AssertionError("unchanged partition")):
            self.assertEqual(pub.translation_files(["de"], buckets, self.root)[1], before)
        records["second"] = {"title": "Neu"}
        path.write_bytes(gzip.compress(pub.packed(records)))
        _, after = pub.translation_files(["de"], buckets, self.root)
        self.assertEqual(pub.differences(before, after), {"de:second"})

    def test_youtube_live_feed_preserves_urls_and_can_survive_a_provider_outage(self):
        source = self.root / "data/live.json"
        channel = "UC" + "1" * 22
        record = {"id": "abcdefghijk", "title": "Original", "published": "2026-01-01T00:00:00", "views": 10}
        archive = {"channel": channel, "streams": [record]}
        release_feeds.save(source, archive)
        now = datetime(2026, 12, 28, 12, tzinfo=timezone.utc)
        entries = "".join(f"<entry><yt:videoId>{vid}</yt:videoId><title>Teams {vid}</title>"
                          f"<published>{year}-01-01T00:00:00+00:00</published></entry>"
                          for vid, year in (("abcdefghijk", 2026), ("new_record1", 2026), ("tomorrow_12", 2027)))
        xml = ('<feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015">'
               + entries + '</feed>')
        diff = release_feeds.live({}, self.root, lambda _: xml, now)
        self.assertEqual(set(diff), {"abcdefghijk", "new_record1"})
        self.assertEqual(diff["abcdefghijk"]["row"]["slug"], "abcdefghijk-original")
        self.assertEqual(diff["abcdefghijk"]["row"]["views"], 10)
        release_feeds.save(source, archive)
        def offline(_):
            raise TimeoutError("offline")
        self.assertEqual(release_feeds.live({"live_inputs": diff}, self.root, offline, now), diff)
        record["title"] = "Edited by publisher"
        release_feeds.save(source, archive)
        self.assertEqual(set(release_feeds.live({"live_inputs": diff}, self.root, offline, now)), {"new_record1"})

    def test_public_rss_discards_future_and_thin_episodes_and_preserves_known_slug(self):
        root = self.root
        release_feeds.save(root / "config.json", {"show_map": {"en": 1234}})
        items = []
        for sid, year, description in (("100000001", "2026", "Kurz erklärt"), ("100000002", "2027", "Morgen"), ("100000003", "2026", "")):
            items.append(f"<item><title>Office {sid}</title><guid>{sid}</guid><pubDate>Mon, 28 Dec {year} 09:00:00 GMT</pubDate>"
                         f'<enclosure url="https://example.test/episodes/{sid}/audio"/><description>{description}</description></item>')
        xml = "<rss><channel>" + "".join(items) + "</channel></rss>"
        now = datetime(2026, 12, 28, 12, tzinfo=timezone.utc)
        bundle = release_feeds.refresh({}, root, lambda _: xml, now)
        self.assertEqual(list(bundle["main"]), ["100000001"])
        self.assertEqual(list(bundle["notes"]["en"]), ["100000001"])
        for name in ("en_episodes.json", "show_notes/en.json"):
            (root / "data" / name).unlink()
        prev = {"inputs": {"main": {"fixed-slug": ["signature", "100000001", []]}}, "feed_inputs": bundle}
        with patch("tools.release_feeds.feed", side_effect=IOError("offline")) as offline:
            self.assertEqual(release_feeds.refresh(prev, root, offline, now), bundle)
        self.assertEqual(release_feeds.read(root / "data/episode_slugs.json")["100000001"], "fixed-slug")
