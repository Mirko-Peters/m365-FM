"""Regressions for native home search, progressive enhancement, and post media."""
import html
import json
from pathlib import Path
import re
import tempfile
import unittest
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

import site_assets as assets
from site_i18n import ALL_COMM_LANGS, pfx
import site_portal as portal
import site_search as search
import site_post_media as media

BASE = "https://www.m365.fm"
CDN = "https://img.m365.fm/"
PHOTO = CDN + "i/illustration.webp"
POST = dict(handle="mirko-p", lang="de", slug="probe", published=1720000000, title="Titel")


class PostPictures(unittest.TestCase):
    def test_only_the_post_owns_the_picture(self):
        with patch.object(media.IG, "get", return_value=[{"u": PHOTO}]) as live:
            self.assertEqual(media.post_image(dict(POST, html="<p>Text</p>", cover=CDN + "i/b.jpg")), PHOTO)
            live.assert_called_once_with("blog", "probe", "de")
        with patch.object(media.IG, "get", return_value=None):
            data = dict(POST, html=f'<figure><img src="{PHOTO}"></figure>')
            self.assertEqual(media.post_image(data), PHOTO)
            self.assertEqual(media.post_image(dict(data, thumb=CDN + "i/header.jpg")), CDN + "i/header.jpg")
        self.assertEqual(media.source_image({"images": [{"url": PHOTO}]}), PHOTO)
        self.assertEqual(media.post_image(dict(POST, published=None)), "")
        self.assertEqual(media.post_image(dict(POST, tr_of="original", tr_index=False)), "")
        self.assertEqual(media.thumbnail(""), "")

    def test_images_are_mirrored_and_do_not_pick_an_icon_or_tracking_pixel(self):
        original = "https://pictures.example/x.jpg?a=1&b=2"
        bad = ["https://tracking.example/x", "javascript:alert(1)", CDN + "listen/listen-banner.webp",
               CDN + "avatar/123.png", CDN + "ui/portal/guide-row.svg", CDN + "i/dead.webp", CDN + "i/icon.png"]
        with patch.dict(media.R2.MAP, {original: PHOTO}), patch.object(media.R2, "DEAD", {bad[-2]}), \
                patch.object(media.R2, "_dims", return_value={bad[-1]: [36, 36]}):
            for src in bad:
                self.assertEqual(media.public_image(src), "")
            article = ('<img src="https://img.m365.fm/i/px.jpg" height="1">'
                       + "".join(f'<img src="{s}">' for s in bad)
                       + f"<img data-src='never' alt='Title' src='{html.escape(original)}'>")
            self.assertEqual(media.article_image(article), PHOTO)
            self.assertEqual(media.source_image({"thumb": original}), PHOTO)
            self.assertEqual(media.episode_image({"url": original}), PHOTO)
        card = media.thumbnail(PHOTO)
        self.assertIn('alt=""', card)
        self.assertIn('loading="lazy"', card)

    def test_index_picks_the_visible_article_image_or_its_exact_metadata(self):
        url = BASE + "/de/community/u/mirko-p/blog/probe/"
        source = CDN + "og/community/u/mirko-p/blog/probe.png"
        def indexed(cover, body):
            h = (f'<html lang="de"><head><title>Probe</title><meta property="og:image" content="{cover}"></head>'
                 f'<img src="{CDN}i/unrelated.jpg"><article class="wk-body">{body}</article></html>')
            return search.extract(url, h, "de", "blog")["image"]
        self.assertEqual(indexed(source, f'<img src="{PHOTO}">'), PHOTO)
        self.assertEqual(indexed(source, "<p>Text</p>"), source)
        self.assertEqual(indexed(source.replace("/og/", "/release-share/"), ""), source.replace("/og/", "/release-share/"))
        self.assertEqual(indexed(CDN + "og/other-post.png", ""), "")
        self.assertEqual(indexed(BASE + "/assets/og-default.png", ""), "")
        self.assertEqual(indexed(CDN + "og/index.png", '<img src="https://tracking.example/ad">'), "")
        with patch.dict("os.environ", {"OG_BASE": CDN + "og"}):
            self.assertEqual(media.post_image(dict(POST, tr_of="original", tr_index=True)), source)


class LocalizedSearch(unittest.TestCase):
    def test_topic_links_remain_crawlable_without_results_or_js(self):
        with patch.object(portal, "topic_links", return_value='<a href="/de/entity/teams/">Teams</a>'):
            section = portal.topic_section(BASE, "de")
            self.assertIn('href="/de/entity/teams/"', section)
            self.assertNotIn("nofollow", section)
            self.assertIn(portal.UI["de"]["sec_topics"], section)
        with patch.object(portal, "topic_links", return_value=""):
            self.assertEqual(portal.topic_section(BASE, "de"), "")

    def test_all_languages_have_native_filters_and_crawlable_suggestions(self):
        names = {lang: lang.upper() for lang in ALL_COMM_LANGS}
        for lang in names:
            with self.subTest(lang=lang):
                home = portal.intro(BASE, lang, [dict(POST, lang=lang, topics=["azure"])], names)
                results = search.page_body(lang, "https://api-dub.m365.fm", BASE, names)
                self.assertEqual(re.findall(r'<select name="([^"]+)"', home), ["type", "entity", "lang", "year"])
                self.assertNotIn("<dialog", home)
                for page in [home, results]:
                    self.assertIn('data-search-list="top"', page)
                    self.assertIn('data-search-list="latest"', page)
                    for tag in re.findall(r'<div class="often".*?</div>', page):
                        self.assertNotIn("nofollow", tag)
                        self.assertNotIn("onclick", tag)
                        urls = re.findall(r'<a href="([^"]+)"', tag)
                        self.assertGreater(len(urls), 0)
                        for u in urls:
                            self.assertTrue(u.startswith(BASE + pfx(lang) + "/search/?q="))
                            self.assertIn(parse_qs(urlsplit(u).query)["q"][0], {row[0] for row in search.PUBLIC_TOPICS.values()})
                self.assertIn("/search/?q=Azure", home)

    def test_modules_are_localized_hashed_and_deployed_to_both_origins(self):
        saved, done = list(assets._DIRS), assets.written()
        self.addCleanup(assets._DONE.update, done)
        self.addCleanup(assets.setup, saved)
        with tempfile.TemporaryDirectory() as tmp:
            dirs = [Path(tmp) / origin for origin in ["docs", "r2out"]]
            assets.setup(dirs)
            search.write_finder_assets({l: l.upper() for l in ALL_COMM_LANGS})
            for lang in ALL_COMM_LANGS:
                name = assets.path("finder-" + lang + ".js")
                self.assertRegex(name, r"^/assets/finder-[a-z]{2}\.[a-f0-9]{10}\.js$")
                bodies = [(root / name[1:]).read_text() for root in dirs]
                self.assertEqual(bodies[0], bodies[1])
                self.assertNotIn("/*CONFIG*/", bodies[0])
                config = json.loads(re.search(r"const C = (.*);", bodies[0])[1])
                self.assertEqual(config["lang"], lang)
                self.assertIn("{n}", config["narrowed"])
                self.assertIn("{total}", config["narrowed"])
                self.assertIn("{n}", config["expand"])
                self.assertIn("function createSearchFilters", bodies[0])
                self.assertEqual(config["css"], assets.path("finder.css"))
                self.assertNotIn("showModal", bodies[0])
