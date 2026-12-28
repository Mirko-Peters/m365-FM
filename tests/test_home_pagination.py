"""Offline regression tests for the hub's ordering and paginated JSON contract.

Only the pure helpers are loaded: no community API or build data is needed.
"""
import ast
import html
import re
import unittest
from datetime import date
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

ROOT = Path(__file__).resolve().parent.parent
TREE = ast.parse((ROOT / "site_home.py").read_text("utf-8"))
HELPERS = {"order_cards", "hub_version", "more_pages"}
NS = {"N_FIRST": 24}
exec(compile(ast.Module(body=[n for n in TREE.body if isinstance(n, ast.FunctionDef) and n.name in HELPERS], type_ignores=[]), "site_home.py", "exec"), NS)


class HubOrderingTest(unittest.TestCase):
    def test_batch_of_articles_does_not_hide_a_new_show(self):
        day = "2026-12-28"
        articles = [(day, "blog", str(i)) for i in range(40)]
        imports = [(day, "feed", str(i)) for i in range(40)]
        episode = (day, "podcast", '<a data-show="main">Folge</a>')
        video = (day, "video", "Video")
        cards = articles + imports + [episode, video]
        result = NS["order_cards"](cards)
        self.assertEqual(result[0:5:2], [articles[0], episode, video])
        self.assertCountEqual(result, cards)

    def test_new_posts_and_nearest_events_share_first_page(self):
        posts = [(f"2026-12-{n:02}", "blog", f"post-{n}") for n in range(1, 25)]
        events = [(f"2027-01-{n:02}", "event", f"event-{n}") for n in range(31, 0, -1)]
        result = NS["order_cards"](events + posts)
        self.assertEqual(result[:5], list(reversed(posts))[:5])
        self.assertEqual(result[5], events[-1])
        self.assertEqual(sum(c[1] == "event" for c in result[:24]), 4)
        self.assertEqual([c[0] for c in result if c[1] == "event"], sorted(c[0] for c in events))
        self.assertCountEqual(result, posts + events)

    def test_empty_or_single_content_type_keeps_every_card(self):
        self.assertEqual(NS["order_cards"]([]), [])
        events = [("2027-10-15", "event", "late"), ("2027-01-11", "event", "soon")]
        self.assertEqual(NS["order_cards"](events), list(reversed(events)))
        posts = [("2026-12-20", "blog", "old"), ("2026-12-21", "video", "new")]
        self.assertEqual(NS["order_cards"](posts), list(reversed(posts)))
        self.assertCountEqual(NS["order_cards"](posts + events), posts + events)


class HubJsonTest(unittest.TestCase):
    def test_pages_are_bounded_complete_and_link_to_html_fallback(self):
        cards = [f"<article>card {n}</article>" for n in range(4265)]
        for prefix in ("", "de/", "ja/"):
            version = NS["hub_version"](cards, "https://www.m365.fm", prefix)
            files = list(NS["more_pages"](cards, "https://www.m365.fm", prefix, version))
            self.assertEqual(files[0], (prefix + f"hub-{version}-more.json", {"version": version, "cards": cards}))
            pages = files[1:]
            self.assertEqual(pages[0][0], prefix + f"hub-{version}-2.json")
            self.assertEqual([c for _, p in pages for c in p["cards"]], cards)
            self.assertTrue(all(0 < len(p["cards"]) <= 24 for _, p in pages))
            self.assertTrue(all(p["version"] == version for _, p in pages))
            for i, (_, payload) in enumerate(pages[:-1]):
                self.assertEqual(payload["next"], "https://www.m365.fm/" + pages[i + 1][0])
                self.assertEqual(payload["href"], f"https://www.m365.fm/{prefix}page/{i + 3}/")
            self.assertIsNone(pages[-1][1]["next"])
            self.assertIsNone(pages[-1][1]["href"])

    def test_no_empty_json_page_at_boundary(self):
        self.assertEqual(list(NS["more_pages"]([], "https://www.m365.fm", "", "empty")), [])
        pages = list(NS["more_pages"](["card"] * 24, "https://www.m365.fm", "", "v1"))
        self.assertEqual(len(pages), 2)
        self.assertIsNone(pages[1][1]["next"])

    def test_build_changes_cannot_reuse_chunk_or_filter_paths(self):
        first = [f"initial {n}" for n in range(24)]
        old = first + ["24", "25", "26"]
        new = first + ["50", "24", "25", "26"]
        version = lambda cards: NS["hub_version"](cards, "https://www.m365.fm", "de/")
        old_version, new_version = version(old), version(new)
        self.assertNotEqual(old_version, new_version)
        self.assertEqual(old_version, version(old))
        changed_first = list(old); changed_first[0] = "changed first card"
        self.assertNotEqual(old_version, version(changed_first))
        old_paths = {path for path, _ in NS["more_pages"](old[24:], "https://www.m365.fm", "de/", old_version)}
        new_paths = {path for path, _ in NS["more_pages"](new[24:], "https://www.m365.fm", "de/", new_version)}
        self.assertFalse(old_paths & new_paths)

    def test_image_url_rewrite_is_part_of_snapshot_version(self):
        cards = ['<img src="https://source.example/image.jpg">']
        version = lambda destination: NS["hub_version"](cards, "https://www.m365.fm", "", rewrite=lambda text: text.replace("https://source.example/image.jpg", destination))
        self.assertNotEqual(version("https://img.m365.fm/old.webp"), version("https://img.m365.fm/new.webp"))

    def test_rendered_hub_and_exports_keep_all_cards_and_small_initial_page(self):
        class BuildDate(date):
            @classmethod
            def today(cls):
                return cls(2026, 12, 21)

        exports = {
            "posts": [dict(published=1797800000 + n, title=f"Post {n}", name="Creator", handle="creator", slug=f"post-{n}", lang="de") for n in range(48)],
            "events": [dict(start=f"2027-01-{n:02}", title=f"Event {n}", handle=f"event-{n}") for n in range(31, 0, -1)],
            "eps": [], "cv": [], "lib": [], "feed": [],
        }
        env = dict(NS, date=BuildDate, esc=html.escape, _load=lambda api: exports,
                   EN=SimpleNamespace(ename=lambda entity, lang: entity["name"]), ENTS={},
                   T=lambda lang, en, de: de if lang == "de" else en,
                   pfx=lambda lang: "" if lang == "en" else "/" + lang)
        for node in TREE.body:
            if isinstance(node, ast.Assign) and isinstance(node.targets[0], ast.Name) and node.targets[0].id in {"CSS", "JS", "MORE", "PAGES", "FB_N", "BLOG_MAX_OWN", "EN_WORD"}:
                env[node.targets[0].id] = ast.literal_eval(node.value)
        funcs = [n for n in TREE.body if isinstance(n, ast.FunctionDef) and n.name in {"pick", "_fb", "hub"}]
        exec(compile(ast.Module(body=funcs, type_ignores=[]), "site_home.py", "exec"), env)
        with patch.dict("sys.modules", {"site_library": SimpleNamespace(), "site_feed": SimpleNamespace(public_items=lambda rows: rows), "site_updates": SimpleNamespace(ALL=[]), "site_r2": SimpleNamespace(rewrite=lambda text: text)}):
            rendered = env["hub"](None, "de", "https://www.m365.fm", "unused", [], lambda item: "")
        version = env["PAGES"]["de"]["version"]
        self.assertIn(f'data-next="https://www.m365.fm/de/hub-{version}-2.json"', rendered)
        self.assertIn(f'data-more="https://www.m365.fm/de/hub-{version}-more.json"', rendered)
        self.assertIn('data-home="https://www.m365.fm/de/"', rendered)
        self.assertIn(f'data-version="{version}"', rendered)
        self.assertIn('href="https://www.m365.fm/de/page/2/" rel=next', rendered)
        initial = re.findall(r'<div class="hub-card" data-k="([^"]+)"', rendered)
        self.assertEqual(len(initial), 24)
        self.assertEqual(initial.count("event"), 4)
        self.assertEqual(len(env["MORE"]["de"]), 55)
        pages = list(env["more_pages"](env["MORE"]["de"], "https://www.m365.fm", "de/", version))
        self.assertEqual([len(p["cards"]) for _, p in pages], [55, 24, 24, 7])

        # A translation bucket can iterate alphabetically. Equal editorial
        # dates must still put the last created post on page one.
        posts = [dict(p, published=1797800000, created=1797800000 + i) for i, p in enumerate(exports["posts"])]
        fresh = dict(posts[0], title="New guide", slug="guide", created=1797900000)
        exports["posts"] = posts + [fresh]
        exports["feed"] = [dict(published=1797800000, id=i, name="Show", handle="m365fm", type="o", title=f"Episode {i}",
                                url=f"https://www.spreaker.com/episode/test--{i}") for i in [31, 32, 33]]
        feed = SimpleNamespace(public_items=lambda a: a, plat_of=lambda a: "Spreaker",
                               path_of=lambda a: f'community/feed/{a["id"]}/')
        with patch.dict("sys.modules", {"site_feed": feed, "site_library": SimpleNamespace(), "site_updates": SimpleNamespace(ALL=[])}):
            page = env["hub"](None, "de", "https://www.m365.fm", "unused", [], lambda item: "",
                              episode_langs={"31": "de", "32": "en"})
        self.assertIn("New guide", page)
        self.assertLess(page.index("New guide"), page.index("Post 47"))
        self.assertIn("Episode 31", page)
        self.assertNotIn("Episode 32", page)
        self.assertNotIn("Episode 33", page)


if __name__ == "__main__":
    unittest.main()
