"""SEO-Audit vom 29.12.2026: Massnahmen aus dem Bericht "SEO-Audit www.m365.fm".
Befund 1: duenne uebersetzte Folgenseiten (nur Titel + Teaser) -> noindex, nicht in Sitemap und hreflang (Notschalter THIN_TR_NOINDEX=0).
Befund 3: leere Community-Menuepunkte (Podcasts, Videos) nur zeigen, wenn die Sprache Eintraege hat; bei Ausfall der Quelle bleibt das Menue wie bisher.
Befund 4: JSON-LD (complete_ld mit einem Objekt, CollectionPage/ItemList auf Folgen- und Lernuebersichten).
Befund 5: Titel und Beschreibungen (Blog-Titel, Blog-Zentrale, Hardware)."""
import json
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import site_blog as BLG  # noqa: E402
import site_index_rule as IR  # noqa: E402
import site_learn as LRN  # noqa: E402
import site_podpage as PP  # noqa: E402


def words(n_chars, w="wort"):
    s = (w + " ") * (n_chars // (len(w) + 1) + 1)
    return s[:n_chars].rstrip() + "x" * (n_chars - len(s[:n_chars].rstrip()))


class CompleteLdTests(unittest.TestCase):
    """Befund 4: /show/ gab ein einzelnes Objekt (PodcastSeries) ab; die Schleife lief ueber dessen Schluessel."""

    @classmethod
    def setUpClass(cls):
        import generate_site as GS
        cls.GS = GS

    def test_single_object_is_one_node(self):
        node = {"@context": "https://schema.org", "@type": "PodcastSeries", "name": "X"}
        out = self.GS.complete_ld(node)
        self.assertEqual(out[0], node)
        self.assertTrue(all(isinstance(x, dict) for x in out), out)

    def test_list_and_empty_inputs(self):
        a, b = {"@type": "A"}, {"@type": "B"}
        self.assertEqual(self.GS.complete_ld([a, None, b]), [a, b])
        self.assertEqual(self.GS.complete_ld(None), [])
        self.assertEqual(self.GS.complete_ld([]), [])

    def test_org_reference_gets_full_node(self):
        out = self.GS.complete_ld({"@type": "Thing", "publisher": {"@id": f"{self.GS.BASE}/#org"}})
        self.assertIn(f"{self.GS.BASE}/#org", [x.get("@id") for x in out if isinstance(x, dict)])


class CommunityMenuTests(unittest.TestCase):
    """Befund 3: Community-Podcasts/-Videos nur im Menue, wenn es in der Sprache etwas gibt; Blog, Bibliothek, Gaeste bleiben immer."""

    @classmethod
    def setUpClass(cls):
        import generate_site as GS
        cls.GS = GS

    def setUp(self):
        self.GS._COMM_LANGS_WITH.clear()

    tearDown = setUp

    def test_shown_only_for_languages_with_items(self):
        eps = [{"lang": "en", "title": "A"}, {"lang": "de", "title": "B"}]
        with patch("site_podcast.fetch_eps", return_value=eps), patch("site_video.fetch_videos", return_value=[{"lang": "en", "title": "V"}]):
            self.assertTrue(self.GS.community_has("podcast", "de"))
            self.assertFalse(self.GS.community_has("podcast", "fr"))
            self.assertTrue(self.GS.community_has("video", "en"))
            self.assertFalse(self.GS.community_has("video", "de"))

    def test_other_entries_are_never_hidden(self):
        with patch("site_podcast.fetch_eps", return_value=[]), patch("site_video.fetch_videos", return_value=[]):
            for k in ("blog", "library", "guests"):
                self.assertTrue(self.GS.community_has(k, "ja"), k)

    def test_source_failure_keeps_menu(self):
        with patch("site_podcast.fetch_eps", side_effect=OSError("offline")), patch("site_video.fetch_videos", side_effect=ValueError("kaputt")):
            self.assertTrue(self.GS.community_has("podcast", "fr"))
            self.assertTrue(self.GS.community_has("video", "fr"))

    def test_empty_export_keeps_menu(self):
        """Ein leerer Export heisst meist: nicht abgerufen. Dann nie verstecken."""
        with patch("site_podcast.fetch_eps", return_value=[]), patch("site_video.fetch_videos", return_value=[]):
            self.assertTrue(self.GS.community_has("podcast", "de"))
            self.assertTrue(self.GS.community_has("video", "de"))

    def test_test_items_do_not_count(self):
        with patch("site_podcast.fetch_eps", return_value=[{"lang": "de", "title": "[Test] x"}, {"lang": "en", "title": "Echt"}]):
            self.assertFalse(self.GS.community_has("podcast", "de"))
            self.assertTrue(self.GS.community_has("podcast", "en"))


class ThinTranslatedEpisodeTests(unittest.TestCase):
    """Befund 1: uebersetzte Folgenseite nur mit Notizen oder 2500 Zeichen eigenem Text indexierbar."""

    def test_teaser_only_is_thin(self):
        self.assertFalse(PP.tr_indexable("", words(900)))
        self.assertFalse(PP.tr_indexable(None, words(300)))

    def test_translated_notes_make_it_indexable(self):
        self.assertTrue(PP.tr_indexable("<p>" + words(300) + "</p>", words(50)))

    def test_long_own_text_is_indexable(self):
        self.assertTrue(PP.tr_indexable("", words(IR.MIN_CHARS + 200)))

    def test_rollback_switch_restores_old_behavior(self):
        with patch.object(PP, "THIN_TR_NOINDEX", False):
            self.assertTrue(PP.tr_indexable("", words(10)))

    def test_index_sets_against_real_data(self):
        langs = ("de", "fr", "ja")
        PP.tr_index_sets.cache_clear()
        sets = PP.tr_index_sets(langs)
        self.assertEqual(set(sets), set(langs))
        for lg in langs:
            raw = json.loads((ROOT / "data" / "podpage_i18n" / f"{lg}.json").read_text("utf-8"))
            notes = json.loads((ROOT / "data" / "podpage_i18n" / f"notes_{lg}.json").read_text("utf-8"))
            self.assertTrue(sets[lg] <= set(raw), lg)
            self.assertLess(len(sets[lg]), len(raw), lg)   # die meisten Seiten sind duenn
            for slug in sets[lg]:
                title, teaser = raw[slug][0], raw[slug][1]
                self.assertTrue(PP.tr_indexable(notes.get(slug), teaser), (lg, slug))
            for slug in set(raw) - sets[lg]:
                self.assertFalse(PP.tr_indexable(notes.get(slug), raw[slug][1]), (lg, slug))
            self.assertTrue(set(notes) & set(raw) <= sets[lg] or all(not PP.plain(notes[s]) for s in set(notes) & set(raw) - sets[lg]), lg)

    def test_index_sets_switch_off_means_all(self):
        PP.tr_index_sets.cache_clear()
        try:
            with patch.object(PP, "THIN_TR_NOINDEX", False):
                s = PP.tr_index_sets(("de",))
                raw = json.loads((ROOT / "data" / "podpage_i18n" / "de.json").read_text("utf-8"))
                self.assertEqual(s["de"], set(raw))
        finally:
            PP.tr_index_sets.cache_clear()


class ListLdTests(unittest.TestCase):
    """Befund 4: CollectionPage mit ItemList auf /show/episodes/ und /learn/."""

    def test_episode_list_ld(self):
        ld = PP.list_ld("https://x.test/show/episodes/", "Alle", "Beschreibung", "en", ["https://x.test/a/", "https://x.test/b/"], 1385, "https://x.test/show/#series")
        self.assertEqual(len(ld), 1)
        n = ld[0]
        self.assertEqual((n["@type"], n["inLanguage"], n["isPartOf"]), ("CollectionPage", "en", {"@id": "https://x.test/show/#series"}))
        il = n["mainEntity"]
        self.assertEqual((il["@type"], il["numberOfItems"]), ("ItemList", 1385))
        self.assertEqual([i["position"] for i in il["itemListElement"]], [1, 2])
        self.assertEqual(il["itemListElement"][1]["url"], "https://x.test/b/")
        json.dumps(ld)

    def test_learn_hub_ld_reads_cards(self):
        body = '<a class="ln-card" href="https://x.test/learn/a/"><b>Eins &amp; Zwei</b><span>x</span></a><a class="ln-card" href="https://x.test/learn/b/"><b>Drei</b><span>y</span></a><p>Text</p>'
        n = LRN.hub_ld("https://x.test/learn/", "Lernen", "Beschreibung", "en", body)[0]
        items = n["mainEntity"]["itemListElement"]
        self.assertEqual([(i["name"], i["url"]) for i in items], [("Eins & Zwei", "https://x.test/learn/a/"), ("Drei", "https://x.test/learn/b/")])
        self.assertEqual(n["mainEntity"]["numberOfItems"], 2)


class TitleTests(unittest.TestCase):
    """Befund 5: Titel und Beschreibungen."""

    def test_post_title_adds_author_only_if_it_fits(self):
        self.assertEqual(BLG.post_title("Kurz", "Anna"), "Kurz – Anna | M365.FM")
        long_t = "Ein sehr langer Titel ueber Microsoft Copilot Studio und Agenten im Betrieb"
        self.assertEqual(BLG.post_title(long_t, "Mirko Peters"), long_t)
        for t in ("A" * 20, "B" * 31, "C" * 40):
            self.assertLessEqual(len(BLG.post_title(t, "Anna")), max(62, len(t)))

    def test_blog_hub_meta(self):
        for lg in ("en", "de"):
            t, d = BLG.hub_meta(lg, "Blog", "alt")
            self.assertGreater(len(t), 30)
            self.assertLessEqual(len(t), 62)
            self.assertTrue(t.endswith("| M365.FM"))
            self.assertTrue(110 <= len(d) <= 160, (lg, len(d)))
        self.assertEqual(BLG.hub_meta("fr", "Blog", "Intro"), ("Blog – M365.FM", "Intro"))

    def test_hardware_descriptions_fit(self):
        """/hardware/ hatte 76 Zeichen zu viel (Beschreibung wurde nach dem ersten Satz abgeschnitten): alle Beschreibungen jetzt hoechstens 160 Zeichen."""
        import re
        import site_hardware as HW
        found = 0
        for key in ("desc", "t_desc"):
            for lang, d in HW.T.items():
                v = d.get(key) if isinstance(d, dict) else None
                if v:
                    found += 1
                    self.assertLessEqual(len(v), 160, (lang, key, len(v)))
                    self.assertGreaterEqual(len(v), 110, (lang, key, len(v)))
        self.assertGreaterEqual(found, 4)


if __name__ == "__main__":
    unittest.main()
