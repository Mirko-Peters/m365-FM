"""Englische Show-Seite (Nachbau von www.m365.fm / Podpage) unter /show/: Folgen, Seiten, Hosts, Sponsoren, Reviews, Gaeste (als Personen-Entitaeten).
Daten: data/podpage/*.json(.gz); Audio/Transkript aus data/en_episodes.json (fetch_en_episodes.py). Videos sind bewusst ausgeschlossen."""
import site_linkctx as LC   # Beziehungskontext der Linklisten (data/link_context.json)
import site_notes as SNT
import site_shownotes as SNS   # T26: Vollfassungen shownotes/site/<episode_id>.md
import site_extract as SX   # T27: Folgen <-> Entitaeten aus der QA-geprueften Extraktion
import site_topic_crumbs as TC   # zweite BreadcrumbList nach dem Hauptthema (M365.FM > Oberbegriffe > Thema > Folge)
import site_entmatch as EM   # gemeinsamer Namensindex: Folgen je Entitaet, Kontext-Links der Show Notes
import site_ename as EN   # Namen der Entitaeten in der Sprache der Seite (Themen-Chips der Sprachfassungen)
import site_media as MED
import site_img_dims as IMG
import site_infographics as IG   # Kopfbild, Infografiken und og:image (nur mit Freigabe data/infographics_live.json)
from site_design import pager as PG   # Vor/Zurueck am Seitenende (rel=prev/next)
import site_sponsorships as SPM   # T37 Sponsor: Kennzeichnung gesponserter Folgen (data/sponsorships.json)
import site_shownotes_seo as SSEO   # neu geschriebene englische Show Notes (rewrite_shownotes.py)
import site_listen as LST   # "Show folgen"-Knopf (Apple Podcasts/Spotify nach Geraet) unter dem Player der Folgenseiten
import transcript_fmt as TF   # Absaetze und h3/h4 im Transkript (nur mit Freigabe data/transcript_fmt_live.json, Text bleibt Original)
import site_transcripts as TRS   # #266: Transkripte als Dateien neben der Folgenseite (R2)
import site_meta_podcast as MP   # suchintent-freundliche <title>/meta description (reine Funktionen)
import site_index_rule as IR   # Index-Regel "ab 2500 Zeichen eigener Text" (13.11.2026)
import site_spreaker_img as SPI   # kleine Spreaker-Cover-Varianten fuer sichtbare <img> (Ladezeit)
from site_episode_urls import episode_url, sid_owners   # kanonische Folgen-Adresse (eine Quelle); eine Spreaker-ID je Seite
import gzip, json, re, unicodedata, html as _h
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
from datetime import datetime
from site_availability import media, timestamp as _ts
from site_learn import esc, ENTS
from site_i18n import T
from site_taxonomy import TOPICS

D = Path(__file__).parent / "data"
PD = D / "podpage"
SECTIONS = {}   # Folgen-Slug -> {keypoints, faq} aus data/episode_sections/part-*.json
for _f in sorted((Path(__file__).parent / "data" / "episode_sections").glob("part-*.json")) if (Path(__file__).parent / "data" / "episode_sections").exists() else []:
    try: SECTIONS.update(json.loads(_f.read_text("utf-8")))
    except Exception: pass
PER = 100
LIST_EAGER = (True, "auto", "auto")   # Folgenliste: Cover der ersten Karten liegen im ersten Bildschirm (Handy: etwa 3) - nicht lazy, die erste mit fetchpriority=high (LCP)
OK_TAGS = {"p", "br", "strong", "b", "em", "i", "u", "ul", "ol", "li", "h2", "h3", "h4", "blockquote", "a", "code", "pre", "hr", "table", "thead", "tbody", "tr", "th", "td", "img"}
SKIP = {"script", "style", "iframe", "form", "object", "embed"}


class _San(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.o = []; self.skip = 0

    def handle_starttag(self, t, a):
        if t in SKIP: self.skip += 1; return
        if self.skip or t not in OK_TAGS: return
        at = ""
        d = dict(a)
        if t == "a" and d.get("href", "").startswith(("http://", "https://", "/", "#", "mailto:")):
            at = f' href="{esc(d["href"])}" rel="noopener"' + ("" if d["href"].startswith(("/", "#")) else ' target="_blank"')
        if t == "img" and d.get("src", "").startswith("https://"):
            at = f' src="{esc(d["src"])}" alt="{esc(d.get("alt", ""))}" loading="lazy"'
            for name in ("width", "height"):
                if re.fullmatch(r"\d+", d.get(name, "")): at += f' {name}="{d[name]}"'
        elif t == "img": return
        self.o.append(f"<{t}{at}>")

    def handle_endtag(self, t):
        if t in SKIP: self.skip = max(0, self.skip - 1); return
        if self.skip or t not in OK_TAGS or t in ("br", "hr", "img"): return
        self.o.append(f"</{t}>")

    def handle_data(self, d):
        if not self.skip: self.o.append(esc(d))


def san(s):
    p = _San(); p.feed(s or ""); return IMG.enhance("".join(p.o))


def pg_label(lang, n):
    """Linktexte F5: Seitenzahlen der Folgenliste mit Ziel im Namen ('Seite 2 der Folgenliste' statt nur '2')."""
    return f' aria-label="{esc(T(lang, "Page {n} of the episode list", "Seite {n} der Folgenliste").format(n=n))}"'


def platform_episode_links(links, episode_id, legacy_key):
    merged = dict(links.get(legacy_key) or {})
    merged.update(links.get(str(episode_id)) or {})
    return merged


def plain(s):
    return re.sub(r"\s+", " ", _h.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def cover_alt(lang, title):
    """Alt-Text des Folgencovers im Folgenkopf: "Cover: {Titel}" in der Seitensprache (data/py_i18n.json, sonst Englisch); title ist der Titel in dieser Sprache."""
    from site_i18n import T as _T
    return _T(lang, "Cover: {t}", "Cover: {t}").replace("{t}", title or "")


def load(name):
    for f in (PD / f"{name}.json", PD / f"{name}.json.gz"):
        if f.exists():
            data = json.loads((gzip.open(f, "rt", encoding="utf-8") if f.suffix == ".gz" else open(f, encoding="utf-8")).read())
            if name == "guests": return [_fix_name(g) for g in data]
            if name == "episodes":
                # Keep the entire archive as the set of known IDs. A scheduled
                # or hidden item cannot re-enter through an earlier RSS entry.
                visible = [e for e in data if media.due(_ts(e.get("published")) or _ts(e.get("create_time")))]
                return visible + spreaker_extra(data)
            return data
    return []


_NAME_FIX_F = D / "name_fixes.json"   # Schreibweise von Gastnamen, die in der Podpage-Sicherung falsch steht (z. B. Nachname in Versalien)


def _fix_name(g):
    fx = (json.loads(_NAME_FIX_F.read_text("utf-8")).get("guests") or {}) if _NAME_FIX_F.exists() else {}
    to = fx.get(g.get("slug"))
    return {**g, "name": to} if to and to != g.get("name") else g


def _renames():
    """T12: umbenannte Folgen-Slugs (data/slug_renames.json, alt -> neu)."""
    f = D / "slug_renames.json"
    return (json.loads(f.read_text("utf-8")).get("episodes") or {}) if f.exists() else {}


RENAMES = _renames()

# Fruehere Blogbeitraege, deren Podpage-Slug mit "-" beginnt (Podpage hat den Titelteil vor ":" weggelassen). Alte Beitraege und ihre
# Sprachfassungen verlinken sie unter dem Slug des vollen Titels, den es nie gab: Alias -> echter Slug. Die echten Slugs bleiben (bestehende
# Adressen); site_legacy_blog.fix() schreibt die Links beim Bau direkt auf den Beitrag um, redirect_table() leitet die Alias-Adressen per 301 weiter.
BLOG_ALIAS = {
    "private-vs-shared-channels-in-microsoft-teams-a-practical-decision-guide": "-a-practical-decision-guide",
    "a-practical-decision-guide": "-a-practical-decision-guide",
    "ai-stewardship-at-microsoft-sustainable-innovation-with-responsible-ai": "-ai-stewardship-at-microsoft-sustainable-innovation-with-responsible-ai",
}


# Alte Artikel verlinken diese Beiträge unter einem früheren Titel und einige
# Folgen irrtümlich unter /blog/. Nur belegte Links und veröffentlichte Ziele
# berücksichtigen. Ein echter Podpage-Beitrag hat immer Vorrang.
LINKED_ARTICLES = {
    "how-to-build-a-microsoft-365-governance-framework-1": "microsoft-365-governance-framework-1",
    "how-to-connect-copilot-to-salesforce-service-now-and-internal-apis": "connect-copilot-to-salesforce-and-servicenow",
    "microsoft-365-copilot-prompts-for-knowledge-management-strategies-best-practices-and-examples":
        "copilot-prompts-for-knowledge-management-strategies-best-practices-and-examples",
    "microsoft-365-copilot-sensitivity-labels-with-microsoft-purview":
        "copilot-and-sensitivity-labels-in-microsoft-365-a-complete-guide",
    "microsoft-copilot-explained-everything-you-need-to-know":
        "microsoft-365-copilot-explained-everything-you-need-to-know",
    "microsoft-copilot-training-advice": "copilot-training-for-employees-by-role",
    "microsoft-copilot-usage-reporting-and-monitoring-in-microsoft-365":
        "copilot-reporting-and-monitoring-key-strategies-for-microsoft-environments",
    "microsoft-teams-a-complete-guide": "what-is-microsoft-teams-complete-guide",
    "understanding-the-governance-maturity-model-for-microsoft":
        "understanding-the-governance-maturity-model-for-microsoft-",
}
LINKED_EPISODES = {
    "advanced-teams-meeting-extensibility-with-apps-bots",
    "copilot-efficiency-numbers-that-shock-managers",
    "how-teams-governance-drives-collaboration-and-success",
    "how-to-set-up-and-use-microsoft-copilot-in-teams",
    "integrating-dynamics-365-sales-data-into-microsoft-teams",
    "master-internal-newsletters-with-outlook",
    "microsoft-places-exposes-the-hybrid-work-mess",
    "microsoft-teams-governance-illusion-control",
    "step-by-step-guide-to-organizing-projects-in-teams",
    "teams-private-channels-vs-shared-channels-stop-guessing",
    "teams-security-hardening-best-practices",
    "teams-sprawl-fixed-by-this-hidden-mechanic",
    "transforming-project-management-with-microsoft-teams-a-practical-guide",
    "why-copilot-fails-most-businesses",
    "why-microsoft-365-copilot-pays-for-itself",
    "your-teams-notifications-are-dumb-fix-them-with-adaptive-cards",
    "youre-probably-using-teams-channels-wrong",
}


def blog_aliases(slugs):
    """BLOG_ALIAS ohne Eintraege, deren Alias selbst ein Beitrag ist oder deren Ziel fehlt (slugs: Slugs der frueheren Beitraege)."""
    return {a: s for a, s in BLOG_ALIAS.items() if s in slugs and a not in slugs}


def rename_links(h):
    """T12: Links auf einen alten Folgen-Slug (frueher flach /<slug>/ auf Podpage, oder /show/episodes/<slug>/, auch mit Sprachpfad)
    auf die neue Folgenadresse umschreiben. Im Inhalt (Blog, Show Notes) meint die flache Podpage-Adresse immer die Folge."""
    if not RENAMES or not h: return h
    alt = "|".join(re.escape(o) for o in sorted(RENAMES, key=len, reverse=True))
    pat = re.compile(r'href="((?:https?://(?:www\.)?m365\.fm)?)((?:/[a-z]{2})?/show/episodes/|/)(' + alt + r')/?([?#][^"]*)?"')
    return pat.sub(lambda m: f'href="{m.group(1)}{m.group(2) if m.group(2) != "/" else "/show/episodes/"}{RENAMES[m.group(3)]}/{m.group(4) or ""}"', h)


def extra_redirects():
    """Gepruefte Zusatz-Weiterleitungen (data/redirects_extra.json): alte flache Adressen aus Artikeln/Show Notes, die nie eine Seite hatten -> Ziel."""
    f = D / "redirects_extra.json"
    return {k: v["to"] for k, v in (json.loads(f.read_text("utf-8")).get("redirects") or {}).items()} if f.exists() else {}


_EXTRA = []   # einmal je Bau berechnet; load() gibt Kopien heraus
_SLUGS_F = D / "episode_slugs.json"   # Spreaker-ID -> Slug, damit eine Titelaenderung die URL nicht verschiebt (der Seitenbau speichert die Datei)


def _slugify(t, n=80):
    s = re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()).strip("-")
    return s if len(s) <= n else s[:n].rsplit("-", 1)[0]


def spreaker_extra(podpage):
    """T28: Folgen der Hauptshow, die Spreaker kennt (data/en_episodes.json), die Podpage-Sicherung (Stand 30.10.) aber nicht.
    Aufgenommen wird eine Folge nur, wenn (1) sie nach der juengsten Podpage-Folge erschienen ist - aeltere ohne Zuordnung
    sind meist Titelvarianten und waeren doppelt - und (2) ihre Show Notes schon in data/show_notes/en.json stehen (taeglicher
    Abgleich); vorher gaebe es nur eine duenne Seite. Je Spreaker-ID genau ein Datensatz. Der Slug kommt beim ersten Mal aus dem
    Titel und bleibt danach fest (data/episode_slugs.json). show_notes bleibt leer: die Seite rendert die Show Notes aus
    data/show_notes (Markup mit {{link|...}}), Uebersetzungen bekommen kein rohes Markup."""
    if not _EXTRA and podpage:
        _EXTRA.append(_build_extra(podpage))
    return [dict(e) for e in (_EXTRA[0] if _EXTRA else [])]


def _build_extra(podpage):
    out = []
    sn_f, en_f = D / "show_notes" / "en.json", D / "en_episodes.json"
    if not (sn_f.exists() and en_f.exists()): return out
    from email.utils import parsedate_to_datetime
    def ts(x):
        try: return datetime.fromisoformat(str(x)).timestamp()
        except (TypeError, ValueError): return 0
    newest = max((t for e in podpage if (t := ts(e.get("published")) or ts(e.get("create_time"))) <= media.cutoff), default=0)
    known = {spreaker_id(e) for e in podpage} - {""}
    slugs = {e["slug"] for e in podpage}
    stored = json.loads(_SLUGS_F.read_text("utf-8")) if _SLUGS_F.exists() else {}
    tmpl = {k: None for k in podpage[0]}   # wie in der Podpage-Sicherung: fehlende Werte sind null
    sn = json.loads(sn_f.read_text("utf-8")).get("episodes") or {}
    by_id = {str(r.get("id")): r for r in (sn.values() if isinstance(sn, dict) else sn) if isinstance(r, dict) and r.get("id")}
    cands = {}
    for v in json.loads(en_f.read_text("utf-8")).values():   # je Spreaker-ID die juengste Fassung (Titelaenderung = neuer Schluessel)
        sid = str(v.get("spreaker_id") or "")
        if not sid.isdigit() or sid in known: continue
        try:
            pub = parsedate_to_datetime(v["pub"])
        except (KeyError, TypeError, ValueError):
            continue
        if pub.timestamp() > newest and media.due(_ts(v["pub"])): cands[sid] = (pub, v)
    for sid, (pub, v) in sorted(cands.items(), key=lambda kv: kv[1][0]):
        r = by_id.get(sid) or {}
        if not str(r.get("markup") or "").strip(): continue   # Show Notes noch nicht abgeglichen: Seite kommt mit dem naechsten Abgleich
        title = str(r.get("title") or v.get("title") or "").strip()
        if not title: continue
        slug = stored.get(sid)
        if not slug or (slug in slugs):
            slug = base = stored.get(sid) or _slugify(title) or f"episode-{sid}"; n = 2
            while slug in slugs: slug = f"{base}-{n}"; n += 1
        slugs.add(slug); stored[sid] = slug
        iso = pub.isoformat()
        e = dict(tmpl)
        first = re.sub(r"\{\{(?:link|img)\|[^|{}]*\|([^{}]*)\}\}", r"\1", str(r["markup"]).strip().split("\n\n")[0]).replace("*", "")
        summ = plain(first)[:400].rsplit(" ", 1)[0] if len(plain(first)) > 400 else plain(first)   # Kurzfassung fuer Teaser und Uebersetzungen (translate_show)
        e.update({"id": f"sp{sid}", "slug": slug, "name": title, "create_time": iso, "update_time": iso, "published": iso, "show_notes": "",
                  "summary": summ, "image_path": r.get("image") if str(r.get("image") or "").startswith("https://") else None, "season": str(r["season"]) if r.get("season") else None,
                  "number": str(r["number"]) if r.get("number") else None, "hidden": "False", "trailer": "False", "featured": "False", "spreaker_id": sid, "source": "spreaker"})
        out.append(e)
    if stored and stored != (json.loads(_SLUGS_F.read_text("utf-8")) if _SLUGS_F.exists() else {}):
        _SLUGS_F.write_text(json.dumps(dict(sorted(stored.items())), ensure_ascii=False, indent=1) + "\n", "utf-8")
    return out


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()


def day(s):
    return (s or "")[:10]


def thumb_of(e, nrec=None):
    """Bild der Folge: Spreaker-Folgenbild (Podpage-Sicherung oder RSS), sonst YouTube-Vorschau aus dem Video-Link, sonst leer."""
    u = (e.get("image_path") or "")
    if u.startswith("https://") and "None" not in u:
        return u
    m = re.search(r"(?:v=|youtu\.be/)([A-Za-z0-9_-]{11})", e.get("video_link") or "")
    if m:
        return f"https://i.ytimg.com/vi/{m.group(1)}/hqdefault.jpg"
    i = (nrec or {}).get("image") or ""
    return i if i.startswith("https://") else ""


def episode_noindex(e, nrec, has_full, rewritten, text_parts):
    """Englische Folgenseite: noindex? T28: neue Spreaker-Folge ohne Show Notes erst nach dem Show-Notes-Abgleich in den Index. 13.11.2026 (site_index_rule): es sei denn, der
    englische Text der Seite (text_parts: Teaser, Kernpunkte, Show Notes, FAQ, Transkript im HTML) hat >= 2500 Zeichen. Alle anderen Folgen sind index (hier nie noindex)."""
    thin = e.get("source") == "spreaker" and not has_full and not rewritten and not plain(e.get("show_notes")) and not (nrec or {}).get("markup")
    return bool(thin and not IR.long_enough(*text_parts))


def short_desc(e, nrec=None, n=180):
    """Kurzbeschreibung: Zusammenfassung, sonst erster Absatz der Show Notes (Spreaker/Editor), sonst Meta-Beschreibung - an Wortgrenze gekuerzt."""
    t = plain(e.get("summary")) or plain(((nrec or {}).get("markup") or "").split("\n\n")[0].replace("*", "")) or plain(e.get("meta_description")) or plain(e.get("show_notes"))
    t = re.sub(r"\{\{(?:link|img)\|[^|{}]*\|([^{}]*)\}\}", r"\1", t)
    if len(t) <= n:
        return t
    return t[:n].rsplit(" ", 1)[0].rstrip(",;:- ") + "…"


def _lst(v):
    if isinstance(v, str):
        try: v = json.loads(v)
        except Exception: v = []
    return v if isinstance(v, list) else []


def iso_dur(sec):
    try: sec = int(float(sec))
    except Exception: return ""
    if sec <= 0: return ""
    h, m, s_ = sec // 3600, sec % 3600 // 60, sec % 60
    return "PT" + (f"{h}H" if h else "") + (f"{m}M" if m or h else "") + f"{s_}S"


_IDX = {}


_SIDS = {}


def _pslug(t):
    """Slug eines Spreaker-Titels wie die Podpage-Slugs: _slugify ohne Kuerzung, Apostrophe entfallen (Podpage: "Who's" -> "whos")."""
    return _slugify(re.sub(r"['\u2019]", "", t or ""), 10 ** 6)


def _slug_hit(slug, slugs):
    """Podpage-Slug passt zu einem Titel-Slug: gleich oder einer Anfang des anderen (Podpage kuerzt lange Slugs, auch mitten im Wort)."""
    return len(slug or "") >= 15 and any(len(x) >= 15 and (x == slug or x.startswith(slug) or slug.startswith(x)) for x in slugs)


def _EN_SID():
    """Spreaker-IDs der Hauptshow, einmal je Bau. title: norm(Titel) -> ID und pub: [(Unix-Zeit, ID)] aus dem RSS (data/en_episodes.json);
    ititle/ipub dasselbe aus dem Index der Spreaker-API (data/spreaker_index.json, alle Folgen auch ausserhalb des RSS-Fensters, schreibt
    tools/spreaker_urls.py; fehlt er, bleiben sie leer); ids: norm(Titel) -> alle IDs mit diesem Titel (RSS, Show Notes, Index);
    names: ID -> Slugs ihrer Titel; at: ID -> Veroeffentlichungszeiten."""
    if not _SIDS:
        _SIDS.update(title={}, pub=[], ititle={}, ipub=[], ids={}, names={}, at={})
        def add(sid, title, when, src):
            k = norm(title)
            if k: _SIDS["ids"].setdefault(k, set()).add(sid); _SIDS["names"].setdefault(sid, set()).add(_pslug(title))
            if src == "rss" and k: _SIDS["title"].setdefault(k, sid)
            if src == "idx" and k: _SIDS["ititle"].setdefault(k, set()).add(sid)
            t = _ts(when) if when else None
            if t is not None and src != "notes": _SIDS["pub" if src == "rss" else "ipub"].append((t, sid)); _SIDS["at"].setdefault(sid, set()).add(t)
        def read(f):
            try: return json.loads((D / f).read_text("utf-8")) if (D / f).exists() else {}
            except ValueError: return {}
        for k, v in read("en_episodes.json").items():
            if isinstance(v, dict) and str(v.get("spreaker_id") or "").isdigit(): add(str(v["spreaker_id"]), v.get("title") or k, v.get("pub"), "rss")
        sn = (read("show_notes/en.json") or {}).get("episodes") or {}
        for r in (sn.values() if isinstance(sn, dict) else sn):
            if isinstance(r, dict) and str(r.get("id") or "").isdigit(): add(str(r["id"]), r.get("title"), None, "notes")
        ix = read("spreaker_index.json"); ix = ix.get("episodes") if isinstance(ix, dict) else None   # falsche Form (Liste, Text): wie ohne Index
        for sid, v in (ix.items() if isinstance(ix, dict) else ()):
            if str(sid).isdigit() and isinstance(v, dict): add(str(sid), str(v.get("t") or ""), str(v.get("p") or ""), "idx")
    return _SIDS


def _by_time(x, pub, t, slug, only=None):
    """ID per Veroeffentlichungszeit (+-2 min): eine Kandidatin, sonst die eine sekundengleiche, sonst die eine, deren Titel-Slug zum
    Podpage-Slug passt (Podpage hat den Titel umbenannt, der Slug blieb). Nur eindeutige Ergebnisse. -> (ID, Guete) oder ("", 9)"""
    if t is None: return "", 9
    c = {}
    for p, sid in pub:
        if abs(p - t) <= 120 and (only is None or sid in only): c[sid] = min(c.get(sid, 999), abs(p - t))
    if len(c) == 1: sid, d = c.popitem(); return sid, (2 if d <= 1 else 3)
    ex = [s for s, d in c.items() if d <= 1]
    if len(ex) == 1: return ex[0], 2
    sl = [s for s in (ex or c) if _slug_hit(slug, x["names"].get(s, ()))]
    return (sl[0], 4) if len(sl) == 1 else ("", 9)


def spreaker_match(e, nrec=None):
    """(Spreaker-ID, Guete) einer Podpage-Folge. Guete (kleiner = sicherer; build_mapping behaelt bei zwei Seiten mit einer ID die bessere):
    0 Folge stammt aus Spreaker, 1 Titel eindeutig, 2 Zeit sekundengleich, 3 Zeit +-2 min eindeutig, 4 Slug unter mehreren im 2-min-Fenster,
    5 nur Slug (hoechstens 2 Tage auseinander), 6 Titel mehrdeutig und keine Zeit-Entscheidung (alte Regel); ("", 9) ohne Treffer.
    Reihenfolge wie bisher Show Notes, RSS-Titel, RSS-Zeit; erst danach (nur fuer Folgen, die so keine ID bekamen) der Index der
    Spreaker-API (Titel, Zeit) und zuletzt der Slug allein."""
    if e.get("spreaker_id"): return str(e["spreaker_id"]), 0   # T28: Folge stammt direkt aus Spreaker
    x = _EN_SID(); k = norm(e.get("name")); t = _ts(e.get("published")) if e.get("published") else None; slug = e.get("slug") or ""
    hit = str((nrec or {}).get("id") or "") or x["title"].get(k, "")
    same = x["ids"].get(k, set()) | ({hit} if hit else set())
    if hit and len(same) == 1: return hit, 1
    if hit:   # gleicher Titel bei mehreren Spreaker-Folgen (Neu-Upload): Zeit entscheidet unter ihnen, sonst die alte Regel (erster Treffer)
        r = _by_time(x, x["pub"] + x["ipub"], t, slug, same)
        return r if r[0] else (hit, 6)
    r = _by_time(x, x["pub"], t, slug)
    if r[0]: return r
    ii = x["ititle"].get(k, set())   # Index der Spreaker-API: alte Folgen ausserhalb des RSS-Fensters
    if ii and len(same) == 1: return next(iter(ii)), 1
    if ii:
        r = _by_time(x, x["pub"] + x["ipub"], t, slug, same)
        if r[0]: return r
    r = _by_time(x, x["ipub"], t, slug)
    if r[0] or t is None: return r
    sl = {s for s, ns in x["names"].items() if _slug_hit(slug, ns) and any(abs(p - t) <= 2 * 86400 for p in x["at"].get(s, ()))}   # Podpage hat Titel und Zeit geaendert
    return (sl.pop(), 5) if len(sl) == 1 else ("", 9)


def spreaker_id(e, nrec=None):
    """Spreaker-ID einer Podpage-Folge (spreaker_match ohne Guete): Show Notes, Titel (nur eindeutig), Veroeffentlichungszeit (+-2 min, nur
    eindeutig), Index der Spreaker-API, Slug."""
    return spreaker_match(e, nrec)[0]


def episode_index(BASE):
    """Einmal je Bau: alle Folgen der Hauptshow (Podpage-Sicherung) als Datensaetze fuer Entitaetsseiten und Folgenseiten.
    items: slug, title, date, url, Kurzfassung, Kernpunkte/FAQ (Editor, Spreaker, sonst data/episode_sections), Gaeste; eg: Folge -> Gaeste; ge: Gast-Slug -> Folgen."""
    if BASE in _IDX:
        return _IDX[BASE]
    eps = [e for e in load("episodes") if e.get("published") not in (False, "False") and e.get("hidden") not in (True, "True")]
    eps.sort(key=lambda e: e["create_time"], reverse=True)
    guests = [x for x in load("guests") if x.get("hidden") not in (True, "True")]
    gnames = sorted(((gg["name"], gg) for gg in guests if len(gg["name"]) > 5), key=lambda x: -len(x[0]))
    items, eg, ge, by_slug = [], {}, {}, {}
    for e in eps:
        nrec = SNT.get("en", title=e["name"])
        kp, faq = _lst((nrec or {}).get("keypoints")), _lst((nrec or {}).get("faq"))
        if not kp and not faq and e["slug"] in SECTIONS:
            kp, faq = _lst(SECTIONS[e["slug"]].get("keypoints")), _lst(SECTIONS[e["slug"]].get("faq"))
        faq = [x for x in faq if isinstance(x, dict) and x.get("q") and x.get("a")]
        hay = (e["name"] + " " + plain(e.get("show_notes")) + " " + ((nrec or {}).get("markup") or "") + " " + " ".join(p.get("name", "") for p in _lst((nrec or {}).get("persons")))).lower()
        eg[e["slug"]] = [gg for n, gg in gnames if n.lower() in hay][:5]
        for gg in eg[e["slug"]]:
            ge.setdefault(gg["slug"], []).append(e)
        it = {"slug": e["slug"], "lang": "en", "e": {"title": e["name"], "desc": ""}, "date": day(e["create_time"]), "url": episode_url(BASE, "en", e["slug"]),
              "sum": short_desc(e, nrec, 260), "keypoints": [x for x in kp if isinstance(x, str)], "faq": faq, "guests": [gg["slug"] for gg in eg[e["slug"]]],
              "duration": iso_dur((nrec or {}).get("duration")), "number": (str(e.get("number") or "") if str(e.get("number") or "") not in ("None", "") else ""), "season": (str(e.get("season") or "") if str(e.get("season")) != "None" else "")}
        it["_t"] = e["name"].lower(); it["_k"] = " ".join(it["keypoints"] + [x["q"] + " " + x["a"] for x in faq]).lower()
        it["sid"], it["sid_q"] = spreaker_match(e, nrec)   # Spreaker-Folgen-ID (Schluessel der Extraktion shownotes/entities/<id>.json) und Guete der Zuordnung
        items.append(it); by_slug[e["slug"]] = it
    by_sid = sid_owners(items, print)   # eine ID nie auf zwei Seiten (Regel wie build_mapping): die unsicherere Seite verliert die ID ganz, damit
    for e, it in zip(eps, items):       # Extraktion, YouTube-Video, spreaker-pages.json und spreaker-urls.json dieselbe Seite nennen
        if it["sid"] and by_sid.get(it["sid"], it)["slug"] != it["slug"]: it["sid"], it["sid_q"] = "", 9
        _vl = re.search(r"(?:v=|youtu\.be/)([\w-]{11})", str(e.get("video_link") or ""))
        if _vl: it["yt"] = _vl.group(1)   # YouTube-Video der Folge (Podpage)
        if SX.yt_of(it["sid"]) and not it.get("yt"): it["yt"] = SX.yt_of(it["sid"])
    _IDX[BASE] = {"eps": eps, "items": items, "eg": eg, "ge": ge, "by_slug": by_slug, "by_sid": by_sid, "guests": guests}
    return _IDX[BASE]


def ep_hits(BASE):
    """Einmal je Bau: je Folge der Hauptshow die erkannten Entitaeten (gemeinsamer Namensindex site_entmatch) in Titel ("t") und
    Kernpunkten/FAQ ("k"), {id: Nennungen}. Kontext je Folge: QA-gepruefte Extraktion und die sicheren Treffer der Folge selbst; so wird
    "attack surface" nicht Microsoft Surface und "visuals react" nicht React (Audit Linktexte E2)."""
    idx = episode_index(BASE)
    if "hits" in idx:
        return idx["hits"]
    import site_entmatch as EM
    m = EM.shared()
    out = {}
    for it in idx["items"]:
        ctx = {sx for sx, _ in (SX.BY_EPISODE.get(str(it.get("sid"))) or {}).get("entities", [])} if it.get("sid") else set()
        title = it["e"]["title"]; kp = " \n".join(it["keypoints"] + [x["q"] + " " + x["a"] for x in it["faq"]])
        T0 = len(title) + 1
        t, k = {}, {}
        for s0, _, tx, i in m.resolve(title + "\n" + kp, "en", ctx):
            d = t if s0 < T0 else k
            d[i] = d.get(i, 0) + 1
        out[it["slug"]] = {"t": t, "k": k}
    idx["hits"] = out
    return out


def find_episodes(BASE, e, names=None, n=12):
    """Folgen der Hauptshow zu einer Entitaet: im Titel genannt zaehlt 3, je Nennung in Kernpunkten/FAQ 1 (Erkennung ueber site_entmatch, ep_hits);
    die besten n nach Punkten, dann Datum. Gast-Entitaeten bekommen ihre Auftritte (Namensnennung in Titel/Show Notes). names: nur noch fuer
    alte Aufrufer (ohne Wirkung)."""
    idx = episode_index(BASE)
    ext = [idx["by_sid"][sid] for sid in SX.episodes_for(e["id"]) if sid in idx["by_sid"]]   # T27: QA-gepruefte Extraktion nennt die Entitaet (staerkster Beleg)
    app = []
    if e.get("guest") or e.get("type") == "person":
        slug = e["id"][:-6] if e["id"].endswith("-guest") else e["id"]
        app = [idx["by_slug"][x["slug"]] for x in idx["ge"].get(slug, []) if x["slug"] in idx["by_slug"]]
    app = list({x["slug"]: x for x in ext + app}.values())
    if e.get("guest"):
        return app[:n]
    H = ep_hits(BASE)
    hits = []
    for it in idx["items"]:
        h = H.get(it["slug"]) or {}
        sc = 3 * bool((h.get("t") or {}).get(e["id"])) + (h.get("k") or {}).get(e["id"], 0)
        if sc:
            hits.append((sc, it["date"], it))
    hits.sort(key=lambda x: (x[0], x[1]), reverse=True)
    seen = {x["slug"] for x in app}
    return (app + [it for _, _, it in hits if it["slug"] not in seen])[:n]   # Extraktion, dann Auftritte als Gast, dann Folgen, die den Namen nennen


def make_guest_entities():
    """Gaeste -> Personen-Entitaeten (data/guest_entities.json); id = Podpage-Slug, bei Kollision mit Basis-Entitaeten Suffix -guest."""
    gs = load("guests")
    base = {e["id"] for e in json.loads((D / "entities.json").read_text("utf-8"))}
    out = []
    gm = json.loads((D / "guest_merge.json").read_text("utf-8")) if (D / "guest_merge.json").exists() else {}
    merge = gm.get("merge") or {}
    folded = {}   # zusammengefuehrte Entitaets-Dubletten mit einem Gast als Ziel (guest_merge.json "entities"): Altfassung "was" fliesst in den Gast-Eintrag
    for v in (gm.get("entities") or {}).values():
        if isinstance(v, dict) and v.get("to") and isinstance(v.get("was"), dict):
            folded.setdefault(v["to"], []).append(v["was"])
    for g in gs:
        if g.get("hidden") in (True, "True") or g["slug"] in merge: continue   # doppelter Gast: kein eigener Eintrag, siehe data/guest_merge.json
        i = g["slug"] + ("-guest" if g["slug"] in base else "")
        bio = plain(g.get("bio"))
        same = [g[k] for k in ("linkedin_link", "twitter_link", "youtube_link", "instagram_link", "facebook_link", "threads_link", "bluesky_link", "mastodon_link", "tiktok_link", "twitch_link", "wikipedia_link", "imdb_link") if g.get(k)]
        rec = {"id": i, "type": "person", "name": g["name"], "aliases": [], "desc": {"en": bio, "de": bio}, "web": g.get("website") or "", "same_as": same, "job": g.get("title") or "", "rel": [],
               "image": g.get("image_path") or "", "guest": True}
        for w in folded.get(i, []):   # nichts verlieren: Namen als Alias, rel-Kanten, Profile, Firma (Gast-Angaben gehen vor)
            for a in [w.get("name")] + list(w.get("aliases") or []):
                if a and a.strip() != rec["name"] and a not in rec["aliases"]: rec["aliases"].append(a)
            for r in w.get("rel") or []:
                if list(r) not in rec["rel"]: rec["rel"].append(list(r))
            for u in w.get("same_as") or []:
                if u not in rec["same_as"]: rec["same_as"].append(u)
            for k in ("company", "web", "job"):
                if w.get(k) and not rec.get(k): rec[k] = w[k]
        out.append(rec)
    (D / "guest_entities.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    return out


def localized_episode_redirects(eps, translations, orig_alts, base):
    """Die übersetzte Show-Seite und die vertonte Folge teilen ein Canonical.

    Nur die im Bau erzeugten Sprachfassungen berücksichtigen. Auch beim Teilbau
    die ganze Liste verwenden, da die Redirect-Tabelle komplett ersetzt wird.
    """
    result = {}
    for episode in eps:
        slug = episode["slug"]
        for lang, (canonical, _) in (orig_alts.get(slug) or {}).items():
            if lang == "en" or not re.fullmatch(r"[a-z]{2}", lang):
                continue
            translated = translations.get(lang, {}).get(slug)
            if not translated or not translated[0]:
                continue
            # Ausschließlich die eigene Dub-URL derselben Sprache, nie fremde
            # Hosts, andere Sprachen, Suchparameter oder Transkriptdateien.
            prefix = f"{base}/{lang}/"
            if canonical.startswith(prefix) and re.fullmatch(r"[a-z0-9-]+/", canonical[len(prefix):]):
                result[f"/{lang}/show/episodes/{slug}"] = canonical[len(base):]
    return result


def redirect_table(eps, plist, guests, bposts, gmerge, baseids, LG, docs=None, *, episode_redirects=None, blog_redirects=None,
                   live_blog_slugs=()):
    """Weiterleitungstabelle show/redirects.json (alte Adresse ohne "/" am Ende -> Ziel), die der Site-Worker liest. Eigene Funktion, damit
    tests/test_redirect_hops.py dieselbe Tabelle aus dem Datenstand bauen und jede alte Adresse durch den Worker schicken kann.
    Ketten werden am Ende auf einen Schritt gekuerzt (site_links.collapse). Rueckgabe: (Tabelle, Konflikte, gekuerzte Ketten, entfernte Eintraege)."""
    # Weiterleitungsliste fuer den Umzug (Podpage-Struktur: Folgen und Seiten direkt unter /<slug>/, Gaeste unter /guests/<slug>/, Blog /blog/<slug>/)
    _docs = docs if docs is not None else Path(__file__).parent / "docs"   # belegt ist ein Pfad nur, wenn dort eine Seite liegt (docs/about/ hat nur about/mirko-peters/, /about wurde sonst nie umgeleitet)
    taken = {x.name for x in _docs.iterdir() if x.is_file() or (x / "index.html").exists()} if _docs.exists() else set()
    taken |= {"show", "shows", "community", "entity", "glossary", "learn", "assets", "updates", "sponsor", "de", "en", "es", "fr", "it", "pt", "nl", "pl", "id", "ru", "uk", "ar", "he", "hi", "ja", "ko", "ml", "pa", "ta", "te"}
    rd, clash = {}, []
    def add(old, new):
        top = old.strip("/").split("/")[0]
        if "/" not in old.strip("/") and top in taken: clash.append(old); return
        rd[old] = new
    for e in eps: add(f"/{e['slug']}", f"/show/episodes/{e['slug']}/")
    for sl in plist: add(f"/{sl}", f"/show/{sl}/")
    for x in guests: add(f"/guests/{x['slug']}", "/entity/mirko-peters/" if x["slug"] == "mirko-peters" else f"/show/guests/{x['slug']}/")   # T12: Mirko direkt auf die Personen-Entitaet
    for old, new in (("/episodes", "/show/episodes/"), ("/guests", "/show/guests/"), ("/hosts", "/show/hosts/"), ("/people", "/show/hosts/"), ("/sponsors", "/show/sponsors/"), ("/reviews", "/show/reviews/"), ("/podroll", "/show/listen/"), ("/videos", "/show/"), ("/blog", "/community/u/mirko-p/blog/" if bposts else "/show/")): rd.setdefault(old, new)
    for p in bposts:
        slug = p["slug"]
        target = f"/community/u/mirko-p/blog/{slug}/"
        rd[f"/blog/{slug}"] = rd[f"/show/blog/{slug}"] = target
        # Bei zwei Artikeln enthält schon der Original-Link den Namen der
        # Show. Nur belegte Pfade mit passendem Slug übernehmen, nie freie URLs.
        original = re.fullmatch(r"https?://(?:www\.)?m365\.fm/m365-fm-podcast/blog/([a-z0-9-]+)/?", p.get("url") or "")
        if original and original[1] == slug:
            rd[f"/m365-fm-podcast/blog/{slug}"] = target
            rd["/m365-fm-podcast/blog"] = "/community/u/mirko-p/blog/"
    if bposts: rd["/show/blog"] = "/community/u/mirko-p/blog/"
    blog_slugs = {p["slug"] for p in bposts}
    for a, s in blog_aliases(blog_slugs).items():   # verlinkter Slug des vollen Titels -> Beitrag mit "-"-Slug (BLOG_ALIAS)
        for pre in ("/blog/", "/show/blog/", "/community/u/mirko-p/blog/"): rd[pre + a] = f"/community/u/mirko-p/blog/{s}/"
    for old, slug in LINKED_ARTICLES.items():
        if slug in blog_slugs or slug in live_blog_slugs:
            rd.setdefault(f"/blog/{old}", f"/community/u/mirko-p/blog/{slug}/")
    for slug in sorted(LINKED_EPISODES.intersection(e["slug"] for e in eps)):
        rd.setdefault(f"/blog/{slug}", f"/show/episodes/{slug}/")
    # T12: umbenannte Folgen (data/slug_renames.json): alte Folgenadresse in allen Sprachen per 301 auf die neue (der Site-Worker
    # fragt die Tabelle fuer /show/episodes/... erst, wenn die Seite fehlt); die fruehere Podpage-Adresse /mirko-peters zeigt auf die Person
    _ren = (json.loads((D / "slug_renames.json").read_text("utf-8")).get("episodes") or {}) if (D / "slug_renames.json").exists() else {}
    for _old, _new in _ren.items():
        for pre in [""] + [f"/{l}" for l in LG]:
            rd[f"{pre}/show/episodes/{_old}"] = f"{pre}/show/episodes/{_new}/"
    for _old, _new in _ren.items():   # weitere fruehere Folgenadressen mit dem alten Slug direkt auf die neue Folge (ein Schritt)
        rd.setdefault(f"/videos/{_old}", f"/show/episodes/{_new}/"); rd[f"/m365-fm-podcast/{_old}"] = f"/show/episodes/{_new}/"
    if "mirko-peters" in _ren: rd["/mirko-peters"] = "/entity/mirko-peters/"
    # Vor collapse: auch umbenannte Folgen in einem Schritt zum aktuellen Canonical.
    rd.update(episode_redirects or {})
    rd.update(blog_redirects or {})
    # T8: weitere Podpage-Seiten ohne eigenen Inhalt (SKIPP), die in alten Beitraegen verlinkt sind
    # T37: ("/sponsor", "/show/sponsors/") entfernt - /sponsor/ ist jetzt die Sponsor-Seite (der Site-Worker prueft die Tabelle vor der Seite, sonst 301 auf die alte Liste)
    for old, new in (("/community-events", "/community/events/"), ("/follow", "/show/listen/"), ("/subscribe", "/show/listen/"), ("/contact", "/about/mirko-peters/"), ("/voicemail", "/about/mirko-peters/"),
                     ("/guest_intake", "/about/mirko-peters/"), ("/join", "/community/"), ("/newsletter", "/community/"), ("/leave_review", "/show/reviews/"), ("/rate", "/show/reviews/"),
                     ("/courses", "/glossary/"), ("/store", "/show/")):
        rd.setdefault(old, new)
    for e in eps: rd.setdefault(f"/videos/{e['slug']}", f"/show/episodes/{e['slug']}/")   # alte Video-Adressen mit Folgen-Slug direkt auf die Folge, der Rest auf /show/
    for p in bposts:   # alte Beitraege, in Show Notes oft ohne /blog/ verlinkt: /<slug> direkt auf den Beitrag (Folgen und Seiten haben Vorrang)
        if f"/{p['slug']}" not in rd: add(f"/{p['slug']}", f"/community/u/mirko-p/blog/{p['slug']}/")
    for old, new in gmerge.items():   # zusammengefuehrte Personen: alte Entitaets-Adressen (alle Sprachpfade) auf die eine Entitaet
        oid = old + "-guest" if old in baseids else old
        for pre in [""] + [f"/{l}" for l in LG]:
            rd[f"{pre}/entity/{oid}"] = f"{pre}/entity/{new}/"
    import site_learn as _SLN
    for old, new in _SLN.entity_merges().items():   # zusammengefuehrte Entitaets-Dubletten (data/guest_merge.json "entities"): ebenso in allen Sprachpfaden
        for pre in [""] + [f"/{l}" for l in LG]:
            rd[f"{pre}/entity/{old}"] = f"{pre}/entity/{new}/"
    for old, new in extra_redirects().items():   # alte Adressen ohne Seite (data/redirects_extra.json); bestehende Eintraege gehen vor
        if old.strip("/").split("/")[0] in taken: clash.append(old); continue   # dort liegt inzwischen eine Seite: nicht wegleiten
        rd.setdefault(old, new)
    import site_links as _SL
    rd, chains, dropped = _SL.collapse(rd)   # A -> B -> C wird A -> C (Wunsch Mirko 6.11.2026: so wenig Weiterleitungen wie moeglich)
    return rd, clash, chains, dropped


def table_inputs():
    """Eingaben von redirect_table() aus dem Datenstand im Repo (wie build(), ohne Seitenbau) - fuer Tests und Auswertungen."""
    import gzip as _gz
    eps = [e for e in load("episodes") if e.get("published") not in (False, "False") and e.get("hidden") not in (True, "True")]
    guests = [x for x in load("guests") if x.get("hidden") not in (True, "True")]
    SKIPP = {"episodes", "blog", "reviews", "podroll", "courses", "store", "videos", "guests", "people", "sponsors", "contact", "join", "leave_review", "rate", "guest_intake", "newsletter", "follow", "voicemail", "community-events", "legal", "hosts"}
    plist = [p["slug"] for p in load("pages") if p["slug"] not in SKIPP and p.get("page_content") not in (None, "", "None")]
    _bf = PD / "blog_posts.json.gz"
    bposts = [p for p in json.loads(_gz.open(_bf, "rt", encoding="utf-8").read()) if p.get("title") and p.get("html")] if _bf.exists() else []
    _gm = json.loads((D / "guest_merge.json").read_text("utf-8")) if (D / "guest_merge.json").exists() else {}
    baseids = {e["id"] for e in json.loads((D / "entities.json").read_text("utf-8"))}
    return eps, plist, guests, bposts, (_gm.get("merge") or {}), baseids


def build(g):
    BASE, write, page, header, footer_en, sitemap, TODAY = g["BASE"], g["write"], g["page"], g["header"], g["footer_en"], g["sitemap"], g["TODAY"]
    eps = [e for e in load("episodes") if e.get("published") not in (False, "False") and e.get("hidden") not in (True, "True")]
    if not eps: return
    eps.sort(key=lambda e: e["create_time"], reverse=True)
    pod = json.loads((PD / "podcast.json").read_text("utf-8")) if (PD / "podcast.json").exists() else {}
    hosts, links, revs, spons, files, cats = (load(n) for n in ("hosts", "links", "reviews", "sponsors", "downloadable_files", "categories"))
    pages = load("pages"); guests = [x for x in load("guests") if x.get("hidden") not in (True, "True")]
    enx = json.loads((D / "en_episodes.json").read_text("utf-8")) if (D / "en_episodes.json").exists() else {}
    enx_by_id = {str(v["spreaker_id"]): v for v in enx.values() if v.get("spreaker_id")}
    ents = {e["id"]: e for e in json.loads((D / "guest_entities.json").read_text("utf-8"))} if (D / "guest_entities.json").exists() else {}
    _gm = json.loads((D / "guest_merge.json").read_text("utf-8")) if (D / "guest_merge.json").exists() else {}
    gmerge, galso = (_gm.get("merge") or {}), (_gm.get("also") or {})   # doppelte Gaeste -> Ziel-Entitaet; Gastseite verweist zusaetzlich auf diese Entitaeten
    baseids = {e["id"] for e in json.loads((D / "entities.json").read_text("utf-8"))}
    gent = {gg["name"]: (gg["slug"] + ("-guest" if gg["slug"] not in {e["id"] for e in []} and gg["slug"] + "-guest" in ents else "")) for gg in guests}
    root = f"{BASE}/show/"; NAME = pod.get("name") or "M365.FM Podcast"
    # Show-Unterseiten: frueher Karte "M365.FM Show" in der Sidebar und Menue "Show" im englischen Kopf, jetzt Linkliste auf /show/ (Mirko, 6.11.2026)
    showlinks = (("episodes/", "All episodes"), *((("guests/", "Guests"),) if guests else ()), ("hosts/", "Hosts"), *(((f"{BASE}/live/", "M365 Show Live"),) if (D / "live.json").exists() else ()),
                 ("sponsors/", "Sponsors"), ("reviews/", "Reviews"), ("work-with-me/", "Work with me"), ("about/", "About"))
    shell = lambda b, side="": f'{header("en", "")}<main class="wrap shw"><div class="shmain">{b}</div>{side}</main>{footer_en()}'

    sidebar = g["side"]   # die eine Sidebar aller Inhaltsseiten (generate_site.sidebar, site_sidebar.render)

    def pub(rel, title, desc, body, ld=None, og="website", noindex=False, last=TODAY, alts=None, canon=None, seo=None, head="", ids=None, topics_h="", igkw=None, rkey=""):
        u = f"{root}{rel}"
        # rkey: Inhalts-Schluessel der festen "Aehnlichen Folgen" (site_related; Folge e:, Gast g:, Show-Seite p:); Uebersichten ohne rkey: keine Folgen-Karte
        side = sidebar("en", (title + " " + plain(body)[:8000]) if not noindex else "", ids=ids or None, topics_h=topics_h, key=rkey)   # ids: feste Themen der Seite (Folgen: about + im Text verlinkt); topics_h: Ueberschrift mit Beziehung
        _st, _sd = seo if seo else ((title if title == NAME else f"{title} – {NAME}"), desc[:300])   # seo = (Titel mit Marke, Description) aus site_meta_podcast
        h = page("en", _st, _sd, u, shell(body, side), alts, ld, xdefault=u, og_type=og, noindex=noindex, extra_head=head, **(igkw or {}))
        if canon:   # T12: Seite bleibt erreichbar, die kanonische Adresse ist eine andere (z. B. Personen-Entitaet); nicht in die Sitemap
            h = h.replace(f'<link rel="canonical" href="{u}">', f'<link rel="canonical" href="{canon}">', 1)
        write(f"show/{rel}index.html", h)
        if not noindex and not canon: sitemap.append((u, last, alts))   # T3: Alternates auch in der Sitemap

    # Gaeste je Folge (Namensnennung in Titel/Show Notes) aus dem gemeinsamen Folgenindex (auch fuer die Entitaetsseiten)
    IDX = episode_index(BASE); eg, ge = IDX["eg"], IDX["ge"]
    ep_about = g.get("ep_about") or {}   # Folge -> Entitaeten, die sie als Treffer fuehren (Gegenrichtung zu den Entitaetsseiten)

    def tr_for(e):
        r = enx_by_id.get(str(e["spreaker_id"])) if e.get("spreaker_id") else enx.get(norm(e["name"]))
        t = ""
        if r and r.get("transcript"):
            f = D / "en_transcripts" / f"{r['transcript']}.txt"
            if f.exists(): t = f.read_text("utf-8")
        return r, t

    def ep_url(e): return f"{root}episodes/{e['slug']}/"

    def img_tag(u, alt, size, eager=False):   # eager: Bild im ersten Bildschirm - nicht lazy, sonst startet es erst nach dem Layout (LCP). True: dazu fetchpriority=high (Folgenkopf, erste Listenkarte); "auto": nur nicht lazy
        lz = 'fetchpriority="high" ' if eager is True else ("" if eager else 'loading="lazy" ')
        # Spreaker-Cover: kleine Variante (~2x Anzeigegroesse) statt 1400x1400 (site_spreaker_img); JSON-LD/og/Feeds behalten das Original
        return f'<img {SPI.src_attrs(u, size)} alt="{esc(alt)}" width="{size}" height="{size}" {lz}decoding="async" style="width:{size}px;height:{size}px;object-fit:cover;border-radius:.5rem;flex:none">' if u else ""

    def card(e, eager=False):   # eager wie img_tag (erste Karten der Folgenliste liegen im ersten Bildschirm)
        nr = SNT.get("en", title=e["name"])
        s = short_desc(e, nr, 200); th = img_tag(thumb_of(e, nr), "", 96, eager=eager)   # Alt-Texte: alt="" - der Folgentitel steht direkt daneben als Link (sonst liest der Screenreader ihn doppelt)
        return (f'<li style="margin:.9em 0;display:flex;gap:1rem;align-items:flex-start">{th}<div><a href="{ep_url(e)}"><strong>{esc(e["name"])}</strong></a><br><span class="mut">{day(e["create_time"])}{" · S" + str(e["season"]) if e.get("season") else ""}</span><br>{esc(s)}</div></li>')

    # Blogposts (von www.m365.fm geholt, fetch_podpage_blog.py)
    import gzip as _gz, re as _re
    bposts = []
    _bf = PD / "blog_posts.json.gz"
    if _bf.exists():
        bposts = [p for p in json.loads(_gz.open(_bf, "rt", encoding="utf-8").read()) if p.get("title") and p.get("html")]
        bposts.sort(key=lambda p: p.get("iso") or "", reverse=True)
    eslug = {e["slug"] for e in eps}; bslug = {p["slug"] for p in bposts}
    blog_redirects = g.get("blog_redirects") or {}
    def bp_path(p): return f"/community/u/mirko-p/blog/{p['slug']}"
    def bp_url(p): return BASE + blog_redirects.get(bp_path(p), bp_path(p) + "/")
    current_posts = [p for p in bposts if bp_path(p) not in blog_redirects]
    def fixlinks(h):
        def rep(m):
            u = m.group(1); path = _re.sub(r"^https?://(www\.)?m365\.fm", "", u)
            if not path.startswith("/") or path.startswith("//"): return m.group(0)
            seg = path.strip("/").split("#")[0]; seg = RENAMES.get(seg, seg)
            if seg in eslug: return f'href="{root}episodes/{seg}/"'
            if seg.startswith("blog/") and seg[5:] in bslug: return f'href="{root}blog/{seg[5:]}/"'
            if seg == "blog": return f'href="{root}blog/"'
            return m.group(0)
        return _re.sub(r'href="([^"]+)"', rep, h)
    def bp_ep(p):
        for m in _re.finditer(r'href="([^"]+)"', p.get("html") or ""):
            seg = _re.sub(r"^https?://(www\.)?m365\.fm", "", m.group(1)).strip("/"); seg = RENAMES.get(seg, seg)
            if seg in eslug: return seg
        return None
    bp_by_ep = {}
    for p in current_posts:
        k = bp_ep(p)
        if k: bp_by_ep.setdefault(k, []).append(p)
    pbt = g.get("posts_by_topic") or {}   # Themen -> Beitraege (Seitenbau): verwandte Artikel ueber die Entitaeten der Folge, nicht nur ueber den Folgenlink
    def related_posts(slug):
        seen, out = set(), []
        for p in bp_by_ep.get(slug, []):
            if p["slug"] not in seen: seen.add(p["slug"]); out.append({"title": p["title"], "slug": p["slug"]})
        for eid in (ep_about.get(slug) or [])[:4]:
            for p in pbt.get(eid, []):
                if p.get("lang") == "en" and p.get("handle") == "mirko-p" and p["slug"] not in seen: seen.add(p["slug"]); out.append({"title": p["title"], "slug": p["slug"]})
                if len(out) >= 8: break
            if len(out) >= 8: break
        return out[:8]
    def bday(p): return (p.get("iso") or "")[:10]

    # Folgenseiten
    # Lokalisierte Show-Seiten: Titel/Zusammenfassung (translate_show.py) und Show Notes der meistgehoerten Folgen (translate_notes.py)
    I18 = D / "podpage_i18n"; LG = g["LANGS"]
    import i18n_overrides as _OVR   # im Editor bearbeitete Fassungen gewinnen gegen den Maschinentext
    TRL = {l: _OVR.apply_show(l, json.loads((I18 / f"{l}.json").read_text("utf-8"))) for l in LG if (I18 / f"{l}.json").exists()}
    NTL = {l: _OVR.apply_notes(l, json.loads((I18 / f"notes_{l}.json").read_text("utf-8"))) for l in LG if (I18 / f"notes_{l}.json").exists()}
    import site_i18n_overrides as OVR
    OVR.note_podpage(eps, TRL, NTL)   # Daten fuer den Sprachfassungen-Editor (#319); angewendet wird nur ueber i18n_overrides (#315)
    loc_url = lambda l, rel: f"{BASE}/{l}/show/{rel}"
    elinks = json.loads((D / "episode_links.json").read_text("utf-8")) if (D / "episode_links.json").exists() else {}   # Plattform-Abgleich (sync_platforms.py)
    SNALL = SNS.load_all(); ENTS_ALL = ENTS
    EMX = EM.shared(); _EMU = {}
    # Vor/Zurueck der Show-Sprachfassungen: Reihe aus den eigenstaendigen (kanonischen) Fassungen je Sprache, neueste zuerst wie eps. Fassungen einer
    # Folge mit Dub in der Sprache sind Kopien (kanonisch = Dub-Folge) und nicht Teil der Reihe; sie zeigen auf die naechsten Nachbarn der Reihe.
    _dub = lambda l, x: bool(((g.get("orig_alts") or {}).get(x["slug"]) or {}).get(l))
    LIDX = {l: [k2 for k2, x in enumerate(eps) if TRL[l].get(x["slug"]) and TRL[l][x["slug"]][0] and not _dub(l, x)] for l in TRL}
    def loc_pager(l, k):   # k = Stelle in eps; frueher erschienen = groesserer Index
        import bisect
        ix = LIDX[l]; j = bisect.bisect_left(ix, k)
        older = ix[j + 1] if j < len(ix) and ix[j] == k and j + 1 < len(ix) else (ix[j] if j < len(ix) and ix[j] != k else None)
        newer = ix[j - 1] if j > 0 else None
        it = lambda k2: (loc_url(l, f"episodes/{eps[k2]['slug']}/"), TRL[l][eps[k2]["slug"]][0]) if k2 is not None else None
        return PG(l, it(older), it(newer))
    _RWC = {}   # neu geschriebene Show Notes (site_shownotes_seo): Folgen je Regel, fuers Protokoll
    import site_anchor as ANC, site_legacy_blog as _LBL   # Linktexte der alten Podpage-Show-Notes beim Bau verbessern (Spreaker-Unterstuetzer-URL, "Link" in Tabellen, "here")
    _ATT = _LBL.titles(BASE)
    _anc = lambda h, l, ref=None: ANC.improve(h, l, _ATT, ref=ref, area="shownotes-" + ("en" if l == "en" else "tr"))
    _MPU = MP.Uniq(); _MPL = MP.Uniq()   # einmalige SEO-Titel: englische Folgen, Sprachfassungen
    for k, e in enumerate(eps):
        if g.get("edition"):
            if not g["edition"].needs("show", e["slug"]):
                continue
            g["edition"].start("episode:" + e["slug"])
        r, tr = tr_for(e)
        nrec = SNT.get("en", title=e["name"])   # Spreaker-Show-Notes (oder im Editor bearbeitete Fassung) statt Podpage-Sicherung
        nkp, nnotes, nfaq, nld = SNT.blocks(nrec, "en")
        if not nkp and not nfaq and e["slug"] in SECTIONS:   # fuer die Folge geschriebene Kernpunkte und FAQ (data/episode_sections), solange im Editor keine eigenen gepflegt sind
            _sc = SECTIONS[e["slug"]]; nkp, nfaq, _sld = SNT.sections(_sc.get("keypoints"), _sc.get("faq"), "en"); nld = list(nld) + _sld
        _sid = (nrec or {}).get("id") or (r or {}).get("spreaker_id") or ""   # Spreaker-Folgen-ID: Show-Notes-Datensatz, sonst en_episodes.json
        _ptx, _pvtt = TRS.podcast_files(_sid)   # #266: VoiceStudio-Folge (transcripts/podcast/<spreaker_id>.txt|.vtt) vor dem Spreaker-Transkript
        _trf = TRS.REG.publish(g.get("write_r2") or write, BASE, f"show/episodes/{e['slug']}/", txt=_ptx or (None if _pvtt else tr), vtt=_pvtt, title=e["name"], lang="en", page=ep_url(e), sid=_sid)
        snx = SNALL.get(str(_sid)) if _sid else None   # T26: Vollfassung (Hook, Kapitel, Takeaways, Entitaeten mit Hover, FAQ) statt Podpage-Show-Notes
        if snx:
            _snh, _snld, _snfaq = SNS.render(snx, "en", ENTS_ALL, BASE, own=ep_url(e))   # Link "Episode page" auf diese Seite wird Text
            nnotes, nld = IMG.enhance(_snh) + f"<style>{SNS.CSS}</style>", [x for x in nld if x.get("@type") != "FAQPage"] + _snld
            if _snfaq: nfaq = ""   # die FAQ der Vollfassung ersetzt aeltere FAQ-Bloecke (kein doppeltes FAQPage-Schema)
        elif nrec and nrec.get("markup"):
            nnotes = IMG.enhance(nnotes)
        else:
            nnotes = san(e.get("show_notes"))
        # Mirko, 9.11.2026: neu geschriebene Notes ersetzen NUR duenne Show Notes (unter 1.500 Zeichen), nie eine Vollfassung oder eine im Editor bearbeitete Fassung; jede andere Seite bleibt unveraendert
        nkp, nnotes, nfaq, nld, _rwm, _rwr, _rwn = SSEO.for_page(e, nrec, bool(snx), (nkp, nnotes, nfaq, nld), ENTS_ALL, BASE, html=None if (nrec and nrec.get("markup")) else nnotes)
        _rw = bool(_rwn); _RWC[_rwr] = _RWC.get(_rwr, 0) + 1; _RWC["used"] = _RWC.get("used", 0) + _rw
        nnotes = IG.inject(nnotes, "episode", e["slug"], "en")   # 2-3 Infografiken in den Show Notes (nur mit Freigabe)
        nnotes = rename_links(nnotes)   # T12: Show Notes verlinken die Folge oft ueber die alte Podpage-Adresse
        _nn_en = nnotes   # vor dem Linktext-Durchlauf: Abgleich der Anker fuer die uebersetzten Show Notes
        if not snx and not (nrec and nrec.get("markup")): nnotes = _anc(nnotes, "en")   # nur die alten Podpage-Show-Notes (und ihre Neufassung), nie die Vollfassung oder Editor-Texte
        prev_, next_ = (eps[k + 1] if k + 1 < len(eps) else None), (eps[k - 1] if k else None)
        nnotes = IMG.alt_text(nnotes, "en", e["name"])   # Alt-Texte: schwache Alt-Texte (Ueberschrift, Platzhalter) durch die aus data/r2_alt.json.gz ersetzen
        # Themen der Folge: Extraktion (nach score), im Titel genannt, dann die Entitaeten, deren Seite die Folge fuehrt (ep_about), nach Nennungen in Kernpunkten/FAQ
        _it = IDX["by_slug"].get(e["slug"]) or {}
        _sxo = [s for s, _ in (SX.BY_EPISODE.get(str(_it.get("sid"))) or {}).get("entities", [])] if IDX["by_sid"].get(str(_it.get("sid"))) is _it else []   # Extraktion nach score
        _tfirst = _sxo + TC.named_in(e["name"], ENTS_ALL)
        _about = [x for x in TC.rank(ep_about.get(e["slug"]) or [], ENTS_ALL, _it.get("_k", ""), first=_tfirst) if x in ENTS_ALL][:12]   # PodcastEpisode.about = Seitenleisten-Chips (sichtbar)
        # Kontext-Links in Kernpunkten, Show Notes und FAQ (site_entmatch): erste Nennung je Entitaet auf der Seite, bestehende a.gl-Links zaehlen mit,
        # Doppel- und Ueberschriften-Links werden Text; Kontext = Themen der Folge. Transkripte bleiben ohne (zu lang, Rauschen).
        _used = EM.Used(); _ectx = set(_about) | set(_tfirst)
        _eu = lambda i: f"{BASE}/entity/{i}/"
        nkp, _ = EMX.link_html(nkp, _eu, "en", _ectx, used=_used)
        nnotes, _ = EMX.link_html(nnotes, _eu, "en", _ectx, used=_used)
        nfaq, _ = EMX.link_html(nfaq, _eu, "en", _ectx, used=_used)
        _ment = [i for i in _used if i in ENTS_ALL and i not in EM.HOST]
        _pc = SPI.PRECONNECT if SPI.is_spreaker(thumb_of(e, nrec)) else ""   # Cover im ersten Bildschirm kommt von Spreaker-CloudFront: Verbindung frueh aufbauen
        aud = f'<audio controls preload="none" style="width:100%" src="{esc(r["audio"])}"></audio>' if r and r.get("audio") else ""
        elk = platform_episode_links(elinks, nrec["id"], f"{nrec['id']}:en") if nrec else {}
        plat_links = [(n, (elk.get(pk) or e.get(fld) or "")) for n, pk, fld in (("Apple Podcasts", "apple", "episode_apple_url_path"), ("Spotify", "spotify", "episode_spotify_url_path"), ("YouTube", "youtube", "video_link"), ("YouTube Music", "youtube_music", "episode_youtube_music_url_path"), ("Deezer", "deezer", None))]
        plat_links = [(n, u) for n, u in plat_links if u.startswith("http")]   # frisch zugeordnete Links gehen vor der Podpage-Sicherung
        ext = " · ".join(f'<a href="{esc(u)}" rel="noopener">{n}</a>' for n, u in plat_links)
        hl = "".join(f'<a href="{BASE}/entity/mirko-peters/">{esc(h["name"])}</a> ' for h in hosts if h.get("slug") == "mirko-peters")   # Host ist die Personen-Entitaet (ein Profil-Handle mirko-peters gibt es nicht)
        oa = (g.get("orig_alts") or {}).get(e["slug"]) or {}
        also = ('<h2>Also available in other languages</h2><ul>' + "".join(f'<li><a href="{u}" hreflang="{lg}">{esc(t)}</a> <span class="mut">({lg})</span></li>' for lg, (u, t) in sorted(oa.items())) + "</ul>") if oa else ""
        gl = "".join(f'<li><a href="{root}guests/{gg["slug"]}/">{esc(gg["name"])}</a></li>' for gg in eg[e["slug"]])
        _spr = SPM.episode(slug=e["slug"])   # T37 Sponsor: Folge aus einem Sponsoring (dauerhaft, auch die Sprachfassungen)
        tx = (f'<h2>Transcript</h2>{TRS.links_html(_trf)}<details open><summary>Read the full transcript</summary>{TF.html_for("en", (r or {}).get("transcript") or "", tr, f'<p style="white-space:pre-wrap;line-height:1.6">{esc(tr)}</p>')}</details>' if len(tr) > 200
              else f'<h2>Transcript</h2>{TRS.links_html(_trf)}' if _trf else "")   # #266: Dateien sichtbar verlinkt, Transkript im HTML unveraendert
        body = (f'<article><p class="mut">{day(e["create_time"])}{" · Season " + str(e["season"]) if e.get("season") else ""}</p><h1>{esc(e["name"])}</h1>{SPM.note("en", _spr, "episode")}{aud}{LST.follow_for(BASE, "en")}'
                f'{IG.hero_figure("episode", e["slug"], "en")}<div style="display:flex;gap:1rem;align-items:flex-start;margin:1em 0">{img_tag(thumb_of(e, nrec), cover_alt("en", e["name"]), 160, eager=True)}<div><strong>{esc(_rwm or short_desc(e, nrec, 300))}</strong></div></div>{nkp}<div class="pp-notes">{nnotes}{IMG.CSS if IMG.needs_responsive_css(nnotes) else ""}</div>{nfaq}{SNT.CSS if (nkp or nnotes or nfaq) else ""}'
                + (f"<p>{ext}</p>" if ext else "") + (f'<p class="mut">Host: {hl}</p>' if hl else "") + (f'<h2>Guests</h2>{LC.intro("en", "ep.guests")}<ul>{gl}</ul>' if gl else "") + also
                + (("<h2>Related articles</h2>" + LC.intro("en", "ep.arts") + "<ul>" + "".join(f'<li><a href="{bp_url(p)}">{esc(p["title"])}</a></li>' for p in related_posts(e["slug"])) + "</ul>") if related_posts(e["slug"]) else "") + tx + "</article>" + (g.get("author_box")("en") if g.get("author_box") else "")
                + PG("en", (ep_url(prev_), prev_["name"]) if prev_ else None, (ep_url(next_), next_["name"]) if next_ else None))
        ld = {"@context": "https://schema.org", "@type": "PodcastEpisode", "@id": ep_url(e) + "#episode", "name": e["name"], "url": ep_url(e), "datePublished": day(e["create_time"]),
              "description": short_desc(e, nrec, 500), "partOfSeries": {"@id": root + "#series", "@type": "PodcastSeries", "name": NAME, "url": root}, "inLanguage": "en", **({"image": thumb_of(e, nrec)} if thumb_of(e, nrec) else {}), "author": {"@id": f"{BASE}/entity/mirko-peters/#entity"}, "publisher": {"@id": f"{BASE}/#org"}}
        if _it.get("duration"): ld["timeRequired"] = _it["duration"]; ld["duration"] = _it["duration"]
        if _it.get("number"): ld["episodeNumber"] = _it["number"]
        if _about: ld["about"] = [{"@id": f"{BASE}/entity/{x}/#entity"} for x in _about]   # Entitaeten, deren Seite diese Folge fuehrt (dieselben stehen als Chips in der Seitenleiste)
        if EM.mentions(BASE, _ment, _about): ld["mentions"] = EM.mentions(BASE, _ment, _about)   # im Text verlinkte Entitaeten (Audit E7)
        _gids = [gent[gg["name"]] for gg in eg[e["slug"]] if gg["name"] in gent and gent[gg["name"]] in ents]
        if _gids: ld["contributor"] = [{"@id": f"{BASE}/entity/{x}/#entity"} for x in _gids]
        if e.get("season") and str(e["season"]) != "None": ld["partOfSeason"] = {"@type": "PodcastSeason", "seasonNumber": e["season"]}
        _bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "M365.FM", "item": f"{BASE}/"}, {"@type": "ListItem", "position": 2, "name": "Episodes", "item": f"{root}episodes/"}, {"@type": "ListItem", "position": 3, "name": e["name"], "item": ep_url(e)}]}
        nld = list(nld) + [_bc]
        # zweite Spur nach dem Hauptthema (nur JSON-LD). Kandidaten: QA-gepruefte Extraktion (nach score), im Titel genannte Entitaeten, dann die about-Entitaeten
        # nach Nennungen in Kernpunkten/FAQ; ep_about allein reicht nicht: jede Entitaetsseite fuehrt nur ihre 12 besten Folgen (copilot, teams ... fehlen dort fast immer), Dateireihenfolge
        _tbc = TC.breadcrumb(BASE, "en", TC.rank(_tfirst + (ep_about.get(e["slug"]) or []), ENTS_ALL, _it.get("_k", ""), first=_tfirst), ENTS_ALL, e["name"], ep_url(e))
        if _tbc: nld.append(_tbc)
        if r and r.get("audio"): ld["associatedMedia"] = {"@type": "AudioObject", "contentUrl": r["audio"]}
        if plat_links: ld["sameAs"] = [u for _, u in plat_links]
        if len(tr) > 200: ld["transcript"] = tr[:5000]
        if SPM.ld(_spr): ld["sponsor"] = SPM.ld(_spr)
        if _spr: body = SPM.mark(body, _spr, "episode")   # T37 Sponsor: PodcastEpisode.sponsor, Links zum Sponsor mit rel="sponsored"
        # Alternates nur fuer Sprachfassungen mit uebersetzten Show Notes (150 je Sprache); die uebrigen ~14.000 Fassungen (nur Titel + Teaser) bleiben noindex und ausserhalb der Sitemap
        alts = {"en": ep_url(e), **{l: loc_url(l, f"episodes/{e['slug']}/") for l in TRL if e["slug"] in TRL[l] and TRL[l][e["slug"]][0]}}   # alle Sprachfassungen (uebersetzte Titel/Teaser, teils Show Notes) sind indexierbar und verknuepft
        for _dl, (_du, _) in oa.items(): alts[_dl] = _du   # T3: die Dub-Fassung (eigene Folge in der Sprache) ist die Sprachalternative, nicht die duenne Show-Kopie
        _seo = MP.en_episode_meta(e["name"], e.get("meta_title"), _rwm, e.get("summary"), short_desc(e, nrec, 600), uniq=_MPU, has_transcript=len(tr) > 200 or bool(_trf))   # Thema zuerst, Format und Marke hinten; Schablonen-Felder (X Explained | M365 FM) fallen weg
        pub(f"episodes/{e['slug']}/", e.get("meta_title") or e["name"], _rwm or short_desc(e, nrec, 155), body, ([ld] + list(nld or []) + IG.image_ld(BASE, "episode", e["slug"], "en", ep_url(e), title=e["name"], date=day(e.get("update_time")))) if (nld or IG.image_ld(BASE, "episode", e["slug"], "en", ep_url(e), title=e["name"], date=day(e.get("update_time")))) else ld, "article", last=day(e.get("update_time")) or TODAY, alts=alts if len(alts) > 1 else None, seo=_seo,
            noindex=episode_noindex(e, nrec, bool(snx), _rw, (short_desc(e, nrec, 300), nkp, nnotes, nfaq, tr if len(tr) > 200 else "")), head=_pc, igkw=IG.page_kw("episode", e["slug"], "en"),
            ids=list(dict.fromkeys(_about + [i for i in _ment if ENTS_ALL[i].get("type") != "category"]))[:12], topics_h=LC.plain("en", "side.episode"), rkey=f"e:{e['slug']}")
        # lokalisierte Fassungen dieser Folge
        for l in TRL:
            tt = TRL[l].get(e["slug"])
            if not tt or not tt[0]: continue
            lt, ls = tt[0], tt[1] or short_desc(e, nrec, 300)
            ln = NTL.get(l, {}).get(e["slug"])
            ln_html = _anc(san(ln), l, _nn_en) if ln else ""   # (Infografiken: unten bei lbody)   # uebersetzte Show Notes: Linktexte nach dem Nachschlagen der Uebersetzung
            if ln and _rwn: ln_html += SSEO.topics_html(_rwn, ENTS_ALL, BASE, TOPICS.get(l, "Topics"), lang=l)   # Themen-Zeile mit Entitaetslinks setzt der Bau, sie wird nicht mituebersetzt
            lu = loc_url(l, f"episodes/{e['slug']}/")
            if ln: ln_html = IMG.alt_text(ln_html, l, lt)   # Alt-Texte in der Sprache der Fassung (die Uebersetzung uebernimmt den englischen Alt-Text)
            _lused = EM.Used()   # Kontext-Links dieser Sprachfassung (fuer mentions wie in der englischen Fassung)
            _lurl = _EMU.setdefault(l, EM.url_in(BASE, l))
            # Kontext-Links wie in der englischen Fassung, in der Sprache der Seite: zuerst der uebersetzte Teaser (steht oben, auf den meisten Fassungen
            # der einzige Text), dann die uebersetzten Show Notes; Linktext ist das Wort des Satzes (Namen, Aliase und names[l] sind Formen des Index)
            ls_html, _ = EMX.link_html(esc(ls), _lurl, l, _ectx, used=_lused)
            if ln: ln_html, _ = EMX.link_html(ln_html, _lurl, l, _ectx, used=_lused)
            # Themen der Folge (about) sichtbar wie die Seitenleisten-Chips der englischen Fassung: die im Text nicht schon verlinkten, mit Einleitungssatz
            _lvis = EM.linked_ids(ls_html + ln_html)
            _ltop = [x for x in _about if x not in _lvis and _lurl(x)]
            ltop_html = (LC.intro(l, "ep.topics") + '<div class="chips">' + "".join(EN.list_link(_lurl(x), ENTS_ALL[x], l, ents=ENTS_ALL, cls="chip") for x in _ltop) + "</div>") if _ltop else ""
            _ldub = TRS.REG.dub.get((l, e["slug"]))   # #266: Dub-Folge der Sprache hat ein Transkript -> dieselben Dateien auch unter dieser Adresse
            _ltrf = TRS.REG.publish(g.get("write_r2") or write, BASE, f"{l}/show/episodes/{e['slug']}/", vtt=TRS.dub_vtt(l, _ldub[0]), index=False) if _ldub else {}
            lbody = (f'<article><p class="mut">{day(e["create_time"])}</p><h1>{esc(lt)}</h1>{SPM.note(l, _spr, "episode")}{aud}{LST.follow_for(BASE, l)}'
                     f'{IG.hero_figure("episode", e["slug"], l)}<div style="display:flex;gap:1rem;align-items:flex-start;margin:1em 0">{img_tag(thumb_of(e, nrec), cover_alt(l, lt), 160, eager=True)}<div><strong>{ls_html}</strong></div></div>'
                     + (f'<div class="pp-notes">{IG.inject(ln_html, "episode", e["slug"], l)}{IMG.CSS if IMG.needs_responsive_css(ln_html) else ""}</div>' if ln else IG.inject("", "episode", e["slug"], l)) + ltop_html + (f"<p>{ext}</p>" if ext else "")
                     + (TRS.links_html(_ltrf, _ldub[1], l) if _ltrf else "")
                     + f'<p class="mut"><a href="{ep_url(e)}" hreflang="en" lang="en">{esc(e["name"])}</a> (English)</p></article>')
            lald = {"@context": "https://schema.org", "@type": "PodcastEpisode", "name": lt, "url": lu, "datePublished": day(e["create_time"]), "description": ls[:500],
                    "inLanguage": LG[l][1], "partOfSeries": {"@type": "PodcastSeries", "name": NAME, "url": root}, "author": {"@id": f"{BASE}/entity/mirko-peters/#entity"}}
            if r and r.get("audio"): lald["associatedMedia"] = {"@type": "AudioObject", "contentUrl": r["audio"]}
            if _about: lald["about"] = ld["about"]   # dieselbe Folge, dieselben Entitaeten wie die englische Fassung
            _lment = EM.mentions(BASE, [i for i in _lused if i in ENTS_ALL and i not in EM.HOST], _about)
            if _lment: lald["mentions"] = _lment   # im Text dieser Fassung verlinkte Entitaeten (Audit E7)
            if SPM.ld(_spr): lald["sponsor"] = SPM.ld(_spr)
            if _spr: lbody = SPM.mark(lbody, _spr, "episode")
            # Ohne Dub ist die Sprachfassung eigenständig. Mit Dub leitet der Worker
            # direkt dorthin. Die Kopie bleibt in R2 als Rückfall mit demselben Canonical.
            _lalts = None if l in oa else alts   # T3: Sprache mit Dub-Fassung: diese Kopie bleibt ohne hreflang (ein Vertreter je Sprache im Cluster)
            _lcan = oa[l][0] if l in oa else lu   # T42: Kopie in einer Sprache mit Dub-Folge -> kanonisch (auch og:url, Teilen, JSON-LD) die Dub-Folge, nicht in die Sitemap
            if l in oa: lald["url"] = _lcan
            _lh = g["page"](l, MP.episode_title(l, e["name"] if MP.junk(lt) else lt, uniq=_MPL), MP.episode_desc(l, ls) or MP.episode_desc("en", short_desc(e, nrec, 600)) or short_desc(e, nrec, 155), _lcan, f'{g["header"](l, "")}<main class="wrap">{lbody}{loc_pager(l, k)}</main>{g["footer"](l)}', _lalts, [lald] + IG.image_ld(BASE, "episode", e["slug"], l, lu), xdefault=ep_url(e), og_type="article", og_of=ep_url(e), switch=alts, self_url=lu, extra_head=_pc, **IG.page_kw("episode", e["slug"], l))   # generate_site.page: extra_head="" ist der Standard; page haengt fuer /community/, /entity/, /glossary/ ui-<lang>.js an eine Kopie an
            (g.get("write_r2") or write)(f"{l}/show/episodes/{e['slug']}/index.html", _lh)
            if l not in oa: sitemap.append((lu, day(e.get("update_time")) or TODAY, _lalts))
    if _RWC.get("thin") or _RWC.get("unknown"):
        print(f"Show Notes neu geschrieben: {_RWC.get('used', 0)} von {_RWC.get('thin', 0)} duennen Folgen ersetzt; unveraendert: {_RWC.get('long', 0)} ausfuehrlich, {_RWC.get('edited', 0)} im Editor bearbeitet, "
              f"{_RWC.get('full', 0)} mit Vollfassung" + (f", {_RWC['unknown']} duenn, aber Editor-Export nicht abrufbar" if _RWC.get("unknown") else ""))

    if g.get("edition"):
        g["edition"].start("show-pages")
    # Listen (paginiert)
    _list_langs = [l for l in TRL if any(TRL[l].get(e["slug"]) and TRL[l][e["slug"]][0] for e in eps)]
    _list_alts = {"en": f"{root}episodes/", **{l: loc_url(l, "episodes/") for l in _list_langs}}   # T42: englische Liste und Sprachlisten gegenseitig
    pages_n = (len(eps) + PER - 1) // PER
    for p in range(pages_n):
        part = eps[p * PER:(p + 1) * PER]
        pg = "".join(f'<a href="{root}episodes/{"" if q == 0 else f"page/{q + 1}/"}"{" style=font-weight:700 aria-current=page" if q == p else " rel=prev" if q == p - 1 else " rel=next" if q == p + 1 else ""}{pg_label("en", q + 1)}>{q + 1}</a> ' for q in range(pages_n))
        pub("episodes/" if p == 0 else f"episodes/page/{p + 1}/", "All episodes" + (f" – page {p + 1}" if p else ""), f"All {len(eps)} episodes of the {NAME}.", f'<h1>All episodes</h1><ul style="list-style:none;padding:0">{"".join(card(e, eager=LIST_EAGER[i] if i < len(LIST_EAGER) else False) for i, e in enumerate(part))}</ul><p>{pg}</p>', noindex=bool(p), alts=(_list_alts if not p and len(_list_alts) > 1 else None), seo=MP.episodes_list_meta(len(eps)) if not p else None,
            head=SPI.PRECONNECT if part and SPI.is_spreaker(thumb_of(part[0], SNT.get("en", title=part[0]["name"]))) else "")

    # Lokalisierte Folgenlisten (paginiert) je Sprache mit uebersetzten Titeln/Zusammenfassungen
    for l in TRL:
        les = [e for e in eps if TRL[l].get(e["slug"]) and TRL[l][e["slug"]][0]]
        if not les: continue
        npg = (len(les) + PER - 1) // PER
        for p in range(npg):
            part = les[p * PER:(p + 1) * PER]
            _oa_l = lambda e: ((g.get("orig_alts") or {}).get(e["slug"]) or {}).get(l)   # T42: gibt es die Folge als Dub in dieser Sprache, verlinkt die Liste die Dub-Folge
            lis = "".join(f'<li style="margin:.9em 0"><a href="{(_oa_l(e) or (None,))[0] or loc_url(l, "episodes/" + e["slug"] + "/")}"><strong>{esc(TRL[l][e["slug"]][0])}</strong></a><br><span class="mut">{day(e["create_time"])}</span><br>{esc((TRL[l][e["slug"]][1] or "")[:200])}</li>' for e in part)
            pg = "".join(f'<a href="{loc_url(l, "episodes/" + ("" if q == 0 else f"page/{q + 1}/"))}"{" style=font-weight:700 aria-current=page" if q == p else " rel=prev" if q == p - 1 else " rel=next" if q == p + 1 else ""}{pg_label(l, q + 1)}>{q + 1}</a> ' for q in range(npg))
            lrel = "episodes/" if p == 0 else f"episodes/page/{p + 1}/"
            lu = loc_url(l, lrel)
            ttl = f"{NAME} – {LG[l][0]}" + (f" ({p + 1})" if p else "")
            lal = _list_alts if p == 0 else None   # T3/T42: Folgenliste der Sprache im Cluster mit der englischen Liste und allen anderen Sprachlisten
            _lt, _ld = MP.episode_list_meta(l, len(les), LG[l][0]) if not p else (ttl, f"{NAME}: {len(les)} · {LG[l][0]}")   # Seite 2 ff. ist noindex und bleibt unveraendert
            write(f"{l}/show/{lrel}index.html", g["page"](l, _lt, _ld, lu, f'{g["header"](l, "")}<main class="wrap"><h1>{esc(ttl)}</h1><ul style="list-style:none;padding:0">{lis}</ul><p>{pg}</p></main>{g["footer"](l)}',
                                                         lal, None, xdefault=lu if p else f"{root}episodes/", og_type="website", noindex=bool(p)))
            if not p: sitemap.append((lu, TODAY, lal))   # T42: Alternates wie im HTML

    # Gaeste
    gl = ""
    for gg in sorted(guests, key=lambda x: x["name"]):
        mine = ge.get(gg["slug"], [])
        eid = gmerge.get(gg["slug"]) or next((i for i in (gg["slug"] + "-guest", gg["slug"]) if i in ents), gg["slug"])
        known = eid in ents or eid in baseids   # Gast-Entitaet oder zusammengefuehrte Basis-Entitaet
        ent = f'<p><a href="{BASE}/entity/{eid}/">{esc(gg["name"])} in the entity database</a></p>' if known else ""
        ent += "".join(f'<p><a href="{BASE}/entity/{x}/">{esc(ents[x]["name"])} in the entity database</a></p>' for x in galso.get(gg["slug"], []) if x in ents)
        soc = " · ".join(f'<a href="{esc(gg[k])}" rel="noopener">{n}</a>' for k, n in (("website", "Website"), ("linkedin_link", "LinkedIn"), ("twitter_link", "X"), ("youtube_link", "YouTube")) if gg.get(k))
        img = f'<img src="{esc(gg["image_path"])}" alt="{esc(gg["name"])}" width="120" height="120" style="border-radius:50%;object-fit:cover;float:right;margin:0 0 1em 1em" loading="lazy">' if (gg.get("image_path") or "").startswith("http") else ""
        body = (f'<article>{img}<h1>{esc(gg["name"])}</h1><p class="mut">{esc(gg.get("title") or "")}</p><div>{san(gg.get("bio"))}</div><p>{soc}</p>{ent}'
                + (f'<h2>Episodes</h2>{LC.intro("en", "guest.eps", s=gg["name"])}<ul style="list-style:none;padding:0">{"".join(card(e) for e in mine)}</ul>' if mine else "") + "</article>")
        ld = {"@context": "https://schema.org", "@type": "ProfilePage", "mainEntity": {"@type": "Person", "@id": f"{BASE}/entity/{eid}/#entity" if known else f"{root}guests/{gg['slug']}/#p", "name": gg["name"], "jobTitle": gg.get("title") or "",
              "sameAs": [gg[k] for k in ("linkedin_link", "twitter_link", "youtube_link", "website") if gg.get(k)]}}
        _canon = f"{BASE}/entity/{eid}/" if eid == "mirko-peters" else None   # T12: eine kanonische Mirko-Peters-Adresse (Personen-Entitaet)
        pub(f"guests/{gg['slug']}/", f"{gg['name']} – guest", plain(gg.get("bio")) or f"{gg['name']} on the {NAME}", body, ld, "profile", canon=_canon, seo=MP.guest_meta(gg["name"], gg.get("title") or "", gg.get("bio") or "", len(mine)), rkey=f"g:{gg['slug']}")
        gl += f'<li style="margin:.4em 0"><a href="{root}guests/{gg["slug"]}/">{esc(gg["name"])}</a> <span class="mut">{esc(gg.get("title") or "")[:90]}</span></li>'
    if guests: pub("guests/", "Guests", f"{len(guests)} guests of the {NAME}.", f'<h1>Guests</h1><ul style="list-style:none;padding:0">{gl}</ul>', seo=MP.guests_list_meta(len(guests)))

    # Blog: die Beitraege sind jetzt Community-Beitraege von mirko-p (site_legacy_blog.py + site_blog.py); hier nur Weiterleitungsseiten fuer die kurz genutzten Adressen /show/blog/...
    def _stub(to, label):
        return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url={to}">'
                f'<link rel="canonical" href="{to}"><title>{esc(label)}</title></head><body><p><a href="{to}">{esc(label)}</a></p></body></html>')
    for p in bposts:
        write(f"show/blog/{p['slug']}/index.html", _stub(bp_url(p), p["title"]))
    write("show/blog/index.html", _stub(f"{BASE}/community/u/mirko-p/blog/", "Blog"))

    # Hosts, Sponsoren, Reviews, Downloads, Links
    hb = "".join(f'<section><h2>{esc(h["name"])}</h2><p class="mut">{esc(h.get("title") or "")}</p>{san(h.get("bio"))}</section>' for h in hosts)
    pub("hosts/", "Hosts", f"Hosts of the {NAME}.", f"<h1>Hosts</h1>{hb}", seo=MP.hosts_meta([h["name"] for h in hosts if h.get("name")]))
    sb = "".join(f'<section><h2><a href="{esc(s["website"])}" rel="noopener sponsored">{esc(s["name"])}</a></h2>{san(s.get("description"))}</section>' for s in spons if s.get("hidden") not in (True, "True"))
    pub("sponsors/", "Sponsors", f"Sponsors of the {NAME}.", f"<h1>Sponsors</h1>{sb}", seo=MP.sponsors_meta())
    xr = json.loads((D / "reviews_ext.json").read_text("utf-8")) if (D / "reviews_ext.json").exists() else [
        {"source": "Apple Podcasts" if r.get("source") == "A" else "Website", "country": r.get("country") or "", "author": r.get("author_name") or "Listener", "rating": int(r.get("rating") or 0), "title": r.get("title") or "", "body": r.get("review") or "", "date": (r.get("published") or "")[:10]}
        for r in revs if r.get("hidden") not in (True, "True")]
    xr = [r for r in xr if r["rating"]]
    dist = [sum(1 for r in xr if r["rating"] == k) for k in (1, 2, 3, 4, 5)]
    rv = "".join(f'<blockquote class="rv-ext"><strong>{"★" * r["rating"]}{"☆" * (5 - r["rating"])} {esc(r["title"])}</strong><br>{esc(r["body"])}<br><span class="mut">– {esc(r["author"])} · {esc(r["source"])}{" · " + esc(r["country"].upper()) if r.get("country") else ""} · {r["date"]}</span></blockquote>' for r in xr[:60])
    mount = (f'<div id="sh-reviews" data-show="en" data-ext-n="{len(xr)}" data-ext-sum="{sum(r["rating"] for r in xr)}" data-ext-dist="{",".join(map(str, dist))}" data-login="{BASE}/community/"><noscript><p>Enable JavaScript to rate and review.</p></noscript></div>'
             f'<link rel="stylesheet" href="{BASE}/assets/reviews.css"><script defer src="{BASE}/assets/reviews.js"></script>')
    pub("reviews/", "Listener reviews", f"What listeners say about the {NAME}: ratings and reviews from Apple Podcasts and the M365.FM community.", f'<h1>Listener reviews</h1>{mount}<h2>From Apple Podcasts and the web</h2>{rv}', seo=MP.reviews_meta())
    lk = "".join(f'<li><a href="{esc(l["url"])}" rel="noopener">{esc(l["name"])}</a></li>' for l in links if l.get("hidden") not in (True, "True") and str(l.get("url") or "").startswith("http"))
    if lk: pub("listen/", "Listen on every platform", f"Where to listen to the {NAME}.", f"<h1>Listen</h1><ul>{lk}</ul>", seo=MP.listen_meta())

    # Seiten (about, work-with-me, Themenhubs ...)
    SKIPP = {"episodes", "blog", "reviews", "podroll", "courses", "store", "videos", "guests", "people", "sponsors", "contact", "join", "leave_review", "rate", "guest_intake", "newsletter", "follow", "voicemail", "community-events", "legal", "hosts"}
    plist = []
    for p in pages:
        c = p.get("page_content")
        if p["slug"] in SKIPP or not c or c == "None": continue
        if p["slug"] == "support": p = {**p, "slug": "support"}
        t = p.get("page_title") or p.get("nav_label") or p["slug"].replace("-", " ").title()
        body = f"<article><h1>{esc(t)}</h1>{san(c)}</article>"
        pub(f"{p['slug']}/", p.get("meta_title") or t, p.get("meta_description") or plain(c)[:200], body, noindex=str(p.get("hide_from_search_engines")) == "True", rkey=f"p:{p['slug']}")
        plist.append((p["slug"], t))

    # Hub
    ct = "".join(f'<li><a href="{root}{s}/">{esc(t)}</a></li>' for s, t in plist if s not in ("about", "work-with-me", "support", "imprint-legal-notice", "sponsor-the-m365-show-podcast", "become-a-podcast-host"))
    shp = json.loads((D / "platforms.json").read_text("utf-8")).get("en", {}) if (D / "platforms.json").exists() else {}
    listen = " · ".join(f'<a href="{esc(shp[k])}" rel="noopener">{n}</a>' for k, n in (("apple_show", "Apple Podcasts"), ("spotify_show", "Spotify"), ("amazon_show", "Amazon Music"), ("deezer_show", "Deezer"), ("iheart_show", "iHeart"), ("youtube_show", "YouTube"), ("youtube_music_show", "YouTube Music"), ("castbox_show", "Castbox"), ("podcastaddict_show", "Podcast Addict"), ("podchaser_show", "Podchaser")) if shp.get(k))
    hub = (f'<h1>{esc(NAME)}</h1><p>{esc(plain(pod.get("description")))[:600]}</p>' + (f'<p><strong>Listen on:</strong> {listen}</p>' if listen else "") + f'<h2>Latest episodes</h2><ul style="list-style:none;padding:0">{"".join(card(e) for e in eps[:20])}</ul>'
           f'<p><a href="{root}episodes/">All {len(eps)} episodes<span aria-hidden="true"> →</span></a></p>' + (f'<h2>Latest articles</h2><ul>{"".join(f"<li><a href=\"{bp_url(p)}\">{esc(p[chr(116)+chr(105)+chr(116)+chr(108)+chr(101)])}</a></li>" for p in current_posts[:8])}</ul><p><a href="{BASE}/community/u/mirko-p/blog/">All {len(current_posts)} articles<span aria-hidden="true"> →</span></a></p>' if current_posts else "") + (f"<h2>Topics</h2><ul>{ct}</ul>" if ct else "")
           + '<h2>More from the show</h2><ul>' + "".join(f'<li><a href="{p_ if p_.startswith("https://") else root + p_}">{t_}</a></li>' for p_, t_ in showlinks) + "</ul>")
    ld = {"@context": "https://schema.org", "@type": "PodcastSeries", "@id": root + "#series", "name": NAME, "url": root, "description": plain(pod.get("description"))[:500], "inLanguage": "en", "webFeed": "https://www.spreaker.com/show/6704921/episodes/feed",
          "author": {"@id": f"{BASE}/entity/mirko-peters/#entity"}, "publisher": {"@id": f"{BASE}/#org"}, **({"image": pod["image"]} if str(pod.get("image", "")).startswith("http") else {}), **({"sameAs": [shp[k] for k in ("apple_show", "spotify_show", "amazon_show", "deezer_show", "iheart_show", "youtube_show", "youtube_music_show", "castbox_show", "podcastaddict_show", "podchaser_show") if shp.get(k)]} if shp else {})}
    pub("", NAME, plain(pod.get("description")) or NAME, hub, ld, seo=MP.show_home_meta(NAME, pod.get("description")))
    episode_redirects = localized_episode_redirects(eps, TRL, g.get("orig_alts") or {}, BASE)
    rd, clash, _chains, _dropped = redirect_table(eps, [sl for sl, _ in plist], guests, bposts, gmerge, baseids, LG,
                                                  episode_redirects=episode_redirects, blog_redirects=blog_redirects,
                                                  live_blog_slugs=g.get("live_blog_slugs", ()))
    print(f"Show: {len(episode_redirects)} Sprachfassungen per 301 zur vertonten Folge")
    if _chains or _dropped: print(f"Weiterleitungen: {len(_chains)} Ketten auf einen Schritt gekuerzt, {len(_dropped)} Eintraege im Kreis/auf sich selbst entfernt")
    write("show/redirects.json", json.dumps(rd))
    write("show/redirect-conflicts.json", json.dumps(sorted(set(clash))))
    print(f"podpage: {len(eps)} Folgen, {len(guests)} Gaeste, {len(bposts)} Blogposts, {len(plist)} Seiten, {len(rd)} Weiterleitungen, Konflikte mit Plattform-Seiten: {sorted(set(clash))}")
