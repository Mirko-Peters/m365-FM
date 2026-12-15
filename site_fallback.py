"""Wartungs- und Rueckfallseite /wartung/ (R2-Vollumzug, Wunsch Mirko 15.12.2026 "alles umziehen").

Der Site-Worker (sitewrk/index.js, outage) zeigt sie mit Status 503 und Retry-After, wenn der R2-Bucket nicht lesbar ist und GitHub Pages die angefragte
Adresse nicht hat (im Modus PAGES_MODE=fallback haelt GitHub Pages nur den Rueckfall-Satz, tools/pages_fallback.py). Deshalb ist die Seite
eigenstaendig: Stile im Kopf, kein Skript, keine Schrift, das Logo nur aus /assets/ (liegt im Rueckfall-Satz). Englisch und Deutsch auf einer Seite,
noindex, nicht in den Sitemaps (write traegt nichts in die Sitemap ein). Liegt in docs/ (nicht r2out/): sie muss gerade dann da sein, wenn R2 fehlt."""
import html

PATH = "wartung/index.html"
TITLE = "Maintenance / Wartung | M365.FM"
DESC = "M365.FM is briefly unavailable. Please try again in a few minutes. M365.FM ist kurz nicht erreichbar."


def page(base):
    """HTML der Wartungsseite; base = https://www.m365.fm (Links und canonical)."""
    b = html.escape(base.rstrip("/"), quote=True)
    css = ("body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:40em;margin:3em auto;padding:0 1em;line-height:1.55;color:#1b1b1f;background:#fff}"
           "h1{font-size:1.6rem;margin:.4em 0}h2{font-size:1.2rem;margin:1.6em 0 .3em}a{color:#b4232a}.mut{color:#555}"
           "@media (prefers-color-scheme:dark){body{background:#121214;color:#eee}.mut{color:#aaa}a{color:#ff8a80}}")
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<meta name="robots" content="noindex"><title>{html.escape(TITLE)}</title><meta name="description" content="{html.escape(DESC, quote=True)}">'
            f'<link rel="canonical" href="{b}/wartung/"><link rel="icon" href="{b}/assets/favicon.svg" type="image/svg+xml"><style>{css}</style></head>'
            f'<body><main id="main"><p><img src="{b}/assets/favicon.svg" width="48" height="48" alt="M365.FM"></p>'
            f'<h1>We will be right back</h1><p>This page is briefly unavailable while our storage recovers. Please try again in a few minutes.</p>'
            f'<p class="mut">The start page, the podcast feed and the sitemaps stay available.</p>'
            f'<section lang="de"><h2>Gleich wieder da</h2><p>Diese Seite ist kurz nicht erreichbar, weil unser Speicher gerade nicht antwortet. Bitte in ein paar Minuten erneut versuchen.</p>'
            f'<p class="mut">Startseite, Feed und Sitemaps bleiben erreichbar.</p></section>'
            f'<p><a href="{b}/">M365.FM</a> · <a href="{b}/de/">Deutsch</a></p></main></body></html>')


def build(write, base):
    """Schreibt /wartung/ (docs/, ueber write des Seitenbaus: Bild-URLs wie ueberall). Kein Sitemap-Eintrag."""
    write(PATH, page(base))
