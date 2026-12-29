"""Browser checks use generated locale assets and intercept every request locally."""
import os
from pathlib import Path
import tempfile
import unittest
from urllib.parse import parse_qs, urlsplit

import site_assets as assets
import site_design
import site_portal as portal
import site_search as search

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sync_playwright = None


BASE = "https://www.m365.fm"
API = "https://api-dub.m365.fm"


@unittest.skipIf(sync_playwright is None, "Playwright not installed")
class InlineSearchBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        cls.addClassCleanup(cls.pw.stop)
        try:
            path = os.environ.get("PW_CHROMIUM")
            cls.browser = cls.pw.chromium.launch(**({"executable_path": path} if path else {}))
        except Exception as exc:
            if "Executable doesn't exist" in str(exc):
                raise unittest.SkipTest("Chromium not installed")
            raise
        cls.addClassCleanup(cls.browser.close)
        cls.folder = tempfile.TemporaryDirectory()
        cls.addClassCleanup(cls.folder.cleanup)
        cls.root = Path(cls.folder.name)
        cls.addClassCleanup(assets._DONE.update, assets.written())
        cls.addClassCleanup(assets.setup, list(assets._DIRS))
        assets.setup([cls.root])
        cls.names = {"en": "English", "de": "Deutsch", "ar": "العربية"}
        search.write_finder_assets(cls.names)
        cls.page_js = assets.path("page.js")
        cls.css = assets.path("portal.css")

    def navigate(self, path="/de/", width=1200, js=True, status=200):
        context = self.browser.new_context(viewport={"width": width, "height": 830}, java_script_enabled=js)
        self.addCleanup(context.close)
        pg = context.new_page()
        pg.set_default_timeout(5000)
        self.requests = []
        self.errors = []
        pg.on("pageerror", lambda exc: self.errors.append(str(exc)))
        lang = "ar" if path.startswith("/ar/") else "de"
        home = BASE + "/" + lang + "/"
        header = '<header class="sh">' + site_design._search_link(home) + '</header>'
        script = f'<script defer src="{self.page_js}" data-finder="{assets.path("finder-" + lang + ".js")}" data-api="{API}"></script>'

        def handle(route):
            req = route.request
            url = urlsplit(req.url)
            if url.path.startswith("/assets/") and url.path.endswith((".css", ".js")):
                asset = self.root / "assets" / Path(url.path).name
                return route.fulfill(path=asset, content_type="text/css" if asset.suffix == ".css" else "application/javascript")
            if url.path == "/api/search":
                params = parse_qs(url.query)
                self.requests.append((params, req.headers))
                if status != 200:
                    return route.fulfill(status=status, json={"error": "offline"})
                hit = dict(title="Copilot & Teams", type="blog", lang="de", date="2026-12-01",
                           image="https://img.m365.fm/i/cover.webp", url=BASE + "/de/article/")
                items = [hit, dict(hit, title="Bad", url="javascript:alert(1)")] if params.get("q") != ["leer"] else []
                return route.fulfill(json={"total": int(bool(items)), "results": items,
                    "facets": {"type": {"blog": 1}, "entity": {"teams": 1}, "lang": {"de": 1}, "year": {"2026": 1}}},
                    headers={"access-control-allow-origin": BASE})
            if req.is_navigation_request():
                if url.path == "/" + lang + "/":
                    body = '<main class="portal">' + portal.intro(BASE, lang, [], self.names) + '</main>'
                elif url.path.endswith("/search/"):
                    body = '<main><input id="srch-q"></main>'
                else:
                    body = '<main><h1>Article</h1><input id="other"></main>'
                direction = "rtl" if lang == "ar" else "ltr"
                html = (f'<!doctype html><html lang="{lang}" dir="{direction}"><head><meta charset="utf-8">'
                        f'<link rel="stylesheet" href="{self.css}"></head><body>{header}{body}{script}</body></html>')
                return route.fulfill(content_type="text/html; charset=utf-8", body=html)
            return route.fulfill(status=404, body="")

        pg.route("**/*", handle)
        pg.goto(BASE + path)
        return pg

    def test_native_fallback_has_a_localized_search_and_filter_deep_link(self):
        pg = self.navigate(js=False)
        pg.locator("#help-q").fill("Microsoft Teams")
        pg.select_option("select[name=type]", "blog")
        pg.locator(".help-input button").click()
        pg.wait_for_url("**/de/search/?**")
        self.assertEqual(parse_qs(urlsplit(pg.url).query), {"q": ["Microsoft Teams"], "type": ["blog"]})

    def test_home_inline_results_filters_keyboard_and_privacy(self):
        pg = self.navigate(width=390)
        pg.locator(".srch-l").click()
        self.assertTrue(pg.locator("#help-q").evaluate("n => n === document.activeElement"))
        pg.locator("#help-q").fill("Copilot")
        pg.wait_for_selector(".find-hit")
        self.assertEqual(pg.locator(".find-hit").count(), 1)
        self.assertEqual(pg.locator("dialog").count(), 0)
        self.assertEqual(pg.locator(".find-output").evaluate("n=>getComputedStyle(n).position"), "static")
        self.assertGreaterEqual(pg.locator(".solutions").bounding_box()["y"], pg.locator(".find-output").bounding_box()["y"])
        self.assertIn("Artikel (1)", pg.locator("select[name=type]").text_content())
        self.assertEqual(pg.locator(".result-pic").count(), 0, "missing media removed")
        for key, value in [("type", "blog"), ("entity", "teams"), ("lang", "de"), ("year", "2026")]:
            pg.select_option(f"select[name={key}]", value)
            pg.wait_for_selector(".find-hit")
        pg.locator("#help-q").press("ArrowDown")
        self.assertTrue(pg.locator(".find-hit").evaluate("n => n === document.activeElement"))
        for params, headers in self.requests:
            self.assertNotIn("c", params)
            self.assertEqual(params["faceted"], ["1"])
            self.assertNotIn("cookie", headers)
            self.assertNotIn("referer", headers)
        pg.locator(".find-all").click()
        pg.wait_for_url("**/de/search/?**")
        self.assertEqual(parse_qs(urlsplit(pg.url).query), dict(q=["Copilot"], type=["blog"], lang=["de"], entity=["teams"], year=["2026"]))
        pg.locator(".srch-l").click()
        self.assertTrue(pg.locator("#srch-q").evaluate("n => n === document.activeElement"))
        self.assertEqual(self.errors, [])

    def test_only_a_confirmed_preview_hit_counts_once(self):
        pg = self.navigate()
        pg.locator("#help-q").fill("Copilot")
        hit = pg.locator(".find-hit")
        hit.wait_for()
        self.assertTrue(all("c" not in p for p, h in self.requests))
        hit.evaluate("a => a.addEventListener('click', e => e.preventDefault())")
        with pg.expect_response(lambda r: "/api/search?" in r.url and "c=1" in r.url):
            hit.click()
        hit.click()
        self.assertEqual(len([p for p, h in self.requests if "c" in p]), 1)
        params, headers = self.requests[-1]
        self.assertEqual(params["q"], ["Copilot"])
        self.assertNotIn("referer", headers)
        self.assertNotIn("cookie", headers)

    def test_article_search_is_in_flow_without_private_parameters(self):
        pg = self.navigate("/ar/article/?token=private#section", 320)
        pg.locator("#other").fill("/")
        self.assertFalse(pg.locator(".find-strip").is_visible())
        pg.locator("body").click(position={"x": 1, "y": 2})
        pg.keyboard.press("/")
        pg.wait_for_selector(".find-strip input")
        self.assertEqual(pg.locator("dialog").count(), 0)
        pg.locator(".find-strip input").fill("leer")
        pg.locator(".find-meta h2", has_text=search.ui("ar")[4]).wait_for()
        self.assertEqual(pg.locator(".find-strip").evaluate("n=>getComputedStyle(n).position"), "static")
        self.assertNotIn("token", self.requests[0][0])
        pg.locator(".find-strip input").press("Escape")
        self.assertFalse(pg.locator(".find-output").is_visible())
        self.assertTrue(pg.locator(".srch-l").evaluate("n => n === document.activeElement"))
        self.assertEqual(self.errors, [])

    def test_filter_reset_and_retry_keep_native_action_available(self):
        pg = self.navigate(status=503)
        pg.select_option("select[name=entity]", "teams")
        pg.locator("#help-q").fill("Copilot")
        pg.wait_for_selector(".find-retry")
        pg.locator(".find-reset").click()
        pg.wait_for_selector(".find-retry")
        self.assertEqual(pg.locator("select[name=entity]").input_value(), "")
        pg.locator(".help-input button").click()
        pg.wait_for_url("**/de/search/?**")
        self.assertEqual(parse_qs(urlsplit(pg.url).query), {"q": ["Copilot"]})
        self.assertEqual(self.errors, [])
