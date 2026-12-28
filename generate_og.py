#!/usr/bin/env python3
"""Erzeugt pro Seite ein Teilen-Bild (Open Graph, 1200x630 PNG) aus og-manifest.json mit Chromium (Playwright). Die Liste liegt seit 16.11.2026 in
r2out/ (site_size.r2_only, ~12,5 MB weniger in GitHub Pages; der Site-Worker liefert sie unter /og-manifest.json aus R2), aeltere Baue: docs/.
Schlägt etwas fehl, wird das Standardbild kopiert, damit og:image nie ins Leere zeigt.
Ablage: r2img/og/<pfad>.png (OG_OUT), nicht in docs/ - tools/r2_og_upload.py lädt sie vor dem Deploy in den R2-Bucket (auf main
blockierend), ausgeliefert über https://img.m365.fm/og/<pfad>.png (generate_site.py OG_BASE). So bleibt GitHub Pages unter dem
1-GB-Limit (CLAUDE.md: Bilder nur über img.m365.fm). --fallback-only: ohne Browser nur fehlende Bilder durch das Standardbild ersetzen."""
import base64, hashlib, html, json, os, shutil
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).parent
DOCS = ROOT / "docs"
OUT = ROOT / os.environ.get("OG_OUT", "r2img")   # Zielordner der Bilder (Schluessel im Bucket = Pfad darunter, z. B. og/entity/teams.png)
NAMES = {"de": "Deutsch", "es": "Español", "fr": "Français", "it": "Italiano", "pt": "Português", "nl": "Nederlands", "pl": "Polski", "id": "Bahasa Indonesia",
         "ru": "Русский", "uk": "Українська", "ar": "العربية", "he": "עברית", "ja": "日本語", "ko": "한국어", "en": "International"}
RTL = {"ar", "he"}


def _fonts():
    import base64
    out = ""
    for w in (500, 600, 700):
        for sub, rg in (("latin", "U+0000-00FF,U+2000-206F,U+20AC"), ("latin-ext", "U+0100-02FF,U+1E00-1EFF")):
            f = DOCS / "assets" / "fonts" / f"barlow-condensed-{sub}-{w}-normal.woff2"
            if f.exists():
                out += (f"@font-face{{font-family:'Barlow Condensed';font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(f.read_bytes()).decode()}) format('woff2');unicode-range:{rg}}}")
    return out


FONTS = ""


@lru_cache(maxsize=1)
def portal_art():
    assets = ROOT / "assets"
    fonts = []
    for w in (600, 800):
        for sub, rg in (("latin", "U+0000-00FF,U+2000-206F,U+20AC"), ("latin-ext", "U+0100-02FF,U+1E00-1EFF")):
            data = (assets / "fonts" / f"barlow-{sub}-{w}-normal.woff2").read_bytes()
            fonts.append(f"@font-face{{font-family:Barlow;font-weight:{w};src:url(data:font/woff2;base64,"
                         f"{base64.b64encode(data).decode()}) format('woff2');unicode-range:{rg}}}")
    graphic = base64.b64encode((assets / "find-guide.svg").read_bytes()).decode()
    return "".join(fonts), "data:image/svg+xml;base64," + graphic


def portal_card(item):
    fonts, art = portal_art()
    direction = "rtl" if item["lang"] in RTL else "ltr"
    title = item["title"].removesuffix(" | M365.FM").strip()
    tag = html.escape(NAMES.get(item["lang"], item["lang"]))
    size = 76 if len(title) < 33 else 62 if len(title) < 67 else 50 if len(title) < 95 else 42
    return f"""<!doctype html><meta charset="utf-8"><style>{fonts}
    *{{box-sizing:border-box}}html,body{{margin:0;width:1200px;height:630px;overflow:hidden}}
    body{{font:600 24px/1.2 Barlow,sans-serif;color:#0b1c3c;background:linear-gradient(122deg,#fbfdff,#d6ebff)}}
    header{{border-top:12px solid #0753d9;display:flex;align-items:center;justify-content:space-between;padding:42px 64px}}
    b{{font-weight:800;font-size:53px;letter-spacing:-2px}}b span{{color:#064ed1}}
    header div{{color:#174a91;background:#fff;border:2px solid #bfdbff;padding:10px 24px;border-radius:28px}}
    main{{display:flex;align-items:center;height:423px;padding-inline:64px 21px;gap:12px}}
    h1{{flex:1;margin:0;padding-block:.16em;font:800 {size}px/1.075 Barlow,'Noto Sans',sans-serif;letter-spacing:-.03em;
        overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:8;overflow:hidden;text-wrap:balance}}
    img{{width:438px;flex:none}}
    </style><body dir="{direction}"><header><b dir="ltr">M365<span>.FM</span></b><div>{tag}</div></header>
    <main><h1>{html.escape(title)}</h1><img alt="" src="{art}"></main>"""


def card(item):
    global FONTS
    if item.get("portal") and not item.get("cover"):
        return portal_card(item)
    if not FONTS:
        FONTS = _fonts()
    """1200x630: Folgen-Cover im Seitendesign oben, darunter Absenderzeile. Seiten ohne Cover: Titel-Tafel im gleichen Stil."""
    d = "rtl" if item["lang"] in RTL else "ltr"
    t = html.escape(item["title"].replace(" | M365.FM", ""))
    if item.get("cover"):
        mid = f'<div style="position:absolute;left:0;top:0;width:1200px;height:420px">{item["cover"]}</div>'
        foot_top = 420
        size_note = ""
    else:
        size = 78 if len(t) < 40 else 62 if len(t) < 70 else 50
        mid = (f'<div style="position:absolute;left:64px;right:64px;top:70px;color:#82a7d4;font:600 24px/1 \'Barlow Condensed\',sans-serif;letter-spacing:5px">M365.FM · {html.escape(NAMES.get(item["lang"], "").upper())}</div>'
               f'<h1 style="position:absolute;left:64px;right:64px;top:130px;margin:0;font:700 {size}px/1.04 \'Barlow Condensed\',\'Noto Sans\',sans-serif;text-transform:uppercase;color:#eef0f3">{t}</h1>')
        foot_top = 420
    return f"""<!doctype html><meta charset=utf-8><style>{FONTS}
html,body{{margin:0;width:1200px;height:630px;overflow:hidden}}
body{{position:relative;background:#1d2126;color:#eef0f3;font-family:'Barlow Condensed','Noto Sans','DejaVu Sans',sans-serif}}
body:before{{content:"";position:absolute;inset:0;background-image:linear-gradient(#e9ecef0d 1px,transparent 1px),linear-gradient(90deg,#e9ecef0d 1px,transparent 1px);background-size:40px 40px}}
.f{{position:absolute;left:0;right:0;top:{foot_top}px;bottom:0;border-top:1px solid #e9ecef33;background:#16191c;display:flex;align-items:center;justify-content:space-between;padding:0 64px}}
.b{{font:700 46px/1 'Barlow Condensed',sans-serif;letter-spacing:2px;text-transform:uppercase}}.b i{{color:#82a7d4;font-style:normal}}
.s{{font:600 26px/1.3 'Barlow Condensed',sans-serif;letter-spacing:3px;text-transform:uppercase;color:#98a0ab;text-align:right}}
</style><body dir="{d}">{mid}<div class=f><div class=b>M365<i>.</i>FM <span style="color:#82a7d4;font-size:30px;letter-spacing:4px">DUB</span></div><div class=s>Mirko Peters · Microsoft MVP<br>dub.m365.fm</div></div></body>"""


CARD_VERSION = 1   # bei Aenderungen am Kartenlayout erhoehen, dann werden alle Bilder neu gezeichnet


def manifest():
    """Pfad der og-manifest.json: r2out/ neben docs/ (seit 16.11.2026), sonst docs/; None, wenn es keine gibt."""
    return next((f for f in (DOCS.parent / "r2out" / "og-manifest.json", DOCS / "og-manifest.json") if f.is_file()), None)


def main(fallback_only=False):
    mf = manifest()
    if not mf:
        print("og-manifest.json fehlt (weder r2out/ noch docs/) - keine Teilen-Bilder"); return
    items = json.load(open(mf, encoding="utf-8"))
    default = DOCS / "assets" / "og-default.png"
    if fallback_only:   # eigener Schritt im Bau: auch wenn das Zeichnen (Playwright) scheitert, hat jede Seite ein Bild fuer den Upload
        fallback(items, default); return
    ok = reused = 0
    cache = Path(__file__).parent / ".ogcache"   # Bilder aus frueheren Laeufen (Workflow-Cache), Schluessel = Hash der Karteninhalte
    cache.mkdir(exist_ok=True)
    key = lambda it: hashlib.sha1(json.dumps([it, CARD_VERSION], sort_keys=True, ensure_ascii=False).encode()).hexdigest()
    todo = []
    for it in items:
        out = OUT / it["path"]; hit = cache / (key(it) + ".png")
        out.parent.mkdir(parents=True, exist_ok=True)
        if hit.exists():
            shutil.copy(hit, out); reused += 1
        else:
            todo.append(it)
    live = {key(it) + ".png" for it in items}
    for f in cache.glob("*.png"):   # Bilder zu nicht mehr vorhandenen Seiten verwerfen, damit der Cache klein bleibt
        if f.name not in live:
            f.unlink()
    print(reused, "Bilder aus dem Cache,", len(todo), "neu zu zeichnen")
    try:
        if not todo:
            raise StopIteration
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            br = pw.chromium.launch()
            pg = br.new_page(viewport={"width": 1200, "height": 630})
            for it in todo:
                out = OUT / it["path"]
                try:
                    pg.set_content(card(it))
                    pg.screenshot(path=str(out))
                    shutil.copy(out, cache / (key(it) + ".png"))
                    ok += 1
                except Exception as e:
                    print("OG Fehler", it["path"], str(e)[:80])
            br.close()
    except StopIteration:
        pass
    except Exception as e:
        print("Playwright nicht verfügbar:", str(e)[:120])
    fallback(items, default)
    print(ok + reused, "von", len(items), "Teilen-Bildern bereit")


def fallback(items, default):
    n = 0
    for it in items:
        out = OUT / it["path"]
        if not out.exists() and default.exists():
            out.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(default, out); n += 1
    if n: print(n, "Teilen-Bilder durch das Standardbild ersetzt")


if __name__ == "__main__":
    import sys
    main(fallback_only="--fallback-only" in sys.argv[1:])
