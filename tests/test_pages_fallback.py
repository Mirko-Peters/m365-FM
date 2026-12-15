"""R2-Vollumzug (Wunsch Mirko 15.12.2026): Rueckfall-Satz fuer GitHub Pages (tools/pages_fallback.py), Wartungsseite (site_fallback.py) und
sizes(enforce=False) im Rueckfall-Modus.

Waechter: Jeder direkte Abruf einer Datei der Website durch einen Worker - Community-Worker (worker/src/*.js: fetch an env.SITE, siteFetch und deren
Hilfsfunktionen) und Site-Worker (sitewrk/index.js: fetch an https://www.m365.fm bzw. url.origin) - geht an keinem Worker vorbei durch R2 bzw. nimmt
Spiegel-Objekte (src=docs) nicht. Im Modus PAGES_MODE=fallback muss die Datei deshalb im Rueckfall-Satz liegen - oder nur im Bucket (r2out/) und ueber
siteFetch gelesen werden. Ein neuer Abruf ohne Eintrag macht diesen Test rot."""
import json, re, subprocess, sys, tempfile, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT)); sys.path.insert(0, str(ROOT / "tools"))
import pages_fallback as PF   # noqa: E402
import site_size   # noqa: E402

LANGS = ("de", "fr", "es", "it", "nl", "pt", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko")
# Vorbestand (nicht Teil des Umzugs): direkter Abruf (ohne siteFetch) von Dateien, die schon heute nur im Bucket liegen - der Abruf bekommt bei GitHub Pages
# 404, mit und ohne Rueckfall-Satz gleich. Eigene Aufgabe (search.js auf siteFetch umstellen), hier nur festgehalten.
KNOWN_DIRECT_R2_ONLY = {("search.js", "search/manifest.json"), ("search.js", "search/part-${part}.json")}
SAMPLES = ("de", "1", "lblog")


def _cands(body):
    """Pfad ohne fuehrendes "/"; Template-Teile (${...}) durch Beispiele ersetzt -> Kandidaten (einer muss passen)."""
    return tuple(sorted({re.sub(r"\$\{[^}]*\}", s, body).lstrip("/") for s in SAMPLES})) if "${" in body else (body.lstrip("/"),)


def worker_paths():
    """{(datei, pfad wie im Code ohne fuehrendes "/"): (art, kandidaten)} fuer alle Abrufe an die Website aus worker/src und sitewrk/index.js.
    art: "direkt" (fetch an env.SITE bzw. www.m365.fm) oder "siteFetch" (mit R2-Rueckfall ohne src=docs)."""
    found = {}
    lit = r"(?P<q>[\"'`])(?P<p>/[^\"'`?]*)(?:\?[^\"'`]*)?(?P=q)"
    for f in sorted((ROOT / "worker" / "src").glob("*.js")):
        src = f.read_text("utf-8")
        rxs = [(re.compile(r"fetch\(\s*env\.SITE\s*\+\s*" + lit), "direkt"), (re.compile(r"fetch\(\s*`\$\{env\.SITE\}(?P<p>/[^`?]*)(?:\?[^`]*)?(?P<q>)`"), "direkt"),
               (re.compile(r"\bsiteFetch\(env,\s*" + lit), "siteFetch")]
        # Hilfsfunktionen mit Pfad-Parameter: function name(env, path...) { ... env.SITE + path ... | siteFetch(env, path ... }
        for m in re.finditer(r"(?:async\s+)?function\s+(\w+)\(env,\s*path\b[^)]*\)\s*\{", src):
            body = src[m.end():m.end() + 400]
            kind = "direkt" if "env.SITE + path" in body else "siteFetch" if "siteFetch(env, path" in body else ""
            if kind and m.group(1) != "siteFetch": rxs.append((re.compile(r"\b" + m.group(1) + r"\(env,\s*" + lit), kind))
        for rx, kind in rxs:
            for m in rx.finditer(src):
                body = m.group("p")
                if body in ("/", "/${cfg.file}"): continue   # "/" nur als Verweis; cfg.file s. u.
                found[(f.name, body.lstrip("/"))] = (kind, _cands(body))
        if "${env.SITE}/${cfg.file}" in src:   # Vergangene Events (pastevents.js): Dateinamen aus der Konfiguration
            for fn in re.findall(r'file:\s*"([^"]+)"', src): found[(f.name, fn)] = ("direkt", (fn,))
    js = (ROOT / "sitewrk" / "index.js").read_text("utf-8")
    for m in re.finditer(r"fetch\(\s*(?:\"https://www\.m365\.fm(?P<a>/[^\"?]*)|url\.origin\s*\+\s*\"(?P<b>/[^\"?]*))", js):
        rel = (m.group("a") or m.group("b")).lstrip("/"); found[("index.js", rel)] = ("direkt", (rel,))
    return found


def covered(rel):
    """Ein Pfad (Datei oder Verzeichnis-Adresse) liegt im Rueckfall-Satz."""
    return PF.keep(rel + "index.html" if rel.endswith("/") or rel == "" else rel)


class WatchTest(unittest.TestCase):
    def test_scanner_finds_known_fetches(self):
        """Der Waechter erkennt die bekannten Formen (sonst prueft er nichts)."""
        f = worker_paths()
        for k in [("a2a.js", "episodes.json"), ("adminpanel.js", "translation-status.json"), ("claimverify.js", "entities-src.json"), ("notes.js", "show-notes/${lang}.json"),
                  ("pastevents.js", "m365con_program_dach.json"), ("events.js", "m365con_program.json"), ("entities.js", "entities.json"), ("translate.js", "ui_js_en.json"),
                  ("mcp.js", "i18n-stale.json"), ("legacyblog.js", "blog-import/index.json"), ("register.js", "episodes-register.json"), ("search.js", "search/manifest.json"), ("search.js", "search/part-${part}.json"),
                  ("contentblog.js", "blog-content/index.json"), ("index.js", "show/redirects.json"), ("index.js", "wartung/"), ("index.js", "r2-build.txt")]:
            self.assertIn(k, f)
        self.assertGreater(len(f), 30)

    def test_every_direct_fetch_is_in_the_fallback_set(self):
        bad = []
        for (fn, rel), (kind, cands) in sorted(worker_paths().items()):
            if any(covered(c) for c in cands): continue
            if kind == "siteFetch" and any(site_size.r2_only(c, LANGS) for c in cands): continue   # nur im Bucket: siteFetch liest nach dem 404 von dort (ohne src=docs)
            if (fn, rel) in KNOWN_DIRECT_R2_ONLY: continue
            bad.append(f"{fn}: /{rel} ({kind})")
        self.assertEqual(bad, [], "Direkter Abruf ohne Eintrag im Rueckfall-Satz (tools/pages_fallback.py oder data/pages_fallback.json)")

    def test_known_exceptions_still_exist(self):
        """Die Ausnahmen gelten nur, solange es den Abruf gibt (sonst Liste kuerzen) und die Datei nicht im Satz liegt."""
        f = worker_paths()
        for k in KNOWN_DIRECT_R2_ONLY: self.assertIn(k, f); self.assertFalse(any(PF.keep(c) for c in f[k][1]))


class RuleTest(unittest.TestCase):
    def test_required_and_core_files_in_set(self):
        for r in PF.REQUIRED + ["0348df8af6514d5bae4d9f9a5ba51f57.txt", ".well-known/security.txt", ".well-known/mcp/server-card.json", "ads.txt", "build-size.json",
                                "sitemap-en-blog.xml", "sitemap-de-episodes-2.xml", "de/index.html", "ja/index.html", "feed.xml", "de/feed.xml", "llms.txt", "sw.js",
                                "assets/site.0123456789.css", "assets/fonts/x.woff2", "assets/favicon.svg", "covers/a.png", "show-notes/de.json", "m365con_program_2026.json",
                                "openapi.json", "agent.json"]:
            self.assertTrue(PF.keep(r), r)

    def test_pages_registers_units_not_in_set(self):
        for r in ["show/index.html", "entity/x/index.html", "de/show/index.html", "de/show/episodes/a/index.html", "community/index.html", "community/u/a/index.html",
                  "sitemap-fr-blog.xml", "episodes-register.json", "translations-register-de.json", "og-manifest.json", "seo-report.json", "i18n-stale.json",
                  "i18n-units/lblog/de.json", "show/transcripts.json", "entity/x/feed.xml", "de/show/feed.xml", "search/manifest.json", "llms-full.txt", "top.json",
                  "pages-fallback.json", "de/wartung/index.html", "show-notes/deu.json", "x/index.html"]:
            self.assertFalse(PF.keep(r), r)

    def test_extra_file(self):
        p, pats = PF.extra()
        self.assertIn("openapi.json", p); self.assertIsInstance(pats, list)
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "x.json"; f.write_text(json.dumps({"paths": ["/a.json"], "patterns": ["^b/[0-9]+\\.json$", "("]}))
            ex = PF.extra(f)
            self.assertEqual(PF.group("a.json", ex), "zusatz"); self.assertEqual(PF.group("b/12.json", ex), "zusatz"); self.assertEqual(PF.group("b/x.json", ex), "")
            f.write_text("{kaputt"); self.assertEqual(PF.extra(f), (set(), []))


def tree(base, files):
    for rel, body in files.items():
        p = base / rel; p.parent.mkdir(parents=True, exist_ok=True)
        if isinstance(body, int):
            with open(p, "wb") as fh: fh.truncate(body)   # Datei mit genau dieser Groesse (duenn besetzt)
        else: p.write_text(body, "utf-8")


FULL = {r: "x" for r in PF.REQUIRED}
FULL.update({"0348df8af6514d5bae4d9f9a5ba51f57.txt": "k", ".well-known/security.txt": "s", "de/index.html": "<html>", "show/index.html": "<html>",
             "entity/x/index.html": "<html>", "assets/a.css": "a", "i18n-units/lblog/de.json": "{}", "cover.png": "p"})


class ToolTest(unittest.TestCase):
    def run_tool(self, *a):
        return subprocess.run([sys.executable, str(ROOT / "tools" / "pages_fallback.py"), *map(str, a)], capture_output=True, text=True)

    def test_writes_set_and_marker(self):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d); tree(d / "docs", FULL)
            r = self.run_tool(d / "docs", d / ".pages"); self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            got = sorted(f.relative_to(d / ".pages").as_posix() for f in (d / ".pages").rglob("*") if f.is_file())
            self.assertIn(PF.MARK, got); self.assertIn(".nojekyll", got); self.assertIn(".well-known/security.txt", got); self.assertIn("cover.png", got)
            self.assertNotIn("show/index.html", got); self.assertNotIn("entity/x/index.html", got); self.assertNotIn("i18n-units/lblog/de.json", got)
            m = json.loads((d / ".pages" / PF.MARK).read_text()); self.assertEqual(m["docs_files"], len(FULL)); self.assertEqual(m["files"], len(got) - 1)
            self.assertEqual(self.run_tool(d / "docs", d / ".pages").returncode, 1, "Ziel nicht leer: Abbruch")

    def test_plan_writes_nothing(self):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d); tree(d / "docs", FULL)
            r = self.run_tool(d / "docs", d / ".pages", "--plan"); self.assertEqual(r.returncode, 0); self.assertFalse((d / ".pages").exists())
            self.assertIn("Rueckfall-Satz (Plan)", r.stdout)
            (d / "docs" / "wartung" / "index.html").unlink()
            r = self.run_tool(d / "docs", d / ".pages", "--plan"); self.assertEqual(r.returncode, 0, "Plan bricht nie ab"); self.assertIn("::warning::", r.stdout)

    def test_missing_required_aborts(self):
        for gone in ["CNAME", "wartung/index.html", "show/redirects.json", "0348df8af6514d5bae4d9f9a5ba51f57.txt", ".well-known/security.txt"]:
            with tempfile.TemporaryDirectory() as d:
                d = Path(d); tree(d / "docs", {k: v for k, v in FULL.items() if k != gone})
                r = self.run_tool(d / "docs", d / ".pages"); self.assertEqual(r.returncode, 1, gone); self.assertIn("Pflichtdateien fehlen", r.stdout)
                self.assertFalse((d / ".pages").exists(), gone)

    def test_size_limits(self):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d); tree(d / "docs", {**FULL, "assets/big.bin": 260_000_000})
            r = self.run_tool(d / "docs", d / ".pages", "--plan"); self.assertIn("::warning::Rueckfall-Satz 260 MB", r.stdout)
            tree(d / "docs", {"assets/big.bin": 410_000_000})
            r = self.run_tool(d / "docs", d / ".pages"); self.assertEqual(r.returncode, 1); self.assertIn("hoechstens 400 MB", r.stdout)
            self.assertFalse((d / ".pages").exists())

    def test_plan_reports_rollback_reserve(self):
        """Gegenpruefung 15.12.2026: --plan meldet docs/ gegen die 980-MB-Grenze (Rueckweg PAGES_MODE=full) und den Anteil von community/."""
        import inspect
        self.assertEqual(PF.FULL_LIMIT, inspect.signature(site_size.sizes).parameters["limit"].default, "dieselbe Grenze wie site_size.sizes")
        lines, w = PF.rueckweg({"community": 310_000_000, "show": 146_000_000, "de": 97_000_000})
        self.assertIn("docs/ 553 MB von 980 MB, Luft 427 MB", lines[0]); self.assertIn("community/ 310 MB (ohne community/: 243 MB)", lines[1]); self.assertEqual(w, "")
        self.assertIn("laeuft bald ab", PF.rueckweg({"community": 880_000_000})[1])
        self.assertIn("abgelaufen", PF.rueckweg({"community": 990_000_000})[1])
        with tempfile.TemporaryDirectory() as d:
            d = Path(d); tree(d / "docs", {**FULL, "community/big.bin": 900_000_000})
            r = self.run_tool(d / "docs", d / ".pages", "--plan"); self.assertEqual(r.returncode, 0, "nur Warnung")
            self.assertIn("::warning::Rueckweg PAGES_MODE=full laeuft bald ab", r.stdout); self.assertIn("Rueckweg PAGES_MODE=full: docs/ 900 MB", r.stdout)


class SizesTest(unittest.TestCase):
    def test_enforce_false_only_warns(self):
        with tempfile.TemporaryDirectory() as d:
            out = Path(d) / "docs"; tree(out, {"a/big.bin": 990_000_000})
            self.assertGreaterEqual(site_size.sizes(out, enforce=False), 990_000_000)
            with self.assertRaises(SystemExit): site_size.sizes(out)
            self.assertTrue((out / "build-size.json").is_file())

    def test_generate_site_passes_mode(self):
        src = (ROOT / "generate_site.py").read_text("utf-8")
        self.assertIn('sizes(enforce=os.environ.get("PAGES_MODE", "") != "fallback")', src)
        self.assertIn("SFB.build(write, BASE)", src)


class WartungTest(unittest.TestCase):
    def test_page(self):
        import site_fallback as SFB
        h = SFB.page("https://www.m365.fm")
        self.assertIn('<meta name="robots" content="noindex">', h); self.assertIn('lang="de"', h); self.assertIn("https://www.m365.fm/assets/favicon.svg", h)
        self.assertNotIn("<script", h); self.assertNotRegex(h, r"podpage|amazonaws|cloudfront")
        t = re.search(r"<title>(.*?)</title>", h).group(1); self.assertLessEqual(len(t), 85); self.assertEqual(len(re.findall(r"M365[ .]?FM", t)), 1)
        self.assertLessEqual(len(re.search(r'<meta name="description" content="([^"]*)"', h).group(1)), 165)
        for src in re.findall(r'(?:src|href)="([^"]+)"', h): self.assertTrue(src.startswith("https://www.m365.fm/"), src)
        got = {}
        SFB.build(lambda rel, c: got.setdefault(rel, c), "https://www.m365.fm"); self.assertEqual(list(got), ["wartung/index.html"])
        self.assertFalse(site_size.r2_only("wartung/index.html", LANGS), "liegt in docs/ (GitHub Pages)")
        self.assertTrue(PF.keep("wartung/index.html"))


if __name__ == "__main__":
    unittest.main()
