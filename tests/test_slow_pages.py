"""Langsame Seiten (tools/slow_pages.py): Web-Vitals-Abfrage mit Attrappe (kein Netz) - Rangfolge, Grenzwerte, Mindestmessungen,
Pfad-Normalisierung, CRP_PATHS-Zeile, leere Daten, Introspektion und Kuerzung auf den Start von Web Analytics; genaue Seitentyp-Werte
(eigene Abfrage je auffaelligem Typ, Pfadfilter laut Introspektion, Aufteilungen, "nicht belastbar").
Lauf: python3 -m unittest tests/test_slow_pages.py"""
import datetime as dt
import json
import os
import re
import sys
import unittest
from unittest.mock import patch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from tools import cf_rum, slow_pages as SP  # noqa: E402

TODAY = dt.date(2026, 11, 17)   # Dienstag


def g(path, device, count, lcp_ms, inp_ms=100, cls=0.01, fcp_ms=900, si=1):
    """Gruppe wie von Cloudflare: count hochgerechnet (Beacons x sampleInterval), Zeiten in Mikrosekunden."""
    return {"count": count, "avg": {"sampleInterval": si}, "dimensions": {"requestPath": path, "deviceType": device},
            "quantiles": {"largestContentfulPaintP75": lcp_ms * 1000, "interactionToNextPaintP75": inp_ms * 1000,
                          "cumulativeLayoutShiftP75": cls, "firstContentfulPaintP75": fcp_ms * 1000}}


GROUPS = [
    g("/", "mobile", 400, 2100),                                   # gut
    g("/show/episodes/a/", "mobile", 120, 5200),                   # schlecht (LCP)
    g("/de/show/episodes/a/", "mobile", 60, 4600),                 # schlecht (LCP), gleiche Seite auf Deutsch
    g("/entity/copilot/", "desktop", 80, 3100),                    # verbesserungswuerdig (LCP)
    g("/community/", "mobile", 50, 2000, inp_ms=650),              # schlecht (INP), LCP gut
    g("/blog/x/", "mobile", 30, 3000, cls=0.3),                    # schlecht (CLS)
    g("/rare/", "mobile", 5, 9000),                                # zu wenige Messungen
    g("/show/episodes/b/index.html", "mobile", 15, 4200),          # + Query-Variante -> zusammen 30 Messungen
    g("/show/episodes/b/?utm=x", "mobile", 15, 4400),
    g("/pl/", "tablet", 25, -1, inp_ms=-1, cls=-1),                # nichts gemessen
    g("/sampled/", "mobile", 100, 9000, si=10),                    # hochgerechnet 100, aber nur 10 echte Beacons
    g("/admin/x/", "desktop", 400, 9000),                          # nicht oeffentlich -> ausgelassen
]

QUANT_FIELDS = ["largestContentfulPaintP75", "interactionToNextPaintP75", "cumulativeLayoutShiftP75", "firstContentfulPaintP75",
                "timeToFirstByteP75", "firstInputDelayP75"]


def _t(name, fields):
    return {"data": {"__type": {"fields": [{"name": f, "type": {"name": None, "kind": "LIST", "ofType": {"name": t, "kind": "OBJECT"}}}
                                           for f, t in fields.items()]}}}


TYPES = {"Query": {"viewer": "viewer"}, "viewer": {"accounts": "account"}, "account": {SP.DATASET: "grp", "rumPageloadEventsAdaptiveGroups": "x"},
         "grp": {"count": "uint64", "quantiles": "q", "dimensions": "d", "avg": "a"}, "a": {"sampleInterval": "float64"}, "q": {f: "float64" for f in QUANT_FIELDS},
         "d": {"requestPath": "string", "deviceType": "string", "date": "Date"}}


class FakeCF:
    def __init__(self, groups=GROUPS, introspect=True, types=TYPES, errors=None):
        self.groups, self.introspect, self.types, self.errors, self.queries = groups, introspect, types, errors, []

    def __call__(self, url, data=None, headers=None, timeout=60):
        assert url == cf_rum.API + "/graphql"
        body = json.loads(data.decode())
        q = body["query"]
        if "__schema" in q:
            return (200, {"data": {"__schema": {"queryType": {"name": "Query"}}}}) if self.introspect else (200, {"errors": [{"message": "introspection disabled"}]})
        if "__type" in q:
            name = body["variables"]["n"]
            return 200, _t(name, self.types.get(name, {}))
        self.queries.append(body)
        if self.errors: return 200, {"data": None, "errors": [{"message": self.errors}]}
        return 200, {"data": {"viewer": {"accounts": [{SP.DATASET: self.groups}]}}, "errors": None}


def run(fake, **kw):
    rum = cf_rum.Rum("test-token-not-real", "acc123", "tag")
    with patch.object(cf_rum, "_http", fake):
        return SP.run(today=kw.pop("today", TODAY), rum=rum, **kw)


class SlowPagesTests(unittest.TestCase):
    def test_path_normalisation(self):
        self.assertEqual(SP.norm_path("/show/x/index.html"), "/show/x/")
        self.assertEqual(SP.norm_path("/show/x/?a=1#b"), "/show/x/")
        self.assertEqual(SP.norm_path("https://www.m365.fm//de//x/"), "/de/x/")
        self.assertEqual(SP.norm_path(""), "/")
        self.assertEqual(SP.norm_path("index.html"), "/")
        self.assertEqual(SP.strip_lang("/de/show/x/"), ("/show/x/", "de"))
        self.assertEqual(SP.strip_lang("/de"), ("/", "de"))
        self.assertEqual(SP.strip_lang("/design/"), ("/design/", "en"), "nur echte Sprachpraefixe")
        self.assertEqual(SP.page_type("/pl/show/episodes/a/"), "/show/episodes/*")
        self.assertEqual(SP.page_type("/de/"), "/ (Startseite)")
        self.assertEqual(SP.page_type("/de/entity/"), "/entity/")
        self.assertEqual(SP.page_type("/entity/smed/"), "/entity/*")
        self.assertEqual(SP.page_type("/community/u/mirko-p/blog/x/"), "/community/u/*")

    def test_thresholds(self):
        self.assertEqual([SP.rate("lcp", v) for v in (2500, 2501, 4000, 4001)], [0, 1, 1, 2])
        self.assertEqual([SP.rate("inp", v) for v in (200, 201, 500, 501)], [0, 1, 1, 2])
        self.assertEqual([SP.rate("cls", v) for v in (0.1, 0.11, 0.25, 0.26)], [0, 1, 1, 2])
        self.assertIsNone(SP.rate("lcp", None))
        self.assertIsNone(SP._val(-1, "us"))
        self.assertEqual(SP._val(2_500_000, "us"), 2500.0)

    def test_ranking_min_samples_and_crp_line(self):
        fake = FakeCF()
        out = run(fake)
        lines = out.splitlines()
        self.assertEqual(lines[-1], "CRP_PATHS: /show/episodes/a/ /de/show/episodes/a/ /show/episodes/b/")
        rank = [l for l in lines if l.startswith("| ") and l[2].isdigit()]
        first = rank[:6]
        # schlecht vor verbesserungswuerdig vor gut; innerhalb gleicher Bewertung hoeheres LCP zuerst
        self.assertIn("`/show/episodes/a/` | mobile | 120 | 120 | 5,20 s", first[0])
        self.assertIn("`/de/show/episodes/a/`", first[1])
        self.assertIn("`/show/episodes/b/` | mobile | 30 | 30 | 4,30 s", first[2], "index.html und Query zusammengelegt, LCP gewichtet")
        self.assertIn("schlecht (CLS)", first[3]); self.assertIn("schlecht (INP)", first[4])
        self.assertIn("verbesserungswürdig (LCP)", first[5])
        self.assertNotIn("/rare/", out, "unter Mindestmessungen")
        self.assertNotIn("/sampled/", out, "Mindestmessungen gelten fuer echte Beacons, nicht fuer hochgerechnete Aufrufe")
        self.assertNotIn("admin", out)
        self.assertIn("`/pl/` | tablet | 25 | 25 | – | – | – |", out, "nicht gemessen -> Strich")
        self.assertIn("avg{sampleInterval}", fake.queries[0]["query"])
        self.assertIn("timeToFirstByteP75", out); self.assertIn("TTFB p75", out); self.assertIn("bestätigt", out)
        q = fake.queries[0]
        self.assertIn("rumWebVitalsEventsAdaptiveGroups", q["query"]); self.assertIn("requestPath deviceType", q["query"])
        self.assertEqual((q["variables"]["s"], q["variables"]["u"]), ("2026-11-10T00:00:00Z", "2026-11-17T00:00:00Z"), "7 abgeschlossene Tage")
        self.assertIn("Sprachen", out); self.assertIn("de en", out, "Sprachen nur in der Anzeige zusammengefasst")
        self.assertIn("/show/episodes/*", out)
        self.assertNotIn("test-token", out)

    def test_top_and_min_samples_options_mobile_first(self):
        out = run(FakeCF(), top=10, min_samples=60)
        paths = out.splitlines()[-1].split(" ", 1)[1].split()
        self.assertEqual(paths, ["/show/episodes/a/", "/de/show/episodes/a/", "/entity/copilot/", "/show/episodes/b/"],
                         "Seiten: schlecht mobil, dann verbesserungswuerdig Desktop; danach Seitentyp /show/episodes/* (mobil, schlecht)")
        self.assertIn("Seitentyp /show/episodes/*: schlecht (LCP), mobile (meistgemessene Seite, 30 von 210 Messungen des Typs)", out)
        self.assertNotIn("/community/` | mobile", out)

    def test_crp_paths_worst_first_then_mobile(self):
        rows = sorted([SP.finish({"path": p, "device": d, "count": 50, "samples": 50, "lcp": l}) for p, d, l in
                       (("/m-ni/", "mobile", 3500), ("/d-poor/", "desktop", 6000), ("/m-poor/", "mobile", 4500), ("/d-ni/", "desktop", 3900),
                        ("/good/", "mobile", 1000))], key=SP.rank_key)
        self.assertEqual([p for p, _ in SP.crp_paths(rows, 3)], ["/m-poor/", "/d-poor/", "/m-ni/"])
        self.assertEqual([p for p, _ in SP.crp_paths(rows, 10)], ["/m-poor/", "/d-poor/", "/m-ni/", "/d-ni/"], "gute Seiten nie")

    def test_low_traffic_falls_back_to_page_types(self):
        """Wenig Verkehr je Seite (Live-Stand Nov. 2026: keine Seite mit 20 Beacons in 7 Tagen): Seitentypen liefern die Pfade."""
        groups = [g(f"/entity/e{i}/", "desktop", 10 * (5 + i), 3000 + 100 * i, si=10) for i in range(6)]      # je 5..10 Beacons
        groups += [g("/", "desktop", 120, 6000, si=10), g("/de/", "desktop", 100, 5800, si=10)]           # 12 + 10 Beacons
        groups += [g(f"/show/episodes/s{i}/", "desktop", 100, 1500, si=10) for i in range(5)]             # gut
        out = run(FakeCF(groups=groups))
        self.assertIn("Keine Seite erreicht 20 Messungen", out)
        self.assertIn("| 1 | `/ (Startseite)` | desktop | 22 | 220 | 5,91 s", out)
        self.assertEqual(out.splitlines()[-1], "CRP_PATHS: / /entity/e5/", "Startseite (schlecht) vor /entity/* (verbesserungswuerdig)")

    def test_unsafe_paths_skipped_for_crp(self):
        """crp-check.yml zerlegt "paths" unquotiert: Pfade mit Leerzeichen oder Glob-Zeichen nie in CRP_PATHS."""
        groups = [g("/a b/", "mobile", 100, 9000), g("/x*/", "mobile", 90, 8800), g("/r[1]/", "mobile", 70, 8400),
                  g("/ok/", "mobile", 60, 5000)]
        out = run(FakeCF(groups=groups))
        self.assertIn("`/a b/`", out, "in der Rangliste weiter sichtbar")
        self.assertEqual(out.splitlines()[-1], "CRP_PATHS: /ok/")
        self.assertEqual(SP.norm_path("/q?/"), "/q", "? beginnt immer die Query")
        # Seitentyp-Fallback: die meistgemessene Seite des Typs wird uebersprungen, wenn sie unsicher ist
        rows = [SP.finish({"path": p, "device": "mobile", "count": n, "samples": n, "lcp": 6000})
                for p, n in (("/t/a b/", 50), ("/t/c?/", 40), ("/t/ok/", 5))]
        types = [SP.finish({"path": "/t/*", "device": "mobile", "count": 95, "samples": 95, "lcp": 6000})]
        picks = SP.crp_paths([], 3, types, rows)
        self.assertEqual([p for p, _ in picks], ["/t/ok/"])
        self.assertIn("5 von 95 Messungen des Typs", picks[0][1])

    def test_limit_reached_warns(self):
        groups = [g(f"/p{i}/", "mobile", 30, 5000) for i in range(4)]
        with patch("sys.stdout") as so:
            out = run(FakeCF(groups=groups), limit=4)
        self.assertIn("Abfragegrenze erreicht (4 Gruppen)", out)
        self.assertIn("Abfragegrenze erreicht", "".join(str(c.args[0]) for c in so.write.call_args_list if c.args))
        self.assertNotIn("Abfragegrenze", run(FakeCF(groups=groups), limit=5))

    def test_empty_and_all_good(self):
        out = run(FakeCF(groups=[]))
        self.assertIn("Keine Web-Vitals-Messungen", out); self.assertEqual(out.splitlines()[-1], "CRP_PATHS:")
        out = run(FakeCF(groups=[g("/", "mobile", 100, 1200)]))
        self.assertIn("kein Labortest nötig", out); self.assertEqual(out.splitlines()[-1], "CRP_PATHS: ")

    def test_rum_start_cutoff(self):
        out = run(FakeCF(), today=dt.date(2026, 11, 2), days=7)
        self.assertIn("gekürzt auf den Start von Web Analytics am 2026-10-29", out)
        self.assertIn("2026-10-29 bis 2026-11-01 (4 Tage", out)
        fake = FakeCF()
        out = run(fake, today=dt.date(2026, 10, 20))
        self.assertIn("vor dem Start", out); self.assertEqual(fake.queries, [], "keine Abfrage vor RUM_START")

    def test_without_introspection_uses_verified_fields_and_fid_fallback(self):
        fake = FakeCF(introspect=False)
        out = run(fake)
        self.assertIn("Introspektion nicht möglich", out)
        self.assertNotIn("timeToFirstByteP75", fake.queries[0]["query"], "TTFB nur nach Bestaetigung im Schema")
        self.assertIn("avg{sampleInterval}", fake.queries[0]["query"], "oeffentlich belegt")
        types = dict(TYPES, q={f: "float64" for f in QUANT_FIELDS if f != "interactionToNextPaintP75"}, d={"requestPath": "string"})
        fake = FakeCF(types=types, groups=[{"count": 50, "dimensions": {"requestPath": "/x/"},
                                            "quantiles": {"largestContentfulPaintP75": 4_500_000, "firstInputDelayP75": 50_000}}])
        out = run(fake)
        self.assertIn("firstInputDelayP75", fake.queries[0]["query"]); self.assertIn("FID p75", out)
        self.assertNotIn("deviceType", fake.queries[0]["query"]); self.assertIn("ohne Geräte-Aufteilung", out)
        self.assertIn("avg{sampleInterval}", fake.queries[0]["query"])
        nosi = FakeCF(types=dict(TYPES, grp={"count": "uint64", "quantiles": "q", "dimensions": "d"}))
        out2 = run(nosi)
        self.assertNotIn("avg{", nosi.queries[0]["query"]); self.assertIn("sampleInterval fehlt", out2)
        self.assertEqual(out.splitlines()[-1], "CRP_PATHS: /x/")

    def test_errors(self):
        with self.assertRaises(cf_rum.RumError):
            run(FakeCF(types=dict(TYPES, account={"other": "x"})))
        with self.assertRaises(cf_rum.RumError) as e:
            run(FakeCF(errors="unknown field deviceType"))
        self.assertIn("unknown field deviceType", str(e.exception))
        env = {"CF_ANALYTICS_TOKEN": "", "CLOUDFLARE_API_TOKEN": "", "CF_ACCOUNT_ID": "", "CLOUDFLARE_ACCOUNT_ID": "", "R2_ACCOUNT_ID": ""}
        with patch.dict(os.environ, env), patch("sys.stdout") as so:
            self.assertEqual(SP.main([]), 1)
        printed = "".join(str(c.args[0]) for c in so.write.call_args_list if c.args)
        self.assertIn("CRP_PATHS:", printed)


# ---------- Seitentypen genau (Freigabe Mirko 8.12.2026) ----------

FILTER_ALL = {"siteTag", "datetime_geq", "datetime_lt", "requestPath", "requestPath_in", "requestPath_like", "OR", "AND"}
DIMS_ALL = {"requestPath": "string", "deviceType": "string", "countryName": "string", "userAgentBrowser": "string", "userAgentOS": "string",
            "largestContentfulPaintElement": "string"}


def tg(count, lcp_ms, ttfb_ms, dims=None, si=1, fcp_ms=900):
    x = g("/", "mobile", count, lcp_ms, fcp_ms=fcp_ms, si=si)
    x["quantiles"]["timeToFirstByteP75"] = ttfb_ms * 1000
    x["dimensions"] = dims or {}
    return x


class FakeExact(FakeCF):
    """Wie FakeCF, dazu Introspektion des Filter-Typs (args/inputFields) und Antworten auf die Typ-Abfragen (Aliase total, b0, b1, ...)."""

    def __init__(self, filter_fields=FILTER_ALL, dims=DIMS_ALL, type_error=None, **kw):
        super().__init__(**kw)
        self.types = dict(self.types, d=dims)
        self.filter_fields, self.type_error, self.type_queries = filter_fields, type_error, []

    def __call__(self, url, data=None, headers=None, timeout=60):
        body = json.loads(data.decode())
        q = body["query"]
        if "inputFields" in q:
            return 200, {"data": {"__type": {"inputFields": [{"name": n} for n in sorted(self.filter_fields)]}}}
        if "args{" in q:
            return 200, {"data": {"__type": {"fields": [{"name": SP.DATASET, "args": [
                {"name": "filter", "type": {"name": None, "kind": "NON_NULL", "ofType": {"name": "RumFilter", "kind": "INPUT_OBJECT"}}},
                {"name": "limit", "type": {"name": "uint64", "kind": "SCALAR"}}]}]}}}
        if "total:" in q:
            self.type_queries.append(body)
            if self.type_error: return 200, {"data": None, "errors": [{"message": self.type_error}]}
            acc = {"total": [tg(270, 2400, 900, si=10)]}
            dims = re.findall(r"(b\d+):%s\([^)]*\)\{[^}]*\}[^}]*\} dimensions\{(\w+)\}" % SP.DATASET, q)
            vals = {"deviceType": [("mobile", 200, 2600, 1000), ("desktop", 70, 1900, 700)],
                    "countryName": [("DE", 150, 2300, 800), ("US", 50, 3100, 2900)],
                    "userAgentBrowser": [("Chrome", 210, 2400, 900)], "userAgentOS": [("Android", 120, 2700, 1100)],
                    "largestContentfulPaintElement": [("img.hero", 180, 2800, 900), ("", 20, 1000, 500)]}
            for alias, d in dims:
                acc[alias] = [tg(n, l, t, {d: v}, si=10) for v, n, l, t in vals[d]]
            return 200, {"data": {"viewer": {"accounts": [acc]}}}
        return super().__call__(url, data, headers, timeout)


# /tag/*: 27 Pfade mit je einem Beacon, TTFB je Pfad sehr verschieden -> der gewichtete Mittelwert taeuscht
TAG_GROUPS = [g(f"/tag/t{i}/", "desktop", 1, 2000 + 50 * i) for i in range(20)] + [g(f"/de/tag/t{i}/", "mobile", 1, 2000) for i in range(7)]
for i, x in enumerate(TAG_GROUPS): x["quantiles"]["timeToFirstByteP75"] = (12000 if i % 3 == 0 else 700) * 1000
TAG_GROUPS.append(g("/show/episodes/a/", "mobile", 120, 1500))   # gut, schnell -> kein Kandidat


class ExactTypeTests(unittest.TestCase):
    def test_exact_query_per_type_with_breakdowns(self):
        fake = FakeExact(groups=TAG_GROUPS)
        out = run(fake)
        self.assertEqual(len(fake.type_queries), 1, "nur der auffaellige Typ /tag/*")
        q = fake.type_queries[0]["query"]
        self.assertIn("requestPath_in:[", q); self.assertIn('"/de/tag/t3/"', q); self.assertNotIn("/show/episodes/", q)
        for d in ("deviceType", "countryName", "userAgentBrowser", "userAgentOS", "largestContentfulPaintElement"):
            self.assertIn("dimensions{%s}" % d, q)
        self.assertIn("total:rumWebVitalsEventsAdaptiveGroups(limit:1,", q)
        self.assertIn("#### `/tag/*` – 27 Messungen auf 27 Pfaden", out)
        self.assertIn("Filter: exakte Pfadliste (27 Pfade)", out)
        sec = out.split("### Seitentypen genau", 1)[1]
        self.assertRegex(sec, r"\| gesamt \| 27 \| 270 \| 2,40 s .*\| 900 ms \| .*nicht belastbar \(Ø 1,0 Messungen je Pfad < 2\) \|")
        self.assertRegex(sec, r"\| gesamt \(genähert, alt\) \| 27 \| 27 \| .*\| 4,47 s \| gut \| nicht belastbar", "alter, gewichteter Wert zum Vergleich")
        self.assertIn("Land (countryName):", sec); self.assertRegex(sec, r"\| `DE` \| 15 \| 150 \| .* \| nicht belastbar \(< 20 Messungen\) \|")
        self.assertIn("LCP-Element (largestContentfulPaintElement):", sec); self.assertIn("`img.hero` | 18 |", sec); self.assertIn("`(leer)`", sec)
        self.assertIn("`mobile` | 20 | 200 |", sec); self.assertRegex(sec, r"`mobile` \| 20 \| 200 \| .*\| belastbar \|")
        self.assertEqual(out.splitlines()[-1], run(FakeCF(groups=TAG_GROUPS)).splitlines()[-1], "CRP_PATHS unveraendert")
        self.assertEqual(run(FakeExact(groups=TAG_GROUPS), type_queries=0), run(FakeCF(groups=TAG_GROUPS, types=dict(TYPES, d=DIMS_ALL)), type_queries=0))

    def test_prefix_filter_when_no_path_list(self):
        fake = FakeExact(groups=TAG_GROUPS, filter_fields={"siteTag", "requestPath_like", "OR"}, dims={"requestPath": "string", "deviceType": "string"})
        out = run(fake)
        q = fake.type_queries[0]["query"]
        self.assertIn('OR:[{requestPath_like:"/tag/%"},{requestPath_like:"/de/tag/%"}', q); self.assertNotIn("requestPath_in", q)
        self.assertNotIn("countryName", q, "nur Dimensionen aus dem Schema")
        self.assertIn("Präfix `/tag/%` in allen Sprachen", out)
        self.assertIsNone(SP._like_patterns("/ (Startseite)"))
        self.assertEqual(SP._like_patterns("/entity/")[:2], ["/entity/", "/de/entity/"])

    def test_no_filter_capability_or_introspection(self):
        fake = FakeExact(groups=TAG_GROUPS, filter_fields={"siteTag", "requestPath"})
        out = run(fake)
        self.assertEqual(fake.type_queries, []); self.assertIn("kein passender Pfadfilter im Schema", out)
        fake = FakeCF(groups=TAG_GROUPS)   # Introspektion ohne args/inputFields
        out = run(fake)
        self.assertEqual(len(fake.queries), 1); self.assertIn("Filter-Typ des Datensatzes per Introspektion nicht ermittelbar", out)
        fake = FakeCF(groups=TAG_GROUPS, introspect=False)
        out = run(fake)
        self.assertEqual(len(fake.queries), 1); self.assertIn("Schema-Introspektion nicht möglich (Pfadfilter nicht bestätigt)", out)

    def test_type_query_error_keeps_report(self):
        out = run(FakeExact(groups=TAG_GROUPS, type_error="unknown arg requestPath_in"))
        self.assertIn("Keine genaue Abfrage: GraphQL fehlgeschlagen", out); self.assertIn("unknown arg requestPath_in", out)
        self.assertTrue(out.splitlines()[-1].startswith("CRP_PATHS:"))

    def test_reliability_and_candidates(self):
        self.assertEqual(SP.reliability(25, 5), "belastbar")
        self.assertEqual(SP.reliability(27, 27), "nicht belastbar (Ø 1,0 Messungen je Pfad < 2)")
        self.assertEqual(SP.reliability(10), "nicht belastbar (< 20 Messungen)")
        self.assertEqual(SP.reliability(10, 10), "nicht belastbar (< 20 Messungen, Ø 1,0 Messungen je Pfad < 2)")
        rows = SP.parse({SP.DATASET: TAG_GROUPS + [g(f"/x/{i}/", "mobile", 30, 5000) for i in range(3)]}, {"lcp": "largestContentfulPaintP75",
                        "ttfb": "timeToFirstByteP75"})
        self.assertEqual([t["path"] for t in SP.type_candidates(rows, 5)], ["/x/*", "/tag/*"], "schlecht vor nur langsamer TTFB")
        self.assertEqual([t["path"] for t in SP.type_candidates(rows, 1)], ["/x/*"])
        self.assertEqual(SP.type_candidates(rows, 5, min_samples=100), [])


if __name__ == "__main__":
    unittest.main()
