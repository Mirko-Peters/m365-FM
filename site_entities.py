import re
"""Entitaetsdatenbank fuer das Microsoft-Oekosystem: Seiten, JSON-Exporte, Schema.org-Graph."""
from site_i18n import T
import site_linktext as LT   # Linktexte: Name statt roher URL, aria-labels mit Ziel
import site_updates as SU
import site_quotes as SQ   # Quotes an Personen-Entitaeten
import site_media as MED
import site_event_link as EVL   # Event <-> Event-Entitaet: Termine, Sessions und Speaker auf der Seite der Entitaet
import site_sponsorships as SPM
import site_ads as ADS   # T37 Sponsor: Kennzeichnung gesponserter Entitaeten (data/sponsorships.json)
import json
import site_facts as FX   # belegte Fakten (Rechtsform, Register, Kunden, Partner, Positionen ...)
import site_mentions as MEN   # Erwaehnungen in fremden Medien als Quellen (data/press_mentions.json)
import site_listen as LST   # Anhoeren-Karten (kompakte Variante unter den Beitraegen einer Entitaet)
import site_meta_entities as MM   # SEO-Titel und Meta-Descriptions nach Suchabsicht (reine Funktionen)
import site_relsent as RS   # Beziehungen als ganze Saetze in der Sprache der Seite (data/relation_sentences.json); zaehlen nicht als eigener Text
import site_linkctx as LC   # Beziehungskontext der Linklisten: Einleitungssatz je Liste in der Sprache der Seite (data/link_context.json)
import site_ename as EN   # Namen in der Sprache der Seite (data/entity_names.json): Listen, Saetze, Brotkruemel, H1, Titel, JSON-LD alternateName
import re
from datetime import date
from urllib.parse import quote, urlsplit
from site_i18n import COMM_LANGS, pfx, pfx2, overlay
from pathlib import Path
from site_learn import (ENTS, esc, ent_names, fetch_wiki, wiki_block, WCSS, LCSS, WT, GLOSS, GLOSS_JS, write_wk_js)
import site_assets as SA   # entity.js mit Inhalts-Hash im Namen (Site-Worker: immutable)

AKA_FILE = Path(__file__).parent / "data" / "person_aka.json"
MUSICGROUP_ID = "mirko-peters"
MUSICGROUP_NAME = "Mirko Peters & The Music Valued People"

TL = {"product": ("Product", "Produkt"), "platform": ("Platform", "Plattform"), "concept": ("Concept", "Konzept"), "org": ("Organization", "Organisation"), "person": ("Person", "Person"),
      "cert": ("Certification", "Zertifizierung"), "event": ("Event", "Veranstaltung"), "media": ("Media", "Medium"), "category": ("Category", "Kategorie"),
      "industry": ("Industry", "Branche"), "job": ("Job / role", "Job / Rolle")}


def tlab(lang, t):
    """Typname der Entitaet in der Sprache der Seite (en/de gepflegt, weitere Sprachen ueber site_i18n.T -> data/py_i18n.json)."""
    en, de = TL[t]
    return T(lang, en, de)
KIND_L = {"protocol": ("Protocol", "Protokoll"), "standard": ("Standard", "Standard"), "framework": ("Framework", "Rahmenwerk"), "method": ("Method", "Methode"),
          "practice": ("Practice", "Praxis"), "architecture": ("Architecture", "Architektur"), "metric": ("Metric", "Kennzahl"), "role": ("Role", "Rolle"),
          "feature": ("Feature", "Funktion"), "format": ("Format", "Format"), "technique": ("Technique", "Technik"), "threat": ("Threat", "Bedrohung"), "term": ("Term", "Begriff")}
FWD = {"instance_of": ("Is a", "Ist ein"), "part_of": ("Part of", "Teil von"), "broader": ("Broader topic", "Oberbegriff"), "developed_by": ("Developed by", "Entwickelt von"), "related_to": ("Related to", "Verwandt mit"), "requires": ("Requires", "Benötigt"),
       "covers": ("Covers", "Behandelt"), "created_by": ("Created by", "Erstellt von"), "organized_by": ("Organized by", "Veranstaltet von"), "similar_to": ("Similar to", "Ähnlich wie")}
INV = {"instance_of": ("Examples", "Beispiele"), "part_of": ("Includes", "Enthält"), "broader": ("Narrower topics", "Unterbegriffe"), "developed_by": ("Products and works", "Produkte und Werke"), "related_to": ("Related to", "Verwandt mit"),
       "requires": ("Required by", "Benötigt von"), "covers": ("Covered by", "Behandelt in"), "created_by": ("Created", "Erstellt"), "organized_by": ("Organizes", "Veranstaltet"), "similar_to": ("Similar to", "Ähnlich wie")}
REL_BY = {"person": ("People working on this topic", "Personen, die sich mit dem Thema beschäftigen"), "org": ("Companies working on this topic", "Firmen, die sich mit dem Thema beschäftigen"),
          "job": ("Roles with this as a typical topic", "Rollen, für die das ein typisches Thema ist")}   # Gegenrichtung related_to nach Art der Quelle (eigene Liste, Sprungziel und Zahl)
S = {"en": dict(entities="Microsoft ecosystem entity database", intro="Products, platforms, concepts, certifications and organisations around Microsoft – with relationships, described by the community and published as Schema.org data.", new="Add a new topic", all="All", facts="Facts", website="Website", docs="Documentation", wikipedia="Wikipedia", wikidata="Wikidata", type="Type", aka="Also known as", experts="Experts and companies for this topic", noexperts="Nobody has listed this topic yet. Add it to your profile.", eps="Episodes about {t}", export="Data export", edit_e="Edit properties", glossary="Glossary", count="{n} entries", up="Last edited"),
     "de": dict(entities="Entitätsdatenbank zum Microsoft-Ökosystem", intro="Produkte, Plattformen, Konzepte, Zertifizierungen und Organisationen rund um Microsoft – mit Beziehungen, von der Community beschrieben und als Schema.org-Daten veröffentlicht.", new="Neues Thema anlegen", all="Alle", facts="Fakten", website="Webseite", docs="Dokumentation", wikipedia="Wikipedia", wikidata="Wikidata", type="Typ", aka="Auch bekannt als", experts="Experten und Firmen zu diesem Thema", noexperts="Dieses Thema hat noch niemand im Profil angegeben. Trag es in deinem Profil ein.", eps="Folgen zu {t}", export="Datenexport", edit_e="Eigenschaften bearbeiten", glossary="Glossar", count="{n} Einträge", up="Zuletzt bearbeitet")}


SPEAKERS = {}   # Entitaets-ID -> zusammengefuehrter Speaker (data/speakers.json) mit Events und Sessions
import entity_fill_data as FD
import site_infographics as IG   # Kopfbild, Infografiken und og:image (nur mit Freigabe data/infographics_live.json)
import ontology as ONT   # Oberbegriff-Kette fuer Brotkruemel, SKOS broader im JSON-LD-Graph
import site_topic_crumbs as TC   # Adresse der Entitaetsseite je Sprache (gemeinsam mit den Themen-Brotkrumen)
import site_entmatch as _EM   # gemeinsamer Namensindex: Kontext-Links und Kernpunkte der Folgen
SOURCES = FD.load_sources()   # Entitaet -> {url, title, notes}: belegte Quellen aus data/entity_sources/*.json (erscheinen im Abschnitt Quellen)
GENTEXT = {}   # Entitaet -> {en, de}: Ueberblickstexte aus data/entity_texts/part-*.json (aus Folgen und Fakten geschrieben, tools/entity_text_tasks.py)
for _f in sorted((Path(__file__).parent / "data" / "entity_texts").glob("part-*.json")) if (Path(__file__).parent / "data" / "entity_texts").exists() else []:
    try: GENTEXT.update(json.loads(_f.read_text("utf-8")))
    except Exception: pass
AUTHOR_EID = "mirko-peters"   # Entitaet des Seitenautors (E-E-A-T: Autor und Pruefer der Entitaetsseiten)
PERSON_LD = None   # wird vom Seitenbau gesetzt (generate_site.person_ld): ein Person-Knoten fuer den Autor
EVENTS = {}   # Event-Handle -> Event (fuer Verlinkung Entitaet -> Eventseite)
CLAIMS = {}   # eid -> Profil-Handle (uebernommene Entitaeten)
ORGPAGES = {}   # eid -> Firmen-Handle


def rel_intro(lang, key, name, n):
    """Einleitungssatz vor einer Gruppe der vollstaendigen Beziehungslisten (Paket 6). key: Satzschluessel der Gruppe (f.part_of, i.developed_by.src:cert ...).
    Ab 3 Eintraegen mit Zahl aus den Sprungvorlagen more.* ("Alle 245 Produkte und Werke von Microsoft:"), sonst ohne Zahl (rl.*, nie "alle 1 ..."/"alle 2 ...");
    ohne passende Vorlage der allgemeine Satz rl._ ("Mit Microsoft verknuepfte Eintraege:")."""
    if n >= 3 and LC.raw("en", "more." + key):
        t = LC.text(lang, "more." + key, s=name, n=n)
        t = t[:1].upper() + t[1:]
        if t and not t.endswith((":", "：")):
            t += "：" if lang in ("ja",) else (" :" if lang == "fr" else ":")
        return f'<p class="lc" data-own-text="no">{t}</p>'
    return LC.intro(lang, "rl." + key if LC.raw("en", "rl." + key) else "rl._", s=name)


def yt_short(t, n=60):
    """Kurztitel einer Folge fuer den sichtbaren YouTube-Link ("YouTube: {Kurztitel}"): Titel bis n Zeichen, an der Wortgrenze gekuerzt."""
    return EN.short(t, n)


def eurl(BASE, lang, i):
    return TC.eurl(BASE, lang, i)   # eine Quelle fuer die Adresse der Entitaetsseite (auch die Themen-Brotkrumen der Folgen/Beitraege/Videos)


def eid_of(BASE, i):
    return f"{BASE}/entity/{i}/#entity"


def inverse_index():
    inv = {}
    for e in ENTS.values():
        for p, to in e.get("rel", []):
            if to in ENTS:
                inv.setdefault(to, []).append((p, e["id"]))
    return inv


def load_person_aka(recs, path=AKA_FILE):
    """Liest freigegebene öffentliche Namen und prüft sie vor dem Seitenbau."""
    if not path.exists():
        return {}
    try:
        raw = path.read_text("utf-8")
        if not raw.strip():
            return {}
        data = json.loads(raw)
    except (OSError, ValueError) as ex:
        raise ValueError(f"Ungültige AKA-Datei: {path}") from ex
    if not isinstance(data, dict) or data.get("version") != 1 or not isinstance(data.get("aka"), dict):
        raise ValueError("AKA-Datei braucht version 1 und ein aka-Objekt")
    entities = {e["id"]: e for e in recs}
    out = {}
    email = re.compile(r"(?<![\w.+-])[^@\s]+@[^@\s]+\.[^@\s]+(?![\w.-])")
    phone = re.compile(r"(?<!\w)\+?\d[\d\s().-]{7,}\d(?!\w)")
    for eid, entries in data["aka"].items():
        if eid not in entities:
            raise ValueError(f"Unbekannte AKA-Entität: {eid}")
        entity = entities[eid]
        if entity.get("type") != "person":
            raise ValueError(f"AKA ist nur für Personen erlaubt: {eid}")
        if not isinstance(entries, list):
            raise ValueError(f"AKA-Einträge müssen eine Liste sein: {eid}")
        seen = {str(n).strip().casefold() for n in [entity.get("name", ""), *(entity.get("aliases") or [])]}
        out[eid] = []
        for entry in entries:
            if not isinstance(entry, dict):
                raise ValueError(f"Ungültiger AKA-Eintrag: {eid}")
            name, kind, source, added = (entry.get(k) for k in ("name", "kind", "source", "added"))
            if not isinstance(name, str) or name != name.strip() or not 2 <= len(name) <= 80 or email.search(name) or phone.search(name):
                raise ValueError(f"Unsicherer AKA-Name: {eid}")
            if name.casefold() in seen:
                raise ValueError(f"Doppelter AKA-Name: {eid}: {name}")
            if kind not in ("artist", "handle", "community"):
                raise ValueError(f"Ungültige AKA-Art: {eid}: {kind}")
            if not isinstance(source, str) or (source and (urlsplit(source).scheme != "https" or not urlsplit(source).netloc)):
                raise ValueError(f"AKA-Quelle muss HTTPS sein: {eid}: {name}")
            try:
                if not isinstance(added, str) or date.fromisoformat(added).isoformat() != added:
                    raise ValueError
            except ValueError as ex:
                raise ValueError(f"Ungültiges AKA-Datum: {eid}: {added}") from ex
            seen.add(name.casefold())
            out[eid].append(entry)
    return out


def person_names(e, person_aka):
    names = []
    seen = set()
    for name in [*(e.get("aliases") or []), *(x["name"] for x in person_aka.get(e["id"], []))]:
        key = name.casefold()
        if key not in seen:
            seen.add(key)
            names.append(name)
    return names


def merge_names(*groups):
    names = []
    seen = set()
    for group in groups:
        for name in group or []:
            key = name.casefold()
            if key not in seen:
                seen.add(key)
                names.append(name)
    return names


def aka_fact(e, lang, person_aka):
    entries = person_aka.get(e["id"], []) if e["type"] == "person" else []
    if e["type"] != "person":
        if not e.get("aliases"):
            return None
        return S[lang]["aka"], esc(", ".join(e["aliases"]))
    names = person_names(e, person_aka)
    if not names:
        return None
    sources = {x["name"].casefold(): x.get("source") for x in entries}
    value = ", ".join(
        esc(name) + (
            f' <small><a href="{esc(sources[name.casefold()])}" rel="nofollow noopener"{LT.a_attr(LT.aria(T(lang, "source", "Quelle"), f"„{name}“ ({LT.host(sources[name.casefold()])})"))}>{esc(T(lang, "source", "Quelle"))}</a></small>'   # Linktexte F4: Ziel im Namen
            if sources.get(name.casefold()) else ""
        )
        for name in names
    )
    return S[lang]["aka"], value


def company_org(e):
    """Org-Entitaet zum Feld company einer Person (per ID, Name oder Alias), sonst None."""
    c = str(e.get("company") or "").strip().lower()
    if not c:
        return None
    return next((x for x in ENTS.values() if x.get("type") == "org" and (x["id"] == c or x["name"].lower() == c or c in (a.lower() for a in x.get("aliases") or []))), None)


def people_of(oid):
    """Personen-Entitaeten, deren company auf diese Org zeigt (Gegenrichtung zu worksFor)."""
    # Resolve each name once per list, in the same order as company_org().
    # In particular, a shared alias belongs to the first matching organization.
    by_name = {}
    for org in ENTS.values():
        if org.get("type") == "org":
            for name in (org["id"], org["name"].lower(), *(a.lower() for a in org.get("aliases") or [])):
                if name:
                    by_name.setdefault(name, org["id"])
    return sorted((x["id"] for x in ENTS.values() if x.get("type") == "person" and x.get("company")
                   and by_name.get(str(x["company"]).strip().lower()) == oid), key=lambda i: ENTS[i]["name"].lower())


KIND_MEMBERS = {}   # Branche/Job-Entitaet -> oeffentliche Community-Mitglieder [{handle, name, job}] (set_kinds)
KIND_ORGS = {}   # Branche-Entitaet -> Community-Firmen [{handle, name, eid}] (set_kinds)


def industries_of(oid):
    """Branchen-Entitaeten einer Org-Entitaet (Feld industries, Reihenfolge bleibt)."""
    return [i for i in dict.fromkeys((ENTS.get(oid) or {}).get("industries") or []) if (ENTS.get(i) or {}).get("type") == "industry"]


def set_kinds(orgs, people):
    """Export /api/profiles/export -> Mitglieder und Firmen je Branche/Job. Der Export enthaelt nur oeffentliche Profile und live veroeffentlichte Auswahlen."""
    KIND_MEMBERS.clear(); KIND_ORGS.clear()
    for p in people or []:
        if not p.get("handle"):
            continue
        ids = list(p.get("industries") or []) + ([p["job_eid"]] if p.get("job_eid") else [])
        for i in dict.fromkeys(ids):
            if (ENTS.get(i) or {}).get("type") in ("industry", "job"):
                KIND_MEMBERS.setdefault(i, []).append({"handle": p["handle"], "name": p.get("name") or p["handle"], "job": str(p.get("job") or "").strip()[:80]})
    for o in orgs or []:
        for i in dict.fromkeys(o.get("industries") or []):
            if (ENTS.get(i) or {}).get("type") == "industry":
                KIND_ORGS.setdefault(i, []).append({"handle": o["handle"], "name": o.get("name") or o["handle"], "eid": o.get("eid") if o.get("eid_ok") else ""})


def kind_html(BASE, lang, e, root):
    """Entitaetsseite einer Branche/eines Jobs: Firmen (Entitaeten und Community-Firmen) und Mitglieder; leer, wenn niemand verknuepft ist."""
    i, t = e["id"], e["type"]
    out = ""
    if t == "industry":
        ent_ids = sorted((x["id"] for x in ENTS.values() if x.get("type") == "org" and i in industries_of(x["id"])), key=lambda k: EN.ename(ENTS[k], lang).lower())
        # Firmen-Entitaeten: Name in der Sprache der Seite mit Zusatz (site_ename.list_link); der Typname "Organisation" entfaellt, die Ueberschrift nennt ihn schon
        rows = [f'<li>{EN.list_link(f"{root}{x}/", ENTS[x], lang, i, skip_type=True)}</li>' for x in ent_ids]
        tag = esc(T(lang, "Community company", "Community-Firma"))
        for c in sorted(KIND_ORGS.get(i, []), key=lambda c: c["name"].lower()):
            if c["eid"] in ent_ids:
                continue   # dieselbe Firma steht schon als Entitaet da
            rows.append(f'<li><a href="{BASE}{pfx(lang)}/community/c/{c["handle"]}/">{esc(c["name"])}</a> <span class="mut">· {tag}</span></li>')
        if rows:
            out += f'<h3>{esc(T(lang, "Companies", "Firmen"))}</h3>{LC.intro(lang, "ind.companies", s=EN.label(e, lang))}<ul id="en-companies">' + "".join(rows) + "</ul>"
    mem = sorted(KIND_MEMBERS.get(i, []), key=lambda m: _norm(m["name"]))
    if mem:
        prof = f"{BASE}{pfx(lang)}/community/u/"
        out += f'<h3>{esc(T(lang, "Members", "Mitglieder"))}</h3>{LC.intro(lang, "ind.members" if t == "industry" else "job.members", s=EN.label(e, lang))}<ul id="en-members">' + "".join(f'<li><a href="{prof}{m["handle"]}/">{esc(m["name"])}</a>' + (f' <span class="mut">· {esc(m["job"])}</span>' if m["job"] and t == "industry" else "") + "</li>" for m in mem) + "</ul>"
    return out


TEAMS = {}   # Org-Entitaet -> oeffentliche Mitglieder der verknuepften Community-Firma(n): [{handle, name, job, eid}] (set_teams)
TEAM_ORG = {}   # Org-Entitaet -> Handle der (ersten) bestaetigt verknuepften Community-Firma (Nachladen neuer Kolleg:innen im Browser)


def _norm(s):
    return " ".join(str(s or "").lower().split())


def set_teams(orgs, people, person_of=None):
    """Community-Firmen (Export /api/profiles/export) mit bestaetigter Entitaet (eid + eid_ok) -> TEAMS.
    Nur Mitglieder, deren Profil im Export steht (oeffentlich) und die die Firma auf ihrer Firmenseite zeigen (members: public=1, show_org=1),
    also genau die Team-Liste der Firmenseite /community/c/<handle>/. person_of: Profil-Handle -> Personen-Entitaet (Claim, Autor)."""
    person_of = person_of or {}
    pb = {p["handle"]: p for p in people or [] if p.get("handle")}
    TEAMS.clear(); TEAM_ORG.clear()
    for o in orgs or []:
        oid = o.get("eid")
        if not oid or not o.get("eid_ok") or (ENTS.get(oid) or {}).get("type") != "org":
            continue   # unbestaetigte Verknuepfung (z. B. automatisch ueber den Namen) wirkt nicht auf die Entitaetsseite
        TEAM_ORG.setdefault(oid, o["handle"])
        lst = TEAMS.setdefault(oid, [])
        for m in o.get("members") or []:
            p = pb.get(m.get("handle"))
            if not p or any(x["handle"] == p["handle"] for x in lst):
                continue
            pe = person_of.get(p["handle"]) or ""
            lst.append({"handle": p["handle"], "name": p.get("name") or m.get("name") or p["handle"], "job": str(p.get("job") or "").strip()[:80],
                        "eid": pe if (ENTS.get(pe) or {}).get("type") == "person" else ""})


def team_of(oid):
    """Personen einer Firma: Personen-Entitaeten (Feld company) plus Community-Mitglieder der verknuepften Firma.
    Dieselbe Person erscheint einmal (gleiche Personen-Entitaet per Claim oder gleicher Name), die Entitaet hat Vorrang.
    Eintraege {eid, handle, name, job}: eid -> Link auf die Entitaet; handle -> oeffentliches Community-Profil (nur Mitglieder)."""
    rows = [{"eid": i, "handle": "", "name": ENTS[i]["name"], "job": ""} for i in people_of(oid)]
    for m in TEAMS.get(oid, []):
        hit = next((r for r in rows if (m["eid"] and r["eid"] == m["eid"]) or _norm(r["name"]) == _norm(m["name"])), None)
        if hit:
            hit["handle"] = hit["handle"] or m["handle"]; hit["job"] = hit["job"] or m["job"]
            continue
        rows.append({"eid": m["eid"], "handle": m["handle"], "name": ENTS[m["eid"]]["name"] if m["eid"] else m["name"], "job": m["job"]})
    return sorted(rows, key=lambda r: _norm(r["name"]))


def team_ref(BASE, r):
    """Schema.org-Verweis auf eine Person aus team_of: Entitaet (#entity) oder Community-Profil (#person wie site_members.person_ld)."""
    return {"@id": eid_of(BASE, r["eid"])} if r["eid"] else {"@id": f"{BASE}/community/u/{r['handle']}/#person"}


TEAM_JS = ('<script>(function(){var ul=document.getElementById("en-team");if(!ul)return;var w=document.getElementById("en-teamw"),have={},nm={};'
           '[].forEach.call(ul.querySelectorAll("li"),function(li){if(li.dataset.h)have[li.dataset.h]=1;if(li.dataset.n)nm[li.dataset.n]=1});'
           'fetch(%API%+"/api/org/"+ul.dataset.org).then(function(r){return r.json()}).then(function(j){((j.org||{}).members||[]).forEach(function(m){'
           'var n=String(m.name||"").toLowerCase().replace(/\\s+/g," ").trim();if(!m.handle||have[m.handle]||nm[n])return;have[m.handle]=1;'
           'var li=document.createElement("li"),a=document.createElement("a");a.href=%PROF%+m.handle+"/";a.textContent=m.name;li.appendChild(a);'
           'var s=document.createElement("span");s.className="mut";s.textContent=" · "+(String(m.headline||"").slice(0,80)||%MEM%);li.appendChild(s);ul.appendChild(li);if(w)w.hidden=false})}).catch(function(){})})()</script>')


def team_html(BASE, lang, oid, root, api):
    """Gruppe People/Personen einer Org-Entitaet (HTML); leer, wenn es weder Personen noch eine verknuepfte Community-Firma gibt.
    Neue Kolleg:innen der verknuepften Firma laedt das Skript aus /api/org/<handle> nach (bis zum naechsten Seitenbau, Profil-Links wie im Verzeichnis)."""
    li = 1 if lang == "de" else 0
    rows, oh = team_of(oid), TEAM_ORG.get(oid)
    if not rows and not oh:
        return ""
    prof = f"{BASE}{pfx(lang)}/community/u/"
    mem = T(lang, "Community member", "Community-Mitglied")
    items = []
    for r in rows:
        extra = f' · <a href="{prof}{r["handle"]}/">{esc(T(lang, "Profile", "Profil"))}</a>' if r["eid"] and r["handle"] else ""
        if r["eid"] and r["eid"] in ENTS:
            # Personen-Entitaet: Name in der Sprache der Seite mit Zusatz und title (site_ename.list_link) statt "· Person"; die Rolle bleibt dahinter
            # (mit Rolle entfaellt der blosse Typname "Person" als Zusatz, die Rolle sagt mehr)
            a = EN.list_link(f"{root}{r['eid']}/", ENTS[r["eid"]], lang, oid, skip_type=bool(r["job"]))
            note = f' <span class="mut">· {esc(r["job"])}</span>' if r["job"] else ""
        else:
            href = f"{root}{r['eid']}/" if r["eid"] else f"{prof}{r['handle']}/"
            a = f'<a href="{href}">{esc(r["name"])}</a>'
            note = f' <span class="mut">· {esc(r["job"] or (tlab(lang, "person") if r["eid"] else mem))}</span>'
        items.append(f'<li data-h="{esc(r["handle"])}" data-n="{esc(_norm(r["name"]))}">{a}{note}{extra}</li>')
    head = f'<h3>{esc(T(lang, "People", "Personen"))}</h3>' + LC.intro(lang, "org.people", s=EN.label(ENTS.get(oid) or {}, lang))
    if not oh:
        return f'{head}<ul>{"".join(items)}</ul>'
    js = TEAM_JS.replace("%API%", json.dumps(api)).replace("%PROF%", json.dumps(prof)).replace("%MEM%", json.dumps(mem))
    return f'<div id="en-teamw"{"" if rows else " hidden"}>{head}<ul id="en-team" data-org="{esc(oh)}">{"".join(items)}</ul></div>{js}'


def postal_address(e):
    """PostalAddress aus street/zip/city/country (Personen: nur Stadt und Land); None ohne Ortsangabe."""
    a = {"@type": "PostalAddress"}
    for k, v in (("streetAddress", "street"), ("postalCode", "zip"), ("addressLocality", "city"), ("addressCountry", "country")):
        if e.get(v) and (e.get("type") == "org" or v in ("city", "country")):
            a[k] = str(e[v])
    return a if len(a) > 1 else None


def location_text(e):
    """Sichtbarer Ort: Personen 'Stadt, Land', Firmen 'Strasse, PLZ Stadt, Land' (Ortsnamen unuebersetzt)."""
    loc = " ".join(str(e[k]) for k in ("zip", "city") if e.get(k) and (k == "city" or e.get("type") == "org"))
    return ", ".join(x for x in ([str(e["street"])] if e.get("street") and e.get("type") == "org" else []) + [loc, str(e.get("country") or "")] if x)


def disclosure_of(e, lang):
    """Transparenzhinweis (Feld disclosure {en, de}) der Entitaet oder ihres Herstellers / uebergeordneten Produkts (eine Ebene)."""
    for x in [e] + [ENTS[t] for p, t in e.get("rel", []) if p in ("developed_by", "part_of") and t in ENTS]:
        d = x.get("disclosure") if isinstance(x.get("disclosure"), dict) else {}
        if d.get(lang) or d.get("en"):
            return d.get(lang) or d.get("en")
    return ""


def musicgroup_ld(BASE):
    person = {"@id": eid_of(BASE, MUSICGROUP_ID)}
    return {"@type": "MusicGroup", "@id": f"{BASE}/entity/{MUSICGROUP_ID}/#musicgroup", "name": MUSICGROUP_NAME,
            "founder": person, "member": [person]}


def _gen_lang(e, lang):
    """Ueberblickstext (GENTEXT) der Sprache - aber ein KI-Langtext ab 2500 Zeichen (Langtext-Modus von fill_entities) ersetzt einen kuerzeren GENTEXT."""
    g = (GENTEXT.get(e["id"]) or {}).get(lang) or ""
    ai = FD.long_text(e, lang)
    return ai if FD.prefer_ai(g, ai) else g


def long_for(e, lang):
    """Langtext der Seite -> (text, KI-Text ja/nein). Redaktionell vorn (auch der Event-Text). Ein KI-Text aus data/entity_fill, der per push in der D1-Fassung
    steht (FD.is_ai), ist KEIN redaktioneller Text: er bekommt den KI-Hinweis, und auf anderen Sprachseiten gilt die (bezahlte) Uebersetzung statt des
    englischen KI-Texts. Bei Sponsoren erscheint ein KI-Langtext nie. Sonst Ueberblick aus den Folgen und Fakten (data/entity_texts, data/entity_fill)."""
    L = e.get("long") or {}; own = lambda k: "" if FD.is_ai(e, "long", k) else (L.get(k) or "")
    ail = L.get("en") if FD.is_ai(e, "long", "en") and not FD.is_sponsored(e["id"]) else ""   # Sponsor (auch nach dem push geworden): kein KI-Langtext
    lt = own(lang) or own("en") or own("de") or (EVENTS[e["id"]].get("about") if e["id"] in EVENTS else "") or ""
    if lt.strip():
        return lt, False
    lt = _gen_lang(e, lang) or FD.long_text(e, lang) or _gen_lang(e, "en") or FD.long_text(e, "en") or ail or ""
    return lt, bool(lt.strip())


LONG_INDEX_MIN = 2500   # Mirko 13.11.2026: hat die Beschreibung (Langtext) in DIESER Sprache 2500 Zeichen oder mehr (ab 2500), steht die Seite auf index, egal welche Sprache
_LONG_IDX = {}


def native_long(e, lang):
    """Langtext genau in lang (ohne Rueckfall auf Englisch/Deutsch, ohne Event-Text): redaktionell, sonst Ueberblick aus data/entity_texts, sonst KI-Uebersetzung."""
    L = e.get("long") or {}
    own = "" if FD.is_ai(e, "long", lang) else (L.get(lang) or "")
    return own or _gen_lang(e, lang) or FD.long_text(e, lang) or ""


def long_index_langs(e):
    """Sprachen, in denen die Seite wegen eines langen eigenen Textes (>= LONG_INDEX_MIN Zeichen) indexiert wird. Der angezeigte Text muss der eigene Text der Sprache sein
    (kein Englisch-Rueckfall auf einer fr-Seite), sonst gaebe es ein Duplikat in falscher Sprache."""
    r = _LONG_IDX.get(e["id"])
    if r is None:
        r = _LONG_IDX[e["id"]] = [l for l in COMM_LANGS
                                  if len(native_long(e, l).strip()) >= LONG_INDEX_MIN and long_for(e, l)[0].strip() == native_long(e, l).strip()]
    return r


def index_langs(lx, has_de, thin):
    """Sprachen, in denen die Entitaetsseite auf index steht (und damit im hreflang-Cluster): en, wenn nicht duenn; de, wenn echter deutscher Text und nicht duenn;
    dazu jede Sprache mit langem eigenem Text (lx, long_index_langs) - auch bei duenner Entitaet. Reihenfolge: en, de, dann lx."""
    r = ([] if thin else ["en"] + (["de"] if has_de else []))
    return r + [l for l in lx if l not in r]


def has_de(e):
    """Echter deutscher Text (hreflang en/de): Gast-Entitaeten haben de == en, dann ist /de/ ein Duplikat und bleibt ohne Index."""
    d = e.get("desc") or {}
    return bool(d.get("de")) and d.get("de") != d.get("en") or bool((e.get("long") or {}).get("de")) or bool(GENTEXT.get(e["id"], {}).get("de")) or FD.has_text(e, "de")


_TOPIC_IDX = {}


def topic_index_langs(e):
    """index_langs einer Entitaet, die Thema sein kann (keine Person, also nie duenn): Sprachen, in denen ihre Seite auf index steht. Fuer die
    Themen-Brotkrumen (site_topic_crumbs), damit sie dieselbe Regel nutzen wie die Seiten selbst; je Lauf einmal je Entitaet berechnet."""
    r = _TOPIC_IDX.get(e["id"])
    if r is None:
        r = _TOPIC_IDX[e["id"]] = frozenset(index_langs(long_index_langs(e), has_de(e), False))
    return r


def ent_ld(BASE, e, lang, glossary_set=None, person_aka=None, inverse=None):
    """Schema.org-Knoten einer Entitaet (sprachneutrale @id)."""
    person_aka = person_aka or {}
    t = e["type"]; i = e["id"]; d = FD.desc(e, lang)
    ref = lambda x: {"@id": eid_of(BASE, x)}
    rel = {}
    _inv = inverse_index() if inverse is None else inverse
    for p, to in e.get("rel", []):
        if to in ENTS:
            rel.setdefault(p, []).append(to)
    same = [u for u in (e.get("web"), e.get("wikipedia"), e.get("docs"), f"https://www.wikidata.org/wiki/{e['wikidata']}" if e.get("wikidata") else "") if u]
    same += [u for u in e.get("same_as", []) if u]
    if CLAIMS.get(i):
        same.append(f"{BASE}/community/u/{CLAIMS[i]}/")
    n = {"@type": {"product": "SoftwareApplication", "platform": "SoftwareApplication", "concept": "DefinedTerm", "category": "DefinedTerm", "org": "Organization", "person": "Person", "cert": "EducationalOccupationalCredential",
                   "event": "Event", "media": "PodcastSeries", "industry": "DefinedTerm", "job": "Occupation"}[t], "@id": eid_of(BASE, i), "name": e["name"], "url": eurl(BASE, "en", i), "description": d}
    names = person_names(e, person_aka) if t == "person" else (e.get("aliases") or [])
    names = EN.ld_alt(e, names)   # Name in anderen Sprachen (data/entity_names.json) als alternateName mit @language; name bleibt englisch (sprachneutrale @id)
    if names:
        n["alternateName"] = names
    if e.get("logo"):
        n["logo" if t == "org" else "image"] = e["logo"]
    if e.get("web") and t in ("org", "product", "platform", "media", "event"):
        pass
    if same:
        n["sameAs"] = same
    if e.get("award"):   # Auszeichnungen (Text, Beleg als Erwaehnung in data/press_mentions.json)
        n["award"] = [x.get("en", "") if isinstance(x, dict) else x for x in e["award"]]
    inv_map = [x for x in rel.get("related_to", [])] + [x for x in rel.get("similar_to", [])]
    if t in ("product", "platform"):
        n["applicationCategory"] = ", ".join(EN.ename(ENTS[c], lang) for c in rel.get("instance_of", []) if ENTS[c]["type"] == "category") or "BusinessApplication"   # wie im Brotkruemel der Seite
        n["operatingSystem"] = "Web"
        if e.get("version"):
            n["softwareVersion"] = e["version"]
        if e.get("released"):
            n["datePublished"] = e["released"]
        if e.get("license"):
            n["isAccessibleForFree"] = e["license"] == "free"
            if e["license"] in ("free", "included"):
                n["offers"] = {"@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "description": "Free" if e["license"] == "free" else "Included in a Microsoft 365 licence"}
        n["@type"] = ["SoftwareApplication", "Product"]   # Software und Produkt zugleich
        if rel.get("developed_by"):
            n["brand"] = ref(rel["developed_by"][0])
        if rel.get("part_of"):
            n["isPartOf"] = [ref(x) for x in rel["part_of"]]
        if rel.get("developed_by"):
            n["publisher"] = [ref(x) for x in rel["developed_by"]]; n["creator"] = [ref(x) for x in rel["developed_by"]]
        if rel.get("requires"):
            n["softwareRequirements"] = [eurl(BASE, "en", x) for x in rel["requires"]]
        if rel.get("instance_of"):
            n["additionalType"] = [eurl(BASE, "en", x) for x in rel["instance_of"]]
        if rel.get("developed_by"):
            n["manufacturer"] = [ref(x) for x in rel["developed_by"]]
        if e.get("docs"):
            n["softwareHelp"] = {"@type": "CreativeWork", "url": e["docs"]}
        if rel.get("similar_to"):
            n["isSimilarTo"] = [ref(x) for x in rel["similar_to"]]
        if rel.get("related_to"):
            n["isRelatedTo"] = [ref(x) for x in rel["related_to"]]
        _parts = [x for q, x in _inv.get(i, []) if q == "part_of"]
        if _parts:
            n["hasPart"] = [ref(x) for x in _parts]
        if rel.get("instance_of"):
            n["category"] = [EN.ename(ENTS[c], lang) for c in rel["instance_of"] if ENTS[c]["type"] == "category"]
        if e.get("aliases"):
            n["keywords"] = ", ".join(e["aliases"])
        if inv_map:
            n["mentions"] = [ref(x) for x in inv_map]
    elif t in ("concept", "category"):
        n["inDefinedTermSet"] = {"@type": "DefinedTermSet", "@id": f"{BASE}/glossary/#set", "name": "M365.FM Glossary"} if i in (glossary_set or ()) else {"@type": "DefinedTermSet", "@id": f"{BASE}/entity/#set", "name": "M365.FM Entities"}
        n["termCode"] = i
    elif t == "industry":   # Branche: DefinedTerm im Begriffsset "Industries"
        n["inDefinedTermSet"] = {"@type": "DefinedTermSet", "@id": f"{BASE}/entity/#industries", "name": "Industries"}
        n["termCode"] = i
        if inv_map:
            n["mentions"] = [ref(x) for x in inv_map]
    elif t == "job":   # Job/Rolle: schema.org Occupation
        if inv_map:
            n["mentions"] = [ref(x) for x in inv_map]
    elif t == "org":
        _ind = industries_of(i)
        if _ind:   # Branchen der Firma (Reihenfolge = Gewicht): knowsAbout wie bei Community-Firmen, Verweis auf die Branchen-Entitaet
            n["knowsAbout"] = [ref(x) for x in _ind]
        if rel.get("part_of"):
            n["parentOrganization"] = ref(rel["part_of"][0])
        _sub = [x for q, x in _inv.get(i, []) if q == "part_of" and ENTS[x]["type"] == "org"]
        if _sub:
            n["subOrganization"] = [ref(x) for x in _sub]
        _brands = [x for q, x in _inv.get(i, []) if q == "developed_by" and ENTS[x]["type"] in ("product", "platform")]
        if _brands:
            n["brand"] = [ref(x) for x in _brands]
        _ev = [x for q, x in _inv.get(i, []) if q == "organized_by"]
        if _ev:
            n["event"] = [ref(x) for x in _ev]
        if postal_address(e):
            n["address"] = postal_address(e)
        if e.get("founded"):
            n["foundingDate"] = str(e["founded"])
        _emp = team_of(i)   # Personen-Entitaeten (Feld company) und oeffentliche Mitglieder der verknuepften Community-Firma, je Person einmal
        if _emp:
            n["employee"] = [team_ref(BASE, x) for x in _emp]
    elif t == "cert":
        if rel.get("developed_by"):
            n["recognizedBy"] = ref(rel["developed_by"][0])
        n["credentialCategory"] = "certification"
        if e.get("level"):
            n["educationalLevel"] = {"fundamentals": "Fundamentals", "associate": "Associate", "expert": "Expert", "specialty": "Specialty"}[e["level"]]
        if e.get("valid_months"):
            n["validFor"] = f"P{e['valid_months']}M"
        if e.get("exam"):
            n["identifier"] = e["exam"]
        if rel.get("covers"):
            n["about"] = [ref(x) for x in rel["covers"]]
            n["competencyRequired"] = [EN.ename(ENTS[x], lang) for x in rel["covers"]]
    elif t == "event":
        if e.get("start"):   # Termin bekannt (z. B. M365Con): Online-Event mit Beginn
            n["eventAttendanceMode"] = "https://schema.org/OnlineEventAttendanceMode"; n["eventStatus"] = "https://schema.org/EventScheduled"
            n["location"] = {"@type": "VirtualLocation", "url": e.get("web") or eurl(BASE, "en", i)}
            n["startDate"] = e["start"]
            if e.get("end"):
                n["endDate"] = e["end"]
        else:   # wiederkehrende Konferenz ohne Termin (z. B. Microsoft Ignite, Comms vNext): EventSeries, kein erfundener Ort, Status oder Beginn
            n["@type"] = "EventSeries"
        if rel.get("organized_by"):
            n["organizer"] = [ref(x) for x in rel["organized_by"]]
        if n["@type"] == "EventSeries" and EVL.for_entity(i):   # bestaetigte, oeffentliche Termine als subEvent (Event.superEvent auf den Event-Seiten zeigt zurueck)
            n["subEvent"] = EVL.ld_nodes(BASE, i)
    elif t == "media":
        if rel.get("created_by"):
            n["creator"] = [ref(x) for x in rel["created_by"]]; n["author"] = [ref(x) for x in rel["created_by"]]
    elif t == "person":
        if i == AUTHOR_EID and PERSON_LD:   # T4: Seitenautor = derselbe Knoten wie auf allen anderen Seiten (keine vier Fassungen derselben @id)
            base = PERSON_LD(); n.update({k: v for k, v in base.items() if k != "@context"}); n["mainEntityOfPage"] = eurl(BASE, "en", i)
            if names:
                n["alternateName"] = merge_names(base.get("alternateName"), names)
        if i == MUSICGROUP_ID and person_aka.get(i):
            n["memberOf"] = {"@id": f"{BASE}/entity/{MUSICGROUP_ID}/#musicgroup"}
        if e.get("job"):
            n["jobTitle"] = e["job"]
        if e.get("image") and str(e["image"]).startswith("https://"):
            n["image"] = e["image"]
        if e.get("company"):
            _org = company_org(e)
            _wf = {"@id": eid_of(BASE, _org["id"])} if _org else {"@type": "Organization", "name": e["company"]}
            _old = n.get("worksFor")   # Seitenautor: M365.FM (#org) bleibt, der Arbeitgeber kommt dazu
            n["worksFor"] = ([*(_old if isinstance(_old, list) else [_old]), _wf] if _old and _old != _wf else _wf)
        if postal_address(e):
            n["address"] = postal_address(e)   # oeffentliche Stadt (Profil); Ortsnamen werden nie uebersetzt
        if SPEAKERS.get(e["id"], {}).get("events"):   # Auftritte als Speaker (Events der Plattform): mit Beginn und Online-Ort, sonst unvollstaendiges Event-Schema
            _ses = SPEAKERS[e["id"]].get("sessions") or []
            n["performerIn"] = []
            for x in SPEAKERS[e["id"]]["events"]:
                _st = sorted(s_["start"] for s_ in _ses if s_.get("event") == x["handle"] and s_.get("start"))
                if not _st:   # ohne Beginn waere das Event-Schema ungueltig (blockierende Schema-Pruefung stoppt die Veroeffentlichung); Auftritt steht weiter sichtbar auf der Seite
                    continue
                _ev = {"@type": "Event", "name": x["title"], "url": f"{BASE}/community/events/{x['handle']}/", "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
                       "location": {"@type": "VirtualLocation", "url": f"{BASE}/community/events/{x['handle']}/"}}
                _ev["startDate"] = _st[0]
                n["performerIn"].append(_ev)
            if not n["performerIn"]:
                n.pop("performerIn")
    _x = FX.ld_extra(BASE, e, ENTS)   # Faktenfelder: nur vorhandene Werte
    _wf = _x.pop("_worksFor", [])
    for k, v in _x.items():
        if k == "subjectOf":
            n["subjectOf"] = (n.get("subjectOf") or []) + v
        elif k == "hasOccupation":   # nicht ueberschreiben: der Autorenknoten (PERSON_LD) bringt schon eine Taetigkeit mit
            _old = n.get(k); _old = [] if not _old else (_old if isinstance(_old, list) else [_old])
            n[k] = (_old + [x for x in (v if isinstance(v, list) else [v]) if x not in _old]) if _old else v
        else:
            n[k] = v
    if _wf:
        _have = n.get("worksFor"); _have = [] if not _have else (_have if isinstance(_have, list) else [_have])
        _have += [w for w in _wf if w not in _have]
        n["worksFor"] = _have if len(_have) > 1 else _have[0]
    return n


def linkedin_profile(url):
    try:
        p = urlsplit(url)
        return p.scheme == "https" and not p.username and not p.password and p.hostname in ("linkedin.com", "www.linkedin.com") and bool(re.fullmatch(r"/in/[^/]+/?", p.path))
    except ValueError:
        return False


def claim_html(eid, lang, entity, api):
    oh = ORGPAGES.get(eid)
    if entity.get("type") == "org":
        from site_providers import link
        profile = (f'<a href="{BASE_}{pfx(lang)}/community/c/{oh}/">{T(lang, "Company profile on M365.FM", "Firmenprofil auf M365.FM")}</a> ' if oh else "")
        if CLAIMS.get(eid):
            profile += f'<a href="{BASE_}{pfx(lang)}/community/u/{esc(CLAIMS[eid])}/">{T(lang, "Maintained by", "Gepflegt von")} @{esc(CLAIMS[eid])}</a> '
        return f'<p>{profile}{link(BASE_, lang, handle=oh or "", entity=eid)}</p>'
    if oh and not CLAIMS.get(eid):
        return f'<p><a href="{BASE_}{pfx(lang)}/community/c/{oh}/">{T(lang, "Company profile on M365.FM", "Firmenprofil auf M365.FM")}</a></p>'
    h = CLAIMS.get(eid)
    if not h:
        links = entity.get("same_as") if isinstance(entity.get("same_as"), list) else []
        linkedin = next((u for u in links if isinstance(u, str) and linkedin_profile(u)), "")
        if entity.get("type") == "person" and linkedin:
            target = f"{BASE_}{pfx(lang)}/entity/{eid}/?claim=linkedin"
            href = f'{api}/auth/login/linkedin?return={quote(target, safe="")}'
            text = T(lang, "Claim this profile with LinkedIn", "Profil mit LinkedIn beanspruchen")
            messages = json.dumps({
                "verified": T(lang, "Profile claimed and automatically verified.", "Profil beansprucht und automatisch bestätigt."),
                "pending": T(lang, "Request sent. The editors will review it.", "Anfrage gesendet. Die Redaktion prüft sie."),
                "claimed": T(lang, "This profile has already been claimed.", "Dieses Profil ist bereits beansprucht."),
                "not_claimable": T(lang, "This profile cannot be claimed.", "Dieses Profil kann nicht beansprucht werden."),
                "rate_limit": T(lang, "Too many claim attempts. Please try again later.", "Zu viele Versuche. Bitte später erneut versuchen."),
            }, ensure_ascii=False)
            community = f"{BASE_}{pfx(lang)}/community/#c-expert"
            login_text = T(lang, "Claim this profile through your community profile", "Profil über dein Community-Profil beanspruchen")
            return (f'<p><a id="en-claim-link" class="btn main" rel="nofollow" hidden href="{esc(href)}">{esc(text)}</a></p>'
                    f'<p id="en-claim-msg" role="status" aria-live="polite"></p><script>(function(){{var p=new URLSearchParams(location.search),r=p.get("claim_result"),m={messages},e=document.getElementById("en-claim-msg"),a=document.getElementById("en-claim-link");'
                    f'if(e&&m[r]){{e.textContent=m[r];var u=new URL(location.href);u.searchParams.delete("claim_result");history.replaceState(null,"",u)}}'
                    f'if(a)fetch("{esc(api)}/api/me",{{credentials:"include"}}).then(function(x){{return x.json()}}).then(function(x){{if(x.user&&x.user.provider!=="linkedin"){{a.href="{esc(community)}";a.textContent="{esc(login_text)}"}}a.hidden=false}}).catch(function(){{a.href="{esc(community)}";a.textContent="{esc(login_text)}";a.hidden=false}})}})();</script>')
        return ""
    return f'<p><a href="{BASE_}{pfx(lang)}/community/u/{h}/">{T(lang, "Profile on M365.FM (maintained by the person)", "Profil auf M365.FM (gepflegt von der Person)")}</a></p>'


OLD = {"en": ("outdated", "Also show outdated entries (e.g. past events, replaced products)", "No longer current.", "Replaced by:"),
       "de": ("veraltet", "Auch veraltete Einträge anzeigen (z. B. vergangene Events, ersetzte Produkte)", "Nicht mehr aktuell.", "Ersetzt durch:")}


def is_old(e, today):
    """Veraltet: markiert/ersetzt oder Event, dessen Ende vorbei ist."""
    if e.get("outdated") or e.get("replaced_by"):
        return True
    end = (e.get("end") or e.get("start") or "")[:10]
    return e.get("type") == "event" and bool(end) and end < today


FAQ = {}   # eid -> [{q, a, lang}] aus /api/qa/export


MOD_FILE = Path(__file__).parent / "data" / "entity_mod.json"


def mod_dates(recs, TODAY):
    """Echtes Aenderungsdatum je Entitaet: Inhalts-Hash der Entitaet wird in data/entity_mod.json gefuehrt (vom Seitenbau committet);
    aendert sich der Inhalt, wandert das Datum auf heute - sonst bleibt es stehen (statt bei jedem Bau TODAY)."""
    import hashlib
    try:
        old = json.loads(MOD_FILE.read_text("utf-8")) if MOD_FILE.exists() else {}
    except Exception:
        old = {}
    out = {}
    for e in recs:
        h = hashlib.sha1(json.dumps({k: v for k, v in e.items() if k != "edited"}, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()[:16]
        o = old.get(e["id"]) or {}
        out[e["id"]] = {"h": h, "d": o["d"] if o.get("h") == h and o.get("d") else TODAY}
    try:
        MOD_FILE.write_text(json.dumps(out, ensure_ascii=False, indent=0, sort_keys=True), encoding="utf-8")
    except Exception:
        pass
    return {k: v["d"] for k, v in out.items()}


def _iso(ts):
    from datetime import datetime, timezone
    try:
        return datetime.fromtimestamp(int(ts), timezone.utc).strftime("%Y-%m-%d")
    except Exception:
        return ""


def topic_posts(posts_by_topic, eid, lang):
    """Artikel einer Entitaet: bei sehr allgemeinen Entitaeten (> 60 Treffer) nur die Beitraege, deren Hauptthema sie ist; Seitensprache zuerst, dann Englisch."""
    ps = posts_by_topic.get(eid) or []
    if len(ps) > 60:   # sehr allgemeine Entitaet: nur Beitraege, bei denen sie Haupt- oder Zweitthema ist
        ps = [p for p in ps if eid in (p.get("topics") or [])[:2]] or ps[:60]
    ps = [p for p in ps if p.get("lang") in (lang, "en")]
    return sorted(ps, key=lambda p: (p.get("lang") != lang, -(p.get("published") or 0)))


def articles_block(BASE, e, lang, posts, T_):
    if not posts:
        return "", []
    def purl(p):
        return f"{BASE}{pfx(p['lang']) if p['lang'] in ('de',) else ''}/community/u/{p['handle']}/blog/{p['slug']}/"
    lc = LST.apply_entities(BASE, posts[:100], lang, ENTS)   # kompakte "Anhoeren"-Karte je Beitrag mit guter Folge, dieselbe Folge nur beim ersten Beitrag
    def item(p):
        sm = (p.get("summary") or "")[:180]
        return (f'<li class="en-art"><a href="{purl(p)}"><b>{esc(p["title"])}</b></a><br><span class="mut"><time datetime="{_iso(p.get("published"))}">{_iso(p.get("published"))}</time> · {esc(p.get("name") or p["handle"])}</span>'
                + (f'<br>{esc(sm)}' if sm else "") + lc.get((p.get("handle"), p["slug"], p.get("lang")), "") + "</li>")
    head, rest = posts[:20], posts[20:100]
    h = f'<section class="en-arts"><h2>{EN.put(lang, esc(T_("Articles about {t}", "Artikel zu {t}")), "t", e, EN.html_name(e, lang))} <span class="mut">({len(posts)})</span></h2>{LC.intro(lang, "ent.arts", s=EN.label(e, lang))}<ul class="en-artl">' + "".join(item(p) for p in head) + "</ul>"
    if rest:
        h += f'<details><summary>{esc(T_("{n} more articles", "{n} weitere Artikel").format(n=len(posts) - 20))}</summary><ul class="en-artl">' + "".join(f'<li><a href="{purl(p)}">{esc(p["title"])}</a> <span class="mut">· {_iso(p.get("published"))}</span>{lc.get((p.get("handle"), p["slug"], p.get("lang")), "")}</li>' for p in rest) + "</ul></details>"
    h += "</section>"
    if lc:
        h = LST.page_assets(BASE) + h   # Stil und Skript der Karten einmal je Seite
    return h, [purl(p) for p in head + rest]


_ENT_HREF = re.compile(r'href="(?:https?://(?:www\.)?m365\.fm)?(?:/[a-z]{2})?/entity/([^/"#?]+)/')


def _ent_links(body, own):
    """ids der Entitaeten, auf die der Hauptinhalt (<main> ohne Brotkruemel, Kopf und Fuss) verlinkt, ohne die Seite selbst."""
    b = body.split("<main", 1)[-1].split("</main>", 1)[0]
    b = re.sub(r'<nav aria-label="breadcrumb">.*?</nav>', "", b, flags=re.S)
    return {m for m in _ENT_HREF.findall(b) if m != own}


EXPORT_SKIP = ("names",)   # nur im Seitenbau: Namen in den Seitensprachen (site_ename), nicht in /entities.json (Weg nach D1)


def export_recs(recs):
    """Eintraege fuer /entities.json ohne die Felder aus EXPORT_SKIP (die Eintraege selbst bleiben unveraendert)."""
    return [{k: v for k, v in e.items() if k not in EXPORT_SKIP} for e in recs]


def build(g, wiki_links, experts_by_ent, ep_find):
    global BASE_
    edition = g.get("edition")
    BASE_ = g["BASE"]
    posts_by_topic = g.get("posts_by_topic") or {}
    author_box = g.get("author_box")
    """g: ctx wie bei build_learn. experts_by_ent: eid -> [{kind,handle,name,headline,verified,level,endorsed}]; ep_find(entity)->[episodes]."""
    BASE, write, page, header, footer, footer_en, LANGS = g["BASE"], g["write"], g["page"], g["header"], g["footer"], g["footer_en"], g["LANGS"]
    sitemap, TODAY, url_of = g["sitemap"], g["TODAY"], g["url_of"]
    api = g.get("api", "https://api-dub.m365.fm")
    gl_ids = {x["id"] for x in GLOSS}
    inv = inverse_index()
    _EMX = _EM.shared(ENTS)
    _EPC = {}
    def _ep_ctx(x):
        """Kontext eines Kernpunkts: erkannte Entitaeten seiner Folge (Titel, Kernpunkte/FAQ) und deren Extraktion."""
        k = x.get("slug")
        if k not in _EPC:
            import site_podpage as _PP
            h = _PP.ep_hits(BASE).get(k) or {}
            _EPC[k] = set(h.get("t") or {}) | set(h.get("k") or {}) | {sx for sx, _ in (_PP.SX.BY_EPISODE.get(str(x.get("sid"))) or {}).get("entities", [])}
        return _EPC[k]
    _deg = {i: len(x.get("rel", [])) + len(inv.get(i, [])) for i, x in ENTS.items()}   # Vernetzung: bekanntere Eintraege zuerst in den Beziehungssaetzen
    _about, _COOC = g.get("ep_about") or {}, {}   # Folge der Hauptshow -> Entitaeten, deren Seite sie fuehrt (generate_site._ep_about)

    def _cooc_of(e):
        """Themen aus gemeinsamen Folgen und Fassung des Satzes (site_relsent.cooc_pick: "often" / "some" / "one"), einmal je Entitaet fuer alle Sprachen."""
        if e["id"] not in _COOC:
            _COOC[e["id"]] = RS.cooc_pick(e["id"], [x.get("slug") for x in ep_find(e, "en") if x.get("slug")], _about, ENTS) if _about else ([], "")
        return _COOC[e["id"]]
    _nolink = {}   # Sprache -> Entitaetsseiten (indexierbar) ohne Link auf eine andere Entitaet im Inhalt (Bauwarnung)
    shell = lambda lang, b: f'{header(lang, "")}<main class="wrap" style="max-width:56em">{b}</main>{footer(lang) if lang in LANGS else footer_en()}'

    import site_r2 as _R2   # Logos nur ueber den eigenen Bucket: logo_src (Original) -> img.m365.fm, sobald r2-images.yml es kopiert hat; vorher kein Logo (kein Hotlink)
    for _e in ENTS.values():
        if not _e.get("logo") and _R2.MAP.get(str(_e.get("logo_src") or "")):
            _e["logo"] = _R2.MAP[_e["logo_src"]]
    # --- Exporte ---
    recs = sorted(ENTS.values(), key=lambda e: e["id"])
    person_aka = load_person_aka(recs)
    MOD = mod_dates(recs, TODAY)
    # ohne names (site_ename): der Cron importEntitiesFromSite (worker/src/entities.js) uebernimmt alle Felder neuer Eintraege nach D1; die Uebersetzungen
    # sollen nur aus data/entity_names.json kommen (Korrekturen dort wirken sonst nicht mehr). Die Namen stehen als alternateName in /entities.jsonld.
    write("entities.json", json.dumps({"version": 1, "generated": TODAY, "license": "CC BY 4.0, M365.FM community", "entities": export_recs(recs)}, ensure_ascii=False, indent=1))
    import site_learn as _SL   # T30: Repo-Fassung ohne D1 - Grundlage fuer den Abgleich im Worker (syncEntitiesFromSite)
    write("entities-src.json", json.dumps({"version": 1, "generated": TODAY, "entities": sorted(_SL.SRC_ENTS.values(), key=lambda e: e["id"])}, ensure_ascii=False))
    entity_graph = [ent_ld(BASE, e, "en", gl_ids, person_aka, inv) for e in recs]
    if person_aka.get(MUSICGROUP_ID):
        entity_graph.append(musicgroup_ld(BASE))
    if any(e["type"] == "industry" for e in recs):
        entity_graph.append({"@type": "DefinedTermSet", "@id": f"{BASE}/entity/#industries", "name": "Industries", "url": f"{BASE}/entity/"})
    for _n, _e in zip(entity_graph, recs):   # SKOS: Oberbegriffe (broader) maschinenlesbar, nur im Graphen (die Einzelseiten bleiben reines schema.org)
        _bro = [eid_of(BASE, t) for p, t in _e.get("rel", []) if p == "broader" and t in ENTS]
        if _bro and isinstance(_n, dict):
            _n["skos:broader"] = [{"@id": x} for x in _bro]
    write("entities.jsonld", json.dumps({"@context": ["https://schema.org", {"skos": "http://www.w3.org/2004/02/skos/core#"}], "@graph": entity_graph}, ensure_ascii=False))

    cfg_t = lambda lang: S[lang]
    _nf = MM.name_flags(recs)   # gleicher Name unter zwei Kennungen: Titel braucht die Kennung (site_meta_entities)
    feeds = set()   # Only the English topic pages produce a feed. They are rendered first.
    for lang in COMM_LANGS:
        if edition:
            edition.start("entities")
        s = S[lang]; li = 1 if lang == "de" else 0
        _ui = lambda t, k: EN.wrap(lang, esc(t), lang != "en" and t == S["en"][k])   # Oberflaechentext ohne Uebersetzung (Rueckfall Englisch): lang="en" (A11Y-6), RTL in <bdi>
        stat = fetch_wiki(api, lang)
        write_wk_js(write, lang, wiki_links(lang))
        root = f"{BASE}{pfx(lang)}/entity/"
        rel = f"{pfx2(lang)}entity"
        # Index mit Typ-Filter
        def card(e):
            d = (FD.desc(e, lang) or "")[:140]
            old = is_old(e, TODAY)
            _spb = SPM.badge(lang, SPM.entity(e["id"]))   # T37 Sponsor: Badge auch in der Liste (Teaser)
            _st = ((" · " + OLD[lang][0]) if old else "") + ((" · <strong>" + esc(_spb) + "</strong>") if _spb else "")   # Paket 6: Zusatz im Linktext statt "· Typ"; Kurzbeschreibung steht sichtbar darunter (kein title)
            return (f'<li class="en-i" data-t="{e["type"]}"{" data-old=1 hidden" if old else ""}>{EN.list_link(root + e["id"] + "/", e, lang, bold=True, title=False)}'
                    + (f' <span class="mut">{_st[1:]}</span>' if _st else "") + f'<br><span class="mut">{esc(d)}</span></li>')
        counts = {}
        for e in recs:
            counts[e["type"]] = counts.get(e["type"], 0) + 1
        filt = f'<button type="button" class="en-f" data-f="" aria-pressed="true">{esc(s["all"])} ({len(recs)})</button>' + "".join(f'<button type="button" class="en-f" data-f="{k}" aria-pressed="false">{esc(tlab(lang, k))} ({counts[k]})</button>' for k in TL if k in counts)
        js = ('<script>(function(){var b=[].slice.call(document.querySelectorAll(".en-f")),l=[].slice.call(document.querySelectorAll(".en-i")),o=document.getElementById("en-old"),cur=b[0];function ap(){l.forEach(function(i){i.hidden=(!!cur.dataset.f&&i.dataset.t!==cur.dataset.f)||(!!i.dataset.old&&!(o&&o.checked))})}b.forEach(function(x){x.addEventListener("click",function(){b.forEach(function(y){y.setAttribute("aria-pressed",y===x?"true":"false")});cur=x;ap()})});if(o)o.addEventListener("change",ap)})()</script>')
        css = '<style>' + MED.CSS + '.en-ep{margin:1em 0}.en-ep h3{margin:.2em 0}.en-ep p{margin:.2em 0}.en-faq details,.wk-q{border:1px solid var(--bd);border-radius:.4em;padding:.5em .8em;margin:.4em 0;background:var(--card)}.en-faq summary{cursor:pointer;font-weight:600}.wk-a{margin:.4em 0 .4em 1em}.en-old{border:1px solid var(--bd);border-left:4px solid #b45309;background:var(--card);padding:.6em .9em;border-radius:.4em}.en-f{font:inherit;cursor:pointer;border:1px solid var(--bd);border-radius:2em;padding:.35em .9em;margin:.2em .3em .2em 0;background:var(--card);color:var(--fg);min-height:2.5rem}.en-f[aria-pressed=true]{background:var(--ac);color:var(--onac);border-color:var(--ac)}.en-list{list-style:none;padding:0}.en-list li{padding:.55em 0;border-bottom:1px solid var(--bd)}.en-list li[hidden]{display:none}.en-facts{border-collapse:collapse;width:100%}.en-facts th{text-align:start;padding:.4em .8em .4em 0;vertical-align:top;white-space:nowrap}.en-facts td{padding:.4em 0;overflow-wrap:anywhere}.en-rel h3{margin:.9em 0 .2em;font-size:1rem}.en-rel ul{margin:.2em 0;padding-inline-start:1.3em}.en-artl{list-style:none;padding:0}.en-artl li{padding:.5em 0;border-bottom:1px solid var(--bd)}.en-arts details{margin:.6em 0}.en-arts summary{cursor:pointer}.en-upd{font-size:.9em}.en-kp{border:1px solid var(--bd);border-inline-start:4px solid var(--ac,#0a5);border-radius:.4em;padding:.4em 1em;margin:1em 0}.en-kp h2{margin:.3em 0;font-size:1.1rem}.en-kp ul{margin:.3em 0;padding-inline-start:1.2em}.en-src ul{padding-inline-start:1.2em}.en-src li{margin:.2em 0;overflow-wrap:anywhere}.ed{opacity:.8;font-weight:400}</style>'
        newbtn = f'<div id="en-new" data-lang="{lang}"></div>'
        body = shell(lang, f'<h1>{esc(s["entities"])}</h1><p class="mut">{esc(s["intro"])}</p><p>{esc(s["count"].format(n=len(recs)))} · <a href="{BASE}/entities.json">{esc(s["export"])} (JSON)</a> · <a href="{BASE}/entities.jsonld">JSON-LD</a></p>{newbtn}<p><label><input type="checkbox" id="en-old"> {esc(OLD[lang][1])}</label></p><div role="group" aria-label="{esc(s["type"])}">{filt}</div><ul class="en-list">{"".join(card(e) for e in sorted(recs, key=lambda x: EN.ename(x, lang).lower()))}</ul>{js}'
                      f'<script>window.M365E={{api:"{api}",lang:"{lang}",base:"{BASE}",s:{json.dumps({k: s[k] for k in ("new",)}, ensure_ascii=False)}}}</script><script defer src="{BASE}{SA.path("entity.js")}"></script>')
        _terms = [e for e in recs if e["type"] in ("concept", "category")]
        ld = [{"@context": "https://schema.org", "@type": "DefinedTermSet", "@id": f"{BASE}/entity/#set", "name": "M365.FM Entities", "url": root, "inLanguage": lang, "description": s["intro"],
               "hasDefinedTerm": [{"@id": eid_of(BASE, e["id"])} for e in _terms]},
              {"@context": "https://schema.org", "@type": "CollectionPage", "name": s["entities"], "url": root, "description": s["intro"], "mainEntity": {"@type": "ItemList", "numberOfItems": len(recs), "itemListElement":
               [{"@type": "ListItem", "position": i + 1, "item": {"@id": eid_of(BASE, e["id"])}} for i, e in enumerate(sorted(recs, key=lambda x: EN.ename(x, lang).lower()))]}}]
        _hm = MM.entities_hub_meta(lang, len(recs)) or (f'{s["entities"]} – M365.FM', s["intro"])   # en/de: Inhalt + Nutzen; andere Sprachen (noindex) bisheriger Text
        (write if lang in ("en", "de") else (g.get("write_r2") or write))(f"{rel}/index.html", page(lang, _hm[0], _hm[1], root, body, None, ld, og_type="website", extra_head=LCSS + WCSS + css, noindex=lang not in ("en", "de")))
        if lang in ("en", "de"): sitemap.append((root, TODAY, None))

        # Einzelseiten
        for e in recs:
            if edition:
                if not edition.needs("entity", e["id"]):
                    continue
                edition.start("entity:" + e["id"])
            u = f"{root}{e['id']}/"; d = FD.desc(e, lang)
            _en, _enh = EN.label(e, lang), EN.html_name(e, lang)   # Name der Seite in ihrer Sprache: Text (mit Merkmal englischer Rest) und HTML
            groups = {}
            _gk = {}   # Ueberschrift -> Satzschluessel der Gruppe (f.<p> / i.<p>[.src:<typ>]): Einleitungssatz je Gruppe (Paket 6)
            for p, to in e.get("rel", []):
                if to in ENTS:
                    groups.setdefault(FWD[p][li], []).append(to); _gk.setdefault(FWD[p][li], f"f.{p}")
            _certl = T(lang, "Certifications issued", "Vergebene Zertifizierungen")   # eigene Liste (eigenes Sprungziel) statt gemischt unter "Produkte und Werke" (Audit SEO-9)
            _rell = {t_: T(lang, *REL_BY[t_]) for t_ in REL_BY}   # Gegenrichtung related_to aus Personen/Firmen/Rollen: eigene Liste statt gemischt unter "Verwandt mit"
            for p, frm in inv.get(e["id"], []):
                _ft = ENTS.get(frm, {}).get("type")
                lab = _certl if (p == "developed_by" and _ft == "cert") else _rell[_ft] if (p == "related_to" and _ft in _rell) else INV[p][li]
                if frm not in groups.get(lab, []) and not (p in ("related_to", "similar_to") and frm in groups.get(FWD[p][li], [])):
                    groups.setdefault(lab, []).append(frm)
                    _gk.setdefault(lab, f"f.{p}" if lab == FWD[p][li] else f"i.{p}" + (f".src:{_ft}" if lab in (_certl, *_rell.values()) else ""))
            _co = company_org(e) if e["type"] == "person" else None
            if _co:   # Person -> Arbeitgeber (Feld company) und Gegenrichtung Firma -> Personen
                groups.setdefault(T(lang, "Works for", "Arbeitet bei"), []).append(_co["id"]); _gk.setdefault(T(lang, "Works for", "Arbeitet bei"), "f.works_for")
            _gid = {k: f"en-rel-{n + 1}" for n, k in enumerate(groups)}   # Sprungziele der vollstaendigen Listen (fuer "und N weitere" in den Beziehungssaetzen)
            # Paket 6: je Gruppe ein Einleitungssatz ("Alle 245 Produkte und Werke von Microsoft:", rel_intro) und Name mit Zusatz statt "Name · Typ"
            rb = (LC.intro(lang, "ent.rellist", s=_en) if groups else "") + "".join(f'<h3 id="{_gid[k]}">{esc(k)}</h3>{rel_intro(lang, _gk.get(k, "_"), _en, len(dict.fromkeys(v)))}<ul>' + "".join(f'<li>{EN.list_link(f"{root}{x}/", ENTS[x], lang, e["id"])}</li>' for x in dict.fromkeys(v)) + "</ul>" for k, v in groups.items())
            _wf = T(lang, "Works for", "Arbeitet bei")
            def _glab(d_, p_, k_=None):
                """Liste (Ueberschrift) zu einem Satzschluessel aus site_relsent: Sprungziel und Zahl im Link "alle N ..." gehoeren zu genau dieser Liste."""
                src = str(k_ or "").partition(".src:")[2]
                if p_ == "works_for":
                    return _wf
                if d_ == "i" and p_ == "developed_by" and src == "cert":
                    return _certl
                if d_ == "i" and p_ == "related_to" and src in _rell:
                    return _rell[src]
                return (FWD if d_ == "f" else INV)[p_][li]
            relsent = RS.build(lang, e, [(p, t) for p, t in e.get("rel", []) if t in ENTS and p in FWD], [(p, f) for p, f in inv.get(e["id"], []) if p in INV], ENTS,
                               lambda x: f"{root}{x}/", anchor=lambda d_, p_, k_=None: _gid.get(_glab(d_, p_, k_), ""),
                               works_for=_co["id"] if _co else None, rank=lambda x: _deg.get(x, 0),
                               total=lambda d_, p_, k_=None: len(dict.fromkeys(groups.get(_glab(d_, p_, k_), []))))   # Beziehungen als Saetze (site_relsent); die Listen darunter bleiben vollstaendig
            # Seiten ohne Beziehungen (Audit Linktexte SEO-1): Themen aus gemeinsamen Folgen als eigener Satz ("In Folgen zu {s} geht es oft auch um ...");
            # nur sichtbar und in mentions, nie in e["rel"]/groups (keine Beziehung im Graphen). Dieselben ids nimmt die Seitenleiste.
            _cooc, _cmode = ([], "") if groups else _cooc_of(e)
            if _cooc:
                relsent = RS.cooc(lang, e, _cooc, ENTS, lambda x: f"{root}{x}/", mode=_cmode)
            if e["type"] in ("industry", "job"):
                rb += kind_html(BASE, lang, e, root)
            rb += MEN.section_html(lang, e["id"])   # sichtbare Erwaehnungen (nur iFAKT und Polaris, nur geprueft eingetragene)
            if e["type"] == "org":   # Gegenrichtung Firma -> Personen: Entitaeten (Feld company) plus Community-Mitglieder der verknuepften Firma (team_of)
                rb += team_html(BASE, lang, e["id"], root, api)
            _spr, _spown = SPM.entity(e["id"]), SPM.entity_own(e["id"])   # T37 Sponsor: laufende Sponsorings dieser Entitaet (inkl. 182 Tage Karenzzeit nach "end")
            facts = [(s["type"], esc(tlab(lang, e["type"])))]
            if e.get("kind") in KIND_L:   # Art des Begriffs (ontology.KINDS), nur wo gepflegt
                facts.append((T(lang, "Kind", "Art"), esc(KIND_L[e["kind"]][li])))
            _aka = aka_fact(e, lang, person_aka)
            if _aka:
                facts.append(_aka)
            for k, key in (("website", "web"), ("docs", "docs"), ("wikipedia", "wikipedia")):
                if e.get(key):
                    facts.append((s[k], f'<a href="{esc(SPM.link_url(_spr, e[key], "entity"))}" rel="{SPM.link_rel(_spr, e[key], own=_spown and key == "web")}">{esc(LT.ext_label(lang, _en, key, e[key]))}</a>{LT.domain_note(e[key])}'))   # Linktexte F3: Name statt roher URL
            LIC = {"free": ("free", "kostenlos"), "included": ("included in Microsoft 365", "in Microsoft 365 enthalten"), "addon": ("add-on", "Add-on"), "paid": ("paid", "kostenpflichtig")}
            for lab_en, lab_de, val in (("Version", "Version", e.get("version")), ("Released", "Veröffentlicht", e.get("released")), ("Licence", "Lizenz", (T(lang, *LIC[e["license"]]) if True else "") if e.get("license") in LIC else ""),
                                        ("Level", "Stufe", (e.get("level") or "").capitalize()), ("Exam code", "Prüfungscode", e.get("exam")), ("Valid for", "Gültig für", (f"{e['valid_months']} " + (T(lang, "months", "Monate"))) if e.get("valid_months") else "")):
                if val:
                    facts.append((T(lang, lab_en, lab_de), esc(str(val))))
            if e["type"] == "org" and industries_of(e["id"]):
                facts.append((tlab(lang, "industry"), ", ".join(EN.list_link(f"{root}{x}/", ENTS[x], lang, e["id"], skip_type=True) for x in industries_of(e["id"]))))   # Zeile heisst schon "Branche": Zusatz nur, wenn er mehr sagt
            if _co:
                facts.append((T(lang, "Works for", "Arbeitet bei"), f'<a href="{root}{_co["id"]}/">{esc(_co["name"])}</a>'))
            elif e["type"] == "person" and e.get("company"):
                facts.append((T(lang, "Works for", "Arbeitet bei"), esc(e["company"])))
            if e.get("award"):
                facts.append((T(lang, "Awards", "Auszeichnungen"), "<br>".join(esc((x.get(lang) or x.get("en", "")) if isinstance(x, dict) else x) for x in e["award"])))
            if location_text(e) and e["type"] in ("person", "org"):
                facts.append((T(lang, "Headquarters", "Sitz") if e["type"] == "org" else T(lang, "City", "Stadt"), f'<span translate="no">{esc(location_text(e))}</span>'))
            if e.get("founded") and e["type"] == "org":
                facts.append((T(lang, "Founded", "Gegründet"), esc(str(e["founded"]))))
            facts += FX.rows(lang, e, root, ENTS)
            if e.get("wikidata"):
                facts.append((s["wikidata"], f'<a href="https://www.wikidata.org/wiki/{e["wikidata"]}" rel="noopener">{esc(LT.ext_label(lang, _en, "wikidata", ""))}</a> <small class="mut">{esc(e["wikidata"])}</small>'))
            if e.get("start"):
                facts.append((T(lang, "Date", "Datum"), esc(e["start"] + (" – " + e["end"] if e.get("end") else ""))))
            ft = '<table class="en-facts"><tbody>' + "".join(f'<tr><th scope="row">{esc(a)}</th><td>{b}</td></tr>' for a, b in facts) + "</tbody></table>"
            evl = ""
            _lk = EVL.for_entity(e["id"])   # bestaetigt zugeordnete Events (Termine, Sessions, Speaker); sonst bleibt es beim bisherigen Block ueber die Themen des Events
            if _lk:
                evl += EVL.html(BASE, lang, e["id"], TODAY)
            if e["id"] in EVENTS and EVENTS[e["id"]]["handle"] not in {_x["handle"] for _x in _lk}:
                ev_ = EVENTS[e["id"]]; evl += f'<p><a class="btn" href="{BASE}{pfx(lang)}/community/events/{ev_["handle"]}/">{T(lang, "Go to the event", "Zum Event")}: {esc(ev_["title"])}</a></p>'
                _ses = ev_.get("sessions", []); _spk = {}
                for _se in _ses:
                    for _x in _se.get("speakers", []):
                        _spk.setdefault(_x["n"], _x)
                _pre = f'{BASE}{pfx(lang)}/community'
                def _sl(x):
                    return f'<a href="{_pre}/u/{x["h"]}/">{esc(x["n"])}</a>' if x.get("h") else esc(x["n"])
                if _ses:
                    evl += f'<h2>{T(lang, "Sessions", "Sessions")} ({len(_ses)})</h2>{LC.intro(lang, "event.sessions", s=ev_["title"])}<ul>' + "".join(f'<li>{esc(_se["title"])}' + (f' <span class="mut">· {", ".join(_sl(x) for x in _se.get("speakers", []))}</span>' if _se.get("speakers") else "") + "</li>" for _se in _ses[:150]) + "</ul>"
                if _spk:
                    evl += f'<h2>{T(lang, "Speakers", "Speaker")} ({len(_spk)})</h2>{LC.intro(lang, "event.speakers", s=ev_["title"])}<p>' + ", ".join(_sl(x) for x in sorted(_spk.values(), key=lambda a: a["n"].lower())[:200]) + "</p>"
            _spk = SPEAKERS.get(e["id"])
            if _spk and _spk.get("sessions"):   # Speaker-Profil: Auftritte und Sessions (aus den zusammengefuehrten Programmen)
                _p3 = f'{BASE}{pfx(lang)}/community'
                _evt = {x["handle"]: x["title"] for x in _spk.get("events", [])}
                evl += (f'<h2>{T(lang, "Speaker at", "Speaker bei")}</h2>{LC.intro(lang, "ent.spk_events", s=_en)}<p>' + ", ".join(f'<a href="{_p3}/events/{h}/">{esc(t)}</a>' for h, t in _evt.items()) + "</p>"
                        + f'<h2>{T(lang, "Sessions", "Sessions")} ({len(_spk["sessions"])})</h2>{LC.intro(lang, "ent.spk_sessions", s=_en)}<ul>' + "".join(
                            f'<li><a href="{_p3}/events/{s_["event"]}/">{esc(s_["title"])}</a> <span class="mut">· {esc(_evt.get(s_["event"], ""))} · {esc(s_["start"][:10])}</span></li>' for s_ in _spk["sessions"]) + "</ul>")
            _evu = {_ev["handle"]: _ev for _ev in EVENTS.values()}.values()   # EVENTS enthaelt ein Event unter mehreren Schluesseln (Handle und Themen): je Event nur einmal
            _hit, _seen = [], set()
            for _ev in _evu:
                for _se in _ev.get("sessions", []):
                    if e["id"] in (_se.get("topics") or []) and (_ev["handle"], _se.get("id", _se.get("title"))) not in _seen:
                        _seen.add((_ev["handle"], _se.get("id", _se.get("title")))); _hit.append((_ev, _se))
            if _hit and e["id"] not in EVENTS:   # Sessions zu diesem Thema (Gegenrichtung zu den Themen an der Session)
                _p2 = f'{BASE}{pfx(lang)}/community'
                _spl = lambda x: f'<a href="{_p2}/u/{x["h"]}/">{esc(x["n"])}</a>' if x.get("h") else esc(x["n"])
                evl += f'<h2>{T(lang, "Sessions on this topic", "Sessions zu diesem Thema")} ({len(_hit)})</h2>{LC.intro(lang, "ent.sessions", s=_en)}<ul>' + "".join(
                    f'<li><a href="{_p2}/events/{_ev["handle"]}/">{esc(_se["title"])}</a> <span class="mut">· {", ".join(_spl(x) for x in _se.get("speakers", []))} · {esc(_ev["title"])}</span></li>' for _ev, _se in _hit[:30]) + "</ul>"
            if not e["desc"].get(lang if lang in ("en", "de") else "en"):
                evl += f'<p class="mut"><a href="#en-edit">{T(lang, "This short description is not yet available in your language – feel free to add it.", "Diese Kurzbeschreibung gibt es noch nicht in deiner Sprache – gern ergänzen.")}</a></p>'
            gloss = f'<p class="mut"><a href="{BASE}/{pfx2(lang)}glossary/">{_ui(s["glossary"], "glossary")}</a></p>' if e["id"] in gl_ids else ""
            eps = ep_find(e, lang)   # Folgen in der Sprache der Seite (englisch: Hauptshow), sonst keine
            _epu = lambda x: x.get("url") or url_of(x)
            ept = s.get("eps") or S["en"]["eps"]
            _yt = g.get("yt_of") or (lambda x: "")   # T27: YouTube-Video der Folge
            _ytv = T(lang, "Video on YouTube", "Video auf YouTube")   # aria-label "Video auf YouTube: {Folgentitel}"; sichtbar "YouTube: {Kurztitel}" (Paket 6: nie 12x derselbe Text)
            # Linktexte Folgen (Audit SEO-7): voller Titel statt Kurztitel vor dem Doppelpunkt (der oft genau ein Entitaetsname ist), Kuerzung erst ab 80 Zeichen,
            # nie derselbe Text fuer zwei verschiedene Folgen; dieselben Texte in Kernpunkten, FAQ-Quelle, Zeitleiste und YouTube-aria-label
            _ept = dict(zip((_epu(x) for x in eps), LT.ep_texts([(x["e"]["title"], _epu(x)) for x in eps], names=tuple(dict.fromkeys((e["name"], _en))))))
            _ept_of = lambda x: _ept.get(_epu(x)) or LT.ep_text(x["e"]["title"])
            _ytl = lambda x: (f' · <a href="https://www.youtube.com/watch?v={esc(_yt(x))}" rel="noopener"{LT.a_attr(LT.aria(_ytv, _ept_of(x)))}>{LC.text(lang, "ent.yt", t=yt_short(_ept_of(x)))}</a>') if _yt(x) else ""
            eb = (f'<h2>{EN.put(lang, esc(ept), "t", e, _enh)}</h2>' + LC.intro(lang, "ent.eps.person" if e["type"] == "person" else "ent.eps", s=_en) + "".join(
                f'<article class="en-ep"><h3><a href="{_epu(x)}">{esc(_ept_of(x))}</a></h3><p class="mut">{esc(x.get("date", ""))}{_ytl(x)}</p><p>{esc(g["ep_sum"](x))}</p></article>' for x in eps)) if eps else ""
            _tl = tlab(lang, e["type"])   # nicht "tlab" nennen: das verdeckte die Funktion in ganz build() (NameError, Seitenbau bricht ab)
            alt_h = T(lang, f"Title graphic: {_en} ({_tl})", f"Titelbild: {_en} ({_tl})")
            _el = dict(e, name=str(_en))   # Grafiken mit dem Namen in der Sprache der Seite
            hero = IG.hero_figure("entity", e["id"], lang) or MED.hero_svg(_el, _tl, alt_h)   # neues Kopfbild ersetzt das erzeugte SVG (nur mit Freigabe)
            rel_items = [(k, f"{root}{x}/", EN.ename(ENTS[x], lang)) for k, v in groups.items() for x in dict.fromkeys(v)]
            relmap = MED.relation_svg(_el, rel_items, T(lang, f"Relationship map of {_en}: linked topics", f"Beziehungskarte {_en}: verknüpfte Themen"))
            relx = ""
            if rel_items:   # verknuepfte Themen mit ihrer Kurzbeschreibung (Paket 6: alle 15 Sprachen; Name mit Zusatz, darunter die Kurzbeschreibung der Seitensprache,
                # wo es sie gibt - sonst erklaert der Zusatz; hoechstens 14, der Rest steht in den vollstaendigen Listen mit Zusatz)
                _seen, _li = set(), []
                for _k, _u, _n in rel_items:
                    _id = _u.rstrip("/").rsplit("/", 1)[-1]
                    if _id in _seen or _id not in ENTS: continue
                    _seen.add(_id); _dd = EN.own_desc(ENTS[_id], lang)
                    _li.append(f'<li>{EN.list_link(_u, ENTS[_id], lang, e["id"], bold=True, title=False)}' + (f' <span class="mut">· {esc(_k)}</span>' if lang in ("en", "de") else "") + (f'<br>{esc(_dd)}' if _dd else "") + "</li>")
                    if len(_li) >= 14: break
                relx = f'<h2>{esc(T(lang, "Related topics in brief", "Verwandte Themen kurz erklärt"))}</h2>{LC.intro(lang, "ent.relx", s=_en)}<ul class="en-relx">' + "".join(_li) + "</ul>" if _li else ""
            tline = MED.timeline_svg([(x.get("date", ""), _ept_of(x), _epu(x)) for x in eps], T(lang, f"Timeline of episodes about {_en}", EN.put(lang, "Zeitleiste der Folgen zu {t}", "t", _en, str(_en))))
            ex = experts_by_ent.get(e["id"], [])
            ehtml = ""
            if ex:
                ehtml = LC.intro(lang, "ent.experts", s=_en) + "<ul>" + "".join(f'<li><a href="{BASE}{pfx(lang)}/community/{"u" if x["kind"] == "u" else "c"}/{x["handle"]}/">{esc(x["name"])}</a>{" ✔" if x.get("verified") else ""}<span class="mut"> · {esc(x.get("headline", "")[:80])}</span></li>' for x in ex[:12]) + "</ul>"
            elif e["type"] in ("product", "platform", "concept", "category"):
                ehtml = f'<p class="mut">{esc(s["noexperts"])}</p>'
            if lang in ("en", "de") and rel_items:   # Experten zu verwandten Themen (ein Schritt im Entitaetsgraphen), mit Angabe, ueber welches Thema sie passen
                _seen, _rx = {x["handle"] for x in ex}, []
                for _k, _u, _n in rel_items:
                    for x in experts_by_ent.get(_u.rstrip("/").rsplit("/", 1)[-1], []):
                        if x["kind"] == "u" and x["handle"] not in _seen:
                            _seen.add(x["handle"]); _rx.append((x, EN.html_name(ENTS[_u.rstrip("/").rsplit("/", 1)[-1]], lang)))
                    if len(_rx) >= 8: break
                if _rx:
                    ehtml += f'<h3>{T(lang, "Experts on related topics", "Experten zu verwandten Themen")}</h3>{LC.intro(lang, "ent.experts_rel", s=_en)}<ul>' + "".join(
                        f'<li><a href="{BASE}{pfx(lang)}/community/u/{x["handle"]}/">{esc(x["name"])}</a>{" ✔" if x.get("verified") else ""}<span class="mut"> · {T(lang, "via", "über")} {n}</span></li>' for x, n in _rx[:8]) + "</ul>"
            oldbanner = ""
            if is_old(e, TODAY):
                rp = ENTS.get(e.get("replaced_by") or "")
                oldbanner = f'<p class="en-old" role="note"><b>{esc(OLD[lang][2])}</b>' + (f' {esc(OLD[lang][3])} <a href="{root}{rp["id"]}/">{EN.html_name(rp, lang)}</a>.' if rp else "") + "</p>"
            _lt, _isgen = long_for(e, lang)
            _gen = ""
            if _isgen:
                _gen = f'<p class="mut" style="font-size:.85em">{esc(T(lang, "Overview compiled with AI from M365.FM episodes and the facts on this page. You can improve it with the edit button below.", "Überblick, mit KI aus M365.FM-Folgen und den Fakten dieser Seite zusammengestellt. Du kannst ihn unten über „Bearbeiten“ verbessern."))}</p>' if _lt.strip() else ""
            longbox = ("<h2>" + (T(lang, "Description", "Beschreibung")) + "</h2>" + "".join(f"<p>{esc(par).replace(chr(10), '<br>')}</p>" for par in _lt.split("\n\n") if par.strip())) if _lt.strip() else ""   # KI-Hinweis _gen erst nach den Kontext-Links
            longbox = IG.inject(longbox, "entity", e["id"], lang)   # 2-3 Infografiken im Beschreibungstext verteilen (nur mit Freigabe)
            # KI-Kurzbeschreibung (data/entity_fill, auch nach push in D1) immer sichtbar kennzeichnen; steht schon der Ueberblick-Hinweis, reicht der
            _dnote = f'<p class="mut" style="font-size:.85em">{esc(T(lang, "Short description written with AI from the facts on this page. You can improve it with the edit button below.", "Kurzbeschreibung, mit KI aus den Fakten dieser Seite geschrieben. Du kannst sie unten über „Bearbeiten“ verbessern."))}</p>' if not _gen and FD.desc_is_ai(e, lang, d) else ""
            w = WT.get(lang, WT["en"])
            data_attr = esc(json.dumps({k: e.get(k) for k in ("id", "name", "type", "aliases", "desc", "web", "docs", "wikipedia", "wikidata", "rel", "outdated", "replaced_by", "start", "end", "long", "logo", "version", "released", "license", "level", "exam", "valid_months")}, ensure_ascii=False))
            edit = f'<div id="en-edit" data-e="{data_attr}"></div>'
            _fq = ([x for x in FAQ.get(e["id"], []) if x.get("lang", "en") == lang] + FD.faq(e, lang))[:8]
            kpbox, _efq = "", []
            if lang == "en" and eps:   # Kernpunkte und FAQ der Folgen, die den Namen nennen (nur englisch: keine gemischtsprachigen Seiten)
                # gemeinsamer Namensindex (site_entmatch) statt Namenssuche ohne Schreibung: "attack surface" ist kein Kernpunkt zu Microsoft Surface.
                # Kontext je Kernpunkt: die erkannten Entitaeten seiner Folge (site_podpage.ep_hits) und ihre Extraktion
                _hit = lambda t, x: e["id"] in _EMX.ids(t, "en", _ep_ctx(x))
                _kps = [(k, x) for x in eps for k in (x.get("keypoints") or []) if _hit(k, x)][:5]
                if _kps:
                    kpbox = (f'<section class="en-kp"><h2>{esc("Key points about " + e["name"])}</h2>{LC.intro(lang, "ent.kp", s=e["name"])}<ul>'
                             + "".join(f'<li>{esc(k)} <span class="mut">· <a href="{_epu(x)}">{esc(_ept_of(x))}</a></span></li>' for k, x in _kps) + "</ul></section>")
                _seenq = {x["q"].strip().lower() for x in _fq}
                for x in eps:
                    for q in (x.get("faq") or []):
                        if len(_efq) >= 5: break
                        if q["q"].strip().lower() not in _seenq and (_hit(q["q"], x) or _hit(q["a"], x)):
                            _seenq.add(q["q"].strip().lower()); _efq.append({"q": q["q"], "a": q["a"], "src": x})
            # Kontext-Links in Definition, Beschreibung (Langtext) und Kernpunkten (site_entmatch): erste Nennung je Entitaet, ohne Selbstverweis; was die
            # Beziehungssaetze schon verlinken, bleibt dort (erste semantische Nennung); Kontext = die Entitaet selbst und ihre direkten Nachbarn ohne Sammelknoten
            # (bei einem Sammelknoten wie microsoft nur die Entitaet: tausende Nachbarn waeren jeder Zusatz, "not a lead generation engine" -> Lead)
            _aeo = lambda h: (h[len(root):].split("/")[0] or None) if h.startswith(root) else _EM._ent_of_href(h)
            _rsl = _EM.linked_ids(relsent, _aeo); _aused = _EM.Used(sorted(_rsl - {e["id"]})); _actx = _EMX.page_ctx(e["id"], (x for v in groups.values() for x in v))
            _aeu = lambda i: f"{root}{i}/"
            _defh, _ = _EMX.link_html(f'<p class="en-def" style="font-size:1.1em">{esc(d)}</p>', _aeu, lang, _actx, exclude=(e["id"],), used=_aused, ent_of=_aeo)
            longbox, _ = _EMX.link_html(longbox, _aeu, lang, _actx, exclude=(e["id"],), used=_aused, ent_of=_aeo)
            longbox += _gen if longbox else ""   # fester KI-Hinweis ohne Kontext-Links (sonst "M365.FM episodes" -> m365fm auf jeder Seite mit Langtext)
            kpbox, _ = _EMX.link_html(kpbox, _aeu, lang, _actx, exclude=(e["id"],), used=_aused, ent_of=_aeo)
            _allq = _fq + _efq
            _aitag = f' <span class="mut">({T(lang, "AI", "KI")})</span>'
            _faqai = f'<p class="mut" style="font-size:.85em">{esc(T(lang, "Questions marked with AI were written with AI from the facts on this page.", "Mit KI markierte Fragen wurden mit KI aus den Fakten dieser Seite geschrieben."))}</p>' if any(x.get("ai") for x in _allq) else ""
            faqbox = (f'<section class="en-faq"><h2>{T(lang, "Frequently asked questions", "Häufige Fragen")}</h2>' + _faqai + "".join(
                f'<details><summary>{esc(x["q"])}{_aitag if x.get("ai") else ""}</summary><p>{esc(x["a"])}' + (f' <span class="mut">· {esc(T(lang, "From the episode", "Aus der Folge"))}: <a href="{_epu(x["src"])}">{esc(_ept_of(x["src"]))}</a></span>' if x.get("src") else "") + "</p></details>" for x in _allq) + "</section>") if _allq else ""
            faqbox, _ = _EMX.link_html(faqbox, _aeu, lang, _actx, exclude=(e["id"],), used=_aused, ent_of=_aeo)   # FAQ-Antworten wie auf Folgenseiten (Fragen in summary bleiben ohne Link)
            _amen = [i for i in _aused if i in ENTS and i != e["id"] and i not in _rsl] + [i for i in _cooc if i in _rsl]   # Rueckfall-Satz: keine Beziehung, also mentions
            faqbox += f'<div id="en-qa" data-eid="{e["id"]}"></div>'
            _epq = g.get("ep_by_spreaker") or {}
            _qurl = lambda q: _epq.get(str(q.get("episode_id")), (None, None))
            qbox = SQ.block(e["id"], lang, _qurl) if e["type"] == "person" else ""   # Zitate der Person (Quotes sind an Personen-Entitaeten gebunden)
            wb = wiki_block(lang, e["id"], api, BASE, stat.get(e["id"]), wiki_links(lang))
            guide_hub = g.get("guide_hubs", {}).get((lang, e["id"]), "")
            _arts = topic_posts(posts_by_topic, e["id"], lang)
            if lang == "en" and (_arts or eps):
                feeds.add(e["id"])
            has_feed = e["id"] in feeds and bool(_arts or eps)
            artbox, arturls = articles_block(BASE, e, lang, _arts, lambda a, b_: T(lang, a, b_))
            # echtes Aenderungsdatum: Entitaet selbst (Hash), Community-Bearbeitung, juengster Artikel, juengste Folge, juengste Frage
            _mod = max([MOD.get(e["id"], TODAY), str(e.get("edited") or e.get("dbrev") or "")[:10], *[_iso(p.get("published")) for p in _arts[:1]], *[max((str(x.get("date", ""))[:10] for x in eps), default="")],
                        *[_iso(x.get("created")) for x in _fq[:1]]] + [""])
            _mod = _mod if len(_mod) == 10 and _mod <= TODAY else TODAY
            # Linktexte F3: Quellen heissen nach Entitaet und Ziel ("{Name} – Microsoft Learn", "Wikidata-Eintrag zu {Name}", "RSS-Feed: {Name}"), nicht nach der rohen URL; Domain klein daneben
            _src = [("web", e.get("web")), ("docs", e.get("docs")), ("wikipedia", e.get("wikipedia")),
                    ("wikidata", f"https://www.wikidata.org/wiki/{e['wikidata']}" if e.get("wikidata") else "")] + [("profile", u_) for u_ in (e.get("same_as") or [])[:4]]
            _src = [(k_, u_) for k_, u_ in _src if u_ and str(u_).startswith("http")]
            _srl = LT.unique([(LT.ext_label(lang, _en, k_, u_), u_) for k_, u_ in _src])
            _sx = SOURCES.get(e["id"])   # belegte Quelle des Langtexts (data/entity_sources), zusaetzlich zu web/docs/wikipedia
            if _sx and _sx["url"] not in {u_ for _, u_ in _srl}: _srl = _srl + [(_sx["title"], _sx["url"])]
            srcbox = (f'<section class="en-src"><h2>{esc(T(lang, "Sources", "Quellen"))}</h2><ul>' + "".join(f'<li><a href="{esc(SPM.link_url(_spr, u_, "entity"))}" rel="{SPM.link_rel(_spr, u_, own=_spown and u_ == e.get("web"))}">{esc(t_)}</a>{LT.domain_note(u_)}</li>' for t_, u_ in _srl)
                      + (f'<li><a href="{BASE}/entity/{e["id"]}/feed.xml" type="application/rss+xml">{esc(T(lang, "RSS feed: {name}", "RSS-Feed: {name}")).replace("{name}", _enh)}</a></li>' if has_feed else "")
                      + (f'<li>{esc(T(lang, "M365.FM episodes on this topic", "M365.FM-Folgen zum Thema"))}: {len(eps)}</li>' if eps else "") + (f'<li>{esc(T(lang, "Articles on this topic", "Artikel zum Thema"))}: {len(_arts)}</li>' if _arts else "") + MEN.src_li(lang, e["id"]) + "</ul></section>") if (_src or eps or _arts or MEN.for_entity(e["id"])) else ""
            _dt = disclosure_of(e, lang)   # Transparenzhinweis (z. B. Arbeitgeber des Hosts), kein Sponsoring: keine rel=sponsored-Links
            _disc = f'<p class="en-disc" role="note" style="{SPM.NOTE_STYLE}">{esc(_dt)}</p>' if _dt else ""
            _lo = SPM.lead_org_of(e["id"]) or (dict(org=e["id"], name=e["name"]) if any(o["id"] == e["id"] for o in SPM.lead_orgs(SPM._state()["today"], ENTS)) else None)
            _lead = ADS.sponsor_lead(BASE, lang, _lo["org"], _lo["name"]) if _lo else ""   # Lead-Formular bei laufendem Sponsoring (inkl. Karenzzeit): auf der Firmenseite und auf den Seiten ihrer Produkte (z. B. Polaris und Module)
            _au = ENTS.get(AUTHOR_EID)
            updline = (f'<p class="mut en-upd">' + (f'{esc(T(lang, "Maintained by", "Gepflegt von"))} <a href="{root}{AUTHOR_EID}/">{esc(_au["name"])}</a> (Microsoft MVP) · ' if _au and e["id"] != AUTHOR_EID else "")
                       + f'{esc(T(lang, "Last updated", "Zuletzt aktualisiert"))}: <time datetime="{_mod}">{_mod}</time></p>')
            # entity.js (Fragen und Antworten #en-qa) laedt, sobald der Bereich 2500 px vor dem Bildschirm ist (vorher 600 px): auf dem Handy setzte
            # das Skript Ueberschrift und Fragen erst ein, wenn der Bereich schon sichtbar war, und schob den Rest der Seite weg (CLS ~0,18 im Labor beim Scrollen)
            _cra = list(reversed(ONT.ancestors(e["id"], ENTS)[:3]))   # Oberbegriffe von oben nach unten (part_of > broader > instance_of)
            _cr = [(EN.ename(ENTS[x], lang), f"{root}{x}/") for x in _cra]   # Name in der Sprache der Seite (sichtbar und BreadcrumbList gleich)
            _crh = [EN.html_name(ENTS[x], lang) for x in _cra]
            b = shell(lang, f'<nav aria-label="breadcrumb"><a href="{root}">{_ui(s["entities"], "entities")}</a>' + "".join(f' › <a href="{cu}">{ch}</a>' for (cn, cu), ch in zip(_cr, _crh)) + f'</nav><h1>{_enh}</h1><button type="button" class="btn" data-topic-follow data-topic-kind="entity" data-topic-id="{esc(e["id"])}" data-topic-label="{esc(T(lang, "Follow", "Folgen"))}">🔔 {T(lang, "Follow", "Folgen")}</button>{SPM.note(lang, _spr, "entity")}{_disc}{_lead}<p class="mut">{esc(tlab(lang, e["type"]))}</p>{_defh}{_dnote}{guide_hub}{oldbanner}{claim_html(e["id"], lang, e, api)}{FX.logo_html(lang, e)}{hero}{relsent}{longbox}{ft}{FX.sections(lang, e, root, ENTS)}{evl}{kpbox}{eb}{tline}{artbox}'
                          f'{qbox}{faqbox}{relmap}{relx}<div class="en-rel">{rb}</div>{gloss}{SU.block(lang, e["id"])}{wb}{("<h2>" + esc(s["experts"]) + "</h2>" + ehtml) if ehtml else ""}{srcbox}{updline}{edit}'
                          f'<script>window.M365E={{api:"{api}",lang:"{lang}",base:"{BASE}",s:{json.dumps({k: s[k] for k in ("edit_e",)}, ensure_ascii=False)}}};window.M365TopicConfig={{api:{json.dumps(api)},lang:{json.dumps(lang)}}};'
                          f'(function(){{var d=0,u="{BASE}{SA.path("entity.js")}";function go(){{if(d)return;d=1;var s=document.createElement("script");s.src=u;document.body.appendChild(s)}}'
                          f'var t=document.getElementById("en-qa")||document.getElementById("en-edit");if(!t||!("IntersectionObserver" in window)||location.hash)return go();'
                          f'var o=new IntersectionObserver(function(x){{if(x.some(function(y){{return y.isIntersecting}})){{o.disconnect();go()}}}},{{rootMargin:"2500px 0px"}});o.observe(t)}})();</script><script defer src="{BASE}/assets/topic-follow.js"></script>')
            if _spr:   # T37 Sponsor: alle Links auf die Website des Sponsors als bezahlt kennzeichnen
                b = SPM.mark(b, _spr, "entity")
            node = ent_ld(BASE, e, lang, gl_ids, person_aka, inv)
            _qld = SQ.ld(BASE, e["id"], lang, _qurl, ENTS) if e["type"] == "person" else []
            if arturls:
                node["subjectOf"] = (node.get("subjectOf") or []) + [{"@id": x + "#post"} for x in arturls[:20]]   # Artikel ueber diese Entitaet (Gegenrichtung zu BlogPosting.about)
            if MEN.for_entity(e["id"]):   # Belege: Erwaehnungen in fremden Medien (z. B. Microsoft Tech Community)
                node["subjectOf"] = (node.get("subjectOf") or []) + [MEN.ld(m) for m in MEN.for_entity(e["id"])]
            ld = [{"@context": "https://schema.org", "@type": "WebPage", "@id": u + "#page", "url": u, "name": str(_en), "inLanguage": lang, "mainEntity": node, "dateModified": _mod,
                   **({"author": {"@id": eid_of(BASE, AUTHOR_EID)}} if _au else {}),
                   "speakable": {"@type": "SpeakableSpecification", "cssSelector": ["h1", ".en-def"]},
                   "isPartOf": {"@id": f"{BASE}/#website"}, "relatedLink": [f"{root}{x}/" for k, v in groups.items() for x in v][:25],
                   **({"mentions": _EM.mentions(BASE, _amen)} if _amen else {}),   # Kontext-Links in Definition, Beschreibung und Kernpunkten (Audit E7)
                   **({"hasPart": {"@id": u + "#articles"}} if arturls else {}),
                   "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": s["entities"], "item": root}] + [{"@type": "ListItem", "position": 2 + k, "name": cn, "item": cu} for k, (cn, cu) in enumerate(_cr)] + [{"@type": "ListItem", "position": 2 + len(_cr), "name": str(_en), "item": u}]}}]
            if SPM.ld(_spr):   # neutraler Partner (label "partner"): kein sponsor
                ld[0]["sponsor"] = SPM.ld(_spr)   # T37 Sponsor: an der Seite (WebPage), nicht an der Entitaet selbst (/entities.jsonld bleibt neutral)
            if e["id"] == MUSICGROUP_ID and person_aka.get(e["id"]):
                ld.append({"@context": "https://schema.org", **musicgroup_ld(BASE)})   # eigener <script>-Block auf der Seite: braucht @context
            if arturls:
                ld.append({"@context": "https://schema.org", "@type": "ItemList", "@id": u + "#articles", "name": EN.put(lang, T(lang, "Articles about {t}", "Artikel zu {t}"), "t", _en, str(_en)), "numberOfItems": len(arturls),
                           "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": x} for i, x in enumerate(arturls[:50])]})
            if _allq:
                ld.append({"@context": "https://schema.org", "@type": "FAQPage", "@id": u + "#faq", "mainEntity": [{"@type": "Question", "name": x["q"], "acceptedAnswer": {"@type": "Answer", "text": x["a"]}} for x in _allq]})
            if eps:
                ld.append({"@context": "https://schema.org", "@type": "ItemList", "@id": u + "#episodes", "name": ept.format(t=_en), "numberOfItems": len(eps),
                           "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": _epu(x), "name": x["e"]["title"]} for i, x in enumerate(eps)]})
                _epids = [{"@id": x["url"] + "#episode"} for x in eps if x.get("url")]   # Folgenseiten der Hauptshow definieren #episode
                _epids += [{"@id": _epu(x) + "#video"} for x in eps if not x.get("url") and x.get("vid")]   # T27: Dub-Folgenseiten definieren das YouTube-Video als #video
                if _epids:
                    node["subjectOf"] = (node.get("subjectOf") or []) + _epids
            # hreflang en/de nur bei echtem deutschem Text (Gast-Entitaeten haben de == en: dann ist /de/ ein Duplikat und bleibt ohne Index)
            _has_de = has_de(e)   # dieselbe Regel nutzen die Themen-Brotkrumen (topic_index_langs)
            _thin = False
            if e["type"] == "person" and e["id"] != AUTHOR_EID:   # Personen: nur mit echter Beschreibung (nicht der Speaker-Schablone) oder mehreren Auftritten in den Index
                _app = max(len(ep_find(e, "en")), len(ep_find(e, "de"))) + len((SPEAKERS.get(e["id"]) or {}).get("sessions") or [])   # T42: gleiche Entscheidung fuer en und de (sonst verweist en per hreflang auf ein noindex-de)
                _real = (len(FD.desc_en(e)) > 80 and not e.get("speaker")) or bool((e.get("long") or {}).get("en")) or bool(FD.long_text(e, "en"))
                _thin = not _real and _app < 2 and not SQ.BY_PERSON.get(e["id"])   # eigene Zitate sind echter Inhalt
            _lx = long_index_langs(e)   # Sprachen mit Beschreibung ab 2500 Zeichen (jede Sprache): index + hreflang
            _il = index_langs(_lx, _has_de, _thin)   # alle indexierbaren Sprachen; hreflang nur unter ihnen (kein Verweis auf ein noindex-en bei duenner Entitaet)
            _alts = {l: eurl(BASE, l, e["id"]) for l in _il} if len(_il) > 1 else None
            _noidx = lang not in _il
            _feedu = f"{BASE}/entity/{e['id']}/feed.xml"
            if lang == "en" and (_arts or eps):   # Themen-Feed: neueste Artikel und Folgen zu dieser Entitaet (fuer Leser und Agenten)
                from xml.sax.saxutils import escape as _x
                from email.utils import formatdate as _fd
                _items = [("article", p["title"], f"{BASE}/community/u/{p['handle']}/blog/{p['slug']}/", p.get("published") or 0, p.get("summary") or "") for p in _arts[:30] if p.get("lang") == "en"]
                for x in eps[:20]:
                    try: _ts = int(__import__("datetime").datetime.strptime(str(x.get("date", ""))[:10], "%Y-%m-%d").replace(tzinfo=__import__("datetime").timezone.utc).timestamp())
                    except Exception: _ts = 0
                    _items.append(("episode", x["e"]["title"], _epu(x), _ts, x.get("sum") or ""))
                _items.sort(key=lambda t: -t[3])
                write(f"entity/{e['id']}/feed.xml", '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>' + f"<title>{_x(e['name'])} – M365.FM</title><link>{u}</link><description>{_x(d[:300])}</description><language>en</language>"
                      + "".join(f"<item><title>{_x(t)}</title><link>{lnk}</link><guid>{lnk}</guid><pubDate>{_fd(ts)}</pubDate><category>{k}</category><description>{_x(sm[:400])}</description></item>" for k, t, lnk, ts, sm in _items[:40]) + "</channel></rss>")
            _fhead = f'<link rel="alternate" type="application/rss+xml" title="{esc(e["name"])} – M365.FM" href="{_feedu}">' if has_feed else ""
            _w = g.get("write_r2") or write   # Entitaetsseiten ALLER Sprachen liegen im R2-Bucket, nicht in GitHub Pages (Site-Worker liefert sie unter derselben Adresse). Englisch (~114 MB) seit 9.11.2026: docs/ lag mit 982 MB ueber der Grenze von 980 MB, jeder Seitenbau brach ab; de seit #310, die anderen 13 Sprachen von Anfang an
            ld = ld + _qld   # Quotation-Knoten der Person
            ld = ld + IG.image_ld(BASE, "entity", e["id"], lang, u, title=e["name"])   # Urheber, Credit und Lizenz der Kopf- und Infografik-Bilder (nur mit Freigabe)
            _sids = [x for v in groups.values() for x in v] or _cooc   # Themen der Seitenleiste = verwandte Entitaeten, ohne Beziehungen die Themen aus gemeinsamen Folgen
            _sh = LC.plain(lang, "side.entity" if groups else "side.cooc" if _cmode == "often" else "side.cooc_some" if _sids else "side.named", s=_en)   # Ueberschrift mit Beziehung zur Seite; ohne Beziehungen: in Beschreibung/Langtext genannt
            _side = g["side"](lang, f'{e["name"]} {_en} {d} {_lt[:1500]}', ids=_sids, exclude=(e["id"],), topics_h=_sh, key=f"ent:{e['id']}") if g.get("side") else ""   # Sidebar wie auf allen Inhaltsseiten
            _mt, _md = MM.entity_meta(lang, e, d, n_eps=len(eps), flags=_nf[e["id"]], type_label=tlab(lang, e["type"]))   # Suchabsicht: "Was ist X?" / "Wer ist X?" statt "X – Typ"
            _w(f"{rel}/{e['id']}/index.html", page(lang, _mt, _md, u, b, _alts if (_alts and lang in _alts) else None, ld, xdefault=(_alts or {}).get("en"), og_type="website", extra_head=LCSS + css + _fhead, noindex=_noidx, side=_side, **IG.page_kw("entity", e["id"], lang)))
            if not _noidx: sitemap.append((u, _mod, _alts))
            if not _noidx and not _ent_links(b.replace(updline, ""), e["id"]):   # Bauwarnung (Audit SEO-1): indexierbare Seite ohne Link auf eine andere Entitaet im Inhalt
                _nolink.setdefault(lang, []).append(e["id"])
    for _l, _ids in _nolink.items():
        print(f"WARNUNG Entitaetsseiten ohne Entitaetslink im Inhalt ({_l}): {len(_ids)}, z. B. {', '.join(_ids[:8])}")


overlay("entities.S", S)
for _l in COMM_LANGS:
    OLD.setdefault(_l, OLD["en"])
