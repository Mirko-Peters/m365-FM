"""Weiterleitungen in einem Schritt (Wunsch Mirko 6.11.2026): die echte Tabelle show/redirects.json aus dem Datenstand
(site_podpage.redirect_table) enthaelt keine Ketten, und jede alte Adresse kommt ueber den Site-Worker (sitewrk/test/hops.test.mjs, echter
Worker-Code) und ueber seinen Python-Nachbau (site_links.py) in hoechstens einem Schritt an einem Ziel an, das selbst nicht weiterleitet."""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import site_links as SL   # noqa: E402
import site_podpage as PP   # noqa: E402
import site_legacy_blog as LBL   # noqa: E402
import site_sitemaps as SM   # noqa: E402
from site_titles import Titles   # noqa: E402

LG = ("de", "es", "fr", "it", "pt", "nl", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko")
INPUTS = PP.table_inputs()
BASE = "https://www.m365.fm"
VOICEMAIL = "voicemail-in-teams-the-complete-guide-for-microsoft-teams-users-and-admins"
POSTS = [{"handle": LBL.HANDLE, "lang": lang, "slug": slug, "tr_index": True, "tr_of": "en" if lang != "en" else ""}
         for lang in ("en", *LG) for pair in LBL.DUPLICATE_POSTS.items() for slug in pair]
CURRENT, BLOG_MAP = LBL.canonical_posts(POSTS)
EP_MAP = {"/de/show/episodes/test-original": "/de/test-deutsche-folge/"}
TABLE, CLASH, CHAINS, DROPPED = PP.redirect_table(*INPUTS, LG=LG, docs=Path(tempfile.mkdtemp()),
                                                blog_redirects=BLOG_MAP, episode_redirects=EP_MAP)


class CanonicalTest(unittest.TestCase):
    def test_short_listing_titles_belong_to_the_redirect_destination(self):
        # Die neuen Adressen haben je nach Artikel die Endung -1 oder keine Nummer.
        csp = "why-report-only-differs-from-enforced-in-content-security-policy"
        for old, languages, terms in (
            (VOICEMAIL + "-1", "ar de es fr id it nl pl pt ru uk", ("Microsoft Teams",)),
            (csp, "ar de es fr id nl pl pt uk", ("Report-Only", "Enforced", "CSP")),
        ):
            for lang in languages.split():
                with self.subTest(slug=old, lang=lang):
                    source = LBL.url_of("/" + lang, old).rstrip("/")
                    url = BASE + BLOG_MAP[source]
                    title = Titles().choose(lang, url, "Langer Titel…", "")
                    self.assertLessEqual(len(title), 62)
                    self.assertNotIn("…", title)
                    for term in terms:
                        self.assertIn(term, title)

    def test_blog_links_to_episodes_and_current_articles(self):
        # Diese zwei Ziele stammen aus dem Live-Blog, nicht aus dem Podpage-Archiv.
        current = {"connect-copilot-to-salesforce-and-servicenow", "copilot-training-for-employees-by-role"}
        table = PP.redirect_table(*INPUTS, LG=LG, docs=Path(tempfile.mkdtemp()), live_blog_slugs=current)[0]
        self.assertEqual(len(PP.LINKED_ARTICLES), 9)
        self.assertEqual(len(PP.LINKED_EPISODES), 17)
        self.assertTrue(PP.LINKED_EPISODES.isdisjoint(PP.LINKED_ARTICLES))
        for key, new in PP.LINKED_ARTICLES.items():
            path = "/blog/" + key
            target = LBL.url_of("", new)
            self.assertEqual(table[path], target)
            self.assertEqual(SL.rule_target(path + "/index.html", table), target)
            self.assertFalse(SL.rule_target(target, table))
            if new in current:
                self.assertNotIn(path, TABLE)  # Kein Ziel aus einem noch unveröffentlichten Import
        for key in PP.LINKED_EPISODES:
            path = "/blog/" + key
            target = "/show/episodes/" + key + "/"
            self.assertEqual(table[path], target)
            self.assertEqual(SL.rule_target(path + "/", table), target)
            self.assertFalse(SL.rule_target(target, table))

    def test_blog_links_require_published_target_and_preserve_originals(self):
        real = "microsoft-copilot-training-advice"
        episode = "teams-security-hardening-best-practices"
        fake = [{"slug": real}, {"slug": episode}]
        table = PP.redirect_table([{"slug": episode}, {"slug": "other"}], [], [], fake, {}, set(), LG=(),
                                  docs=Path(tempfile.mkdtemp()), live_blog_slugs={"copilot-training-for-employees-by-role"})[0]
        for slug in (real, episode):
            self.assertEqual(table["/blog/" + slug], LBL.url_of("", slug))
        self.assertNotIn("/blog/other", table)
        self.assertNotIn("/blog/how-teams-governance-drives-collaboration-and-success", table)
        self.assertNotIn("/blog/microsoft-teams-a-complete-guide", table)

    def test_every_archived_article_address_ends_at_its_current_post(self):
        from urllib.parse import urlsplit
        posts = INPUTS[3]
        self.assertGreater(len(posts), 2000)
        for article in posts:
            url = urlsplit(article["url"])
            self.assertIn(url.hostname, (SL.WWW, "m365.fm"))
            slug = article["slug"]
            target = LBL.url_of("", LBL.DUPLICATE_POSTS.get(slug, slug))
            for path in {url.path.rstrip("/"), "/blog/" + slug, "/show/blog/" + slug}:
                self.assertEqual(TABLE.get(path), target, path)
                self.assertEqual(SL.rule_target(path + "/index.html", TABLE), target, path)
                self.assertFalse(SL.rule_target(target, TABLE))

    def test_legacy_show_prefix_only_for_documented_blog_urls(self):
        prefix = "/m365-fm-podcast/blog/"
        self.assertEqual(SL.rule_target(prefix, TABLE), "/community/u/mirko-p/blog/")
        for slug in ("microsoft-graph-http-status-codes-troubleshooting", "unmasking-the-latency-myth-local-process-vs-enterprise-http"):
            self.assertEqual(SL.rule_target(prefix + slug + "/", TABLE), LBL.url_of("", slug))
        self.assertFalse(SL.rule_target(prefix + "unknown/", TABLE))
        self.assertEqual(SL.rule_target("/m365-fm-podcast/foo/", TABLE), "/show/episodes/foo/")
        fake = [{"slug": "one", "url": "https://example.com" + prefix + "one/"},
                {"slug": "two", "url": BASE + prefix + "three/"}]
        table = PP.redirect_table([], [], [], fake, {}, set(), LG=("de",), docs=Path(tempfile.mkdtemp()))[0]
        self.assertFalse(any(key.startswith(prefix) for key in table))

    def test_only_localized_copies_with_a_matching_published_dub(self):
        names = ["test-original", "foreign", "language", "params", "missing", "empty", "no-dub", "file"]
        translations = {"de": {s: [s] for s in names if s != "missing"}, "en": {"test-original": ["Title"]}}
        translations["de"]["empty"] = [""]
        alts = {s: {"de": (f"{BASE}/de/{s}/", "Titel")} for s in names if s != "no-dub"}
        alts["test-original"] = {"de": (BASE + "/de/test-deutsche-folge/", "Titel"), "en": (BASE + "/en/en/", "Title")}
        alts["foreign"]["de"] = (BASE + ".example.org/de/title/", "Titel")
        alts["language"]["de"] = (BASE + "/fr/titre/", "Titre")
        alts["params"]["de"] = (BASE + "/de/folge/?utm_source=test", "Titel")
        alts["file"]["de"] = (BASE + "/de/folge/transcript.vtt", "Titel")
        self.assertEqual(PP.localized_episode_redirects([{"slug": s} for s in names], translations, alts, BASE), EP_MAP)
        self.assertEqual(SL.rule_target("/de/show/episodes/test-original/index.html", TABLE), "/de/test-deutsche-folge/")
        self.assertFalse(SL.rule_target("/show/episodes/test-original/", TABLE))
        self.assertFalse(SL.rule_target("/de/show/episodes/test-original/transcript.vtt", TABLE))

    def test_voicemail_revised_article_keeps_the_complete_earlier_version(self):
        slug = VOICEMAIL
        self.assertEqual(LBL.DUPLICATE_POSTS.get(slug + "-1"), slug)
        archive = {p["slug"]: p for p in INPUTS[3]}
        before, after = archive[slug + "-1"], archive[slug]
        # Nur die drei ergänzten Abschnitte aus der neueren Fassung ausblenden.
        additions = (r'<section class="quick-answer">.*?</section>\s*'
                     r'<section><h2>voicemail in Teams: practical checklist</h2>.*?</section>'
                     r'|<section class="listen-to-box">.*?</section>')
        core, removed = re.subn(additions, "", after["html"], flags=re.S)
        self.assertEqual(removed, 2)
        self.assertTrue(core == before["html"])
        self.assertFalse(Counter(before["links"]) - Counter(after["links"]))

    def test_explicit_pairs_preserve_content_and_point_to_the_newer_revision(self):
        archive = {p["slug"]: p for p in INPUTS[3]}
        self.assertEqual(len(CURRENT), len(BLOG_MAP))
        self.assertEqual(len(BLOG_MAP), (1 + len(LG)) * len(LBL.DUPLICATE_POSTS))
        for old, new in LBL.DUPLICATE_POSTS.items():
            keys = ("title", "faq")
            if old != VOICEMAIL + "-1":
                keys += ("html", "links")
            for key in keys:
                self.assertTrue(archive[old].get(key) == archive[new].get(key), (old, key))
            self.assertLess(archive[old]["modified"], archive[new]["modified"])
            dest = LBL.url_of("", new)
            for src in ("/" + old, "/blog/" + old, "/show/blog/" + old, LBL.url_of("", old).rstrip("/")):
                self.assertEqual(TABLE[src], dest)
                self.assertEqual(SL.rule_target(src + "/index.html", TABLE), dest)
            for lang in LG:
                a, b = LBL.url_of("/" + lang, old), LBL.url_of("/" + lang, new)
                self.assertEqual(SL.rule_target(a, TABLE), b)
                self.assertFalse(SL.rule_target(b, TABLE))
                keep, removed = SM.drop_redirected([(BASE + a, "", None), (BASE + b, "", None)], TABLE)
                self.assertEqual([x[0] for x in keep], [BASE + b])
                self.assertEqual(removed, [BASE + a])

    def test_other_authors_numbered_posts_and_missing_translations_survive(self):
        old, new = next(iter(LBL.DUPLICATE_POSTS.items()))
        p = {"handle": LBL.HANDLE, "lang": "de", "slug": old}
        others = [dict(p, slug="unrelated-1"), dict(p, handle="other"), dict(p, lang="it")]
        unpublished = dict(p, slug=new, tr_of="en", tr_index=False)
        rows = [p, *others, unpublished]
        self.assertEqual(LBL.canonical_posts(rows), (rows, {}))
        current = dict(unpublished, tr_index=True)
        want = {LBL.url_of("/de", old).rstrip("/"): LBL.url_of("/de", new)}
        self.assertEqual(LBL.canonical_posts([p, *others, current]), ([*others, current], want))
        # A partial build can have metadata only for the surviving articles.
        self.assertEqual(LBL.canonical_posts([current]), ([current], want))


class AssumeBuilt(SL.Site):
    """Jede Adresse mit "/" am Ende, die nicht selbst eine alte Adresse ist, gibt es (wie der Ursprung in hops.test.mjs)."""
    def where(self, path):
        if path.endswith("/") and (path.rstrip("/") or "/") not in TABLE:
            return "docs"
        return None


class TableTest(unittest.TestCase):
    def test_table_has_no_chains(self):
        self.assertGreater(len(TABLE), 1000)
        for old, to in TABLE.items():
            path = to.split("?", 1)[0]
            self.assertFalse(SL.rule_target(path, TABLE), f"{old} -> {to} leitet weiter")
            self.assertNotIn(path.rstrip("/") or "/", TABLE, f"{old} -> {to}: Ziel ist selbst eine alte Adresse")
            self.assertTrue(path.endswith("/") or SL._EXT.search(path), f"{old} -> {to}: ohne '/' leitet GitHub Pages noch einmal um")

    def test_collapse(self):
        t, ch, dr = SL.collapse({"/a": "/b", "/b": "/c/", "/x": "/y/", "/y": "/x/", "/self": "/self/", "/v": "/m365-fm-podcast/foo", "/en-x": "/en/show/"})
        self.assertEqual(t["/a"], "/c/")
        self.assertEqual(t["/b"], "/c/")
        self.assertEqual(t["/v"], "/show/episodes/foo/")
        self.assertEqual(t["/en-x"], "/show/")
        self.assertEqual(sorted(dr), ["/self", "/x", "/y"])
        self.assertEqual(ch["/a"], ("/b", "/c/"))


class PythonMirrorTest(unittest.TestCase):
    def test_every_source_one_hop(self):
        res = SL.Resolver(TABLE, AssumeBuilt())
        bad = []
        for old in TABLE:
            for host, path in ((SL.WWW, old), (SL.WWW, old + "/"), ("m365.fm", old), ("dub.m365.fm", old + "/")):
                nxt = res.hop(host, path)
                if not nxt or res.hop(*nxt) is not None:
                    bad.append((host, path, nxt))
        self.assertEqual(bad[:20], [], f"{len(bad)} Adressen brauchen mehr als einen Schritt")


@unittest.skipUnless(shutil.which("node"), "node fehlt")
class WorkerTest(unittest.TestCase):
    def test_worker_every_source_one_hop(self):
        d = Path(tempfile.mkdtemp())
        (d / "table.json").write_text(json.dumps(TABLE), "utf-8")
        r = subprocess.run(["node", "--test", "test/hops.test.mjs"], cwd=ROOT / "sitewrk", capture_output=True, text=True, timeout=600,
                           env={**os.environ, "HOPS_TABLE": str(d / "table.json"), "HOPS_REPORT": str(d / "report.json")})
        rep = json.loads((d / "report.json").read_text("utf-8")) if (d / "report.json").exists() else {}
        self.assertEqual(r.returncode, 0, (rep.get("bad") or [])[:10] or r.stdout[-3000:])
        self.assertGreater(rep.get("checked", 0), 4 * 1000)


if __name__ == "__main__":
    unittest.main()
