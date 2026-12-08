"""Video-Vorbereitungskurse (data/courses.json): Kursseite, Kursleitfaden und Abschlusstest mit Certopus-Zertifikat je Kurs.

Herkunft (Mirko 04.12.2026): Jede YouTube-Kurs-Playlist der M365 Show mit mindestens 30 Sticky-Man-Videos (keine Podcast-Folgen) bekommt auf m365.fm
einen "Vorbereitungskurs" mit eigenem Namen (ohne Pruefungscode, ohne Microsoft-Zertifizierungsbezug), mindestens 20 Lerneinheiten (je 2-3 Videos),
grossen Lernartikeln (guides, gleiche Form wie die Pillar-Leitfaeden in imports/pillars; jeder Artikel behandelt einen Bereich der Lerneinheiten und bettet
unter jeder Ueberschrift "Unit N: ..." die Videos der Einheit ein) und einem Abschlusstest mit eigenem Zertifikat. Details: COURSES.md.

Adressen (en ohne Praefix, de mit /de):
  /learn/course/<id>/               Kursseite: Lerneinheiten mit Videos (Vorschaubild aus img.m365.fm, Link auf die Videoseite von m365.fm, sonst YouTube),
                                    Kasten "Abschlusstest & Zertifikat"; Course-Schema (kostenlos, online)
  /learn/course/<id>/<slug>/        Lernartikel (nur Englisch, imports/courses/en/<slug>.md, Aufbau wie ein Pillar-Leitfaden)
  /learn/course/<id>/test/          Testseite (noindex), Ablauf wie beim Lernpfad: assets/learnquiz.js + Worker (worker/src/learnquiz.js) mit path = Kurs-ID
Fragen: data/course_quiz.json (oeffentlich, ohne Loesungen; tools/course_quiz.py). Gruppen = "<id>-g<k>" (Lernartikel k) und "<id>-m<n>" (Lerneinheit n).
Ein Kurs mit "hold": true wird nicht gebaut (Vorbereitung, noch nicht freigegeben)."""
import json
import re
from functools import lru_cache
from pathlib import Path

import site_pillars as PIL
import site_pillar_videos as PV
import site_certimg as CIMG

ROOT = Path(__file__).resolve().parent
FILE = ROOT / "data" / "courses.json"
VIDEOS = ROOT / "data" / "course_videos.json"
QUIZ_FILE = ROOT / "data" / "course_quiz.json"
GDIR = ROOT / "imports" / "courses"
LANGS = ("en", "de")
UPDATED = "2026-12-04"

UI = {
    "learn": ("Learn", "Lernen"),
    "prefix": ("Prep Course", "Vorbereitungskurs"),
    "course": ("Video prep course", "Video-Vorbereitungskurs"),
    "courses": ("Prep courses with certificate", "Vorbereitungskurse mit Zertifikat"),
    "modules": ("learning units", "Lerneinheiten"), "videos": ("videos", "Videos"), "hours": ("approx. {h} h of video", "ca. {h} Std. Video"),
    "module": ("Unit {n}", "Lerneinheit {n}"),
    "level": ("Level", "Niveau"),
    "guide": ("Learning article", "Lernartikel"),
    "guides": ("Learning articles", "Lernartikel"),
    "guide_lead": ("The written articles explain every unit in depth, with examples, checklists and sources. The videos of each unit are embedded in the article.",
                   "Die Lernartikel erklären jede Lerneinheit ausführlich, mit Beispielen, Checklisten und Quellen. Die Videos jeder Einheit sind im Artikel eingebettet."),
    "guide_go": ("Read the article", "Zum Artikel"),
    "guide_units": ("Units {a} to {b}", "Lerneinheiten {a} bis {b}"),
    "guide_unit": ("Unit {a}", "Lerneinheit {a}"),
    "unit_art": ("Learning article", "Lernartikel"),
    "prev": ("Previous unit", "Vorherige Einheit"),
    "next": ("Next unit", "Nächste Einheit"),
    "unit_read": ("Read this unit in the article", "Diese Einheit im Lernartikel lesen"),
    "guide_en": ("in English", "auf Englisch"),
    "start": ("Start the course", "Kurs starten"),
    "how": ("How the course works", "So funktioniert der Kurs"),
    "how_1": ("Work through the units in order: read the unit in the learning article and watch its videos. Each video explains one topic with a Sticky Man animation.",
              "Arbeiten Sie die Lerneinheiten der Reihe nach durch: Lesen Sie die Einheit im Lernartikel und schauen Sie ihre Videos. Jedes Video erklärt ein Thema mit einer Sticky-Man-Animation."),
    "how_2": ("When you are ready, take the free final test. If you pass, you receive the certificate “{cert}” from M365.FM.",
              "Wenn Sie bereit sind, machen Sie den kostenlosen Abschlusstest. Wer besteht, erhält das Zertifikat „{cert}“ von M365.FM."),
    "how_3": ("New videos on the topic are added to the course every week.", "Neue Videos zum Thema kommen jede Woche dazu."),
    "min": ("min", "Min."),
    "watch": ("Video", "Video"), "yt": ("YouTube", "YouTube"),
    "back": ("Back to the course", "Zurück zum Kurs"),
    "part": ("Part of the course", "Teil des Kurses"),
    "overview": ("Course overview", "Kursübersicht"),
    # Abschlusstest: Texte des Lernpfads mit "Modul" statt "Leitfaden"
    "q_box_lead": ("Check what you have learned in this course and get a certificate for your profile.",
                   "Prüfen Sie, was Sie in diesem Kurs gelernt haben, und erhalten Sie ein Zertifikat für Ihr Profil."),
    "q_count": ("{n} questions from the learning articles and {g} units", "{n} Fragen aus den Lernartikeln und {g} Lerneinheiten"),
    "q_intro": ("The questions come from the learning articles and the videos of each unit. After you submit, you see your result for each unit. Correct answers and explanations follow once you pass or have used all attempts.",
                "Die Fragen stammen aus den Lernartikeln und den Videos der Lerneinheiten. Nach der Abgabe sehen Sie Ihr Ergebnis je Einheit. Richtige Antworten und Erklärungen folgen, sobald Sie bestanden oder alle Versuche genutzt haben."),
    "q_back": ("Back to the course", "Zurück zum Kurs"),
    "q_seo": ("Final test and certificate: {path}", "Abschlusstest und Zertifikat: {path}"),
    "q_desc": ("Free final test for the course {path}: {n} questions, certificate by email.", "Kostenloser Abschlusstest zum Kurs {path}: {n} Fragen, Zertifikat per E-Mail."),
    "q_by_guide": ("Result by unit", "Ergebnis je Lerneinheit"),
    "q_reread": ("Repeat the unit", "Einheit wiederholen"),
    "q_hidden": ("Correct answers and explanations for the questions you got wrong are shown once you pass or have used all attempts. Each unit's result shows what to repeat.",
                 "Richtige Antworten und Erklärungen zu falsch beantworteten Fragen sehen Sie, sobald Sie bestanden oder alle Versuche genutzt haben. Das Ergebnis je Einheit zeigt, was Sie wiederholen sollten."),
    "path": ("Course", "Kurs"),
    "cert": ("Certificate", "Zertifikat"),
}


def t(lang, k, **kw):
    s = UI[k][1 if lang == "de" else 0]
    return s.format(**kw) if kw else s


def lp(lang):
    return "" if lang == "en" else f"/{lang}"


esc = PIL.esc


@lru_cache(maxsize=1)
def registry():
    try: d = json.loads(FILE.read_text("utf-8"))
    except (OSError, ValueError) as e:
        print(f"::warning::{FILE.name} nicht lesbar ({e}) - keine Vorbereitungskurse"); return {"courses": []}
    return d if isinstance(d, dict) and isinstance(d.get("courses"), list) else {"courses": []}


@lru_cache(maxsize=1)
def videos():
    try: return json.loads(VIDEOS.read_text("utf-8")).get("videos") or {}
    except (OSError, ValueError): return {}


def courses():
    """Freigegebene Kurse (ohne "hold")."""
    return [c for c in registry()["courses"] if not c.get("hold")]


def by_id(cid):
    return next((c for c in courses() if c["id"] == cid), None)


def title(c, lang):
    return f'{t(lang, "prefix")}: {c["name"].get(lang) or c["name"]["en"]}'


def cert_name(c, lang="en"):
    return c["name"].get(lang) or c["name"]["en"]


def course_url(BASE, c, lang):
    return f"{BASE}{lp(lang)}/learn/course/{c['id']}/"


def test_url(BASE, c, lang):
    return course_url(BASE, c, lang) + "test/"


def guides(c):
    """Lernartikel des Kurses: [{slug, units: [von, bis]}] (Lerneinheiten 1-basiert, einschliesslich)."""
    return list(c.get("guides") or [])


def guide_file(gd):
    return GDIR / "en" / f"{gd['slug']}.md"


def guide_url(BASE, c, gd):
    """Lernartikel (nur Englisch)."""
    return f"{BASE}/learn/course/{c['id']}/{gd['slug']}/"


def unit_articles(c):
    """True, wenn jede Lerneinheit einen eigenen Lernartikel hat (alle Artikel decken genau eine Einheit ab, Mirko 04.12.2026)."""
    gs = guides(c)
    return bool(gs) and all(x["units"][0] == x["units"][1] for x in gs)


def units_label(lang, gd):
    a, b = gd["units"]
    return t(lang, "guide_unit", a=a) if a == b else t(lang, "guide_units", a=a, b=b)


def guide_of_unit(c, n):
    """Lernartikel, der Lerneinheit n behandelt (oder None)."""
    return next((x for x in guides(c) if x["units"][0] <= n <= x["units"][1]), None)


def group_ids(c):
    """Gruppen des Abschlusstests in Lernreihenfolge: Lernartikel, dann Lerneinheiten. Hat jede Einheit ihren eigenen Artikel,
    gehoeren dessen Fragen zur Gruppe der Einheit (keine eigenen Artikel-Gruppen)."""
    if unit_articles(c): return [f"{c['id']}-m{i + 1}" for i in range(len(c["modules"]))]
    return [f"{c['id']}-g{k + 1}" for k in range(len(guides(c)))] + [f"{c['id']}-m{i + 1}" for i in range(len(c["modules"]))]


def module_videos(c):
    return [v for m in c["modules"] for v in m["videos"]]


def dur_s(d):
    p = [int(x) for x in str(d or "0").split(":") if x.isdigit()]
    s = 0
    for x in p: s = s * 60 + x
    return s


def vtitle(vid):
    x = videos().get(vid) or {}
    return re.sub(r"\s+Kopie$", "", x.get("t") or vid).strip()


# ---------- Abschlusstest ----------
def quiz_doc():
    try: d = json.loads(QUIZ_FILE.read_text("utf-8"))
    except (OSError, ValueError): return {}
    return d if isinstance(d, dict) and isinstance(d.get("courses"), dict) else {}


def quiz_groups(c, lang, BASE, guide_ok=()):
    """[{id, t, u, qs}] in Lernreihenfolge; Gruppen ohne Fragen fallen weg. u: Lernartikel bzw. Anker der Einheit auf der Kursseite.
    guide_ok: Slugs der Lernartikel, deren Seite gebaut wurde (sonst fallen ihre Fragen weg)."""
    ng = 0 if unit_articles(c) else len(guides(c))
    ql = "de" if lang == "de" else "en"
    d = ((quiz_doc().get("courses") or {}).get(c["id"]) or {}).get("groups") or {}
    out = []
    for i, gid in enumerate(group_ids(c)):
        x = d.get(gid) or {}
        qs = [q for q in (PIL._clean_q(y) for y in (x.get(ql) or x.get("en") or [])) if q and q["id"].startswith(gid + "-")]
        if not qs: continue
        if i < ng:
            gd = guides(c)[i]
            if gd["slug"] not in guide_ok: continue
            name, u = f'{t(lang, "guide")}: {units_label(lang, gd)}', guide_url(BASE, c, gd)
        else:
            m = c["modules"][i - ng]
            name, u = f'{t(lang, "module", n=i - ng + 1)}: {m["title"][lang]}', course_url(BASE, c, lang) + f"#m{i - ng + 1}"
        out.append({"id": gid, "t": name, "u": u, "qs": qs})
    return out


def quiz_texts(lang):
    return {k: t(lang, k) for k in UI if k.startswith("q_")} | {"path": t(lang, "path")}


def quiz_box(c, lang, BASE, groups):
    ng = len(groups) or len(group_ids(c))
    n, need = PIL.quiz_numbers(groups) if groups else (PIL.per_group(ng) * ng, -(-PIL.per_group(ng) * ng * PIL.PASS_PCT // 100))
    facts = [PIL.qx(lang, "q_free"), PIL.qx(lang, "q_login_need"), t(lang, "q_count", n=n, g=len(c["modules"])), PIL.qx(lang, "q_pass", pct=PIL.PASS_PCT, need=need, n=n),
             PIL.qx(lang, "q_tries", m=PIL.MAX_TRIES), PIL.qx(lang, "q_certmail"), f'{t(lang, "cert")}: {cert_name(c, lang)}']
    act = (f'<p><a class="btn main" href="{test_url(BASE, c, lang)}">{esc(PIL.qx(lang, "q_go"))}</a></p>' if groups
           else f'<p class="pl-soon"><strong>{esc(PIL.qx(lang, "q_soon"))}</strong></p>')
    return (f'<section class="pl-box pl-quiz" aria-labelledby="pl-quiz-h"><h2 id="pl-quiz-h">{esc(PIL.qx(lang, "q_box"))}</h2><p>{esc(t(lang, "q_box_lead"))}</p>'
            f'<ul>{"".join(f"<li>{esc(x)}</li>" for x in facts)}</ul>{act}</section>')


# ---------- Seiten ----------
CSS = """<style>
.cr-meta{color:var(--mut,#667);font-size:.92em;margin:.2em 0 1em}
.cr-mod{margin:2.2em 0 0;scroll-margin-top:5em}.cr-mod h2{margin-bottom:.2em}.cr-mod>p{margin:.2em 0 .6em}
.pl-vgrid small .cr-d{white-space:nowrap}
.cr-guide{display:block;text-decoration:none;color:inherit}.cr-guide b{display:block;font-size:1.1em}
.cr-guides{list-style:none;padding:0;margin:.6em 0 0}.cr-guides li{margin:.7em 0}.cr-read{margin:.4em 0 0}.cr-uvids{margin:.6em 0 1.2em}
.cr-how ol{padding-inline-start:1.3em}
</style>"""


def _video_li(vid, lang, pages, r2, dims):
    x = PV.pick(vid, lang, pages) if pages else None
    if x:
        u, ttl, l = x
    else:
        u, ttl, l = f"https://www.youtube.com/watch?v={vid}", vtitle(vid), "yt"
    if l == "yt": ttl = vtitle(vid) or ttl
    d = (videos().get(vid) or {}).get("d") or ""
    kind = t(lang, "yt") if l == "yt" else t(lang, "watch")
    return (f'<li><a href="{esc(u)}"{PV._attrs(l, lang)}><span class="pl-vth">{PV.thumb(vid, r2, dims)}</span><b>{esc(ttl)}</b>'
            f'<small>{esc(kind)}{" · <span class=" + chr(34) + "cr-d" + chr(34) + ">" + esc(d) + "</span>" if d else ""}</small></a></li>')


UNIT_H2 = re.compile(r'(<h2 id="([^"]+)">Unit (\d+):[^<]*(?:<[^/][^>]*>[^<]*</[^>]+>[^<]*)*</h2>)')


def _guide_doc(c, gd, BASE, cx, vli=None):
    """Lernartikel lesen und rendern -> dict oder None (Datei fehlt oder leer). Unter jeder Ueberschrift "Unit N: ..." stehen die Videos der Einheit
    (vli(video_id) -> <li>). units: {N: Anker}."""
    d = PIL.parse_file(guide_file(gd))
    if not d or not d["h1"] or not d["article"]: print(f"Kurse: Lernartikel fehlt oder leer: imports/courses/en/{gd['slug']}.md"); return None
    src_html, n_src, dropped = PIL.sources_html(d["sources"], "en", cx) if d["sources"] else ("", set(), set())
    body, heads = PIL.render(d["article"], "en", cx)
    body = PIL.fix_anchors(body, heads, cx)
    body = PIL.finish(body, n_src, "en", dropped)
    units = {}

    def emb(m):
        k = int(m.group(3))
        if not (gd["units"][0] <= k <= gd["units"][1]) or k > len(c["modules"]) or k in units:
            cx.warn.append(f"{gd['slug']}: Unit {k} gehoert nicht zu diesem Artikel"); return m.group(1)
        units[k] = m.group(2)
        vs = c["modules"][k - 1]["videos"]
        return m.group(1) + (f'<ul class="pl-vgrid cr-uvids">{"".join(vli(v) for v in vs)}</ul>' if vli and vs else "")
    body = UNIT_H2.sub(emb, body)
    a = gd["units"][0]
    if a == gd["units"][1] and a not in units and a <= len(c["modules"]):
        # Artikel zu genau einer Einheit: Videos vor der ersten Zwischenueberschrift (nach Kurzantwort/Einleitung)
        vs = c["modules"][a - 1]["videos"]
        grid = f'<ul class="pl-vgrid cr-uvids">{"".join(vli(v) for v in vs)}</ul>' if vli and vs else ""
        i = body.find("<h2")
        body = (body[:i] + grid + body[i:]) if i >= 0 else body + grid
        units[a] = ""
    miss = [k for k in range(gd["units"][0], gd["units"][1] + 1) if k not in units]
    if miss: print(f"Kurse: {gd['slug']}: keine Ueberschrift fuer Lerneinheit {miss}")
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    return {"d": d, "body": body, "src": src_html, "words": words, "mins": max(1, round(words / 220)), "units": units, "g": gd,
            "title": PIL.meta_value(d["meta"], "meta title", "meta-title") or d["h1"],
            "desc": PIL.meta_value(d["meta"], "meta description", "meta-description") or c["short"]["en"]}


def _crumbs_html(crumbs):
    return '<nav aria-label="breadcrumb">' + " › ".join(f'<a href="{x}">{esc(n)}</a>' for n, x in crumbs[:-1]) + f" › {esc(crumbs[-1][0])}</nav>"


def build(g, posts, ents):
    """Schreibt Kursseiten, Kursleitfaeden und Testseiten aller freigegebenen Kurse. g: Kontext wie bei site_pillars.build."""
    BASE, write, page, sitemap = g["BASE"], g["write"], g["page"], g["sitemap"]
    cs = courses()
    if not cs: return 0
    en_posts = {x["slug"] for x in posts if (x.get("lang") or "en") == "en" and not x.get("tr_of")}
    de_posts = {x["slug"] for x in posts if x.get("lang") == "de"}
    cx = PIL.Ctx(BASE, ents, en_posts, de_posts, g.get("episode_slugs"), {})
    _pv = g.get("pillar_videos") or {}
    pages, r2, dims = _pv.get("pages") or {}, _pv.get("r2") or {}, _pv.get("dims") or {}
    vld = _pv.get("ld") or set()
    n = 0
    for c in cs:
        dt = c.get("date") or UPDATED
        vids = module_videos(c)
        secs = sum(dur_s((videos().get(v) or {}).get("d")) for v in vids)
        hrs = max(1, round(secs / 3600))
        langs = []
        docs = [x for x in (_guide_doc(c, gx, BASE, cx, vli=lambda v: _video_li(v, "en", pages, r2, dims)) for gx in guides(c)) if x]
        # Lernartikel (en)
        for k, gd in enumerate(docs):
            d, gu = gd["d"], guide_url(BASE, c, gd["g"])
            a, z = gd["g"]["units"]
            ul = units_label("en", gd["g"])
            crumbs = [(t("en", "learn"), f"{BASE}/learn/"), (title(c, "en"), course_url(BASE, c, "en")), (d["h1"], gu)]
            auth = PIL._author_html(d["author"], "en", cx, g.get("author_box")) if d["author"] else ""
            if unit_articles(c):   # vorherige / naechste Einheit
                nb = [(t("en", "prev"), docs[k - 1]) if k > 0 else None, (t("en", "next"), docs[k + 1]) if k + 1 < len(docs) else None]
                nav = "".join(f'<a href="{guide_url(BASE, c, o["g"])}"><small>{esc(lb)}: {esc(units_label("en", o["g"]))}</small><b>{esc(o["d"]["h1"])}</b></a>' for lb, o in filter(None, nb))
            else:
                nav = "".join(f'<a href="{guide_url(BASE, c, o["g"])}"><small>{esc(t("en", "guide"))}: {esc(units_label("en", o["g"]))}</small><b>{esc(o["d"]["h1"])}</b></a>'
                              for o in docs if o is not gd)
            b = PIL._shell(g, "en", f'{PIL.CSS}{PV.CSS}{CSS}{_crumbs_html(crumbs)}<article class="pl-art"><h1>{esc(d["h1"])}</h1><p class="pl-meta">{esc(t("en", "guide"))} · '
                           f'{esc(ul)} · {gd["mins"]} {esc(PIL.tx("en", "min"))} · {esc(PIL.tx("en", "updated"))} <time datetime="{dt}">{dt}</time> · '
                           f'{esc(t("en", "part"))} <a href="{course_url(BASE, c, "en")}">{esc(title(c, "en"))}</a></p>'
                           f'{gd["body"]}</article><nav class="pl-step" aria-label="{esc(t("en", "course"))}"><a href="{course_url(BASE, c, "en")}" rel="up"><small>{esc(t("en", "back"))}</small><b>{esc(title(c, "en"))}</b></a>{nav}</nav>'
                           + (f'<section class="pl-author">{"" if g.get("author_box") else "<h2>" + esc(PIL.tx("en", "author")) + "</h2>"}{auth}</section>' if auth else "")
                           + (f'<section class="pl-sources" id="sources"><h2>{esc(PIL.tx("en", "sources"))}</h2>{gd["src"]}</section>' if gd["src"] else ""))
            art = {"@context": "https://schema.org", "@type": "Article", "@id": gu + "#article", "headline": d["h1"][:110], "description": gd["desc"], "inLanguage": "en",
                   "url": gu, "mainEntityOfPage": gu, "datePublished": dt, "dateModified": dt, "wordCount": gd["words"],
                   "author": {"@type": "Person", "@id": f"{BASE}/community/u/{PIL.AUTHOR}/#person", "name": "Mirko Peters", "url": f"{BASE}/community/u/{PIL.AUTHOR}/"},
                   "publisher": {"@id": f"{BASE}/#org"},
                   "isPartOf": {"@type": "Course", "@id": course_url(BASE, c, "en") + "#course", "name": title(c, "en"), "url": course_url(BASE, c, "en")}}
            # Videos nur als Verweis auf die VideoObject-Knoten der Videoseiten (Pflichtfelder stehen dort), keine zweite unvollstaendige Beschreibung
            vref = [{"@id": (pages.get(v) or {})["en"][0] + "#video"} for n_ in range(a, min(z, len(c["modules"])) + 1) for v in c["modules"][n_ - 1]["videos"]
                    if (pages.get(v) or {}).get("en") and (pages.get(v) or {})["en"][0] in vld]
            if vref: art["video"] = vref[:60]
            ld = [art, PIL._crumb_ld(BASE, crumbs)]
            faq = PIL.faq_of(d["article"])
            if faq: ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a_}} for q, a_ in faq]})
            write(f"learn/course/{c['id']}/{gd['g']['slug']}/index.html", page("en", gd["title"], gd["desc"], gu, b, None, ld, og_type="article"))
            sitemap.append((gu, dt, None))
            n += 1
        # Kursseiten (en, de)
        for lang in LANGS:
            cu = course_url(BASE, c, lang)
            groups = quiz_groups(c, lang, BASE, guide_ok={x["g"]["slug"] for x in docs})
            crumbs = [(t(lang, "learn"), f"{BASE}{lp(lang)}/learn/"), (title(c, lang), cu)]
            hl = "" if lang == "en" else ' hreflang="en"'
            gcard = ""
            if docs and not unit_articles(c):
                gcard = (f'<section class="pl-box"><h2>{esc(t(lang, "guides"))}</h2><p>{esc(t(lang, "guide_lead"))}</p><ul class="cr-guides">'
                         + "".join(f'<li><a class="cr-guide" href="{guide_url(BASE, c, x["g"])}"{hl}><b>{esc(x["d"]["h1"])}</b></a><span class="mut">'
                                   f'{esc(units_label(lang, x["g"]))} · {x["mins"]} {esc(PIL.tx(lang, "min"))}'
                                   f'{" · " + esc(t(lang, "guide_en")) if lang != "en" else ""}</span></li>' for x in docs) + "</ul></section>")
            uref = {k: guide_url(BASE, c, x["g"]) + ("#" + anc if anc else "") for x in docs for k, anc in x["units"].items()}
            utit = {k: x["d"]["h1"] for x in docs for k in x["units"]} if unit_articles(c) else {}
            mods = ""
            for i, m in enumerate(c["modules"]):
                li = "".join(_video_li(v, lang, pages, r2, dims) for v in m["videos"])
                rl = f'{t(lang, "unit_art")}: {utit[i + 1]}' if i + 1 in utit else t(lang, "unit_read")
                rd = (f'<p class="cr-read"><a href="{uref[i + 1]}"{hl}>{esc(rl)}{" (" + esc(t(lang, "guide_en")) + ")" if lang != "en" else ""} →</a></p>'
                      if i + 1 in uref else "")
                mods += (f'<section class="cr-mod" id="m{i + 1}"><h2>{esc(t(lang, "module", n=i + 1))}: {esc(m["title"][lang])}</h2><p class="mut">{esc(m["text"][lang])}</p>'
                         f'<ul class="pl-vgrid">{li}</ul>{rd}</section>')
            how = (f'<section class="cr-how"><h2>{esc(t(lang, "how"))}</h2><ol><li>{esc(t(lang, "how_1"))}</li><li>{esc(t(lang, "how_2", cert=cert_name(c, lang)))}</li>'
                   f'<li>{esc(t(lang, "how_3"))}</li></ol></section>')
            meta = f'{esc(t(lang, "course"))} · {len(c["modules"])} {esc(t(lang, "modules"))} · {len(vids)} {esc(t(lang, "videos"))} · {esc(t(lang, "hours", h=hrs))}' + (f' · {esc(t(lang, "level"))}: {esc(c["level"][lang])}' if c.get("level") else "")
            b = PIL._shell(g, lang, f'{PIL.CSS}{PV.CSS}{CSS}{_crumbs_html(crumbs)}<h1>{esc(title(c, lang))}</h1><p class="cr-meta">{meta}</p>{CIMG.figure(cert_name(c, lang), lang)}<p>{esc(c["short"][lang])}</p>'
                           f'{how}{gcard}{mods}{quiz_box(c, lang, BASE, groups)}')
            alts = {l: course_url(BASE, c, l) for l in LANGS}
            if g.get("og_cover") is not None: g["og_cover"][cu] = CIMG.svg(cert_name(c, lang), lang)   # Teilen-Bild: Titelbild mit Zertifikat
            parts = [{"@id": guide_url(BASE, c, x["g"]) + "#article", "name": x["d"]["h1"], "url": guide_url(BASE, c, x["g"])} for x in docs]   # Verweis, kein Article-Knoten ohne Pflichtfelder
            ld = [{"@context": "https://schema.org", "@type": "Course", "@id": cu + "#course", "name": title(c, lang), "description": c["short"][lang], "inLanguage": lang, "url": cu,
                   "provider": {"@id": f"{BASE}/#org"}, "isAccessibleForFree": True, "educationalLevel": (c.get("level") or {}).get(lang, ""),
                   "offers": {"@type": "Offer", "price": 0, "priceCurrency": "USD", "category": "Free"},
                   "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "courseWorkload": f"PT{hrs}H"},
                   "educationalCredentialAwarded": cert_name(c, lang), **({"hasPart": parts} if parts else {})},
                  {"@context": "https://schema.org", "@type": "ItemList", "name": title(c, lang), "itemListElement": [
                      {"@type": "ListItem", "position": k + 1, "url": f"https://www.youtube.com/watch?v={v}", "name": vtitle(v)} for k, v in enumerate(vids)]},
                  PIL._crumb_ld(BASE, crumbs)]
            write(f"{lp(lang)[1:] + '/' if lang != 'en' else ''}learn/course/{c['id']}/index.html",
                  page(lang, title(c, lang), c["short"][lang][:155], cu, b, alts, ld, xdefault=alts["en"], og_type="website"))
            sitemap.append((cu, dt, alts))
            langs.append((lang, groups, crumbs))
            n += 1
        # Testseiten (noindex)
        pa = {"id": c["id"], "title": {l: title(c, l) for l in LANGS}}
        for lang, groups, crumbs in langs:
            write(f"{lp(lang)[1:] + '/' if lang != 'en' else ''}learn/course/{c['id']}/test/index.html",
                  PIL.quiz_page(g, lang, groups, pa, crumbs, [l for l, _, _ in langs], urls=lambda l, _c=c: (test_url(BASE, _c, l), course_url(BASE, _c, l)),
                                n_groups=len(group_ids(c)), texts=quiz_texts(lang)))
    if cx.warn:
        print(f"Kurse: {len(cx.warn)} Hinweise zu Links (Link entfällt, Text bleibt):")
        for w in sorted(set(cx.warn))[:30]: print("  ", w)
    print(f"Kurse: {len(cs)} Vorbereitungskurse, {n} Seiten")
    return n


def hub_cards(lang, BASE):
    """Karten der Vorbereitungskurse fuer die Lern-Hubs (en: /learn/, de: /de/learn/)."""
    if lang not in LANGS: return ""
    return "".join(f'<a class="ln-card" href="{course_url(BASE, c, lang)}"><b>{esc(title(c, lang))}</b><span>{esc(c["short"][lang])}</span></a>' for c in courses())


def hub_html(lang, BASE):
    c = hub_cards(lang, BASE)
    return f'<h2>{esc(t(lang, "courses"))}</h2><div class="ln-grid">{c}</div>' if c else ""
