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

    def navigate(self, path="/de/", width=1200, js=True, status=200, faceted=False):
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
                if faceted:
                    return route.fulfill(json=self.search_results(params, hit), headers={"access-control-allow-origin": BASE})
                items = [hit, dict(hit, title="Bad", url="javascript:alert(1)")] if params.get("q") != ["leer"] else []
                return route.fulfill(json={"total": int(bool(items)), "results": items,
                    "facets": {"type": {"blog": 1}, "entity": {"teams": 1}, "lang": {"de": 1}, "year": {"2026": 1}}},
                    headers={"access-control-allow-origin": BASE})
            if req.is_navigation_request():
                if url.path == "/" + lang + "/":
                    body = '<main class="portal">' + portal.intro(BASE, lang, [], self.names) + '</main>'
                elif url.path.endswith("/search/"):
                    body = '<main class="wrap">' + search.page_body(lang, API, BASE, self.names) + '</main>'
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

    @staticmethod
    def search_results(params, hit):
        keys = ("type", "lang", "entity", "year")
        # 6 articles (3 German, 3 English), plus 5 different types.
        rows = [("blog", "de" if n < 3 else "en", "teams" if n % 2 else "azure", str(2021 + n)) for n in range(6)]
        rows += [(k, "de", "teams", "2026") for k in ("episode", "page", "event", "entity", "glossary")]
        selected = {i: params[k][0] for i, k in enumerate(keys) if k in params}

        def subset(ignore=None):
            return [r for r in rows if all(r[i] == v for i, v in selected.items() if i != ignore)]

        facets = {}
        for i, k in enumerate(keys):
            vals = [r[i] for r in subset(i)]
            facets[k] = {v: vals.count(v) for v in set(vals)}
        items = [dict(hit, type=r[0], lang=r[1], title="Teams " + r[3],
                      summary="Teams " * 25 + "unvol") for r in subset()]
        return dict(total=len(items), unfilteredTotal=len(rows), facets=facets,
                    withoutFacet={keys[i]: len(subset(i)) for i in selected},
                    results=items[:int(params.get("size", ["20"])[0])])

    def test_sidebar_tracks_counts_focus_and_history_on_home_and_full_page(self):
        pg = self.navigate(faceted=True)
        pg.locator("#help-q").fill("Teams")
        pg.wait_for_selector(".find-hit")
        self.assertEqual(pg.locator(".find-hit").count(), 5)
        self.assertEqual(pg.locator(".find-meta h2").text_content(), "11 Treffer")
        self.assertFalse(pg.locator(".find-facets").is_visible())
        left, right = pg.locator(".filter-rail").bounding_box(), pg.locator(".find-hit").first.bounding_box()
        self.assertLess(left["x"] + left["width"], right["x"])
        self.assertEqual(pg.locator(".filter-group").count(), 4)
        blog = pg.locator(".filter-choice[data-k=type][data-v=blog]")
        self.assertEqual(blog.locator(".filter-number").text_content(), "6")
        blog.press("Enter")
        pg.wait_for_selector(".find-hit")
        self.assertTrue(blog.evaluate("n => n === document.activeElement"))
        self.assertEqual(blog.get_attribute("aria-pressed"), "true")
        self.assertEqual(pg.locator(".find-meta h2").text_content(), "6 von 11 Treffern")
        de = pg.locator(".filter-choice[data-k=lang][data-v=de]")
        self.assertEqual(de.locator(".filter-number").text_content(), "3")
        de.click()
        pg.wait_for_selector(".find-hit")
        self.assertEqual(pg.locator(".find-meta h2").text_content(), "3 von 11 Treffern")
        self.assertEqual(pg.locator(".filter-chip").count(), 2)
        self.assertIn("6 Treffer", pg.locator(".filter-chip[data-k=lang]").get_attribute("title"))
        self.assertTrue(all("c" not in p for p, _ in self.requests))
        pg.locator(".find-all").click()
        pg.wait_for_selector(".srch-items li")
        self.assertEqual(pg.locator(".srch-items li").count(), 3)
        self.assertEqual(pg.locator(".srch-c").text_content(), "3 von 11 Treffern")
        self.assertTrue(pg.locator(".srch-snippet").first.text_content().endswith("Teams…"))
        self.assertEqual(de.get_attribute("aria-pressed"), "true")
        pg.locator(".filter-chip[data-k=lang]").click()
        pg.wait_for_selector(".srch-items li:nth-child(6)")
        self.assertNotIn("lang=", pg.url)
        pg.go_back()
        pg.wait_for_selector(".filter-chip[data-k=lang]")
        self.assertEqual(pg.locator(".srch-items li").count(), 3)
        pg.locator(".find-reset").click()
        pg.wait_for_selector(".srch-items li:nth-child(11)")
        self.assertEqual(parse_qs(urlsplit(pg.url).query), {"q": ["Teams"]})
        self.assertEqual(pg.locator(".srch-c").text_content(), "11 Treffer")
        self.assertEqual(pg.locator(".filter-chip").count(), 0)
        self.assertEqual(len([p for p, _ in self.requests if "c" in p]), 1)
        self.assertEqual(self.errors, [])

    def test_long_topic_wraps_without_splitting_the_result_count(self):
        pg = self.navigate("/de/search/?q=Teams", width=761, faceted=True)
        choice = pg.locator(".filter-choice[data-k=entity]").first
        choice.wait_for()
        # A multi-line label beside a localized count on a narrow tablet.
        choice.locator("bdi").evaluate("n => n.textContent = 'Microsoft 365 Copilot für Unternehmen'")
        badge = choice.locator(".filter-number")
        badge.evaluate("n => n.textContent = '1.147'")
        self.assertEqual(badge.evaluate("""n => {
            const r = document.createRange();
            r.selectNodeContents(n);
            return r.getClientRects().length;
        }"""), 1)
        self.assertTrue(choice.evaluate("n => n.scrollWidth <= n.clientWidth"))

    def test_more_options_keeps_selection_visible_and_zero_results_recover_without_a_modal(self):
        pg = self.navigate("/de/search/?q=Teams", faceted=True)
        pg.wait_for_selector(".srch-items li")
        more = pg.locator(".filter-expand[aria-controls=srch-options-year]")
        item = pg.locator(".filter-choice[data-v='2021']")
        self.assertFalse(item.is_visible())
        more.click()
        item.click()
        pg.wait_for_selector(".srch-items li")
        more.click()
        self.assertTrue(item.is_visible())
        self.assertEqual(item.get_attribute("aria-pressed"), "true")
        pg.goto(BASE + "/de/search/?q=Teams&type=blog&lang=de&year=2026")
        pg.wait_for_selector(".filter-choice[data-v='2026'][aria-pressed=true]")
        self.assertEqual(pg.locator(".srch-c").text_content(), "0 von 11 Treffern")
        self.assertEqual(pg.locator(".filter-choice[data-v='2026'] .filter-number").text_content(), "0")
        pg.set_viewport_size({"width": 390, "height": 805})
        self.assertFalse(pg.locator(".filter-rail").is_visible())
        self.assertTrue(pg.locator(".find-facets").is_visible())
        self.assertEqual(pg.locator("select[name=year] option").first.text_content(), "Jahr (3)")
        pg.select_option("select[name=year]", "")
        pg.wait_for_selector(".srch-items li:nth-child(3)")
        self.assertEqual(pg.locator(".srch-c").text_content(), "3 von 11 Treffern")
        self.assertEqual(pg.locator("dialog").count(), 0)
        self.assertEqual(self.errors, [])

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
