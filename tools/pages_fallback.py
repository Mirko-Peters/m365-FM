"""Rueckfall-Satz fuer GitHub Pages (R2-Vollumzug, Wunsch Mirko 15.12.2026 "alles umziehen").

Im Modus PAGES_MODE=fallback (site.yml) liefert der Site-Worker alles ausser Bildern aus dem R2-Bucket (R2_ALL="1", sitewrk/index.js r2All). GitHub Pages
bekommt dann nicht mehr das ganze docs/ (884 MB am 9.12.2026, Grenze 980 MB), sondern nur diesen Satz - genug, damit bei einem R2-Ausfall Sinnvolles kommt:
  - Kern: CNAME, .nojekyll, robots.txt, ads.txt, IndexNow-Schluessel (<32 hex>.txt), r2-build.txt, build-size.json, .well-known/**
  - Sitemaps: sitemap.xml und die Sitemaps von en/de (die der anderen Sprachen liegen ohnehin nur im Bucket)
  - Seiten: Startseite, 404, Wartungsseite /wartung/ (site_fallback.py), Startseiten der Sprachen, Feeds (feed.xml, <l>/feed.xml), llms.txt, sw.js
  - assets/** (Stile, Skripte, Schriften, Logo) und alle Bilder (der Site-Worker holt Bilder nie aus R2 zuerst)
  - Worker-Daten: Dateien, die der Community-Worker (worker/src, fetch an env.SITE) oder der Site-Worker (show/redirects.json) direkt bei GitHub Pages
    abruft - ein solcher Abruf geht an keinem Worker vorbei durch R2 (siteFetch nimmt Spiegel-Objekte src=docs nicht). Neuer direkter Abruf = neuer
    Eintrag hier oder in data/pages_fallback.json; tests/test_pages_fallback.py (Waechter) wird sonst rot.
  - Zusaetze aus data/pages_fallback.json ({"paths": [...], "patterns": [regex, ...]}).
Nicht im Satz: alle anderen Seiten, Register, Exporte, i18n-units - die kommen aus R2 (der Spiegel laeuft im Rueckfall-Modus im Build-Job VOR dem Deploy).

Aufruf:  python tools/pages_fallback.py <docs> <ziel> [--plan]
  --plan: nur vermessen (je Gruppe Dateien und MB, Step-Summary), nichts schreiben; laeuft in jedem Bau, auch im Modus full. Meldet dazu die Groesse von
          docs/ gegen die 980-MB-Grenze von GitHub Pages (Rueckweg PAGES_MODE=full, s. rueckweg) - Warnung, wenn weniger als RESERVE_WARN Luft bleibt.
  sonst:  Satz nach <ziel> kopieren (Ziel muss leer sein oder fehlen) und den Merker pages-fallback.json schreiben (Gruppen, Zahlen, Bytes). Der Merker
          verhindert, dass jemand <ziel> versehentlich mit tools/r2_site_sync.py spiegelt (Massenmarkierung, dort Abbruch).
Ende 1: Pflichtdatei fehlt, Ziel nicht leer, oder Satz ueber HARD (400 MB). Warnung ab WARN (250 MB)."""
import json, os, re, shutil, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MARK = "pages-fallback.json"
WARN, HARD = 250_000_000, 400_000_000
# Rueckweg PAGES_MODE=full (Gegenpruefung 15.12.2026): nur moeglich, solange docs/ unter der Grenze von site_size.sizes liegt. docs/ wuchs zuletzt um 60-130 MB
# pro Woche (756 -> 812 -> 884 MB): unter RESERVE_WARN Luft ist der Rueckweg in etwa ein bis zwei Wochen weg.
FULL_LIMIT, RESERVE_WARN = 980_000_000, 150_000_000
EXTRA = ROOT / "data" / "pages_fallback.json"
IMG = re.compile(r"\.(png|jpe?g|gif|webp|avif|svg|ico)$", re.I)   # wie sitewrk/index.js IMG und tools/page_hashes.IMG
INDEXNOW = re.compile(r"^[0-9a-f]{32}\.txt$")   # Schluesseldatei (generate_site.INDEXNOW_KEY)
# Pflicht: ohne diese Dateien kein Deploy im Rueckfall-Modus (Ende 1)
REQUIRED = ["CNAME", ".nojekyll", "robots.txt", "index.html", "404.html", "wartung/index.html", "sitemap.xml", "r2-build.txt", "show/redirects.json",
            "episodes.json", "entities.json"]
REQUIRED_RX = [("IndexNow-Schluessel", INDEXNOW), ("/.well-known/", re.compile(r"^\.well-known/.+$"))]
CORE = {"CNAME", ".nojekyll", "robots.txt", "ads.txt", "r2-build.txt", "build-size.json"}
SITEMAPS = re.compile(r"^(?:sitemap\.xml|sitemap-(?:en|de)-[a-z][a-z0-9-]*\.xml)$")   # Index + en/de (site_size.SITEMAP_RX, PAGES_LANGS)
PAGES = {"index.html", "404.html", "wartung/index.html", "feed.xml", "llms.txt", "sw.js"}
PAGES_RX = re.compile(r"^(?:[a-z]{2}/index\.html|[a-z]{2}/feed\.xml)$")
# Direkt abgerufen (worker/src: fetch(env.SITE ...); sitewrk/index.js: show/redirects.json) - Waechter in tests/test_pages_fallback.py
WORKER = {"show/redirects.json", "episodes.json", "entities.json", "entities-src.json", "entities.jsonld", "translation-status.json", "sponsors.json",
          "spreaker-urls.json", "live.json", "topics.json", "quotes.json", "speakers.json", "articles.json", "ui_js_en.json", "blog-content/index.json"}
WORKER_RX = re.compile(r"^(?:m365con_program[a-z0-9_]*\.json|show-notes/[a-z]{2}\.json)$")
GROUPS = ("kern", "sitemaps", "seiten", "assets", "bilder", "worker-daten", "zusatz")


def extra(path=EXTRA):
    """Zusaetze aus data/pages_fallback.json: (Pfade, Muster). Fehlt die Datei oder ist sie kaputt: keine Zusaetze (Warnung)."""
    try: j = json.loads(path.read_text("utf-8")) if path.exists() else {}
    except Exception as e: print("::warning::data/pages_fallback.json unlesbar:", type(e).__name__); j = {}
    paths = {str(x).lstrip("/") for x in j.get("paths", []) if isinstance(x, str) and x.strip()}
    pats = []
    for x in j.get("patterns", []):
        try: pats.append(re.compile(x))
        except (re.error, TypeError): print("::warning::Muster in data/pages_fallback.json ungueltig:", x)
    return paths, pats


_EXTRA = None


def group(rel, ex=None):
    """Gruppe einer Datei (Pfad relativ zu docs/, mit "/") im Rueckfall-Satz oder "" (nicht im Satz)."""
    global _EXTRA
    if ex is None:
        if _EXTRA is None: _EXTRA = extra()
        ex = _EXTRA
    if rel in CORE or INDEXNOW.match(rel) or rel.startswith(".well-known/"): return "kern"
    if SITEMAPS.match(rel): return "sitemaps"
    if rel in PAGES or PAGES_RX.match(rel): return "seiten"
    if rel.startswith("assets/"): return "assets"
    if IMG.search(rel): return "bilder"
    if rel in WORKER or WORKER_RX.match(rel): return "worker-daten"
    paths, pats = ex
    if rel in paths or any(p.match(rel) for p in pats): return "zusatz"
    return ""


keep = lambda rel, ex=None: bool(group(rel, ex))


def plan(src, tops=None):
    """{gruppe: [(rel, bytes)]} und die Zahl aller Dateien in src. tops (dict, optional): Bytes je oberstem Verzeichnis von src (fuer rueckweg)."""
    ex = extra(); out = {g: [] for g in GROUPS}; total = 0
    for f in sorted(src.rglob("*")):
        if not f.is_file(): continue
        total += 1; rel = f.relative_to(src).as_posix(); n = f.stat().st_size
        if tops is not None: t = rel.split("/", 1)[0]; tops[t] = tops.get(t, 0) + n
        g = group(rel, ex)
        if g: out[g].append((rel, n))
    return out, total


def rueckweg(tops, limit=FULL_LIMIT, warn=RESERVE_WARN):
    """Zeilen zum Rueckweg PAGES_MODE=full: docs/ gesamt gegen die Grenze, Luft, Anteil community/ (Variante ohne community/). (Zeilen, Warnung oder "")."""
    tot = sum(tops.values()); rest = limit - tot; com = tops.get("community", 0)
    lines = [f"- Rueckweg PAGES_MODE=full: docs/ {tot / 1e6:.0f} MB von {limit / 1e6:.0f} MB, Luft {rest / 1e6:.0f} MB",
             f"- davon community/ {com / 1e6:.0f} MB (ohne community/: {(tot - com) / 1e6:.0f} MB)"]
    if rest <= 0: w = f"Rueckweg PAGES_MODE=full abgelaufen: docs/ {tot / 1e6:.0f} MB ueber {limit / 1e6:.0f} MB - ein Bau im Modus full bliebe stehen"
    elif rest < warn: w = f"Rueckweg PAGES_MODE=full laeuft bald ab: nur noch {rest / 1e6:.0f} MB Luft bis {limit / 1e6:.0f} MB (Wachstum zuletzt 60-130 MB pro Woche)"
    else: w = ""
    return lines, w


def missing(sel):
    have = {r for v in sel.values() for r, _n in v}
    miss = [r for r in REQUIRED if r not in have]
    miss += [name for name, rx in REQUIRED_RX if not any(rx.match(r) for r in have)]
    return miss


def summary(lines):
    f = os.environ.get("GITHUB_STEP_SUMMARY")
    if not f: return
    try:
        with open(f, "a", encoding="utf-8") as fh: fh.write("\n".join(lines) + "\n")
    except OSError: pass


def main(argv):
    args = [a for a in argv if a != "--plan"]; dry = "--plan" in argv
    if len(args) != 2: print(__doc__); return 2
    src, dst = Path(args[0]), Path(args[1])
    if not src.is_dir(): print(f"::error::{src} fehlt"); return 1
    tops = {}; sel, total = plan(src, tops)
    rw, rw_warn = rueckweg(tops)
    size = sum(n for v in sel.values() for _r, n in v); count = sum(len(v) for v in sel.values())
    rows = [f"| {g} | {len(sel[g])} | {sum(n for _r, n in sel[g]) / 1e6:.1f} |" for g in GROUPS]
    print(f"Rueckfall-Satz{' (Plan)' if dry else ''}: {count} von {total} Dateien, {size / 1e6:.1f} MB - "
          + ", ".join(f"{g} {len(sel[g])}/{sum(n for _r, n in sel[g]) / 1e6:.1f} MB" for g in GROUPS))
    big = sorted(((n, r) for v in sel.values() for r, n in v), reverse=True)[:8]
    print("Groesste Dateien im Satz: " + ", ".join(f"{r} ({n / 1e6:.1f} MB)" for n, r in big))
    miss = missing(sel)
    summary([f"### Rueckfall-Satz fuer GitHub Pages{' (Messung, --plan)' if dry else ''}", f"- {count} von {total} Dateien aus docs/, {size / 1e6:.1f} MB "
             f"(Warnung ab {WARN / 1e6:.0f} MB, Abbruch ab {HARD / 1e6:.0f} MB)", "", "| Gruppe | Dateien | MB |", "|---|---|---|", *rows, "",
             f"- fehlende Pflichtdateien: {', '.join(miss) if miss else 'keine'}", *rw])
    print(" / ".join(x[2:] for x in rw))
    if rw_warn: print("::warning::" + rw_warn)
    if size >= WARN: print(f"::warning::Rueckfall-Satz {size / 1e6:.0f} MB (Warnung ab {WARN / 1e6:.0f} MB)")
    if dry:
        if miss: print("::warning::Rueckfall-Satz: Pflichtdateien fehlen (" + ", ".join(miss) + ") - im Modus fallback wuerde der Bau hier abbrechen")
        return 0
    if miss: print("::error::Rueckfall-Satz: Pflichtdateien fehlen: " + ", ".join(miss) + " - kein Deploy"); return 1
    if size >= HARD: print(f"::error::Rueckfall-Satz {size / 1e6:.0f} MB, hoechstens {HARD / 1e6:.0f} MB - kein Deploy (data/pages_fallback.json pruefen)"); return 1
    if dst.exists() and any(dst.iterdir()): print(f"::error::{dst} ist nicht leer"); return 1
    for v in sel.values():
        for rel, _n in v:
            t = dst / rel; t.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(src / rel, t)
    (dst / MARK).write_text(json.dumps({"generated": time.strftime("%Y-%m-%dT%H:%MZ", time.gmtime()), "files": count, "bytes": size, "docs_files": total,
                                        "groups": {g: len(sel[g]) for g in GROUPS}}, indent=1), encoding="utf-8")
    print(f"Rueckfall-Satz nach {dst} geschrieben (Merker {MARK})")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
