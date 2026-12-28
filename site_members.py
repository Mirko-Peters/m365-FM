"""Mitglieder- und Firmenverzeichnis: oeffentliche Experten-Profile (nur Opt-in) mit Schema.org-Verknuepfung zu den Entitaeten."""
import site_ename as EN   # Namen der Entitaeten in der Sprache der Seite (Linktexte Paket 4)
import json, re
from pathlib import Path
BLOGLANGS = set()
BLOGS = {}   # handle -> Sprachen mit Beiträgen
from site_i18n import COMM_LANGS, pfx, pfx2, overlay, T
from datetime import datetime, timezone
from site_learn import ENTS, esc, _fetch_json, LCSS
import site_learn as LRN   # resolve_profile: zusammengefuehrte Entitaets-ids in Expertise/Zertifikaten
import site_meta_community as PM   # Titel/Description der Profile und Verzeichnisse (Suchabsicht)
import site_providers as PROVIDERS


def _topic_name(eid):
    """Name einer Themen-Entitaet fuer die Description (Personen, Firmen, Jobs und Events zaehlen nicht als Expertise-Thema)."""
    e = ENTS.get(eid) or {}
    return e.get("name") if e.get("type") not in (None, "person", "org", "job", "event", "media") else ""
from site_entities import TL, eurl, eid_of, tlab
import site_roles as ROLE
import site_linktext as LT   # Linktexte: Kanaele nach ihrem Namen statt nach ihrer Art
import site_index_rule as IR   # Index-Regel "ab 2500 Zeichen eigener Text" (13.11.2026)
import site_linkctx as LC   # Beziehungskontext: Einleitungssatz vor jeder Linkliste (data/link_context.json, prof.* / org.*)

PROG_FULL = {"gde": "Google Developer Expert (GDE)", "mvp": "Microsoft Most Valuable Professional (MVP)", "mct": "Microsoft Certified Trainer (MCT)", "rd": "Microsoft Regional Director (RD)", "msa": "Microsoft Student Ambassador (MSA)", "ms_employee": "Microsoft employee", "partner": "Microsoft Partner"}
PROG = {"gde": ("Google Developer Expert", "Google Developer Expert"), "mvp": ("Microsoft MVP", "Microsoft MVP"), "mct": ("Microsoft Certified Trainer (MCT)", "Microsoft Certified Trainer (MCT)"), "rd": ("Microsoft Regional Director", "Microsoft Regional Director"),
        "msa": ("Microsoft Student Ambassador", "Microsoft Student Ambassador"), "ms_employee": ("Microsoft employee", "Microsoft-Mitarbeiter:in"), "partner": ("Microsoft Partner", "Microsoft Partner")}
KIND = {"linkedin": "LinkedIn", "github": "GitHub", "youtube": "YouTube", "x": "X", "mastodon": "Mastodon", "bluesky": "Bluesky", "twitch": "Twitch", "spotify": "Spotify", "apple": "Apple Podcasts", "amazon": "Amazon Music / Audible", "deezer": "Deezer", "instagram": "Instagram", "tiktok": "TikTok", "facebook": "Facebook", "blog": "Blog", "podcast": "Podcast", "newsletter": "Newsletter", "website": "Website", "other": "Link"}
LV = {1: ("learning", "lernt"), 2: ("practitioner", "Praxis"), 3: ("expert", "Experte"), 4: ("Evangelist", "Evangelist"), 5: ("Master", "Master"), 6: ("Master Evangelist", "Master Evangelist")}   # gesetzt vom System (worker/src/levels.js)
EVK = {"en": dict(blog="posts", coauthor="co-author", session="sessions", podcast="episodes", video="videos", guest="guest", library="library", listing="guest exchange", wiki="wiki", entity="entity", cert="certifications", answer="answers", self="former self-declaration"),
       "de": dict(blog="Beiträge", coauthor="Co-Autor", session="Sessions", podcast="Folgen", video="Videos", guest="Gast", library="Bibliothek", listing="Gäste-Börse", wiki="Wiki", entity="Entität", cert="Zertifikate", answer="Antworten", self="frühere Selbstangabe")}
S = {"en": dict(members="Members", companies="Companies", mintro="Experts of the Microsoft community – with programs such as MVP and MCT, certifications, topics and channels. Profiles are opt-in.", cintro="Companies in the Microsoft ecosystem and their teams.",
                about="About", expertise="Topics and expertise", certs="Certifications", channels="Channels and links", contrib="Contributions", mvp_contrib="Community contributions", mvp_other="Other", latest="Latest from this creator", team="Team", verified="confirmed by the editorial team", selfdecl="self-declared", endorsed="confirmed by {n} members", evidence="evidence: {e}", points="{n} points",
                levels="Levels are set by the system from evidence: learning, practitioner (3 points), expert (10 points or editorial confirmation), evangelist (expert + 100 endorsements by members), master (1000 endorsements), master evangelist (1000 endorsements by evangelists of the same topic). Evidence: published posts, confirmed sessions, episodes, videos, library items, wiki and entity edits, verified certifications, accepted answers.",
                none="No public profiles yet.", join="Create your profile", filter="Filter", all="All", feed="Latest from the creators", feedtop="Most upvoted (30 days)", company="Company", country="Country", wiki="wiki edit", entity="entity edit", prog="Programs", size="Employees", site="Website", since="since"),
     "de": dict(members="Mitglieder", companies="Firmen", mintro="Expert:innen der Microsoft-Community – mit Programmen wie MVP und MCT, Zertifizierungen, Themen und Kanälen. Profile sind freiwillig.", cintro="Firmen im Microsoft-Ökosystem und ihre Teams.",
                about="Über", expertise="Themen und Expertise", certs="Zertifizierungen", channels="Kanäle und Links", contrib="Beiträge", mvp_contrib="Community-Beiträge", mvp_other="Sonstige", latest="Das Neueste von diesem Creator", team="Team", verified="vom Redaktionsteam bestätigt", selfdecl="Selbstangabe", endorsed="von {n} Mitgliedern bestätigt", evidence="belegt durch {e}", points="{n} Punkte",
                levels="Die Stufen setzt das System aus Belegen: Lernt, Praxis (3 Punkte), Experte (10 Punkte oder Redaktion), Evangelist (Experte + 100 Bestätigungen von Mitgliedern), Master (1000 Bestätigungen), Master Evangelist (1000 Bestätigungen von Evangelisten im selben Thema). Belege: veröffentlichte Beiträge, bestätigte Sessions, Folgen, Videos, Bibliotheks-Einträge, Wiki- und Entitäts-Änderungen, geprüfte Zertifikate, angenommene Antworten.",
                none="Noch keine öffentlichen Profile.", join="Eigenes Profil anlegen", filter="Filter", all="Alle", feed="Das Neueste der Creator", feedtop="Meist gelobt (30 Tage)", company="Firma", country="Land", wiki="Wiki-Änderung", entity="Entitäts-Änderung", prog="Programme", size="Mitarbeitende", site="Webseite", since="seit")}
SIZE_N = {"1": (1, 1), "2-10": (2, 10), "11-50": (11, 50), "51-200": (51, 200), "201-1000": (201, 1000), "1000+": (1001, None)}


CACHE = Path(__file__).parent / "data" / "members_export.json"   # nur Platzhalter ohne Profildaten (repo_copy); nie Rueckfall fuer Profilseiten
# Merker fuer tools/r2_og_upload.py im Bilder-Ordner (OG_OUT, wird nicht hochgeladen): Stand des Profil-Exports dieses Baus. Nur bei "frisch" und
# 0 Personen darf der Upload die letzten persoenlichen Karten loeschen; bei "cache"/"fehlt" (Export ausgefallen) greift seine Sicherung.
MARK = Path(__file__).parent / __import__("os").environ.get("OG_OUT", "r2img") / "profiles-export.json"


def _mark(state, people):
    try:
        MARK.parent.mkdir(parents=True, exist_ok=True); MARK.write_text(json.dumps({"state": state, "people": people}), encoding="utf-8")
    except Exception:
        pass


def _fetch_export(url):
    """Wie _fetch_json, nennt aber den Grund des Fehlers im Build-Log (HTTP-Status, Zeitueberschreitung, Alter des Zwischenspeichers)."""
    import sys, site_fetch as SF
    j = SF.fetch(url)
    if j is None:
        print("Profil-Export Fehler: nicht erreichbar und nicht gespeichert", file=sys.stderr)
    elif j.get("failed"):
        print(f"Profil-Export: {j['failed']} Profile fehlgeschlagen, erster Fehler: {(j.get('errors') or ['?'])[0]}", file=sys.stderr)
    return j


def strip_private_items(j):
    """Gezogene Inhalte privater Kanal-Arten (GitHub-Aktivitaet, site_feed.PRIVATE_KINDS) aus Personen und Firmen entfernen - vor dem
    Zwischenspeichern und fuer alle Abnehmer (Profilseiten, Verzeichnis, Suche). Kanaele selbst (Profil-Links) bleiben."""
    import site_feed
    for key in ("people", "orgs"):
        for x in j.get(key) or []:
            if isinstance(x, dict) and isinstance(x.get("items"), list):
                x["items"] = site_feed.public_items(x["items"])
    return j


def repo_copy(j):
    """Fassung fuer data/members_export.json (liegt im oeffentlichen Git-Repo und bleibt dort in der Historie): KEINE Personen- oder Firmendaten
    mehr (Runde 7) - keine Namen, Kurzzeilen, Profiltexte, Fotos, Inhalte, Handles oder Zaehler. Frueher entstanden die Profilseiten aus dieser
    Kopie, wenn der Export ausfiel, und brachten geloeschte, private und umbenannte Profile zurueck. Heute bricht der Bau ohne frischen Export ab
    (fetch_members, site_fetch.check); kein Abnehmer liest die Datei. Sie bleibt als fester Platzhalter, damit der Commit-Schritt in site.yml
    nichts mehr daran aendert (die alte Fassung mit Personendaten wird einmal ueberschrieben)."""
    return {"version": 2, "hinweis": "Keine Profildaten im Repo: die Profilseiten entstehen nur aus dem frischen /api/profiles/export (site_members.fetch_members)."}


def public_orgs(orgs):
    """Unbeanspruchte Firmen (Paar aus einer Entitaet, noch ohne Inhaber, orgs.unclaimed=1) bekommen KEINE eigene Seite: die Entitaetsseite
    ist die einzige oeffentliche Seite (kein Duplikat). Der Export liefert sie schon nicht mehr aus (claimed=false); der Filter sichert aeltere
    Zwischenspeicher und Sonderfaelle ab. Erst mit Inhaber (claimed) entsteht /community/c/<handle>/ mit sameAs auf die Entitaetsseite."""
    return [o for o in orgs or [] if o.get("claimed", True) is not False]


def fetch_members(api):
    import sys, time, site_fetch as SF
    j, url = None, f"{api}/api/profiles/export"
    for n in range(3):   # der Export liest alle Profile nacheinander aus D1: kann dauern
        j = _fetch_export(url)
        if j and j.get("people") is not None:
            break
        print(f"WARNUNG: Profil-Export Versuch {n + 1}/3 fehlgeschlagen", file=sys.stderr); time.sleep(5 * (n + 1))
    live = SF.states().get(url) == "frisch"
    # Frisch abgerufen, ohne Fehler und wirklich leer (kein oeffentliches Profil mehr): keine Profilseiten - sonst blieben Seiten und Teilen-Karten
    # (Foto, Name) entfernter Profile stehen. Ein leerer Export mit Fehlern (failed) gilt als ausgefallen.
    empty = live and bool(j) and j.get("people") == [] and not j.get("failed")
    if live and j and (j.get("people") or empty):
        j = strip_private_items(j); state = "frisch"
        try:
            CACHE.write_text(json.dumps(repo_copy(j), ensure_ascii=False), encoding="utf-8")
        except Exception:
            pass
    else:
        # Kein frischer Export (ausgefallen, leer mit Fehlern oder nur eine alte Fassung aus data/cache): keine Profilseiten aus alten Daten (Runde 7).
        # Abbruch des Baus statt eines Baus ohne Profilseiten: so laeuft weder der Upload noch der Deploy, die zuletzt veroeffentlichten Profilseiten
        # bleiben bis zum naechsten erfolgreichen Bau stehen, und r2_site_sync/r2_og_upload markieren sie nicht massenhaft als entfernt.
        _mark("fehlt", 0)
        if __import__("os").environ.get("SITE_OFFLINE") == "1":
            print("WARNUNG (SITE_OFFLINE=1): Profil-Export nicht frisch abrufbar - lokaler Bau ohne Profilseiten", file=sys.stderr)
            return [], []
        print("FEHLER: Profil-Export nicht frisch abrufbar - Bau abgebrochen (keine Profilseiten aus alten Daten, kein Deploy). Lokal: SITE_OFFLINE=1 setzen.", file=sys.stderr)
        sys.exit(1)
    _mark(state, len(j.get("people") or []))
    print(f"Profile: {len(j.get('people', []))} Personen, {len(j.get('orgs', []))} Firmen", file=sys.stderr)
    # Zusammengefuehrte Entitaeten (data/guest_merge.json, z. B. azure-ai-foundry -> microsoft-foundry): D1 behaelt die alte id. Einmal hier auf das
    # Ziel umschreiben, damit Profilseite (Liste, knowsAbout, Seitenleiste), Expertenlisten der Entitaet, Karten und Autorenkasten dieselbe Entitaet nennen.
    return [LRN.resolve_profile(p) for p in j.get("people", [])], [LRN.resolve_profile(o) for o in public_orgs(j.get("orgs", []))]


def experts_index(people, orgs):
    ix = {}
    for kind, lst in (("u", people), ("o", orgs)):
        for x in lst:
            for ex in x.get("expertise", []):
                ix.setdefault(ex["e"], []).append({"kind": kind, "handle": x["handle"], "name": x["name"], "headline": x.get("headline") or x.get("tagline") or "", "verified": ex.get("verified") or ex.get("via") in ("session", "cert"), "via": ex.get("via", ""), "level": ex.get("level", 2), "endorsed": ex.get("endorsed", 0)})
    for k in ix:
        ix[k].sort(key=lambda a: (-int(bool(a["verified"])), -a["endorsed"], -a["level"], a["name"].lower()))
    return ix


# Mitglieder- und Firmenlisten zeigen nur Eintraege mit eigener Seite (kein Nachladen aus /api/profiles/export): ein neues oder gerade oeffentlich
# geschaltetes Profil erscheint mit dem naechsten Seitenbau, vorher fuehrte der Link auf die noch fehlende Seite ins 404 (Wunsch Mirko, 11.11.2026).


def purl(BASE, lang, kind, h):
    return f"{BASE}{pfx(lang)}/community/{kind}/{h}/"


REL = {"colleague": ("Colleague", "Kollege/Kollegin"), "manager": ("Manager", "Führungskraft"), "report": ("Direct report", "Mitarbeiter:in"), "client": ("Client", "Kunde/Kundin"), "trainer": ("Trainer", "Trainer:in"),
       "student": ("Student / participant", "Teilnehmer:in / Schüler:in"), "cospeaker": ("Co-speaker / event", "Co-Speaker / Event"), "podcast": ("Podcast guest or host", "Podcast-Gast oder -Host"),
       "community": ("Community", "Community"), "mentor": ("Mentor / mentee", "Mentor:in / Mentee"), "other": ("Other", "Sonstiges")}
RS = {"en": dict(recs="Recommendations", relof="{n} · {rel}", write="Write a recommendation"), "de": dict(recs="Empfehlungen", relof="{n} · {rel}", write="Empfehlung schreiben")}
import os as _os
_API = _os.environ.get("COMMUNITY_API") or "https://api-dub.m365.fm"


def img_url(kind, x):
    return f"{_API}/api/img/{kind}/{x['handle']}.jpg?v={x['img']}" if x.get("img") else ""


def img_tag(kind, x, alt):
    u = img_url(kind, x)
    if not u:
        return ""
    role = ROLE.role_of(x) if kind == "u" else ""
    if role:   # Editor/Moderator: Ring und Symbol um das Bild (site_roles), Float sitzt am Umschlag
        im = f'<img src="{esc(u)}" alt="{esc(alt)}" width="112" height="112" loading="lazy" style="border-radius:50%;object-fit:cover">'
        return f'<span style="float:inline-end;margin-inline-start:1em">{ROLE.avatar(im, role)}</span>'
    return f'<img src="{esc(u)}" alt="{esc(alt)}" width="112" height="112" loading="lazy" style="float:inline-end;border-radius:{"50%" if kind == "u" else "12px"};object-fit:cover;margin-inline-start:1em">'


CLAIMED = {}   # profil-handle -> entity id
AUTHOR_ENT = {"mirko-p": "mirko-peters"}   # Profil-Handle -> Entitaet derselben Person (auch ohne Claim): Blog-Autor und Entitaet sind eine Identitaet


def person_entity(handle):
    return CLAIMED.get(handle) or AUTHOR_ENT.get(handle)


def load_claims(claims, ents):
    """Bestaetigte Claims (Export) -> CLAIMED, nur Personen-Entitaeten: Wer eine Firma uebernommen hat (z. B. mirko-p -> ifakt),
    ist nicht diese Firma; sonst stuende die Firma als Autor (BlogPosting.author) und als Person im Team der Firma."""
    CLAIMED.update({c["handle"]: c["eid"] for c in claims or [] if c.get("handle") and (ents.get(c.get("eid")) or {}).get("type") == "person"})


def _https(u):
    return u if isinstance(u, str) and u.startswith("https://") else ""


def _day(ts):
    """Datum eines Beitrags oder Feed-Eintrags; unbrauchbare Werte (z. B. Millisekunden) brechen den Seitenbau nicht ab (site_feed.iso)."""
    import site_feed
    return site_feed.iso(ts)


def own_blog(BASE, url):
    """Handle, wenn die Kanal-URL der eigene Blog eines Mitglieds auf dieser Website ist (/community/u/<handle>/blog/), sonst ''."""
    m = re.fullmatch(re.escape(BASE) + r"/community/u/([^/]+)/blog/", url or "")
    return m.group(1) if m else ""


def shown_channels(BASE, x):
    """Kanaele fuer Profilseite und sameAs. Der Kanal "eigener Blog" entsteht im Worker auch fuer Kurzposts aus dem MVP-Tracker
    (contrib_sources.js); die Seite /community/u/<handle>/blog/ gibt es aber nur mit Blogbeitraegen in der Standardsprache (site_blog.py).
    Ohne sie waere der Link tot - dann wird der Kanal nicht gezeigt. Den Blog verlinkt die Profilseite ohnehin selbst (BLOGS)."""
    return [c for c in x.get("channels", []) if not own_blog(BASE, c.get("url")) or "en" in BLOGS.get(own_blog(BASE, c["url"]), ())]


def mvp_contrib_html(p, s):
    """MVP-Tracker (#231): oeffentliche Beitraege des Profils. Der Worker liefert nur public=1 und bestaetigte Eintraege (profiles.js)."""
    items = p.get("mvp_contributions") or []
    if not items:
        return ""
    li = []
    for c in items:
        day = _day(c.get("published") or 0)
        title = esc(c.get("title") or "")
        link = f'<a href="{esc(_https(c.get("url")))}" rel="nofollow ugc noopener">{title}</a>' if _https(c.get("url")) else title
        li.append(f'<li>{link} <span class="mut">· {esc(c.get("category") or s["mvp_other"])} · <time datetime="{day}">{day}</time></span></li>')
    return f'<h2 id="contributions">{esc(s["mvp_contrib"])}</h2><ul class="pf-mvp">{"".join(li)}</ul>'


def mvp_contrib_ld(BASE, p):
    """Schema.org CreativeWork je oeffentlichem Beitrag, author -> @id der Person (wie person_ld)."""
    pid = f"{purl(BASE, 'en', 'u', p['handle'])}#person"
    out = []
    for c in p.get("mvp_contributions") or []:
        url = _https(c.get("url"))
        node = {"@context": "https://schema.org", "@type": "CreativeWork", "@id": url or f"{pid}-contribution-{c.get('id', '')}", "name": c.get("title") or "",
                "datePublished": _day(c.get("published") or 0), "author": {"@id": pid}}
        if url:
            node["url"] = url
        if c.get("category"):
            node["genre"] = c["category"]
        if c.get("topics"):
            node["keywords"] = ", ".join(c["topics"])
        out.append(node)
    return out


def kind_ids(x, kind):
    """Auswahl eines Profils (Branchen: industries, Job: job_eid) als Liste vorhandener Entitaeten des Typs (nur live veroeffentlichte stehen im Export)."""
    ids = x.get("industries") if kind == "industry" else ([x["job_eid"]] if x.get("job_eid") else [])
    return [i for i in dict.fromkeys(ids or []) if (ENTS.get(i) or {}).get("type") == kind]


def kind_links(BASE, lang, ids):
    return ", ".join(EN.list_link(eurl(BASE, lang, i), ENTS[i], lang, skip_type=True) for i in ids)   # Paket 6: Zusatz nur, wenn er mehr sagt als "Branche"/"Rolle"


def person_ld(BASE, p, orgs_by_handle):
    pid = f"{purl(BASE, 'en', 'u', p['handle'])}#person"
    n = {"@type": "Person", "@id": pid, "name": p["name"], "url": purl(BASE, "en", "u", p["handle"]), "mainEntityOfPage": {"@id": purl(BASE, "en", "u", p["handle"]) + "#profile"}}
    if img_url("u", p):
        n["image"] = img_url("u", p)
    if p.get("recs") and False:   # T4: Person kennt kein review (Google lehnt Rezensions-Snippets auf Personen ab); Empfehlungen bleiben sichtbarer Text
        n["review"] = [{"@type": "Review", "reviewBody": r["body"][:600], "author": {"@type": "Person", "name": r["by"]["name"], **({"url": purl(BASE, "en", "u", r["by"]["handle"])} if r["by"].get("handle") else {})}, "datePublished": datetime.fromtimestamp(r["created"], timezone.utc).strftime("%Y-%m-%d")} for r in p["recs"][:10]]
    if p.get("headline"):
        n["description"] = p["headline"]
    if p.get("about"):
        n["disambiguatingDescription"] = p["about"][:300]
    _job = kind_ids(p, "job")
    if _job:   # Job/Rolle als Entitaet (Occupation) und Titel als Text
        n["hasOccupation"] = {"@id": eid_of(BASE, _job[0])}
    if p.get("job"):
        n["jobTitle"] = p["job"]
    elif any(x.get("verified") and x["p"] == "mvp" for x in p.get("programs", [])):
        n["jobTitle"] = PROG_FULL["mvp"]
    _city = ((p.get("contact") or {}).get("city") or "").strip()   # nur, wenn das Mitglied die Stadt fuer alle freigegeben hat (vis_city=all)
    if p.get("country") or _city:
        n["address"] = {"@type": "PostalAddress", **({"addressLocality": _city} if _city else {}), **({"addressCountry": p["country"]} if p.get("country") else {})}
    org = p.get("org")
    if org and org["handle"] in orgs_by_handle:
        n["worksFor"] = {"@id": f"{purl(BASE, 'en', 'c', org['handle'])}#org"}
    elif p.get("company_eid") in ENTS:
        n["worksFor"] = {"@id": eid_of(BASE, p["company_eid"])}
    elif p.get("company"):
        n["worksFor"] = {"@type": "Organization", "name": p["company"]}
    n["knowsAbout"] = [{"@id": eid_of(BASE, e["e"])} for e in p.get("expertise", []) if e["e"] in ENTS] + [{"@id": eid_of(BASE, i)} for i in kind_ids(p, "industry")]
    creds = []
    for c in sorted(p.get("certs", []), key=lambda c: -c.get("endorsed", 0)):
        if c["e"] in ENTS and c.get("verified"):
            cr = {"@type": "EducationalOccupationalCredential", "name": ENTS[c["e"]]["name"], "credentialCategory": "certification", "about": {"@id": eid_of(BASE, c["e"])}, "recognizedBy": {"@id": eid_of(BASE, "microsoft")}}
            if c.get("url"):
                cr["url"] = c["url"]
            creds.append(cr)
    for x in p.get("programs", []):   # Programm-Titel (MVP, MCT, RD ...) wie Zertifikate als Credential auszeichnen
        if x.get("verified") and x["p"] in ("mvp", "mct", "rd", "msa"):
            cr = {"@type": "EducationalOccupationalCredential", "name": PROG_FULL[x["p"]], "credentialCategory": "award" if x["p"] in ("mvp", "rd", "msa") else "certification", "recognizedBy": {"@id": eid_of(BASE, "microsoft")}}
            if x.get("year"):
                cr["validFrom"] = str(x["year"])
            if x.get("url"):
                cr["url"] = x["url"]
            creds.insert(0, cr)
    if creds:
        n["hasCredential"] = creds
    aw = [PROG_FULL[x["p"]] for x in p.get("programs", []) if x.get("verified") and x["p"] in ("mvp", "mct", "rd", "msa")]
    if aw:
        n["award"] = aw
    mem = [{"@type": "OrganizationRole", "memberOf": {"@id": eid_of(BASE, "microsoft")}, "roleName": PROG_FULL.get(x["p"], PROG[x["p"]][0])} for x in p.get("programs", []) if x.get("verified")]
    if mem:
        n["memberOf"] = mem
    if ROLE.role_of(p):   # Rolle bei M365.FM (Editor/Moderator) zusaetzlich, ohne Programme oder hasOccupation zu ueberschreiben
        ROLE.add_to_person_ld(BASE, n, ROLE.role_of(p))
    same = [c["url"] for c in shown_channels(BASE, p)] + [x["url"] for x in p.get("programs", []) if x.get("verified") and x.get("url")]
    if person_entity(p["handle"]):   # dieselbe Person in der Entitaetsdatenbank: Seite und Knoten (eine Identitaet, Profil haengt daran)
        same += [eurl(BASE, "en", person_entity(p["handle"])), f"{BASE}/entity/{person_entity(p['handle'])}/#entity"]
    if same:
        n["sameAs"] = list(dict.fromkeys(same))
    cnt = (p.get("counts") or {}); tot = cnt.get("wiki", 0) + cnt.get("entity", 0)
    if tot:
        n["agentInteractionStatistic"] = {"@type": "InteractionCounter", "interactionType": "https://schema.org/WriteAction", "userInteractionCount": tot}
    return n


def org_ld(BASE, o, people_by_handle, lang="en"):
    n = {"@type": "Organization", "@id": f"{purl(BASE, 'en', 'c', o['handle'])}#org", "name": o["name"], "url": o.get("website") or purl(BASE, "en", "c", o["handle"]), "mainEntityOfPage": {"@id": purl(BASE, "en", "c", o["handle"]) + "#profile"}}
    if img_url("o", o):
        n["logo"] = n["image"] = img_url("o", o)
    if o.get("tagline"):
        n["slogan"] = o["tagline"]
    if o.get("about"):
        n["description"] = o["about"][:500]
    if o.get("country"):
        n["address"] = {"@type": "PostalAddress", "addressCountry": o["country"]}
    sz = SIZE_N.get(o.get("size") or "")
    if sz:
        n["numberOfEmployees"] = {"@type": "QuantitativeValue", "minValue": sz[0], **({"maxValue": sz[1]} if sz[1] else {})}
    n["knowsAbout"] = [{"@id": eid_of(BASE, e["e"])} for e in o.get("expertise", []) if e["e"] in ENTS] + [{"@id": eid_of(BASE, i)} for i in kind_ids(o, "industry")]
    emp = [{"@id": f"{purl(BASE, 'en', 'u', m['handle'])}#person"} for m in o.get("members", []) if m["handle"] in people_by_handle]
    if emp:
        n["employee"] = emp
    if any(x["p"] == "partner" and x.get("verified") for x in o.get("programs", [])):
        n["memberOf"] = {"@type": "OrganizationRole", "memberOf": {"@id": eid_of(BASE, "microsoft")}, "roleName": "Microsoft Partner"}
    same = [c["url"] for c in o.get("channels", [])]
    if o.get("eid") and o["eid"] in ENTS:
        same.append(eurl(BASE, "en", o["eid"]))
    if same:
        n["sameAs"] = same
    PROVIDERS.public_ld(n, o, lang)
    return n


def build(g, people, orgs, extra=None):
    BASE, write, page, header, footer, footer_en, LANGS = g["BASE"], g["write"], g["page"], g["header"], g["footer"], g["footer_en"], g["LANGS"]
    sitemap, TODAY = g["sitemap"], g["TODAY"]; api = g.get("api", "https://api-dub.m365.fm")
    shell = lambda lang, b: f'{header(lang, "")}<main class="wrap" style="max-width:56em">{b}</main>{footer(lang) if lang in LANGS else footer_en()}'
    orgs = public_orgs(orgs)
    pb = {p["handle"]: p for p in people}; ob = {o["handle"]: o for o in orgs}
    css = ('<style>.mb-card{list-style:none;padding:.7em 0;border-bottom:1px solid var(--bd)}.mb-list{padding:0}.mb-tag{display:inline-block;border:1px solid var(--bd);border-radius:2em;padding:.1em .7em;margin:.15em .3em .15em 0;font-size:.88rem;background:var(--card)}'
           '.mb-tag.ok{border-color:var(--ac)}.mb-f{font:inherit;cursor:pointer;border:1px solid var(--bd);border-radius:2em;padding:.35em .9em;margin:.2em .3em .2em 0;background:var(--card);color:var(--fg);min-height:2.5rem}.mb-f[aria-pressed=true]{background:var(--ac);color:var(--onac);border-color:var(--ac)}'
           '.pf-lvl{font-weight:600}.pf-lvl4,.pf-lvl5,.pf-lvl6{color:var(--ac)}.pf-lvl5,.pf-lvl6{text-decoration:underline dotted}.pf-levels{font-size:.85rem;margin-top:.4em}.mb-card[hidden]{display:none}.mb-facts{border-collapse:collapse}.mb-facts th{text-align:start;padding:.3em .8em .3em 0;vertical-align:top}.pf-item{display:flex;gap:.8em;align-items:flex-start;padding:.5em 0;border-bottom:1px solid var(--bd);list-style:none}.pf-item .vt{font:inherit;min-width:3.2rem;min-height:2.5rem;border:1px solid var(--bd);border-radius:.5em;background:var(--card);color:var(--fg);cursor:pointer}.pf-item .vt[aria-pressed=true]{background:var(--ac);color:var(--onac);border-color:var(--ac)}.pf-list{padding:0}</style>')
    live_js = f'<script>window.M365P={{api:"{api}",base:"{BASE}"}}</script><script defer src="{BASE}/assets/pfpub.js"></script>'
    topic_js = f'<script>window.M365TopicConfig={{api:{json.dumps(api)},lang:document.documentElement.lang.slice(0,2)}}</script><script defer src="{BASE}/assets/topic-follow.js"></script>'

    def partner_block(lang, lst):
        """Partner/Sponsoren (data/sponsorships.json, laufend inkl. 182 Tage Karenzzeit) oben im Firmenverzeichnis, als Anzeige gekennzeichnet; Link zur Firmen-Entitaet (mit Lead-Formular)
        und, wenn es eine passende Community-Firma gibt (gleiche Website), zu deren Profil."""
        import site_sponsorships as SPM
        sp = SPM.active_sponsor_orgs(SPM._state()["today"], ENTS)
        if not sp: return ""
        host = lambda u: re.sub(r"^https?://(www\.)?", "", str(u or "").lower()).split("/")[0]
        def items_of(orgs):
            items = ""
            for o in orgs:
                e = ENTS.get(o["id"]) or {}
                c = next((x for x in lst if (host(x.get("website")) and host(x.get("website")) == host(e.get("web"))) or x["name"].strip().lower() == o["name"].strip().lower()), None)
                tag = (e.get("desc") or {}).get(lang) or (e.get("desc") or {}).get("en") or ""
                items += (f'<li class="mb-card"><a href="{eurl(BASE, lang, o["id"])}"><b>{esc(o["name"])}</b></a> <span class="mb-tag">{esc(SPM.badge(lang, [o["rec"]]))}</span>'
                          f'<br><span class="mut">{esc(tag[:160])}</span>' + (f' <a href="{purl(BASE, lang, "c", c["handle"])}">{esc(s["company"])}</a>' if c else "") + "</li>")
            return items
        # Mirko 17.11.2026 (#509): neutrale Partner (label "partner", z. B. Nerdio) sind keine Werbung: eigener Block "Partner" ohne "Anzeige"/"Sponsoren"
        # (data-spm="partner", check_schema verlangt dafuer kein sponsor im JSON-LD); bezahlte Eintraege wie bisher unter "Partner und Sponsoren · Anzeige"
        paid = [o for o in sp if o["rec"].get("label") not in SPM.NEUTRAL_LABELS]
        neutral = [o for o in sp if o["rec"].get("label") in SPM.NEUTRAL_LABELS]
        out = ""
        if paid:
            out += (f'<section class="mb-partners" role="note" data-spm="partners" style="{SPM.NOTE_STYLE}"><h2 style="margin:.1em 0">{esc(T(lang, "Partners and sponsors", "Partner und Sponsoren"))} '
                    f'<small class="mut">· {esc(T(lang, "Advertisement", "Anzeige"))}</small></h2><ul class="mb-list">{items_of(paid)}</ul></section>')
        if neutral:
            out += (f'<section class="mb-partners" role="note" data-spm="partner" style="{SPM.NOTE_STYLE}"><h2 style="margin:.1em 0">{esc(T(lang, "Partners", "Partner"))}</h2>'
                    f'<ul class="mb-list">{items_of(neutral)}</ul></section>')
        return out

    def rec_html(p, lang, li, pb):
        if not p.get("recs"):
            return ""
        items = "".join('<li class="mb-card"><span class="mut">' + (f'<a href="{purl(BASE, lang, "u", r["by"]["handle"])}">{esc(r["by"]["name"])}</a>' if r["by"].get("handle") in pb else esc(r["by"]["name"])) + " · " + esc(REL.get(r["relation"], REL["other"])[li])
                        + "</span><br><span style=\"white-space:pre-line\">" + esc(r["body"]) + "</span></li>" for r in p["recs"])
        return f'<h2>{esc(RS[lang]["recs"])}</h2>{LC.intro(lang, "prof.recs", s=p.get("name", ""))}<ul class="mb-list">{items}</ul>'

    def tags_of_p(x, li, s):
        return "".join(f'<span class="mb-tag{" ok" if p.get("verified") else ""}">{esc(PROG[p["p"]][li])}{" ✔" if p.get("verified") else ""}</span>' for p in x.get("programs", []))

    def exp_ul(x, lang, li, s, mine=None):
        """Themen mit Stufe (1-6, vom System gesetzt), Punkten, Belegen und Bestaetigungen; Firmen: Selbstangabe wie bisher."""
        out = []; lk = "de" if lang == "de" else "en"
        for e in x.get("expertise", []):
            if e["e"] not in ENTS:
                continue
            en = ENTS[e["e"]]; note = []
            ev = e.get("ev") or {}
            if x.get("type") == "o":
                note.append(s["verified"] if e.get("verified") else s["selfdecl"])
            else:
                if "score" in e:   # aeltere Exporte (vor Paket 22) kennen die Punkte noch nicht
                    note.append(s["points"].format(n=f"{e.get('score') or 0:g}"))
                if ev:
                    note.append(s["evidence"].format(e=", ".join(f"{n} {EVK[lk].get(k, k)}" for k, n in ev.items() if n)))
                if e.get("verified"):
                    note.append(s["verified"])
                if e.get("endorsed"):
                    note.append(s["endorsed"].format(n=e["endorsed"]))
            out.append(f'<li>{EN.list_link(eurl(BASE, lang, e["e"]), en, lang)} <span class="mut">· <b class="pf-lvl pf-lvl{int(e.get("level") or 1)}">{esc(LV.get(e.get("level") or 1, LV[1])[li])}</b> · {esc(" · ".join(note))}</span>'
                       f'<span class="pf-endorse" data-h="{esc(x["handle"])}" data-e="{esc(e.get("e0") or e["e"])}"></span></li>')
        legend = f'<p class="mut pf-levels">{esc(s["levels"])}</p>' if out and x.get("type") != "o" else ""
        return "<ul>" + "".join(out) + "</ul>" + legend if out else ""

    def items_ul(x):
        import site_feed
        its = site_feed.public_items(x.get("items", []))   # GitHub-Aktivitaet nie auf Profil-/Firmenseiten (auch bei aelterem Export-Zwischenspeicher)
        if not its:
            return ""
        return '<ul class="pf-list">' + "".join(f'<li class="pf-item" data-id="{i["id"]}"><button type="button" class="vt" aria-pressed="false" aria-label="Upvote"><span aria-hidden="true">▲</span> <span class="n">{i["votes"]}</span></button>'
                                                f'<div><a href="{esc(i["url"])}" rel="nofollow ugc noopener" target="_blank">{esc(i["title"])}</a><br><span class="mut">{esc(KIND.get(i["kind"], i["kind"]))} · {_day(i["published"])}</span></div></li>' for i in its) + "</ul>"

    def fol(n, lang):
        n = int(n or 0)
        if n <= 0: return ""
        t = f"{n/1e6:.1f}M" if n >= 1e6 else (f"{n/1e3:.1f}K" if n >= 1e4 else f"{n:,}".replace(",", "." if lang == "de" else ","))
        return f' · {t.replace(".0K", "K").replace(".0M", "M")} {"Follower" if lang == "de" else "followers"}'

    MS_A = {"modern_work": ("Modern Work", "Modern Work"), "business_apps": ("Business Applications", "Business Applications"), "data_ai": ("Data & AI", "Data & AI"), "infrastructure": ("Infrastructure", "Infrastructure"), "digital_app": ("Digital & App Innovation", "Digital & App Innovation"), "security": ("Security", "Security"), "csp": ("Cloud Solution Provider (CSP)", "Cloud Solution Provider (CSP)"), "msp": ("Managed Service Provider", "Managed Service Provider"), "isv": ("Software Vendor (ISV)", "Softwarehersteller (ISV)"), "inner_circle": ("Inner Circle", "Inner Circle"), "other": ("Other", "Sonstiges")}
    MS_L = {"solutions_partner": ("Solutions Partner", "Solutions Partner"), "specialization": ("Specialization", "Spezialisierung"), "advanced_specialization": ("Advanced specialization", "Advanced Specialization"), "inner_circle": ("Inner Circle member", "Inner-Circle-Mitglied"), "poty_finalist": ("Partner of the Year finalist", "Partner-of-the-Year-Finalist"), "poty_winner": ("Partner of the Year winner", "Partner-of-the-Year-Gewinner"), "registered": ("Registered partner", "Registrierter Partner"), "other": ("Other", "Sonstiges")}
    def chan_ul(x, lang="en"):
        # Linktexte F1: Linktext = eigener Name des Kanals (site_linktext.channel_links, eindeutig je Ziel); die Art und die Adresse stehen grau daneben
        chans = LT.channel_links(shown_channels(BASE, x), lang, x.get("name"))
        _u = lambda c: c["url"].replace("https://", "").rstrip("/")[:60]
        return '<ul>' + "".join(f'<li><a href="{esc(c["url"])}" rel="me nofollow ugc noopener" target="_blank"{LT.a_attr(ar)}>{esc(t)}</a> <span class="mut">{esc(KIND.get(c["kind"], c["kind"]))}{(" · " + esc(_u(c))) if _u(c).removeprefix("www.").casefold() not in t.casefold() else ""}{fol(c.get("followers"), lang)}</span></li>' for c, t, ar in chans) + "</ul>" if chans else ""

    for lang in COMM_LANGS:
        s = S[lang]; li = 1 if lang == "de" else 0; noidx = lang != "en"
        croot = f"{BASE}{pfx(lang)}/community/"
        # ---- Personen-Seiten ----
        for p in people:
            _tr = (p.get("i18n") or {}).get(lang) or {}   # Profiltexte in der Sprache der Seite, sonst Original
            _pnoidx = noidx and not IR.long_enough(_tr.get("about"))   # 13.11.2026: Profiltext in DIESER Sprache (uebersetzt, kein Rueckfall aufs Original) ab 2500 Zeichen: index
            if _tr.get("headline") or _tr.get("about"):
                p = {**p, "headline": _tr.get("headline") or p.get("headline"), "about": _tr.get("about") or p.get("about")}
            u = purl(BASE, lang, "u", p["handle"])
            org = p.get("org")
            facts = []
            if p.get("job") or p.get("company") or org:
                comp = f'<a href="{purl(BASE, lang, "c", org["handle"])}">{esc(org["name"])}</a>' if org and org["handle"] in ob else (f'<a href="{eurl(BASE, lang, p["company_eid"])}">{EN.html_name(ENTS[p["company_eid"]], lang)}</a>' if p.get("company_eid") in ENTS else esc(p.get("company", "")))
                _jl = kind_links(BASE, lang, kind_ids(p, "job")) or esc(p.get("job", ""))
                facts.append((s["company"], _jl + (" · " if _jl and comp else "") + comp))
            if kind_ids(p, "industry"):
                facts.append((tlab(lang, "industry"), kind_links(BASE, lang, kind_ids(p, "industry"))))
            if p.get("country"):
                facts.append((s["country"], esc(p["country"])))
            _bl = BLOGS.get(p["handle"])
            if _bl:
                _bll = lang if lang in _bl else ("en" if "en" in _bl else sorted(_bl)[0])
                facts.append(("Blog", f'<a href="{BASE}{pfx(_bll)}/community/u/{p["handle"]}/blog/">Blog</a>'))
            ct = p.get("contact") or {}   # nur Felder, die das Mitglied fuer alle freigegeben hat
            loc = " ".join(x for x in [ct.get("zip", ""), ct.get("city", "")] if x)
            if loc or ct.get("street"):
                facts.append((T(lang, "Location", "Ort"), esc(", ".join(x for x in [ct.get("street", ""), loc] if x))))
            if ct.get("email"):
                facts.append(("E-Mail", f'<a href="mailto:{esc(ct["email"])}">{esc(ct["email"])}</a>'))
            if ct.get("phone"):
                facts.append((T(lang, "Mobile", "Mobil"), esc(ct["phone"])))
            ft = '<table class="mb-facts"><tbody>' + "".join(f'<tr><th scope="row">{esc(a)}</th><td>{b}</td></tr>' for a, b in facts) + "</tbody></table>" if facts else ""
            _cs = sorted([c for c in p.get("certs", []) if c["e"] in ENTS], key=lambda c: (-c.get("endorsed", 0), -int(bool(c.get("verified"))), -(c.get("year") or 0)))
            certs = "<ul>" + "".join(f'<li>{EN.list_link(eurl(BASE, lang, c["e"]), ENTS[c["e"]], lang)}{" (" + str(c["year"]) + ")" if c.get("year") else ""}'
                                     + (' · <a href="' + esc(c["url"]) + '" rel="nofollow ugc noopener">✔ ' + (T(lang, "verified", "geprüft")) + "</a>" if c.get("verified") and c.get("url") else (" · ✔ " + (T(lang, "verified", "geprüft")) if c.get("verified") else ""))
                                     + (f' <span class="mut">· {c["endorsed"]} ' + (T(lang, "confirmations", "Bestätigungen")) + "</span>" if c.get("endorsed") else "")
                                     + f' <span class="pf-certend" data-h="{esc(p["handle"])}" data-e="{esc(c.get("e0") or c["e"])}"></span></li>' for c in _cs) + "</ul>" if _cs else ""
            contrib = "<ul>" + "".join(f'<li>{EN.list_link(eurl(BASE, lang, c["t"]), ENTS[c["t"]], lang)} <span class="mut">· {esc(s["wiki"] if c["k"] == "wiki" else s["entity"])} · {datetime.fromtimestamp(c["c"], timezone.utc).strftime("%Y-%m-%d")}{" – " + esc(c["s"]) if c.get("s") else ""}</span></li>' for c in p.get("contrib", []) if c["t"] in ENTS) + "</ul>" if p.get("contrib") else ""
            b = shell(lang, f'<nav aria-label="breadcrumb"><a href="{croot}members/">{esc(s["members"])}</a></nav>{img_tag("u", p, p["name"])}<h1>{esc(p["name"])}{ROLE.chip(BASE, lang, ROLE.role_of(p), p.get("scope"))}</h1><button type="button" class="btn" data-topic-follow data-topic-kind="creator" data-topic-id="{esc(p["handle"])}" data-topic-label="{esc(T(lang, "Follow", "Folgen"))}">🔔 {T(lang, "Follow", "Folgen")}</button><p style="font-size:1.1em">{esc(p.get("headline", ""))}</p><p>{tags_of_p(p, li, s)}</p>{ft}'
                          + (f'<h2>{esc(s["about"])}</h2><p style="white-space:pre-line">{esc(p["about"])}</p>' if p.get("about") else "")
                          + (f'<h2>{esc(s["expertise"])}</h2>{LC.intro(lang, "prof.expertise", s=p["name"])}{exp_ul(p, lang, li, s)}' if p.get("expertise") else "") + (f'<h2>{esc(s["certs"])}</h2>{LC.intro(lang, "prof.certs", s=p["name"])}{certs}' if certs else "")
                          + (f'<h2>{esc(s["latest"])}</h2>{LC.intro(lang, "prof.posts", s=p["name"])}{items_ul(p)}' if items_ul(p) else "") + (f'<h2>{esc(s["channels"])}</h2>{LC.intro(lang, "prof.channels", s=p["name"])}{chan_ul(p, lang)}' if chan_ul(p, lang) else "")
                          + rec_html(p, lang, li, pb) + (f'<h2>{esc(s["contrib"])}</h2>{LC.intro(lang, "prof.contrib", s=p["name"])}{contrib}' if contrib else "") + mvp_contrib_html(p, s) + ((extra or {}).get(lang, {}).get("u", {}).get(p["handle"], "")) + live_js + topic_js + css)
            node = person_ld(BASE, p, ob)
            ld = [{"@context": "https://schema.org", "@type": "ProfilePage", "@id": purl(BASE, "en", "u", p["handle"]) + "#profile", "url": u, "name": p["name"], "inLanguage": lang, "dateModified": TODAY, "mainEntity": node}]
            ld.extend(mvp_contrib_ld(BASE, p))
            ld.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "M365.FM", "item": f"{BASE}/"}, {"@type": "ListItem", "position": 2, "name": s["members"], "item": f"{BASE}{pfx(lang)}/community/members/"}, {"@type": "ListItem", "position": 3, "name": p["name"], "item": u}]})   # T4
            write(f"{pfx2(lang)}community/u/{p['handle']}/index.html", page(lang, *(PM.profile_meta(lang, p, s["members"], _topic_name) or (f'{p["name"]} – {p.get("headline") or s["members"]} | M365.FM', (p.get("headline") or p.get("about") or "")[:155])), u, b, None, ld, og_type="profile", extra_head=LCSS, noindex=_pnoidx, side=(g["side"](lang, (p.get("headline") or "") + " " + (p.get("about") or "")[:1500], ids=[x["e"] for x in p.get("expertise", []) + p.get("certs", [])], exclude=(), key=f"u:{p['handle']}") if g.get("side") else "")))
            if not _pnoidx:
                sitemap.append((u, TODAY, None))
        # ---- Firmen-Seiten ----
        for o in orgs:
            u = purl(BASE, lang, "c", o["handle"])
            mem = "<ul>" + "".join(f'<li><a href="{purl(BASE, lang, "u", m["handle"])}">{esc(m["name"])}</a>{ROLE.chip_for(BASE, lang, m["handle"])}<span class="mut"> · {esc(m.get("headline", "")[:80])}</span></li>' for m in o.get("members", []) if m["handle"] in pb) + "</ul>" if o.get("members") else ""
            facts = [(s["size"], esc(o["size"]))] if o.get("size") else []
            if o.get("country"):
                facts.append((s["country"], esc(o["country"])))
            if kind_ids(o, "industry"):
                facts.append((tlab(lang, "industry"), kind_links(BASE, lang, kind_ids(o, "industry"))))
            if o.get("website"):
                facts.append((s["site"], f'<a href="{esc(o["website"])}" rel="nofollow ugc noopener" target="_blank">{esc(o["website"].replace("https://", "").rstrip("/"))}</a>'))
            if o.get("ms"):
                facts.append(("Microsoft", "<br>".join(f'{esc(MS_A.get(m["area"], (m["area"],)*2)[li])}: {esc(MS_L.get(m["level"], (m["level"],)*2)[li])}{(" (" + esc(m["since"]) + ")") if m.get("since") else ""}' for m in o["ms"])))
            ft = '<table class="mb-facts"><tbody>' + "".join(f'<tr><th scope="row">{esc(a)}</th><td>{b_}</td></tr>' for a, b_ in facts) + "</tbody></table>" if facts else ""
            b = shell(lang, f'<nav aria-label="breadcrumb"><a href="{croot}companies/">{esc(s["companies"])}</a></nav>{img_tag("o", o, T(lang, "Logo of {n}", "Logo von {n}").replace("{n}", o["name"]))}<h1>{esc(o["name"])}</h1><button type="button" class="btn" data-topic-follow data-topic-kind="creator" data-topic-id="{esc(o["handle"])}" data-topic-label="{esc(T(lang, "Follow", "Folgen"))}">🔔 {T(lang, "Follow", "Folgen")}</button><p style="font-size:1.1em">{esc(o.get("tagline", ""))}</p><p>{tags_of_p(o, li, s)}</p>{ft}'
                          + (f'<h2>{esc(s["about"])}</h2><p style="white-space:pre-line">{esc(o["about"])}</p>' if o.get("about") else "")
                          + PROVIDERS.public_html(o, lang) + f'<p>{PROVIDERS.link(BASE, lang, o["handle"])}</p>'
                          + (f'<h2>{esc(s["expertise"])}</h2>{LC.intro(lang, "org.expertise", s=o["name"])}{exp_ul(o, lang, li, s)}' if o.get("expertise") else "") + (f'<h2>{esc(s["team"])}</h2>{LC.intro(lang, "org.team", s=o["name"])}{mem}' if mem else "")
                          + (f'<h2>{esc(s["latest"])}</h2>{LC.intro(lang, "prof.posts", s=o["name"])}{items_ul(o)}' if items_ul(o) else "") + (f'<h2>{esc(s["channels"])}</h2>{LC.intro(lang, "prof.channels", s=o["name"])}{chan_ul(o, lang)}' if chan_ul(o, lang) else "") + ((extra or {}).get(lang, {}).get("c", {}).get(o["handle"], "")) + live_js + topic_js + css)
            ld = [{"@context": "https://schema.org", "@type": "ProfilePage", "@id": purl(BASE, "en", "c", o["handle"]) + "#profile", "url": u, "name": o["name"], "inLanguage": lang, "dateModified": TODAY, "mainEntity": org_ld(BASE, o, pb, lang)}]
            write(f"{pfx2(lang)}community/c/{o['handle']}/index.html", page(lang, *(PM.company_meta(lang, o, _topic_name) or (f'{o["name"]} – {o.get("tagline") or s["companies"]} | M365.FM', (o.get("tagline") or o.get("about") or "")[:155])), u, b, None, ld, og_type="profile", extra_head=LCSS, noindex=noidx, side=(g["side"](lang, (o.get("tagline") or "") + " " + (o.get("about") or "")[:1500], ids=[x["e"] for x in o.get("expertise", [])], key=f"c:{o['handle']}") if g.get("side") else "")))
            if not noidx:
                sitemap.append((u, TODAY, None))
        # ---- Verzeichnisse ----
        for kind, lst, title, intro in (("members", people, s["members"], s["mintro"]), ("companies", orgs, s["companies"], s["cintro"])):
            pk = "u" if kind == "members" else "c"; ru = f"{croot}{kind}/"
            progs = sorted({x["p"] for it in lst for x in it.get("programs", [])})
            fb = f'<button type="button" class="mb-f" data-f="" aria-pressed="true">{esc(s["all"])}</button>' + "".join(f'<button type="button" class="mb-f" data-f="{p_}" aria-pressed="false">{esc(PROG[p_][li])}</button>' for p_ in progs)
            cards = "".join(f'<li class="mb-card" data-p="{" ".join(x["p"] for x in it.get("programs", []))}"><a href="{purl(BASE, lang, pk, it["handle"])}"><b>{esc(it["name"])}</b></a>{ROLE.chip(BASE, lang, ROLE.role_of(it), it.get("scope")) if pk == "u" else ""} <span class="mut">{esc(it.get("headline") or it.get("tagline") or "")}</span><br>{tags_of_p(it, li, s)}'
                            + "".join(f'<span class="mb-tag">{EN.html_name(ENTS[e["e"]], lang)}</span>' for e in it.get("expertise", [])[:5] if e["e"] in ENTS) + "</li>" for it in lst) or f'<li class="mb-card mut">{esc(s["none"])}</li>'
            fjs = '<script>(function(){var b=[].slice.call(document.querySelectorAll(".mb-f")),l=[].slice.call(document.querySelectorAll(".mb-card[data-p]"));b.forEach(function(x){x.addEventListener("click",function(){b.forEach(function(y){y.setAttribute("aria-pressed",y===x?"true":"false")});l.forEach(function(i){i.hidden=!!x.dataset.f&&(" "+i.dataset.p+" ").indexOf(" "+x.dataset.f+" ")<0})})})})()</script>'
            feed = f'<h2>{esc(s["feed"])}</h2><div id="pf-feed" data-top="{esc(s["feedtop"])}" data-new="{esc(s["feed"])}"></div>' if kind == "members" else ""
            if kind == "companies": partners = partner_block(lang, lst)
            else: partners = ""
            _prec = [o["rec"] for o in __import__("site_sponsorships").active_sponsor_orgs(__import__("site_sponsorships")._state()["today"], ENTS)] if partners else []
            join = PROVIDERS.link(BASE, lang, primary=True) if kind == "companies" else f'<a class="btn main" href="{croot}">{esc(s["join"])}</a>'
            b = shell(lang, f'<h1>{esc(title)}</h1><p class="mut">{esc(intro)}</p>{partners}<p>{join}{(" <a class=\"btn\" href=\"" + croot + "blog/\">Blog</a>") if lang in BLOGLANGS else ""}</p><div role="group" aria-label="{esc(s["filter"])}">{fb}</div><ul class="mb-list">{cards}</ul>{feed}{fjs}{live_js}{css}')
            ld = [{"@context": "https://schema.org", "@type": "CollectionPage", "name": title, "url": ru, "description": intro, "mainEntity": {"@type": "ItemList", "numberOfItems": len(lst), "itemListElement":
                   [{"@type": "ListItem", "position": i + 1, "item": {"@id": f"{purl(BASE, 'en', pk, it['handle'])}#{'person' if pk == 'u' else 'org'}"}} for i, it in enumerate(lst)]}}]
            if __import__("site_sponsorships").ld(_prec):   # Partner-Block ist als Anzeige gekennzeichnet (nur bezahlte Eintraege; neutrale Partner ohne sponsor): Sponsor auch im JSON-LD der Seite (check_schema: Kennzeichnung <-> sponsor)
                ld[0]["sponsor"] = __import__("site_sponsorships").ld(_prec)
            write(f"{pfx2(lang)}community/{kind}/index.html", page(lang, *(PM.hub_meta(kind, lang) or (f'{title} – M365.FM', intro)), ru, b, None, ld, og_type="website", extra_head=LCSS, noindex=noidx))
            if not noidx:
                sitemap.append((ru, TODAY, None))


overlay("members.S", S)
overlay("members.RS", RS)
