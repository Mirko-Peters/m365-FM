from html import escape, unescape
from datetime import date
import json
from pathlib import Path
import re
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch
from urllib.parse import urlsplit

import site_ads
import site_guides as guides
from site_i18n import ALL_COMM_LANGS
import site_portal as portal
from site_titles import ARTICLE_METADATA, Titles


BASE = "https://www.m365.fm"
SLUG = portal.SOLUTIONS[0][1]
POST = dict(handle="mirko-p", title="Original headline", slug=SLUG, lang="de", tr_of="en", tr_index=True)


class PortalTest(unittest.TestCase):
    def test_quote_topics_require_a_published_entity_on_both_pages(self):
        import site_quotes
        quote = dict(person="mirko-peters", lang="en", text="A public quotation.", about=["teams", "retired"], id="a")
        rows = [quote, dict(quote, id="b", about=["retired"])]
        ents = {"teams": {}, "mirko-peters": {"name": "Mirko Peters"}}
        with patch.object(site_quotes, "for_episode", return_value=rows), patch.object(site_quotes, "for_person", return_value=rows):
            body, episode = site_quotes.episode_block("123", "en", BASE, ents)
            person = site_quotes.ld(BASE, "mirko-peters", "en", lambda q: (BASE + "/show/episodes/title/", "Title"), ents)
        self.assertIn(quote["text"], body)
        for nodes in (person, episode):
            self.assertEqual(nodes[0]["about"], [{"@id": BASE + "/entity/teams/#entity"}])
            self.assertNotIn("about", nodes[1])
            self.assertEqual(nodes[1]["text"], quote["text"])
        self.assertEqual(person[0]["isPartOf"]["@id"], BASE + "/show/episodes/title/#episode")

    def test_a_review_only_changes_the_date_of_the_selected_language(self):
        import site_blog
        de = dict(POST, published=1609459200, updated=1609459200)
        en = dict(de, lang="en", tr_of=None)
        guide = guides.ANSWERS[SLUG]
        with patch.dict(guide["de"], reviewed="2026-03-15"), patch.dict(guide["en"], reviewed="2025-02-01"):
            self.assertEqual(site_blog.modified(de), "2026-03-15")
            self.assertEqual(site_blog.modified(en), "2025-02-01")
            self.assertEqual(site_blog.modified(dict(en, published=1798416000)), "2026-12-28")
            rows = guides.export(BASE, [de, en], lambda _: True)["guides"]
            self.assertEqual([(r["lang"], r["reviewed"]) for r in rows], [("de", "2026-03-15"), ("en", "2025-02-01")])
            body, _ = guides.render(de, "", "", "", lambda _: None)
            self.assertIn('datetime="2026-03-15">15.03.2026', body)

    def test_citation_feed_only_contains_public_answers_and_matches_visible_copy(self):
        english = dict(POST, lang="en", tr_of=None)
        other = dict(POST, handle="other")
        posts = list(guides.enrich([english, POST, other, dict(POST, tr_index=False)]))
        current = guides.export(BASE, posts, lambda url: "/de/" in url)
        self.assertEqual(current["count"], 1)
        row, = current["guides"]
        self.assertEqual(row["url"], f"{BASE}/de/community/u/mirko-p/blog/{SLUG}/")
        self.assertEqual(row["title"], posts[1]["title"])
        rendered, _ = guides.render(posts[1], "", "", "", lambda _: None)
        for value in (row["answer"], row["firstStep"], row["source"]["url"], row["source"]["title"], row["reviewed"]):
            self.assertIn(escape(value), rendered)
        self.assertEqual(guides.export(BASE, posts, lambda url: False)["guides"], [])
        self.assertEqual(guides.export(BASE, [], lambda url: True)["guides"], [])

    def test_related_links_preserve_topic_weight_language_order_and_author_identity(self):
        import site_topics as topics
        current = dict(POST, published=11, topics=["entra-id", "teams"])
        rows = [current, dict(current), dict(current, lang="en", slug="english"),
                dict(current, slug="tie-b"), dict(current, slug="tie-a"),
                dict(current, handle="other"), dict(current, slug="newest", published=12),
                dict(current, slug="none", topics=[]),
                dict(current, slug="only-teams", topics=["teams"], published=100),
                dict(current, slug="main", topics=["entra-id"], published=1)]
        index = topics.related_index(rows)
        related = topics.related(rows, current, index=index)
        self.assertEqual(related, [rows[n] for n in (6, 3, 4, 5, 9, 8)])
        self.assertEqual(topics.related(rows, current, k=2), related[:2])
        self.assertEqual(topics.related(rows, rows[7], index=index), [])

    def test_calendar_dates_follow_the_home_language_and_keep_the_same_iso_day(self):
        for lang, visible in (("de", "09.01.2027"), ("en", "Jan 9, 2027"), ("ja", "2027年1月9日")):
            self.assertEqual(portal.publication_date("2027-01-09", lang),
                             f'<time datetime="2027-01-09">{visible}</time>')
        self.assertEqual(portal.publication_date("<a>", "de"), "&lt;a&gt;")

    def test_translated_metadata_repairs_empty_fields_without_masking_editor_edits(self):
        for slug, versions in ARTICLE_METADATA.items():
            for lang, row in versions.items():
                self.assertIn(lang, ALL_COMM_LANGS)
                for key, text in row.items():
                    self.assertIn(key, {"title", "listing", "summary"})
                    self.assertGreater(len(text.strip()), 10)
                    self.assertLessEqual(len(text), 155 if key == "summary" else 85)
        p = dict(POST, slug="private-equity-rollups-business-central-to-fo", lang="ja", title=" ", summary="")
        fixed, = guides.enrich([p])
        self.assertIn("Business Central", fixed["title"])
        self.assertIn("連結決算", fixed["summary"])
        current = dict(p, title="新しいタイトル", summary="編集者による要約")
        author = dict(p, handle="other")
        self.assertEqual(list(guides.enrich([current, author])), [current, author])
        url = BASE + "/fr/community/u/mirko-p/blog/voicemail-in-teams-the-complete-guide-for-microsoft-teams-users-and-admins-1/"
        self.assertIn("Administrer", Titles().choose("fr", url, "Téléphonie", ""))

    def test_localized_share_cards_have_no_remote_dependencies(self):
        import generate_og
        for lang in ALL_COMM_LANGS:
            art = generate_og.card({"title": 'Text <script>oops</script>', "lang": lang, "portal": 1})
            self.assertIn("data:image/svg+xml;base64,", art)
            self.assertIn("data:font/woff2;base64,", art)
            self.assertIn("&lt;script&gt;", art)
            self.assertNotIn("<script>", art)
            self.assertNotIn("https://", art)
            self.assertEqual('dir="rtl"' in art, lang in {"ar", "he"})

    @patch.dict("sys.modules", site_learn=SimpleNamespace(esc=escape, ENTS={}, _fetch_json=None),
                site_podpage=SimpleNamespace(D=None, episode_index=None))
    def test_podcast_links_follow_the_localized_show_and_dub_urls(self):
        import site_home
        import site_podpage
        items = [dict(date="2026-12-01", url=f"{BASE}/show/episodes/{slug}/", slug=slug,
                      e={"title": slug}) for slug in ("english", "localized", "dub")]
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)
            (path / "podpage_i18n").mkdir()
            (path / "podpage_i18n/de.json").write_text(json.dumps({"localized": ["Titel"], "dub": ["Alt"]}))
            with patch.object(site_podpage, "D", path), patch.object(site_podpage, "episode_index", return_value={"items": items}), \
                    patch("i18n_overrides.apply_show", side_effect=lambda lang, x: x):
                actual = site_home.show_items(BASE, "de", {"dub": {"de": (BASE + "/de/neuer-ton/", "Ton")}})
                self.assertEqual([(u, t) for _, u, t in actual],
                                 [(BASE + "/de/show/episodes/localized/", "Titel"), (BASE + "/de/neuer-ton/", "Ton")])
                self.assertEqual(len(site_home.show_items(BASE, "en", {}, limit=2)), 2)

    @patch.dict("sys.modules", site_learn=SimpleNamespace(esc=escape, ENTS={}))
    def test_homepage_only_lists_available_live_recordings(self):
        import site_live
        with tempfile.TemporaryDirectory() as directory, patch.object(site_live, "D", Path(directory)):
            self.assertEqual(site_live.recordings("2026-12-28"), [])
            record = {"id": "VID-A", "title": "Teams Webinar", "published": "2026-12-28T01:00:00Z"}
            future = dict(record, id="B", published="2026-12-29")
            upcoming = dict(record, id="C", live_status="is_upcoming")
            (Path(directory) / "live.json").write_text(json.dumps({"streams": [record, future, upcoming, {}]}))
            result = site_live.recordings("2026-12-28")
            self.assertEqual([x["recording"] for x in result], ["vid-a-teams-webinar"])
            from sync_live import existing
            renamed = dict(existing([record])["VID-A"], title="Updated title")
            self.assertEqual(site_live.stream_slug(renamed), result[0]["recording"])
            self.assertEqual(site_live.stream_slug(record, {"VID-A": "../index.html"}), result[0]["recording"])
            self.assertEqual(site_live.recordings("2026-12-28", known={"VID-A": "vid-a-original"})[0]["recording"],
                             "vid-a-original")

    def test_native_search_and_available_solution_links_in_each_locale(self):
        for lang in ALL_COMM_LANGS:
            with self.subTest(lang=lang):
                page = portal.intro(BASE, lang, [dict(POST, lang="en")])
                self.assertIn(f'action="{BASE}{"" if lang == "en" else "/" + lang}/search/"', page)
                self.assertIn('name="q"', page)
                self.assertIn('type="submit"', page)
                self.assertEqual(page.count("<h1>"), 1)
                self.assertEqual(page.count('class="solve-'), 3)
                self.assertIn(f'{BASE}/community/u/mirko-p/blog/{SLUG}/', page)
                self.assertNotIn(portal.SOLUTIONS[1][1], page)
                self.assertEqual("hreflang=" in page, lang != "en")
                self.assertNotIn("undefined", page)
        self.assertIn(f"{BASE}/de/community/u/mirko-p/blog/{SLUG}/", portal.intro(BASE, "de", [POST]))

    def test_collection_contains_only_visible_article_targets(self):
        self.assertNotIn("mainEntity", portal.collection(BASE, "en", "Home", "Help", []))
        page = portal.collection(BASE, "de", "Start", "Hilfe", [POST])
        self.assertEqual(page["mainEntity"]["numberOfItems"], 1)
        link = page["mainEntity"]["itemListElement"][0]
        self.assertIn("AADSTS53003", link["name"])
        self.assertIn(f'href="{link["url"]}"', portal.intro(BASE, "de", [POST]))
        self.assertNotIn("search/", link["url"])

    def test_only_approved_existing_guides_and_available_languages(self):
        self.assertFalse(guides.hubs(BASE, []))
        self.assertFalse(guides.hubs(BASE, [dict(POST, tr_index=False)]))
        self.assertIn(("de", "entra-id"), guides.hubs(BASE, [POST]))
        other = dict(POST, handle="someone-else")
        self.assertIs(next(guides.enrich([other])), other)
        self.assertIsNone(guides.entry(dict(POST, lang="ja")))
        for slug, guide in guides.ANSWERS.items():
            self.assertIn(urlsplit(guide["source"]).hostname, ("learn.microsoft.com", "support.microsoft.com"))
            for lang in ("de", "en"):
                p, = guides.enrich([dict(POST, slug=slug, lang=lang)])
                self.assertEqual(p["title"], guide[lang]["title"])
                self.assertEqual(p["summary"], guide[lang]["answer"])
                self.assertGreaterEqual(len(guide[lang]["description"]), 100)
                self.assertLessEqual(len(guide[lang]["description"]), 160)
                self.assertEqual(p["_original_title"], POST["title"])
                self.assertEqual(p["topics"][0], guide["topic"])
                html, sources = guides.render(p, "<p>Body</p>", "", "", lambda key: BASE + "/entity/" + key + "/")
                self.assertIn(guide["source"], unescape(html))
                self.assertEqual(sources[0]["url"], guide["source"])
                self.assertIn(guide[lang]["step"], unescape(html))
                reviewed = date.fromisoformat(guide[lang]["reviewed"])
                self.assertIn(f'<time datetime="{reviewed.isoformat()}">', html)
                self.assertLess(html.index("guide-source"), html.index(guides.AD_BREAK))

    def test_follow_up_only_when_target_is_live_and_indexable_in_this_language(self):
        source = dict(POST, slug="microsoft-authenticator-sign-in-request-not-arriving-fixes", lang="de")
        dest = dict(POST, slug="microsoft-authenticator-new-phone-without-old-phone", lang="de",
                    tr_of="en", tr_index=True)
        for peers, visible in (([], False), ([dict(dest, lang="en")], False),
                               ([dict(dest, tr_index=False)], False), ([dest], True)):
            post = next(guides.enrich([source] + peers))
            html, _ = guides.render(post, "<p>Body</p>", "", "", lambda key: None)
            self.assertEqual("/de/community/u/mirko-p/blog/" + dest["slug"] + "/" in html, visible)

    def test_editorial_guide_packages_assemble_with_the_current_source(self):
        import site_content_blog as cb
        import translate_blog as tb
        selected = {"microsoft-authenticator-new-phone-without-old-phone", "onedrive-already-syncing-a-shortcut",
                    "teams-transcript-download-missing", "sharepoint-access-denied-after-account-recreated",
                    "copilot-word-summary-skips-sections", "entra-guest-change-email-reset-redemption"}
        posts = cb.tr_sources(slugs=selected)
        self.assertEqual({p["cp_slug"] for p in posts}, selected)
        translations = tb.load_lang("de", {p["slug"] for p in posts})
        for post in posts:
            data = guides.ANSWERS[post["cp_slug"]]
            translated = translations[post["slug"]]
            self.assertEqual(tb.source_of(post)[2], translated["h"])
            de = tb.assemble(post, translated, "de")
            en = post["title"], post["desc"], post["html"], post["faq"]
            for lang, (title, desc, html, faq) in (("en", en), ("de", de)):
                self.assertEqual(data[lang]["title"], title)
                self.assertEqual(data[lang]["description"], desc)
                self.assertLessEqual(len(desc), 160)
                self.assertIn("<table", html)
                self.assertIn("<th>", html)
                self.assertGreaterEqual(html.count("<h2>"), 3)
                self.assertRegex(html, r"https://(?:learn|support)\.microsoft\.com/")
                self.assertIn(("/de" if lang == "de" else "") + "/community/u/mirko-p/blog/", html)
                self.assertGreaterEqual(len(faq), 2)

    def test_heading_ids_are_preserved_unique_and_safe(self):
        html = '<h2 id="history">A &amp; B</h2><h2><em>C</em> &lt;D&gt;</h2><h2>Ende</h2>'
        toc, body = guides.outline(html, "de")
        self.assertIn('href="#history"', toc)
        self.assertIn('id="history"', body)
        self.assertIn("A &amp; B", toc)
        self.assertIn("&lt;D&gt;", toc)
        self.assertNotIn("<em>", toc)
        ids = re.findall(r'href="#([^"]+)"', toc)
        self.assertEqual(len(set(ids)), 3)
        for anchor in ids:
            self.assertEqual(body.count('id="' + anchor + '"'), 1)
        self.assertEqual(guides.outline("<h2>Only one</h2>", "en")[0], "")

    def test_ad_after_first_solution_and_source_even_with_old_cache(self):
        p, = guides.enrich([POST])
        article, _ = guides.render(p, "<p>" + "x" * 3200 + "</p>", "", "", lambda key: BASE + "/entity/" + key + "/")
        html = '<header></header><main class="wrap"><article class="wk-body" data-guide><h1>A</h1><p>By</p>' + article + "</article></main><footer></footer>"
        url = f"{BASE}/de/community/u/mirko-p/blog/{SLUG}/"
        for day in ("2027-01-22", "2027-01-23"):
            out = site_ads.inject(BASE, html, "de", url, today=day)
            markers = ['data-ad-slot="top"', "<h1>A", "Kurzantwort", "Erster Schritt", "guide-source",
                       'data-ad-slot="mid"', 'data-ad-slot="bottom"']
            self.assertEqual([out.index(x) for x in markers], sorted(out.index(x) for x in markers))
            self.assertEqual('data-house="m365con"' in out, day == "2027-01-22")
            self.assertEqual("data-after-con=" in out, day == "2027-01-22")
        short = html.replace(guides.AD_BREAK, "")
        self.assertNotIn('data-ad-slot="mid"', site_ads.inject(BASE, short, "de", url, today="2026-12-01"))

    def test_intro_does_not_split_lists(self):
        html = "<h2>First</h2><ul><li><p>" + "a" * 90 + "</p></li></ul>" + "<p>" + "b" * 60 + "</p>" + "z" * 300
        result = guides.break_after_intro(html)
        self.assertGreater(result.index(guides.AD_BREAK), result.index("</ul>"))

    def test_format_and_date_identify_search_listings_across_editions(self):
        registry = Titles()
        name = "Microsoft Entra ID and account management"
        video = registry.choose("en", BASE + "/live/a/", name, "")
        podcast = registry.choose("en", BASE + "/show/episodes/example/", name, "")
        self.assertIn("Video", video)
        self.assertNotEqual(podcast, video)
        titles = Titles(registry.items)
        self.assertEqual(video, titles.choose("en", BASE + "/live/a/", name, ""))
        for day in ("20270129", "20270205"):
            event = titles.choose("de", BASE + "/community/events/ppa-x-" + day + "/", name, "")
            self.assertLessEqual(len(event), 70)
            self.assertIn("2027", event)
        self.assertEqual(len({t for l, t in titles.items.values()}), 4)

    def test_three_similar_japanese_articles_keep_distinct_titles_when_rebuilt(self):
        prefix = BASE + "/ja/community/u/mirko-p/blog/overcoming-the-latency-wall-why-your-cloud-strategy-needs-the-edge"
        name = "レイテンシの壁を越える: クラウド戦略にエッジが必要な理由 – Mirko Peters | M365.FM"
        urls = [prefix + variant + "/" for variant in ("", "-1", "-2")]
        registry = Titles()
        titles = [registry.choose("ja", url, name, "") for url in urls]
        self.assertEqual(len(set(titles)), 3)
        next_build = Titles(registry.items)
        self.assertEqual(titles[1], next_build.choose("ja", urls[1], name, ""))
        self.assertIn("リアルタイム", titles[1])

    def test_repairing_one_old_duplicate_preserves_the_other_owners_title(self):
        name = "A guide to analytics for Teams"
        registry = Titles({"/a/": ["en", name], "/b/": ["en", name]})
        registry.choose("en", BASE + "/a/", "Teams reporting for meetings", "")
        self.assertIn("Podcast", registry.choose("en", BASE + "/show/episodes/teams/", name, ""))

    def test_dub_and_localized_show_keep_distinct_titles_after_partial_build(self):
        registry = Titles()
        name = "IoT Hub Message Routing vs. Event Grid | M365.FM"
        dub = BASE + "/de/iot-hub-message-routing-vs-event-grid/"
        show = BASE + "/de/show/episodes/iot-hub-message-routing/"
        registry.choose("de", dub, name, "")
        shown = registry.choose("de", show, name, "")
        self.assertIn("Podcast", shown)
        next_build = Titles(registry.items)
        self.assertEqual(shown, next_build.choose("de", show, name, ""))
        self.assertEqual(name, next_build.choose("de", dub, name, ""))
