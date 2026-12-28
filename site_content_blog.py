"""T15: Import-Pfad fuer Content-Pakete. Blogbeitraege liegen als imports/blog/<sprache>/<slug>.md (YAML-Kopf plus Markdown) im Repo.
Freigegebene Pakete (status: approved) veroeffentlicht der Seitenbau als SITE/blog-content/index.json; der Worker-Cron importContentBlog
legt sie in blog_posts an: ohne Flag als 'pending' (Freigabe in der Verwaltung, Bereich Blog-Pruefung), mit publish: true direkt 'live'.
Pakete mit status: review bleiben liegen. Geprueft wird: Titel, Kurzfassung, Laenge, Sprache, Autor-Handle, Themen (Entitaeten),
Bilder nur von img.m365.fm (CLAUDE.md), keine Skripte. Fehler stehen im Bericht blog-content/report.json und im Build-Log; nichts wird geloescht.

Kopf: title, summary, status (review|approved), publish (true|false), author (Profil-Handle, Standard mirko-p), date (JJJJ-MM-TT),
topics (Entitaets-IDs), faq ([{q, a}]), video (optional YouTube-ID, Klick-Player nach dem ersten Absatz; dazu video_title, video_date), keypoints (optional, 3-8 Zeilen je 10-200 Zeichen, Abschnitt Key points nach dem ersten Absatz). Text: Markdown mit ##-Ueberschriften, Absaetzen, Listen, **fett**, *kursiv*, `code`,
[Link](https://...) und Bildern ![Alt](https://img.m365.fm/...).
Englische Pakete uebersetzt das Uebersetzer-Team (translate_blog.py, Schluessel content/<slug>) in die 14 Sprachen; translations() baut daraus
die Sprachfassungen unter /<sprache>/community/u/<autor>/blog/<slug>/ wie bei den frueheren Beitraegen."""
import hashlib, json, re, time
from datetime import datetime, timezone
from pathlib import Path

import site_index_rule as IR   # Index-Regel "ab 2500 Zeichen eigener Text" (13.11.2026)
import site_shownotes as SNS
import site_milestones as MST
import site_player as PL   # Video im Beitrag: derselbe Klick-Player wie auf den Folgenseiten (kein iframe im Paket)
from site_i18n import T
from site_learn import esc

ROOT = Path(__file__).resolve().parent
DIR = ROOT / "imports" / "blog"
LANGS = {"en", "de", "es", "fr", "it", "pt", "nl", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko"}
IMG = re.compile(r"!\[([^\]]*)\]\((https?://[^\s)]+)\)")
HANDLE = re.compile(r"^[a-z0-9][a-z0-9-]{1,40}$")
SLUG = re.compile(r"^[a-z0-9][a-z0-9-]{1,100}$")
YTID = re.compile(r"^[A-Za-z0-9_-]{11}$")


def video_box(m, title, lang):
    """Kopf `video: <YouTube-ID>` (optional `video_title`, `video_date` JJJJ-MM-TT): Klick-Player (site_player) als HTML, sonst "".
    data-up traegt das Upload-Datum fuer das VideoObject, das site_blog.py aus dem Player im Beitrag baut."""
    vid = str((m or {}).get("video") or "").strip()
    if not YTID.match(vid): return ""
    vt = str(m.get("video_title") or title).strip()[:140]
    box = PL.player("youtube", vid, vt, T(lang, "Watch the video", "Video ansehen"))
    up = str(m.get("video_date") or "")[:10]
    if re.match(r"^\d{4}-\d{2}-\d{2}$", up): box = box.replace('data-mp="youtube"', f'data-mp="youtube" data-up="{up}"', 1)
    return f'<figure class="bl-video">{box}</figure>'


def _ts(d):
    try:
        return int(datetime.strptime(str(d)[:10], "%Y-%m-%d").replace(tzinfo=timezone.utc).timestamp())
    except ValueError:
        return 0


_FENCE = re.compile(r"^\s*```")
_TROW = re.compile(r"^\s*\|.*\|\s*$")
_TSEP = re.compile(r"^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$")


def _cells(line):
    """Zellen einer Tabellenzeile | a | b | (\\| bleibt ein Strich im Text)."""
    s = line.strip()
    s = s[1:] if s.startswith("|") else s
    s = s[:-1] if s.endswith("|") and not s.endswith("\\|") else s
    return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", s)]


def _segments(md):
    """Markdown in Abschnitte: ("code", text) fuer ```-Bloecke, ("table", zeilen) fuer Tabellen (Kopf, Trennzeile |---|, Zeilen), sonst ("md", text).
    md_blocks (site_shownotes) kennt beides nicht: Tabellen wurden zu Absatztext mit |---|, Codebloecke zu einem Absatz (Review #509)."""
    lines, out, buf, i = md.split("\n"), [], [], 0
    def flush():
        if buf: out.append(("md", "\n".join(buf))); buf.clear()
    while i < len(lines):
        ln = lines[i]
        if _FENCE.match(ln):
            ind = len(ln) - len(ln.lstrip(" "))
            j, code = i + 1, []
            while j < len(lines) and not _FENCE.match(lines[j]):
                code.append(lines[j][ind:] if lines[j][:ind].strip() == "" else lines[j]); j += 1
            if j < len(lines):   # geschlossener Block
                flush(); out.append(("code", "\n".join(code))); i = j + 1; continue
        if _TROW.match(ln) and i + 1 < len(lines) and _TSEP.match(lines[i + 1]):
            j = i + 2
            while j < len(lines) and _TROW.match(lines[j]): j += 1
            flush(); out.append(("table", lines[i:j])); i = j; continue
        buf.append(ln); i += 1
    flush()
    return out


def _table(rows):
    head, body = _cells(rows[0]), [_cells(r) for r in rows[2:]]
    th = "".join(f"<th>{SNS._inline(c)}</th>" for c in head)
    tb = "".join("<tr>" + "".join(f"<td>{SNS._inline(c)}</td>" for c in (r + [""] * (len(head) - len(r)))[:max(len(head), len(r))]) + "</tr>" for r in body)
    return f'<div class="tbl" style="overflow-x:auto"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'


RICH = "v2"   # Kopfzeile "render: v2": Tabellen, ```-Bloecke und <ol start> (Review #509). Nur mit diesem Schalter, damit freigegebene Altpakete
# Byte fuer Byte gleich bleiben: ein neuer Renderer aenderte HTML und Hash von 64 uebersetzten Paketen, die Sprachfassungen fielen weg und
# translate_blog schickte die neuen Tabellenzellen an die KI (keine neuen KI-Kosten, Mirko 17.11.2026). Die Nerdio-Warteschlange traegt den Schalter.


def rich_of(meta):
    """Paket mit dem Schalter render: v2?"""
    return str((meta or {}).get("render") or "").strip().lower() == RICH


def render(md, rich=True):
    """Markdown -> HTML (gleiche Grundlage wie die Shownotes); Bildzeilen werden zu <figure>, mit rich zusaetzlich Tabellen zu <table>,
    ```-Bloecke zu <pre><code> und nummerierte Listen nach einem Codeblock mit start. rich=False: der fruehere Weg (Pakete ohne render: v2)."""
    if not rich:
        return "\n".join(_render_md(md, rich=False))
    out = []
    for kind, seg in _segments(md):
        if kind == "code":
            out.append(f"<pre><code>{esc(seg)}</code></pre>")
        elif kind == "table":
            out.append(_table(seg))
        else:
            out.extend(_render_md(seg))
    return "\n".join(out)


def _render_md(md, rich=True):
    out = []
    m0 = re.match(r"\s*(\d+)[.)]\s", md.lstrip("\n")) if rich else None   # nummerierte Liste, die nach einem Codeblock weitergeht: Nummer behalten
    start = int(m0.group(1)) if m0 and int(m0.group(1)) > 1 else 0
    for b in SNS.md_blocks(IMG.sub(lambda m: f"\n\n@@IMG@@{m.group(2)}@@{m.group(1)}@@\n\n", md)):
        if b[0] == "h":
            lvl, t = b[1]; lvl = min(max(lvl, 2), 4); out.append(f"<h{lvl}>{SNS._inline(t)}</h{lvl}>")
        elif b[0] == "p":
            m = re.fullmatch(r"@@IMG@@(\S+)@@(.*)@@", b[1].strip())
            out.append(f'<figure><img src="{esc(m.group(1))}" alt="{esc(m.group(2))}" loading="lazy" decoding="async"></figure>' if m else f"<p>{SNS._inline(b[1])}</p>")
        else:
            st = f' start="{start}"' if b[0] == "ol" and start and not out else ""
            out.append(f"<{b[0]}{st}>" + "".join(f"<li>{SNS._inline(x)}</li>" for x in b[1]) + f"</{b[0]}>")
    return out


def check(rec, lang, slug, ents):
    """-> (eintrag oder None, fehlerliste)"""
    m, body, err = rec["meta"], rec["body"], []
    title, summary = str(m.get("title") or "").strip(), str(m.get("summary") or "").strip()
    author = str(m.get("author") or "mirko-p").strip().lower()
    if not SLUG.match(slug): err.append("Slug ungueltig")
    if not 10 <= len(title) <= 140: err.append(f"Titel {len(title)} Zeichen (10-140)")
    if not 50 <= len(summary) <= 300: err.append(f"Kurzfassung {len(summary)} Zeichen (50-300)")
    if not HANDLE.match(author): err.append("Autor-Handle ungueltig")
    ms = MST.week_of(slug) is not None   # Wochenzusammenfassung "M365.FM milestones" (Freitagsaufgabe): auch kurze Wochen erscheinen, Thema M365.FM immer dabei
    words, wmin = len(re.sub(r"[#*`>\[\]()!-]", " ", body).split()), (MST.MIN_WORDS if ms else 300)
    if words < wmin: err.append(f"Text {words} Woerter (mindestens {wmin})")
    if re.search(r"<\s*(script|iframe|style|form)", body, re.I): err.append("HTML-Element nicht erlaubt (script/iframe/style/form)")
    bad = sorted({u for _, u in IMG.findall(body) if not u.startswith("https://img.m365.fm/")})
    if bad: err.append("Bilder nur von https://img.m365.fm/: " + ", ".join(bad[:3]))
    topics = [t for t in (m.get("topics") or []) if isinstance(t, str)]
    if ms and MST.TOPIC not in topics and MST.TOPIC in ents: topics.insert(0, MST.TOPIC)
    unknown = [t for t in topics if t not in ents]
    if unknown: err.append("unbekannte Themen: " + ", ".join(unknown[:5]))
    faq = [{"q": str(x.get("q") or "")[:200], "a": str(x.get("a") or "")[:600]} for x in (m.get("faq") or []) if isinstance(x, dict) and x.get("q") and x.get("a")]
    kp = [str(x).strip() for x in (m.get("keypoints") or []) if str(x).strip()]   # Kernpunkte (3-8, je 10-200 Zeichen): Liste nach dem ersten Absatz, wird mit dem Text uebersetzt
    if kp and (not 3 <= len(kp) <= 8 or any(not 10 <= len(x) <= 200 for x in kp)): err.append("Kernpunkte: 3-8 Punkte mit je 10-200 Zeichen")
    if m.get("video") and not YTID.match(str(m.get("video")).strip()): err.append("video: YouTube-ID mit 11 Zeichen erwartet")
    if err: return None, err
    html = render(body, rich=rich_of(m))
    vb = video_box(m, title, lang)
    if vb:   # Video direkt nach dem ersten Absatz (vor den Kernpunkten, die ebenfalls dort eingesetzt werden)
        cut = html.find("</p>")
        html = vb + "\n" + html if cut < 0 else html[:cut + 4] + "\n" + vb + html[cut + 4:]
    if kp:
        box = f"<h2>{esc(T(lang, 'Key points', 'Kernpunkte'))}</h2>\n<ul>" + "".join(f"<li>{SNS._inline(x)}</li>" for x in kp) + "</ul>"   # Ueberschrift in der Paketsprache (data/py_i18n.json); englische Pakete uebersetzt translate_blog samt h2
        cut = html.find("</p>")
        html = box + "\n" + html if cut < 0 else html[:cut + 4] + "\n" + box + html[cut + 4:]
    item = {"slug": slug, "lang": lang, "title": title, "summary": summary, "author": author, "html": html, "topics": topics[:10], "faq": faq[:10],
            "publish": m.get("publish") in (True, "true", "yes", 1), "published": _ts(m.get("date")) or int(time.time())}
    item["hash"] = hashlib.sha1(json.dumps(item, ensure_ascii=False, sort_keys=True).encode("utf-8")).hexdigest()[:16]
    return item, []


def collect(ents, slugs=None):
    """-> (freigegebene Eintraege, Bericht). Gleicher Slug beim selben Autor in zwei Sprachen ist ein Fehler (Datenbank: UNIQUE user_id, slug)."""
    items, rep, seen = [], {"approved": 0, "review": 0, "errors": []}, {}
    if not DIR.exists(): return items, rep
    for f in sorted(DIR.glob("*/*.md")):
        lang, slug = f.parent.name, f.stem
        if slugs is not None and slug not in slugs: continue
        if lang not in LANGS or slug.startswith("_"): continue
        rec = SNS.parse_file(f)
        st = str(rec["meta"].get("status") or "review").lower()
        if st != "approved": rep["review"] += 1; continue
        it, err = check(rec, lang, slug, ents)
        key = (str(rec["meta"].get("author") or "mirko-p").lower(), slug)
        if it and key in seen: err, it = [f"Slug schon in {seen[key]} vergeben"], None
        if err: rep["errors"].append({"file": f"{lang}/{slug}.md", "errors": err}); continue
        seen[key] = lang; items.append(it); rep["approved"] += 1
    return items, rep


def live_refs(ents):
    """Freigegebene, fehlerfreie Pakete mit publish: true als {"handle", "slug"}: der Worker legt sie erst nach diesem Bau live an. Fuer SPM.check_posts,
    damit ein Eintrag unter "posts" in data/sponsorships.json (taeglicher Lauf der Cognillo-Reihe, gleicher Commit wie publish: true) den Bau nicht abbricht."""
    return [{"handle": it["author"], "slug": it["slug"]} for it in collect(ents)[0] if it.get("publish")]


def publish(write, ents):
    """Schreibt blog-content/index.json (nur freigegebene, fehlerfreie Pakete) und blog-content/report.json."""
    items, rep = collect(ents)
    write("blog-content/index.json", json.dumps({"version": 1, "built": int(time.time()), "items": items}, ensure_ascii=False, separators=(",", ":")))   # built: der Worker nimmt den juengeren von diesem und dem R2-Index (blog-index/index.json)
    write("blog-content/report.json", json.dumps(rep, ensure_ascii=False, indent=1))
    if items or rep["errors"] or rep["review"]:
        print(f"Content-Pakete Blog: {rep['approved']} freigegeben, {rep['review']} in Pruefung, {len(rep['errors'])} mit Fehlern")
        for e in rep["errors"][:20]: print("  FEHLER", e["file"], "; ".join(e["errors"]))
    return len(items)


# ---------- Sprachfassungen der englischen Pakete (Uebersetzer-Team, translate_blog.py) ----------
TR_PREFIX = "content/"   # Schluessel in data/blog_i18n: "content/<slug>" - getrennt von den Slugs der frueheren Podpage-Beitraege (kein Slug enthaelt "/")


class _AnyTopic:
    """Themen-Pruefung aus: das Uebersetzer-Team braucht die Entitaeten nicht (der Seitenbau prueft sie trotzdem)."""
    def __contains__(self, x): return True


def tr_sources(ents=None, slugs=None):
    """Freigegebene, fehlerfreie englische Pakete als Quelle fuer translate_blog.py, mit denselben Feldern wie die frueheren Beitraege
    (title, desc, html, faq im schema.org-Format, iso). HTML genau wie im Index fuer den Worker (render). Ohne ents keine Themen-Pruefung."""
    args = (_AnyTopic() if ents is None else ents,)
    items, _ = collect(*args) if slugs is None else collect(*args, slugs=slugs)
    return [{"slug": TR_PREFIX + it["slug"], "cp_slug": it["slug"], "author": it["author"], "title": it["title"], "desc": it["summary"], "html": it["html"],
             "faq": [{"name": q["q"], "acceptedAnswer": {"text": q["a"]}} for q in it["faq"]],
             "iso": datetime.fromtimestamp(it["published"], timezone.utc).isoformat()} for it in items if it["lang"] == "en"]


COPY = ("id", "handle", "name", "slug", "topics", "published", "created", "updated", "coauthors")   # vom englischen Original (Datenbank) uebernommen


def translations(BASE, posts, ents, slugs=None):
    """Sprachfassungen der englischen Pakete aus data/blog_i18n, derselbe Weg wie bei den frueheren Beitraegen (site_legacy_blog.translations):
    tr_of='en', ai_tr (KI-Hinweis + Link aufs Original), tr_index je Sprache aus data/blog_tr.json (Index, Sitemap, hreflang).
    Nur vollstaendige, zum aktuellen Paket passende Fassungen (translate_blog.assemble) und nur, wenn das englische Original live in der
    Datenbank steht (sonst zeigte 'Englisches Original lesen' ins Leere). Statisch wie die frueheren Beitraege (legacy: keine Stimmen/Kommentare)."""
    import site_legacy_blog as LBL
    build, index = LBL.tr_config()
    srcs = (tr_sources(ents) if slugs is None else tr_sources(ents, slugs)) if build else []
    if not srcs: return []
    import translate_blog as TB
    old = {p.get("slug") for p in LBL.P.load("blog_posts")}   # Slug eines frueheren Beitrags: der Worker uebernimmt das Paket dann nicht, das Original waere der alte Beitrag
    clash = [s["cp_slug"] for s in srcs if s["cp_slug"] in old]
    if clash: print(f"Content-Pakete Blog: Slug schon von einem frueheren Beitrag belegt, keine Sprachfassungen: {', '.join(clash[:5])}")
    srcs = [s for s in srcs if s["cp_slug"] not in old]
    orig = {(p["handle"], p["slug"]): p for p in posts if (p.get("lang") or "en") == "en" and not p.get("tr_of")}
    # Der Worker uebernimmt ein Paket nicht, wenn der Slug schon von Hand vergeben ist: dann waere das live stehende "Original" ein
    # fremder Beitrag (falsches hreflang, falscher Link aufs Original). Nur Originale mit dem Titel des Pakets zaehlen.
    other = [s["cp_slug"] for s in srcs if (o := orig.get((s["author"], s["cp_slug"]))) and (o.get("title") or "").strip() != s["title"].strip()]
    if other: print(f"Content-Pakete Blog: Slug gehoert einem anderen Beitrag (Titel weicht ab), keine Sprachfassungen: {', '.join(other[:5])}")
    srcs = [s for s in srcs if s["cp_slug"] not in other]
    out = []
    for lang in build:
        import site_i18n_overrides as OVR
        data = TB.load_lang(lang) if slugs is None else TB.load_lang(lang, {s["slug"] for s in srcs})
        n = 0
        for s in srcs:
            o = orig.get((s["author"], s["cp_slug"]))
            if o: OVR.note_blog(lang, s["slug"], s, data.get(s["slug"]))
            r = TB.assemble(s, data.get(s["slug"]), lang) if o else None
            if not r: continue
            title, desc, html, faq = r
            out.append({**{k: o[k] for k in COPY if k in o}, "lang": lang, "title": title, "summary": (desc or "")[:400], "body": "", "html": html, "keypoints": [], "votes": 0,
                        "faq": [{"q": q["name"], "a": q["acceptedAnswer"]["text"]} for q in faq if q.get("name")], "images": re.findall(r'<img[^>]+src="(https://[^"]+)"', html),
                        "legacy": True, "content_tr": True, "tr_of": "en", "ai_tr": True, "tr_index": IR.index_or_long(lang in index, desc, html)}); n += 1   # 13.11.2026: ab 2500 Zeichen eigener Text immer index (site_index_rule)
        if n: print(f"Content-Pakete Blog {lang}: {n} Sprachfassungen{' (index)' if lang in index else ' (noindex, ausser Fassungen ab 2500 Zeichen)'}")
    wait = [s["cp_slug"] for s in srcs if (s["author"], s["cp_slug"]) not in orig]
    if wait: print(f"Content-Pakete Blog: {len(wait)} englische Originale noch nicht live, Sprachfassungen warten: {', '.join(wait[:5])}")
    return out
