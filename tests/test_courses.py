"""Video-Vorbereitungskurse (site_courses.py, data/courses.json): Kursseiten en/de, Lernartikel mit eingebetteten Videos je Lerneinheit,
Testseiten (noindex), Fragen ohne Loesung, Namen ohne Pruefungscode, mindestens 20 Lerneinheiten, Daten konsistent."""
import contextlib
import io
import html
import json
import re
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import site_courses as C
import site_pillars as PIL

BASE = "https://www.m365.fm"
EXAM = re.compile(r"\b(?:AZ|AB|AI|PL|MS|MD|SC|DP|MB|GH)-\d{3}\b")

GUIDE = """# SEO metadata

| Field | Value |
|---|---|
| Meta title | Test guide title |
| Meta description | Test guide description. |

# How to use the test guide

Intro text with a [course link](https://www.m365.fm/learn/course/{cid}/).

{units}

## FAQ: questions

### What is it?

It is a test.

# Author box

Mirko.

# Sources

1. Example source. https://learn.microsoft.com/ (S)
"""


def fixture():
    cs = {}
    for c in ALL():
        gr = {}
        for gid in C.group_ids(c):
            en = [{"id": f"{gid}-{i}", "q": f"EN question {i} for {gid}?", "opts": [f"opt {j}" for j in range(4)]} for i in range(1, 5)]
            de = [{"id": f"{gid}-{i}", "q": f"DE Frage {i} zu {gid}?", "opts": [f"Option {j}" for j in range(4)]} for i in range(1, 5)]
            en[0]["a"] = 1; en[0]["why"] = "GEHEIM"
            gr[gid] = {"en": en, "de": de}
        cs[c["id"]] = {"groups": gr}
    return {"courses": cs}


def build(quiz, guide=True):
    d = Path(tempfile.mkdtemp())
    qf = d / "course_quiz.json"
    if quiz is not None: qf.write_text(json.dumps(quiz), "utf-8")
    gdir = d / "courses"
    (gdir / "en").mkdir(parents=True)
    if guide:
        for c in ALL():
            for gd in C.guides(c):
                if gd["units"][0] == gd["units"][1]:   # Artikel je Einheit: keine "Unit N"-Ueberschrift, Videos vor der ersten H2
                    u = f"## Step one\n\nBody of unit {gd['units'][0]}.\n"
                else:
                    u = "\n".join(f"## Unit {k}: {c['modules'][k - 1]['title']['en']}\n\nBody of unit {k}.\n" for k in range(gd["units"][0], gd["units"][1] + 1))
                (gdir / "en" / f"{gd['slug']}.md").write_text(GUIDE.replace("{cid}", c["id"]).replace("{units}", u), "utf-8")
    files, sm, pages = {}, [], {}

    def page(lang, title, desc, canon, body, alts, ld, **kw):
        pages[canon] = {"lang": lang, "title": title, "desc": desc, "alts": alts, "ld": ld, **kw}
        return body
    g = dict(BASE=BASE, write=lambda rel, html: files.__setitem__(rel, html), sitemap=sm, author_box=None, LANGS=("en", "de"), page=page, api="https://api-dub.m365.fm",
             header=lambda l, x: "", footer=lambda l: "", footer_en=lambda: "")
    with contextlib.redirect_stdout(io.StringIO()), mock.patch.object(C, "QUIZ_FILE", qf), mock.patch.object(C, "GDIR", gdir):
        C.build(g, [], set())
    return files, sm, pages


def ALL():
    """Alle Kurse der Registry, auch zurueckgehaltene (die Seiten-Tests sollen jeden Kurs pruefen)."""
    return [c for c in C.registry()["courses"]]


def build_all(quiz, guide=True):
    with mock.patch.object(C, "courses", ALL):
        return build(quiz, guide)


class Data(unittest.TestCase):
    def test_names_without_exam_codes(self):
        for c in C.registry()["courses"]:
            for lang in ("en", "de"):
                self.assertNotRegex(c["name"][lang], EXAM)
                self.assertNotIn("Microsoft Certified", c["name"][lang])
                self.assertNotRegex(C.title(c, lang), EXAM)

    def test_ids_and_videos(self):
        vids = C.videos()
        for c in C.registry()["courses"]:
            self.assertRegex(c["id"], r"^[a-z0-9][a-z0-9-]{1,60}$")   # PATH_RX im Worker
            self.assertTrue(c["playlist"].startswith("PL"))
            vs = C.module_videos(c)
            self.assertEqual(len(vs), len(set(vs)), c["id"])
            for v in vs:
                self.assertIn(v, vids, v)
                self.assertRegex(v, r"^[A-Za-z0-9_-]{11}$")
            for m in c["modules"]:
                for lang in ("en", "de"): self.assertTrue(m["title"][lang] and m["text"][lang])
            for gid in C.group_ids(c): self.assertRegex(gid + "-1", r"^[a-z0-9][a-z0-9-]{1,80}-[0-9]{1,3}$")   # QID_RX im Worker
            self.assertGreaterEqual(len(c["modules"]), 20)   # Mirko 04.12.2026: mindestens 20 Lerneinheiten
            for m in c["modules"]: self.assertTrue(1 <= len(m["videos"]) <= 5, m["title"]["en"])   # 22.12.2026: 5 statt 4
            # Lernartikel decken alle Einheiten genau einmal ab
            cov = [k for gd in C.guides(c) for k in range(gd["units"][0], gd["units"][1] + 1)]
            self.assertEqual(sorted(cov), list(range(1, len(c["modules"]) + 1)))
            self.assertGreaterEqual(len(C.guides(c)), 2)

    def test_worker_certopus_entry(self):
        toml = (ROOT / "worker" / "wrangler.toml").read_text("utf-8")
        m = re.search(r"^CERTOPUS_PATHS = '(.*)'$", toml, re.M)
        paths = json.loads(m.group(1))
        for c in C.courses():   # freigegebene Kurse brauchen eine Certopus-Zuordnung
            self.assertIn(c["id"], paths, "Kurs ohne Certopus-Zuordnung")
            self.assertEqual(paths[c["id"]]["course"]["en"], c["name"]["en"])
            self.assertNotRegex(json.dumps(paths[c["id"]]), EXAM)


class Pages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files, cls.sm, cls.pages = build_all(fixture())

    def test_pages_written(self):
        for c in ALL():
            for rel in (f"learn/course/{c['id']}/index.html", f"de/learn/course/{c['id']}/index.html", f"learn/course/{c['id']}/test/index.html",
                        f"de/learn/course/{c['id']}/test/index.html", *[f"learn/course/{c['id']}/{gd['slug']}/index.html" for gd in C.guides(c)]):
                self.assertIn(rel, self.files)

    def test_course_page(self):
        for c in ALL():
            h = self.files[f"learn/course/{c['id']}/index.html"]
            self.assertIn(f"Prep Course: {html.escape(c['name']['en'], quote=False)}", h)
            for v in C.module_videos(c): self.assertIn(v, h)
            self.assertIn(f'href="{BASE}/learn/course/{c["id"]}/test/"', h)
            for gd in C.guides(c): self.assertIn(f'href="{BASE}/learn/course/{c["id"]}/{gd["slug"]}/', h)
            self.assertIn('id="m20"', h)
            if C.unit_articles(c):   # jede Einheit verlinkt ihren eigenen Artikel
                for gd in C.guides(c): self.assertIn(f'href="{BASE}/learn/course/{c["id"]}/{gd["slug"]}/"', h)
            else:
                self.assertIn(f'href="{BASE}/learn/course/{c["id"]}/{C.guides(c)[0]["slug"]}/#unit-1-', h)   # Einheit -> Abschnitt im Artikel
            self.assertNotIn("i.ytimg.com", h)   # Bilder nur aus img.m365.fm (CLAUDE.md)
            de = self.files[f"de/learn/course/{c['id']}/index.html"]
            self.assertIn(f"Vorbereitungskurs: {html.escape(c['name']['de'], quote=False)}", de)
            ld = self.pages[f"{BASE}/learn/course/{c['id']}/"]["ld"][0]
            self.assertEqual(ld["@type"], "Course"); self.assertTrue(ld["isAccessibleForFree"])
            self.assertFalse([x for x in ld.get("hasPart", []) if "@type" in x])   # Lernartikel nur als Verweis, kein Article ohne Pflichtfelder

    def test_test_pages_noindex_without_answers(self):
        for c in ALL():
            u = f"{BASE}/learn/course/{c['id']}/test/"
            self.assertTrue(self.pages[u]["noindex"])
            self.assertNotIn(u, [x[0] for x in self.sm])
            h = self.files[f"learn/course/{c['id']}/test/index.html"]
            self.assertNotIn("GEHEIM", h)
            data = json.loads(re.search(r'<script type="application/json" id="lq-data">(.*?)</script>', h, re.S).group(1))
            self.assertEqual(data["path"], c["id"])
            self.assertEqual([g["id"] for g in data["groups"]], C.group_ids(c))
            self.assertTrue(all(set(q) == {"id", "q", "opts"} for g in data["groups"] for q in g["qs"]))
            cfg = json.loads(re.search(r"window.M365LQ=(\{.*?\})</script>", h, re.S).group(1))
            self.assertEqual(cfg["path"], c["id"]); self.assertEqual(cfg["pathUrl"], f"{BASE}/learn/course/{c['id']}/")
            self.assertEqual(cfg["t"]["q_by_guide"], "Result by unit")

    def test_guide_page(self):
        for c in ALL():
            for gd in C.guides(c):
                h = self.files[f"learn/course/{c['id']}/{gd['slug']}/index.html"]
                self.assertIn(f'href="{BASE}/learn/course/{c["id"]}/"', h)   # Link im Text und Weg zurueck zum Kurs
                for k in range(gd["units"][0], gd["units"][1] + 1):   # Videos der Einheit direkt unter ihrer Ueberschrift bzw. vor der ersten H2
                    seg = h.split("<h1>", 1)[1].split("<h2", 1)[0] if C.unit_articles(c) else h.split(f">Unit {k}:", 1)[1].split("<h2", 1)[0]
                    for v in c["modules"][k - 1]["videos"]: self.assertIn(v, seg)
                ld = self.pages[f"{BASE}/learn/course/{c['id']}/{gd['slug']}/"]["ld"]
                self.assertEqual(ld[0]["isPartOf"]["@type"], "Course")
                self.assertTrue(all(set(x) == {"@id"} for x in ld[0].get("video", [])))   # nur Verweise auf VideoObject der Videoseiten (check_schema.py)

    def test_without_quiz_and_guide(self):
        files, sm, pages = build_all(None, guide=False)
        for c in ALL():
            h = files[f"learn/course/{c['id']}/index.html"]
            self.assertIn(PIL.qx("en", "q_soon"), h)
            for gd in C.guides(c): self.assertNotIn(f"learn/course/{c['id']}/{gd['slug']}/index.html", files)
            self.assertNotIn('id="lq-data"', files[f"learn/course/{c['id']}/test/index.html"])

    def test_hub(self):
        h = C.hub_html("en", BASE)
        for c in C.courses(): self.assertIn(C.course_url(BASE, c, "en"), h)
        self.assertEqual(C.hub_html("fr", BASE), "")


if __name__ == "__main__":
    unittest.main()
