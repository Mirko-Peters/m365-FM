#!/usr/bin/env python3
"""Langsame Seiten fuer echte Nutzer finden (Cloudflare Web Analytics, Web Vitals) - Vorstufe fuer den Lighthouse-Labortest.

Woechentliche Routine (Dienstag): Dieses Werkzeug zeigt, welche Seiten bei echten Besuchern langsam sind (p75 je Pfad und Geraet);
nur diese wenigen Pfade gehen danach in den CRP-Check (.github/workflows/crp-check.yml, Eingabe "paths").

Datenquelle: GraphQL auf Kontoebene, viewer.accounts(filter:{accountTag}).rumWebVitalsEventsAdaptiveGroups, gefiltert auf den siteTag
(Zugang, Token, Konto und siteTag aus tools/cf_rum.py). Felder:
  dimensions { requestPath deviceType }, count (hochgerechnet), avg { sampleInterval } (Messungen = count / sampleInterval), quantiles { largestContentfulPaintP75 interactionToNextPaintP75
  cumulativeLayoutShiftP75 firstContentfulPaintP75 } - Zeiten in MIKROSEKUNDEN, negativ = nicht gemessen; CLS ohne Einheit.
Die Feldnamen werden vor der Abfrage per GraphQL-Introspektion geprueft (INP faellt auf firstInputDelayP75 zurueck, TTFB nur, wenn
timeToFirstByteP75 im Schema steht); ist die Introspektion gesperrt, gelten die oeffentlich belegten Felder oben (Hinweis in der Ausgabe).

Bewertung nach Google (p75): LCP gut <= 2500 ms, schlecht > 4000 ms; INP gut <= 200 ms, schlecht > 500 ms; CLS gut <= 0,1, schlecht > 0,25.
Rangfolge: schlechteste Bewertung (ueber LCP/INP/CLS) zuerst, darin hoeheres p75-LCP zuerst.

Ausgabe (stdout): Markdown-Tabellen (Seiten, gleiche Seite ueber alle Sprachen, Seitentypen), letzte Zeile "CRP_PATHS: <Pfade>"
(Top N, nur ueber "gut", bei gleicher Bewertung mobil zuerst). Hat keine einzelne Seite genug Messungen (bei 10-%-Stichprobe der
Normalfall), kommen die Pfade aus den langsamen Seitentypen: je Typ die meistgemessene Seite. /admin und /cdn-cgi bleiben aussen vor,
Pfade mit Leerzeichen oder * ? [ ] kommen nie in CRP_PATHS (crp-check.yml zerlegt "paths" unquotiert). Erreicht die Abfrage --limit
Gruppen, warnt der Bericht (seltene Pfade abgeschnitten).

Seitentypen genau (Freigabe Mirko 8.12.2026): Die Tabelle "Seitentypen" mittelt p75 je Pfad nach Aufrufen - bei vielen Pfaden mit je einer
Messung irrefuehrend (/tag/*: 27 Beacons auf 27 Pfaden ergaben "TTFB 4,24 s"). Deshalb fragt das Werkzeug fuer jeden auffaelligen Seitentyp
(Bewertung ueber "gut" oder TTFB > 800 ms / FCP > 1,8 s, hoechstens --type-queries Typen, je eine Abfrage) Cloudflare selbst nach dem p75 ueber
alle Messungen des Typs, dazu Aufteilungen nach Geraet, Land (countryName), Browser (userAgentBrowser), Betriebssystem (userAgentOS) und
LCP-Element - jede Dimension nur, wenn sie im Schema steht. Pfadfilter laut Introspektion des Filter-Typs: bevorzugt die exakte Pfadliste
(requestPath_in, Rohpfade aus der ersten Abfrage), sonst Praefixe (OR aus requestPath_like je Sprache). Ohne bestaetigten Filter keine
Zusatzabfrage (Hinweis im Bericht). Werte mit weniger als 20 Messungen oder weniger als 2 Messungen je Pfad im Schnitt heissen
"nicht belastbar". CRP_PATHS und Rangliste bleiben unveraendert (crp-check.yml liest nur CRP_PATHS).
Lauf: python tools/slow_pages.py [--days 7] [--top 3] [--min-samples 20] [--type-queries 5]
"""
import json
import argparse
import datetime as dt
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from tools import cf_rum  # noqa: E402

DATASET = "rumWebVitalsEventsAdaptiveGroups"
# Kennzahl -> (Kandidaten im Schema in Reihenfolge, Einheit). Erste vorhandene gewinnt.
METRICS = (
    ("lcp", ("largestContentfulPaintP75",), "us"),
    ("inp", ("interactionToNextPaintP75", "firstInputDelayP75"), "us"),
    ("cls", ("cumulativeLayoutShiftP75",), "score"),
    ("fcp", ("firstContentfulPaintP75",), "us"),
    ("ttfb", ("timeToFirstByteP75",), "us"),
)
# Ohne Introspektion: nur Felder, die in oeffentlichen Beispielabfragen gegen diesen Datensatz belegt sind
VERIFIED = {"largestContentfulPaintP75", "interactionToNextPaintP75", "cumulativeLayoutShiftP75", "firstContentfulPaintP75"}
THRESHOLDS = {"lcp": (2500, 4000), "inp": (200, 500), "cls": (0.1, 0.25)}   # (gut <=, schlecht >), Google Core Web Vitals
RATING = {0: "gut", 1: "verbesserungswürdig", 2: "schlecht"}
# Sprachpraefixe der Website (Englisch ohne Praefix), wie entity_fill_data.LANGS14
LANGS = ("de", "fr", "es", "it", "nl", "pt", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko")
LANG_RE = re.compile(r"^/(%s)(?=/|$)" % "|".join(LANGS))
DEVICE_ORDER = {"mobile": 0, "tablet": 1, "desktop": 2}
EXCLUDE_RE = re.compile(r"^/(admin|cdn-cgi)(/|$)")   # nicht oeffentlich / Cloudflare-intern: kein Ziel fuer den Labortest
# crp-check.yml zerlegt die Eingabe "paths" unquotiert ("for p in $PATHS_IN"): Leerzeichen trennen, * ? [ ] wuerden als Glob erweitert
UNSAFE_RE = re.compile(r"[\s*?\[\]]")
# Seitentypen genau: Aufteilungen (Ueberschrift, Dimensions-Kandidaten im Schema - jede vorhandene wird eine eigene Aufteilung)
BREAKDOWNS = (("Gerät", ("deviceType",)), ("Land", ("countryName",)), ("Browser", ("userAgentBrowser",)), ("Betriebssystem", ("userAgentOS",)),
              ("LCP-Element", ("largestContentfulPaintElement", "largestContentfulPaintPath", "largestContentfulPaintObjectPath",
                               "largestContentfulPaintObjectHost")))
RELIABLE_MIN, RELIABLE_PER_PATH = 20, 2     # darunter: "nicht belastbar"
NOTICE = {"ttfb": 800, "fcp": 1800}         # Google: TTFB gut <= 0,8 s, FCP gut <= 1,8 s - nur Auswahl der genau abgefragten Seitentypen
MAX_IN = 1000                               # hoechstens so viele Pfade in requestPath_in, sonst Praefixe
BREAKDOWN_ROWS = 8


# ---------- Schema ----------

TYPE_Q = "query($n:String!){__type(name:$n){fields{name type{name kind ofType{name kind ofType{name kind ofType{name kind}}}}}}}"


def _named(t):
    while isinstance(t, dict) and not t.get("name"): t = t.get("ofType")
    return (t or {}).get("name")


def _fields(rum, name):
    st, d = rum.graphql(TYPE_Q, {"n": name})
    t = ((d or {}).get("data") or {}).get("__type") if st == 200 else None
    if not isinstance(t, dict): raise cf_rum.RumError(f"Introspektion fuer {name} nicht moeglich (HTTP {st})")
    return {f["name"]: _named(f.get("type")) for f in t.get("fields") or []}


ARGS_Q = "query($n:String!){__type(name:$n){fields{name args{name type{name kind ofType{name kind ofType{name kind}}}}}}}"
INPUT_Q = "query($n:String!){__type(name:$n){inputFields{name}}}"


def _filter_fields(rum, account_type):
    """Felder des Filter-Eingabetyps von DATASET (z. B. requestPath_in, requestPath_like, OR) per Introspektion; set() wenn nicht ermittelbar."""
    try:
        st, d = rum.graphql(ARGS_Q, {"n": account_type})
        t = ((d or {}).get("data") or {}).get("__type") if st == 200 else None
        f = next((x for x in (t or {}).get("fields") or [] if x.get("name") == DATASET), None)
        arg = next((a for a in (f or {}).get("args") or [] if a.get("name") == "filter"), None)
        name = _named((arg or {}).get("type"))
        if not name: return set()
        st, d = rum.graphql(INPUT_Q, {"n": name})
        t = ((d or {}).get("data") or {}).get("__type") if st == 200 else None
        return {x.get("name") for x in (t or {}).get("inputFields") or [] if x.get("name")}
    except Exception:
        return set()


def schema(rum):
    """{'quantiles': set, 'dimensions': set, 'avg': set} des Web-Vitals-Datensatzes per Introspektion; None, wenn Introspektion nicht geht.
    Wirft RumError, wenn der Datensatz im Schema fehlt."""
    try:
        st, d = rum.graphql("{__schema{queryType{name}}}")
        root = ((((d or {}).get("data") or {}).get("__schema") or {}).get("queryType") or {}).get("name") if st == 200 else None
        if not root: return None
        viewer = _fields(rum, root).get("viewer")
        account = _fields(rum, viewer).get("accounts") if viewer else None
        grp = _fields(rum, account).get(DATASET) if account else None
        if account and not grp: raise LookupError
        if not grp: return None
        g = _fields(rum, grp)
        out = {k: set(_fields(rum, g[k])) if g.get(k) else set() for k in ("quantiles", "dimensions", "avg")}
        out["filter"] = _filter_fields(rum, account)
        return out
    except LookupError:
        raise cf_rum.RumError(f"Datensatz {DATASET} fehlt im GraphQL-Schema des Kontos")
    except cf_rum.RumError:
        return None


def pick_fields(sch):
    """-> ({kennzahl: feldname}, device_dimension: bool, sampling: bool, bestaetigt: bool)."""
    avail = sch["quantiles"] if sch else VERIFIED
    fields = {}
    for key, cands, _ in METRICS:
        f = next((c for c in cands if c in avail), None)
        if f: fields[key] = f
    if "lcp" not in fields: raise cf_rum.RumError("largestContentfulPaintP75 fehlt in den Quantilen des Web-Vitals-Datensatzes")
    device = ("deviceType" in sch["dimensions"]) if sch else True
    sampling = ("sampleInterval" in sch.get("avg", set())) if sch else True
    return fields, device, sampling, sch is not None


def build_query(fields, device, limit, sampling=True):
    dims = "requestPath deviceType" if device else "requestPath"
    return ("query($a:String!,$t:String!,$s:Time!,$u:Time!){viewer{accounts(filter:{accountTag:$a}){"
            f"{DATASET}(limit:{int(limit)},orderBy:[count_DESC],filter:{{siteTag:$t,datetime_geq:$s,datetime_lt:$u}})"
            f"{{count {'avg{sampleInterval} ' if sampling else ''}dimensions{{{dims}}} quantiles{{{' '.join(fields.values())}}}}}"
            "}}}")


# ---------- Auswertung ----------

def norm_path(p):
    """Pfad ohne Host, Query und Fragment; /index.html -> /; doppelte Schraegstriche zusammengefasst."""
    p = re.sub(r"^https?://[^/]+", "", str(p or "").strip())
    p = re.split(r"[?#]", p, maxsplit=1)[0] or "/"
    if not p.startswith("/"): p = "/" + p
    p = re.sub(r"/{2,}", "/", p)
    p = re.sub(r"/index\.html?$", "/", p)
    return p


def strip_lang(p):
    """('/show/x/', 'de') fuer '/de/show/x/'; Englisch -> 'en'."""
    m = LANG_RE.match(p)
    return ((p[m.end():] or "/"), m.group(1)) if m else (p, "en")


def _val(v, unit):
    """Mikrosekunden -> ms; negativ/leer = nicht gemessen (None)."""
    try: v = float(v)
    except (TypeError, ValueError): return None
    if v < 0: return None
    return v / 1000.0 if unit == "us" else v


def rate(key, v):
    if v is None or key not in THRESHOLDS: return None
    good, poor = THRESHOLDS[key]
    return 0 if v <= good else (2 if v > poor else 1)


def _merge(rows, keyf):
    """Zeilen mit gleichem Schluessel zusammenlegen: Messungen addiert, p75 nach hochgerechneten Aufrufen gewichtet gemittelt (Naeherung)."""
    out = {}
    for r in rows:
        k = keyf(r)
        m = out.setdefault(k, {"path": r["path"], "device": r["device"], "count": 0, "samples": 0, "langs": set(), "raw": set(), "paths": set(),
                               "_w": {}, "_n": {}})
        m["count"] += r["count"]; m["samples"] += r["samples"]; m["langs"] |= r.get("langs") or set(); m["raw"] |= r.get("raw") or set()
        m["paths"] |= r.get("paths") or {r["path"]}
        for key, *_ in METRICS:
            if r.get(key) is not None:
                m["_w"][key] = m["_w"].get(key, 0.0) + r[key] * r["count"]; m["_n"][key] = m["_n"].get(key, 0) + r["count"]
    for m in out.values():
        for key, *_ in METRICS: m[key] = (m["_w"][key] / m["_n"][key]) if m["_n"].get(key) else None
        del m["_w"], m["_n"]
        finish(m)
    return list(out.values())


def finish(r):
    rs = {k: rate(k, r.get(k)) for k in THRESHOLDS}
    worst = max((v for v in rs.values() if v is not None), default=None)
    r["severity"] = worst if worst is not None else -1
    r["rating"] = "-" if worst is None else RATING[worst] + (f" ({', '.join(k.upper() for k, v in rs.items() if v == worst)})" if worst else "")
    return r


def rank_key(r):
    return (-r["severity"], -(r.get("lcp") or 0), -r["samples"], DEVICE_ORDER.get(r["device"], 9), r["path"])


def _measure(g, fields):
    """Eine GraphQL-Gruppe -> {count, samples, lcp, inp, ...}. count ist bei Adaptive-Datensaetzen hochgerechnet (Beacons x sampleInterval);
    samples = echte Beacons (Mindestmessungen gelten dafuer)."""
    units = {k: u for k, _, u in METRICS}
    count = int(g.get("count") or 0)
    try: si = max(1.0, float((g.get("avg") or {}).get("sampleInterval") or 1))
    except (TypeError, ValueError): si = 1.0
    r = {"count": count, "samples": max(1, round(count / si)) if count else 0}
    q = g.get("quantiles") or {}
    for key, f in fields.items(): r[key] = _val(q.get(f), units[key])
    return r


def parse(acc, fields):
    """GraphQL-Gruppen -> normalisierte, zusammengelegte Zeilen je (Pfad, Geraet)."""
    raw = []
    for g in acc.get(DATASET) or []:
        dims = g.get("dimensions") or {}
        path = norm_path(dims.get("requestPath"))
        if EXCLUDE_RE.match(strip_lang(path)[0]): continue
        r = dict(_measure(g, fields), path=path, device=str(dims.get("deviceType") or "alle").lower(), langs={strip_lang(path)[1]},
                 raw={str(dims.get("requestPath") or "")})
        if r["count"] > 0: raw.append(r)
    return _merge(raw, lambda r: (r["path"], r["device"]))


def page_type(path):
    """Seitentyp ohne Sprachpraefix: '/' -> Startseite; '/entity/' bleibt; '/entity/x/' -> '/entity/*';
    ab drei Segmenten die ersten zwei: '/show/episodes/x/' -> '/show/episodes/*', '/community/u/a/blog/b/' -> '/community/u/*'."""
    p, _ = strip_lang(path)
    seg = [s for s in p.split("/") if s]
    if not seg: return "/ (Startseite)"
    if len(seg) == 1: return f"/{seg[0]}/"
    return "/" + "/".join(seg[:1 if len(seg) == 2 else 2]) + "/*"


def _worst_first(rows):
    """Nur Zeilen ueber 'gut'; schlechteste Bewertung zuerst, bei gleicher Bewertung mobil zuerst, sonst Rang (stabil)."""
    return sorted((r for r in rows if r["severity"] >= 1), key=lambda r: (-r["severity"], r["device"] != "mobile"))


def crp_paths(ranked, top, types=(), rows=()):
    """Top-N-Pfade fuer den Labortest -> [(pfad, grund)], jeder Pfad einmal.
    1. einzelne Seiten mit genug Messungen ueber 'gut' (ranked);
    2. reicht das nicht (wenig Verkehr je Seite), je langsamem Seitentyp die meistgemessene Seite dieses Typs und Geraets.
    Pfade mit Leerzeichen oder Glob-Zeichen (UNSAFE_RE) bleiben aussen vor - sie wuerden die Eingabe "paths" von crp-check.yml zerlegen."""
    out = []
    for r in _worst_first(ranked):
        if len(out) >= top: break
        if r["path"] not in (p for p, _ in out) and not UNSAFE_RE.search(r["path"]):
            out.append((r["path"], f"Seite: {r['rating']}, {r['device']}"))
    for t in _worst_first(types):
        if len(out) >= top: break
        cands = sorted((r for r in rows if page_type(r["path"]) == t["path"] and r["device"] == t["device"]
                        and r["path"] not in (p for p, _ in out) and not UNSAFE_RE.search(r["path"])),
                       key=lambda r: (-r["samples"], -(r.get("lcp") or 0), r["path"]))
        if cands: out.append((cands[0]["path"], f"Seitentyp {t['path']}: {t['rating']}, {t['device']} "
                                                f"(meistgemessene Seite, {cands[0]['samples']} von {t['samples']} Messungen des Typs)"))
    return out


# ---------- Seitentypen genau (p75 von Cloudflare je Typ) ----------

def type_candidates(rows, max_n, min_samples=20):
    """Auffaellige Seitentypen ueber alle Geraete (wie die Typ-Tabelle ab min_samples Messungen): Bewertung ueber 'gut' oder TTFB/FCP ueber
    NOTICE; schlechteste zuerst, hoechstens max_n."""
    types = _merge([dict(r, path=page_type(r["path"]), device="alle") for r in rows], lambda r: r["path"])
    def notice(t): return any((t.get(k) or 0) > v for k, v in NOTICE.items())
    cand = [t for t in types if t["samples"] >= min_samples and (t["severity"] >= 1 or notice(t))]
    return sorted(cand, key=lambda t: (-t["severity"], -notice(t), -t["samples"], t["path"]))[:max(0, max_n)]


def _like_patterns(type_path):
    """Praefixe (requestPath_like) fuer einen Seitentyp in allen Sprachen; None fuer die Startseite (kein Praefix)."""
    if not type_path.startswith("/") or " " in type_path: return None
    base = type_path[:-1] + "%" if type_path.endswith("/*") else type_path
    return [base] + [f"/{lang}{base}" for lang in LANGS]


def path_filter(t, ff):
    """-> (GraphQL-Filterteil, Beschreibung) oder (None, Grund). Bevorzugt exakt (requestPath_in), sonst Praefixe (OR aus requestPath_like)."""
    raw = sorted(p for p in t.get("raw") or () if p)
    if "requestPath_in" in ff and 0 < len(raw) <= MAX_IN:
        return "requestPath_in:" + json.dumps(raw, ensure_ascii=False), f"exakte Pfadliste ({len(raw)} Pfade)"
    pats = _like_patterns(t["path"])
    if pats and "requestPath_like" in ff and "OR" in ff:
        return ("OR:[" + ",".join("{requestPath_like:%s}" % json.dumps(x, ensure_ascii=False) for x in pats) + "]",
                f"Präfix `{pats[0]}` in allen Sprachen (genähert: enthält auch tiefere Pfade)")
    return None, "kein passender Pfadfilter im Schema (requestPath_in bzw. requestPath_like mit OR)"


def breakdown_dims(sch):
    """[(Ueberschrift, Dimension)] fuer die Dimensionen, die im Schema stehen (LCP-Element: jede vorhandene Variante)."""
    have = (sch or {}).get("dimensions") or set()
    return [(label, d) for label, cands in BREAKDOWNS for d in cands if d in have]


def build_type_query(fields, flt, dims, sampling=True):
    f = "filter:{siteTag:$t,datetime_geq:$s,datetime_lt:$u,%s}" % flt
    sel = f"count {'avg{sampleInterval} ' if sampling else ''}quantiles{{{' '.join(fields.values())}}}"
    parts = [f"total:{DATASET}(limit:1,{f}){{{sel}}}"]
    parts += [f"b{i}:{DATASET}(limit:{BREAKDOWN_ROWS},orderBy:[count_DESC],{f}){{{sel} dimensions{{{d}}}}}" for i, (_, d) in enumerate(dims)]
    return "query($a:String!,$t:String!,$s:Time!,$u:Time!){viewer{accounts(filter:{accountTag:$a}){" + " ".join(parts) + "}}}"


def reliability(samples, paths=None):
    """'' = belastbar, sonst Grund fuer 'nicht belastbar'."""
    why = []
    if samples < RELIABLE_MIN: why.append(f"< {RELIABLE_MIN} Messungen")
    if paths and samples / paths < RELIABLE_PER_PATH: why.append(f"Ø {samples / paths:.1f} Messungen je Pfad".replace(".", ",") + f" < {RELIABLE_PER_PATH}")
    return ("nicht belastbar (" + ", ".join(why) + ")") if why else "belastbar"


def parse_type(acc, fields, dims, t):
    """Antwort einer Typ-Abfrage -> {type, paths, total, approx, parts:[(Ueberschrift, [Zeilen])]}."""
    tot = (acc.get("total") or [None])[0]
    total = finish(dict(_measure(tot, fields), label="gesamt")) if isinstance(tot, dict) and int(tot.get("count") or 0) > 0 else None
    parts = []
    for i, (label, d) in enumerate(dims):
        rows = []
        for g in acc.get(f"b{i}") or []:
            m = _measure(g, fields)
            if m["count"] <= 0: continue
            v = (g.get("dimensions") or {}).get(d)
            rows.append(finish(dict(m, label=str(v) if v not in (None, "") else "(leer)")))
        if rows: parts.append((f"{label} ({d})", rows))
    return {"type": t["path"], "paths": len(t.get("paths") or ()), "total": total, "approx": t, "parts": parts}


def exact_types(rum, sch, fields, sampling, rows, since, until, max_n, min_samples=20):
    """Je auffaelligem Seitentyp eine Abfrage -> ([Ergebnis], Hinweis). Fehler einzelner Abfragen landen im Ergebnis (kein Abbruch)."""
    if max_n <= 0: return [], ""
    if not sch: return [], "Genaue Seitentyp-Werte nicht abgefragt: Schema-Introspektion nicht möglich (Pfadfilter nicht bestätigt)."
    ff = sch.get("filter") or set()
    if not ff: return [], "Genaue Seitentyp-Werte nicht abgefragt: Filter-Typ des Datensatzes per Introspektion nicht ermittelbar."
    dims = breakdown_dims(sch)
    out = []
    for t in type_candidates(rows, max_n, min_samples):
        flt, how = path_filter(t, ff)
        if not flt:
            out.append({"type": t["path"], "approx": t, "error": how}); continue
        try:
            acc = rum.query(build_type_query(fields, flt, dims, sampling), since, until)
        except cf_rum.RumError as e:
            out.append({"type": t["path"], "approx": t, "error": str(e)}); continue
        out.append(dict(parse_type(acc, fields, dims, t), filter=how))
    return out, ("" if out else "Kein Seitentyp auffällig – keine Zusatzabfrage.")


# ---------- Ausgabe ----------

def _ms(v):
    if v is None: return "–"
    return f"{v / 1000:.2f} s".replace(".", ",") if v >= 1000 else f"{v:.0f} ms"


def _cls(v):
    return "–" if v is None else f"{v:.3f}".replace(".", ",")


def _table(rows, fields, first_col="Seite", extra=None):
    cols = [("lcp", "LCP p75", _ms), ("inp", "INP p75" if fields.get("inp", "").startswith("interaction") else "FID p75", _ms),
            ("cls", "CLS p75", _cls), ("fcp", "FCP p75", _ms), ("ttfb", "TTFB p75", _ms)]
    cols = [c for c in cols if c[0] in fields]
    head = ["#", first_col, "Gerät", "Messungen", "Aufrufe (hochger.)"] + [c[1] for c in cols] + ([extra[0]] if extra else []) + ["Bewertung"]
    lines = ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
    for i, r in enumerate(rows, 1):
        cells = [str(i), f"`{r['path']}`", r["device"], str(r["samples"]), str(r["count"])] + [f(r.get(k)) for k, _, f in cols]
        if extra: cells.append(extra[1](r))
        cells.append(r["rating"])
        lines.append("| " + " | ".join(cells) + " |")
    return lines


def _exact_table(rows, fields, paths=None, first=None):
    cols = [("lcp", "LCP p75", _ms), ("inp", "INP p75" if fields.get("inp", "").startswith("interaction") else "FID p75", _ms),
            ("cls", "CLS p75", _cls), ("fcp", "FCP p75", _ms), ("ttfb", "TTFB p75", _ms)]
    cols = [c for c in cols if c[0] in fields]
    head = [first or "Aufteilung", "Messungen", "Aufrufe (hochger.)"] + [c[1] for c in cols] + ["Bewertung", "Belastbarkeit"]
    lines = ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
    for r in rows:
        label = str(r["label"]).replace("|", "\\|").replace("\n", " ")[:80]
        cells = [f"`{label}`" if r["label"] not in ("gesamt", "gesamt (genähert, alt)") else label, str(r["samples"]), str(r["count"])]
        cells += [f(r.get(k)) for k, _, f in cols] + [r["rating"], reliability(r["samples"], paths if r.get("_total") else None)]
        lines.append("| " + " | ".join(cells) + " |")
    return lines


def exact_section(exact, fields, note=""):
    if not exact and not note: return []
    out = ["### Seitentypen genau (p75 von Cloudflare über alle Messungen des Typs)", "",
           "Die Tabelle oben mittelt p75 je Pfad nach Aufrufen – bei vielen Pfaden mit je einer Messung irreführend. Hier rechnet Cloudflare "
           f"das p75 selbst. „nicht belastbar“: weniger als {RELIABLE_MIN} Messungen oder im Schnitt weniger als {RELIABLE_PER_PATH} je Pfad.", ""]
    if note: out += [note, ""]
    for x in exact:
        a = x["approx"]
        out.append(f"#### `{x['type']}` – {a['samples']} Messungen auf {len(a.get('paths') or ())} Pfaden")
        out.append("")
        if x.get("error"):
            out += [f"Keine genaue Abfrage: {x['error']}", ""]; continue
        out += [f"Filter: {x['filter']}", ""]
        rows = [dict(a, label="gesamt (genähert, alt)", _total=True)]
        if x["total"]: rows.insert(0, dict(x["total"], label="gesamt", _total=True))
        out += _exact_table(rows, fields, x["paths"]) + [""]
        if not x["total"]: out += ["Cloudflare liefert für diesen Filter keine Messungen.", ""]
        for title, part in x["parts"]:
            out += [f"{title}:", ""] + _exact_table(part, fields) + [""]
    return out


def report(rows, fields, device, confirmed, since, until, clamped, min_samples, top, max_rows=25, sampling=True, truncated=0, exact=(), exact_note=""):
    out = ["## Langsame Seiten bei echten Nutzern (Cloudflare Web Analytics)", ""]
    n = (until - since).days + 1
    out.append(f"Zeitraum: {since} bis {until} ({n} {'Tag' if n == 1 else 'Tage'}, UTC)"
               + (f" – gekürzt auf den Start von Web Analytics am {cf_rum.RUM_START}" if clamped else "")
               + f" · mindestens {min_samples} Messungen (echte Beacons) je Seite und Gerät"
               + ("" if device else " · ohne Geräte-Aufteilung (Dimension deviceType fehlt im Schema)"))
    out.append("Grenzwerte (Google, p75): LCP gut ≤ 2,5 s, schlecht > 4 s · INP gut ≤ 200 ms, schlecht > 500 ms · CLS gut ≤ 0,1, schlecht > 0,25")
    out.append(f"Felder: {', '.join(fields.values())} "
               + ("(per Schema-Introspektion bestätigt)" if confirmed else "(Introspektion nicht möglich – öffentlich belegte Feldnamen)"))
    if not sampling: out.append("Hinweis: avg.sampleInterval fehlt im Schema – Messungen = hochgerechnete Aufrufe (Stichprobe nicht herausrechenbar).")
    if truncated:
        out.append(f"**Achtung: Abfragegrenze erreicht ({truncated} Gruppen).** Die seltensten Pfade fehlen, Seitentypen und Sprachsummen "
                   "sind dadurch verzerrt – `--limit` erhöhen oder `--days` senken.")
    out.append("")
    total, beacons = sum(r["count"] for r in rows), sum(r["samples"] for r in rows)
    kept = sorted((r for r in rows if r["samples"] >= min_samples), key=rank_key)
    if not rows:
        out += ["**Keine Web-Vitals-Messungen im Zeitraum.** (Datensatz leer – Web Analytics aktiv? Beacon auf den Seiten?)", "", "CRP_PATHS:"]
        return "\n".join(out)
    out.append(f"{beacons} Messungen (hochgerechnet {total} Aufrufe) auf {len({r['path'] for r in rows})} Pfaden; "
               f"{len(kept)} Zeilen (Pfad × Gerät) mit genug Messungen, {sum(1 for r in rows if r['samples'] < min_samples)} ausgelassen. "
               "p75 einer Seite ist erst ab einigen Dutzend Messungen belastbar.")
    out.append("")
    if kept:
        out += [f"### Rangliste (Top {min(max_rows, len(kept))} von {len(kept)})", ""] + _table(kept[:max_rows], fields) + [""]
    else:
        out += [f"Keine Seite erreicht {min_samples} Messungen – `--min-samples` senken oder `--days` erhöhen.", ""]
    # Nur Anzeige: gleiche Seite ueber alle Sprachen zusammengefasst
    merged = _merge([dict(r, path=strip_lang(r["path"])[0]) for r in rows], lambda r: (r["path"], r["device"]))
    merged = sorted((m for m in merged if m["samples"] >= min_samples and len(m["langs"]) > 1), key=rank_key)
    if merged:
        out += ["### Gleiche Seite, alle Sprachen zusammen (nur Anzeige, p75 gewichtet genähert)", ""]
        out += _table(merged[:10], fields, "Seite ohne Sprachpräfix", ("Sprachen", lambda r: " ".join(sorted(r["langs"])))) + [""]
    types = sorted((m for m in _merge([dict(r, path=page_type(r["path"])) for r in rows], lambda r: (r["path"], r["device"]))
                    if m["samples"] >= min_samples), key=rank_key)
    if types:
        out += ["### Seitentypen (alle Sprachen, p75 gewichtet genähert – nur Vorauswahl, genaue Werte darunter)", ""]
        out += _table(types[:15], fields, "Seitentyp") + [""]
    out += exact_section(list(exact or ()), fields, exact_note)
    picks = crp_paths(kept, top, types, rows)
    if picks:
        out += [f"### Für den CRP-Check (crp-check.yml, Eingabe „paths“): {len(picks)} Pfad(e)", "",
                "Schlechteste Bewertung zuerst, bei gleicher Bewertung mobil zuerst; erst einzelne Seiten mit genug Messungen, "
                "dann je langsamem Seitentyp die meistgemessene Seite.", ""]
        out += [f"- `{p}` – {why}" for p, why in picks]
    else:
        out.append("Keine Seite und kein Seitentyp mit genug Messungen liegt über „gut“ – diese Woche ist kein Labortest nötig.")
    out += ["", "CRP_PATHS: " + " ".join(p for p, _ in picks)]
    return "\n".join(out)


def run(days=7, top=3, min_samples=20, limit=5000, today=None, rum=None, type_queries=5):
    """limit = max. Gruppen (Pfad x Geraet, orderBy count_DESC); wird es erreicht, warnt der Bericht (seltene Pfade abgeschnitten)."""
    today = today or dt.datetime.now(dt.timezone.utc).date()
    until = today - dt.timedelta(days=1)                      # nur abgeschlossene Tage
    since, until, clamped = cf_rum.clamp(until - dt.timedelta(days=max(1, days) - 1), until)
    if since is None:
        return (f"## Langsame Seiten\n\nZeitraum liegt vollständig vor dem Start von Web Analytics ({cf_rum.RUM_START}) – keine Daten.\n\nCRP_PATHS:")
    rum = rum or cf_rum.Rum.connect()
    sch = schema(rum)
    fields, device, sampling, confirmed = pick_fields(sch)
    acc = rum.query(build_query(fields, device, limit, sampling), since, until)
    n = len(acc.get(DATASET) or [])
    if n >= limit: cf_rum.warn(f"Abfragegrenze erreicht: {n} Gruppen (limit {limit}) - seltene Pfade fehlen, Seitentypen verzerrt")
    rows = parse(acc, fields)
    exact, note = exact_types(rum, sch, fields, sampling, rows, since, until, type_queries, min_samples)
    if n >= limit and exact: note = (note + " " if note else "") + "Pfadlisten unvollständig (Abfragegrenze erreicht)."
    return report(rows, fields, device, confirmed, since, until, clamped, min_samples, top, sampling=sampling,
                  truncated=n if n >= limit else 0, exact=exact, exact_note=note)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--days", type=int, default=7)
    ap.add_argument("--top", type=int, default=3)
    ap.add_argument("--min-samples", type=int, default=20)
    ap.add_argument("--limit", type=int, default=5000, help="max. Gruppen (Pfad × Gerät) aus der API")
    ap.add_argument("--type-queries", type=int, default=5, help="max. auffällige Seitentypen mit eigener Abfrage (0 = aus)")
    a = ap.parse_args(argv)
    try:
        print(run(a.days, a.top, a.min_samples, a.limit, type_queries=a.type_queries), flush=True)
    except cf_rum.RumError as e:
        cf_rum.warn(str(e))
        print(f"## Langsame Seiten\n\n**Abfrage fehlgeschlagen:** {e}\n\nCRP_PATHS:", flush=True)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
