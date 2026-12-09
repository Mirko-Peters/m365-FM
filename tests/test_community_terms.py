"""Community-Bedingungen (Nutzungsrecht an Beitraegen, ENTWURF zur anwaltlichen Pruefung) und Hinweise beim Veroeffentlichen und bei der
Kontoloeschung: sie sagen genau, was der Worker tut (worker/src/privacy.js). Lauf: python3 -m unittest tests.test_community_terms"""
import json
import sys
import unittest
from unittest import mock
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import site_legal as SL  # noqa: E402


class Terms(unittest.TestCase):
    def test_licence_clause_de_en(self):
        de, en = SL.terms_de(), SL.terms_en()
        for w in ("einfaches, zeitlich und räumlich unbeschränktes, unwiderrufliches und unentgeltliches Nutzungsrecht", "zu vervielfältigen", "zu veröffentlichen",
                  "zu übersetzen", "zu bearbeiten", "auch nach dem Löschen deines Kontos", "Urheberrecht selbst ist nach deutschem Recht nicht übertragbar",
                  "anonymisiert", "ehemaliges Mitglied", "Entwurf"):
            self.assertIn(w, de, w)
        for w in ("non-exclusive", "perpetual, irrevocable and royalty-free", "reproduce", "translate", "edit", "continues after you delete your account",
                  "copyright itself cannot be transferred", "anonymised", "former member", "draft"):
            self.assertIn(w, en, w)
        self.assertIn(SL.TERMS_VERSION, de)

    def test_pages_built_and_linked(self):
        gen = (ROOT / "generate_site.py").read_text("utf-8")
        self.assertIn('("nutzungsbedingungen", SL.terms_de, "de"', gen); self.assertIn('("terms", SL.terms_en, "en"', gen)
        self.assertIn('href="/nutzungsbedingungen/"', SL.privacy_de()); self.assertIn('href="/terms/"', SL.privacy_en())
        self.assertNotIn("samt aller Daten", SL.privacy_de(), "Beitraege bleiben anonym - die Datenschutzerklaerung darf nichts anderes sagen")
        self.assertNotIn("and all its data", SL.privacy_en())

    def test_delete_dialog_says_what_happens_in_every_language(self):
        d = json.loads((ROOT / "data" / "community_i18n.json").read_text("utf-8"))
        self.assertEqual(len(d), 15)
        for lang, words in (("de", ("Kommentare", "anonymisiert", "ohne deinen Namen", "bei M365.FM gespeichert", "Urheberrecht bleibt bei dir")),
                            ("en", ("comments", "anonymised", "without your name", "remain stored at M365.FM", "copyright stays with you"))):
            for w in words: self.assertIn(w, d[lang]["delete_account_d"], (lang, w))
        for lang, t in d.items():
            self.assertIn("M365.FM", t["delete_account_d"], lang)

    def test_texts_promise_only_what_the_worker_does(self):
        # Geloeschte Blogbeitraege bleiben gespeichert (blog.js deleteUserBlog: user_id=-id), oeffentlich gibt es aber keine Route ohne Profil:
        # die Texte duerfen weder "bleiben sichtbar" noch "M365.FM darf sie weiter zeigen" versprechen, nur dass sie anonymisiert gespeichert
        # bleiben (Gegenpruefung #527). Privatstellen blendet Bewertungen, Kommentare und Speaker-Eintraege nicht aus - die Bedingungen sagen das.
        d = json.loads((ROOT / "data" / "community_i18n.json").read_text("utf-8"))
        self.assertNotIn("visible", d["en"]["delete_account_d"]); self.assertNotIn("sichtbar", d["de"]["delete_account_d"])
        self.assertNotIn("keep showing", d["en"]["delete_account_d"]); self.assertNotIn("weiter zeigen", d["de"]["delete_account_d"])
        self.assertIn("remain stored at M365.FM, but anonymised", d["en"]["delete_account_d"])
        self.assertIn("bleiben bei M365.FM gespeichert, aber anonymisiert", d["de"]["delete_account_d"])
        de, en = SL.terms_de(), SL.terms_en()
        self.assertNotIn("Deine Beiträge erscheinen nicht mehr unter deinem Namen", de); self.assertNotIn("no longer appear under your name", en)
        self.assertIn("zeigen weiter deinen Anzeigenamen", de); self.assertIn("keep showing your display name", en)

    def test_publish_hint_in_blog_editor(self):
        js = (ROOT / "assets" / "blog.js").read_text("utf-8")
        self.assertIn("Nutzungsrecht an deinem Beitrag", js); self.assertIn("non-exclusive, perpetual and irrevocable licence", js)
        self.assertIn("Q.rights", js)
        self.assertIn('if (X.terms) f.appendChild(h("p", { class: "mut" }, [Q.rights', js)   # Hinweis nur, wenn die Bedingungen gelten
        en = json.loads((ROOT / "data" / "ui_js_en.json").read_text("utf-8"))["blog.Q"]
        self.assertIn("rights", en); self.assertIn("terms", en)

    def _page(self):
        import site_community_page as CPG
        body, _ = CPG.build("de", "Community", base="https://www.m365.fm", api="https://api-dub.m365.fm", cv=lambda n: "1",
                            header="", footer="", community_tags="")
        return body

    def test_terms_gated_by_terms_in_force(self):
        # Entscheidung Mirko 8.12.: Rechtstext bleibt aus, solange TERMS_IN_FORCE leer ist. Dann kein Hinweis im Blog-Editor (kein X.terms),
        # Seite und Verweise als Entwurf; erst mit Datum Hinweis an und "gueltig ab".
        with mock.patch.object(SL, "TERMS_IN_FORCE", ""):
            self.assertNotIn("terms:1", self._page())
            self.assertIn("Entwurf, noch nicht in Kraft", SL.terms_de()); self.assertIn("draft, not yet in force", SL.terms_en())
            self.assertIn('Community-Bedingungen</a> (Entwurf)', SL.privacy_de()); self.assertIn('community terms</a> (draft)', SL.privacy_en())
            self.assertNotIn("gültig ab", SL.terms_de()); self.assertNotIn("in force since", SL.terms_en())
        with mock.patch.object(SL, "TERMS_IN_FORCE", "1.1.2027"):
            self.assertIn('lang:"de",terms:1}', self._page())
            self.assertIn("gültig ab 1.1.2027", SL.terms_de()); self.assertIn("in force since 1.1.2027", SL.terms_en())
            self.assertNotIn("(Entwurf)", SL.privacy_de()); self.assertNotIn("(draft)", SL.privacy_en())
        self.assertEqual(SL.TERMS_IN_FORCE, "", "Rechtstext bleibt aus (Entscheidung Mirko 8.12.)")

    def test_delete_dialog_does_not_cite_terms_as_in_force(self):
        # Entscheidung Mirko 8.12.: die Seiten existieren, gelten aber nicht. Der Loeschdialog (auch confirm()) darf die Bedingungen in keiner
        # der 15 Sprachen als Grundlage nennen; der Link darunter traegt "(Entwurf)". Treten sie in Kraft, Text und Test bewusst anpassen.
        d = json.loads((ROOT / "data" / "community_i18n.json").read_text("utf-8"))
        cited = {"en": ("community terms", "may keep showing"), "de": ("Community-Bedingungen", "darf sie"), "es": ("condiciones de la comunidad", "puede seguir"),
                 "fr": ("conditions de la communauté", "peut continuer"), "it": ("condizioni della community", "può continuare"),
                 "pt": ("condições da comunidade", "pode continuar"), "nl": ("communityvoorwaarden", "mag ze"), "pl": ("warunkami społeczności", "może nadal"),
                 "id": ("ketentuan komunitas", "boleh terus"), "ru": ("условиям сообщества", "может и дальше"), "uk": ("умовами спільноти", "може й надалі"),
                 "ar": ("شروط المجتمع", "ويجوز"), "he": ("תנאי הקהילה", "רשאית"), "ja": ("コミュニティ規約", "引き続き表示できます"), "ko": ("커뮤니티 약관", "계속 게시할 수 있습니다")}
        self.assertEqual(set(cited), set(d))
        for lang, words in cited.items():
            for w in words: self.assertNotIn(w, d[lang]["delete_account_d"], (lang, w))

    def test_privacy_cites_terms_only_when_in_force(self):
        with mock.patch.object(SL, "TERMS_IN_FORCE", ""):
            de, en = SL.privacy_de(), SL.privacy_en()
            self.assertIn("bleiben anonymisiert gespeichert", de); self.assertIn("stay stored, anonymised", en)
            self.assertNotIn("nach den <a", de); self.assertNotIn("under the <a", en)
            self.assertIn('Community-Bedingungen</a> (Entwurf) sind noch nicht in Kraft.', de); self.assertIn('community terms</a> (draft) are not yet in force.', en)
        with mock.patch.object(SL, "TERMS_IN_FORCE", "1.1.2027"):
            de, en = SL.privacy_de(), SL.privacy_en()
            self.assertIn('nach den <a href="/nutzungsbedingungen/">Community-Bedingungen</a> anonymisiert erhalten', de)
            self.assertIn('anonymised under the <a href="/terms/">community terms</a>', en)
            self.assertNotIn("noch nicht in Kraft", de); self.assertNotIn("not yet in force", en)

    def test_delete_dialog_link_marked_draft(self):
        js = (ROOT / "assets" / "community.js").read_text("utf-8")
        self.assertIn('(C.terms ? "" : ((document.documentElement.lang || "en").slice(0, 2) === "de" ? " (Entwurf)" : " (draft)"))', js)
        gen = (ROOT / "generate_site.py").read_text("utf-8")
        self.assertIn('if SL.TERMS_IN_FORCE: cfg["terms"] = 1', gen)


if __name__ == "__main__":
    unittest.main()
