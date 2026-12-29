"""A change to a company must keep unrelated directory pages intact."""
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import site_publish as pub
with patch("site_fetch.fetch", return_value=None):
    import site_directory as directory

BASE = "https://www.m365.fm"
FIRM = dict(type="company", name="Lernwerk", url=BASE+"/community/c/lernwerk/",
            country="DE", city="Köln", topics=["teams"], programs=[], headline="Schulungen")
EXPERT = dict(type="expert", name="Alex", url=BASE+"/community/u/alex/",
              country="Germany", city="Leipzig", topics=["azure", "fabric"], programs=[])
OTHER = dict(type="company", name="London", url=BASE+"/community/c/london/",
             country="UK", city="London", topics=["teams"], programs=[])


class DirectoryRelease(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.root = Path(work.name)

    def render(self, items, previous=None, intros=None):
        ed = pub.Edition(self.root/"snapshot.gz", previous)
        ed.start("directory")
        pages = {}

        def page(lang, title, description, url, body, alternates=None, ld=None, **options):
            return json.dumps([lang, title, description, url, body, alternates, ld, options],
                              ensure_ascii=False, sort_keys=True)

        def write(rel, html):
            pages[rel] = html
            p = self.root/rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(html, encoding="utf-8")

        cfg = dict(BASE=BASE, edition=ed, write=ed.track(write), page=page, TODAY="2026-12-28",
                   header=lambda *_: "", footer=lambda *_: "", footer_en=lambda: "",
                   LANGS=["de", "en"], intros=intros or {}, sitemap=[])
        with patch.object(directory, "fetch_directory", return_value=items):
            directory.build(cfg)
        ed.collect([self.root])
        return ed, pages

    def test_country_and_breadcrumb_are_independent_of_first_profile(self):
        _, pages = self.render([FIRM, EXPERT])
        _, reordered = self.render([EXPERT, FIRM])
        for path, place in [("directory/de/topic/azure/index.html", "Germany"),
                            ("de/directory/de/topic/azure/index.html", "Deutschland")]:
            self.assertIn(place, pages[path])
            self.assertEqual(pages[path], reordered[path])
        self.assertEqual(directory._country_slug("United Kingdom"), "gb")
        self.assertEqual(directory._country_slug("USA"), "us")

    def test_only_affected_groups_render_and_unrelated_edition_keeps_inventory(self):
        items = [FIRM, EXPERT, OTHER]
        old, before = self.render(items)
        # A blog-only pass never enters directory.build.
        intermediate = pub.Edition(self.root/"blog.gz", old.state)
        intermediate.collect([self.root])
        self.assertEqual(intermediate.state["directory_pages"], old.state["directory_pages"])
        unchanged, pages = self.render(items, intermediate.state)
        self.assertTrue(pages)
        self.assertTrue(all(k.endswith("directory/index.html") for k in pages))
        self.assertFalse(unchanged.dropped or unchanged.new)
        updated = [dict(FIRM, headline="Workshops"), EXPERT, OTHER]
        obj, patch_pages = self.render(updated, unchanged.state)
        self.assertIn("directory/de/topic/teams/index.html", patch_pages)
        self.assertIn("de/directory/de/koln/index.html", patch_pages)
        self.assertNotIn("directory/de/topic/azure/index.html", patch_pages)
        self.assertNotIn("directory/de/leipzig/index.html", patch_pages)
        self.assertNotIn("directory/gb/index.html", patch_pages)
        self.assertFalse(obj.dropped)
        _, rebuilt = self.render(updated)
        self.assertEqual({**before, **patch_pages}, rebuilt)

    def test_removal_retires_all_languages_and_updates_nearby_cities(self):
        old, before = self.render([FIRM, EXPERT, OTHER])
        new, partial = self.render([EXPERT], old.state)
        self.assertIn("directory/de/leipzig/index.html", partial)
        self.assertIn("de/directory/de/koln/index.html", new.dropped)
        self.assertIn("directory/gb/index.html", new.dropped)
        self.assertIn("de/directory/gb/topic/teams/index.html", new.dropped)
        self.assertNotIn("directory/de/topic/azure/index.html", new.dropped)
        _, rebuilt = self.render([EXPERT])
        self.assertEqual({k:v for k,v in {**before, **partial}.items() if k not in new.dropped}, rebuilt)

    def test_topic_names_parent_text_and_missing_language_invalidate_page(self):
        old, _ = self.render([EXPERT, OTHER])
        key = "de/directory/de/topic/azure/index.html"
        old.state["outputs"].pop(key)
        new, pages = self.render([EXPERT, OTHER], old.state)
        self.assertIn(key, pages)
        self.assertIn("directory/de/topic/azure/index.html", pages)
        self.assertNotIn("directory/de/topic/fabric/index.html", pages)
        with patch.dict(directory.ENTS, {"azure":{"name":"Azure Test"}}):
            _, renamed = self.render([EXPERT, OTHER], new.state)
            # Topic names can also appear in the facts on sibling pages.
            self.assertIn("Azure Test", renamed["directory/de/topic/fabric/index.html"])
            self.assertNotIn("directory/gb/index.html", renamed)
        _, edited = self.render([EXPERT, OTHER], new.state,
                                {"country:de":{"eligible":True, "intro":"Fresh introduction"}})
        self.assertIn(key, edited)
        self.assertNotIn("directory/gb/index.html", edited)

    def test_old_baseline_without_page_fingerprints_is_upgraded(self):
        old, before = self.render([FIRM, EXPERT])
        del old.state["directory_pages"]
        for value in old.state["outputs"].values():
            value[0] = "directory"
        new, pages = self.render([FIRM, EXPERT], old.state)
        self.assertEqual(pages, before)
        self.assertFalse(new.dropped)
        self.assertTrue(new.state["directory_pages"])


if __name__ == "__main__":
    unittest.main()
