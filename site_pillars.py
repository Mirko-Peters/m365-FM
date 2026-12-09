"""Pillar-Kompendien und Lernpfad "Manufacturing Excellence" (Englisch und Deutsch).

Quellen: imports/pillars/<en|de>/<slug>.md (Dateien der Redaktion mit Metadaten-Tabelle, Artikel, Autorenbox, Quellen und internen Prüfhinweisen),
Registry und Pfad: data/pillars.json. Veröffentlicht werden nur Metadaten (Title, Description), Artikel, Autorenbox und Quellen. Wettbewerbsanalyse,
Prüfhinweise und Review-Protokoll bleiben in der Datei und erscheinen nie auf der Seite.

Seiten:  /learn/<slug>/ (en) und /de/learn/<slug>/ (de), Pfad /learn/path/<id>/ und /de/learn/path/<id>/.
Vertiefungen: /learn/<leitfaden>/<vertiefung>/ (en, imports/pillars/en/clusters/) und /de/learn/<leitfaden>/<vertiefung>/ (de, imports/pillars/de/clusters/, nur mit slug.de),
hreflang-Paar wie bei den Leitfäden. Die Dateien der Redaktion bleiben unverändert; scrub/_scrub_de/scrub_deep entfernen Redaktionsvermerke beim Bau.
Cluster: Blogbeiträge werden den Pillars per Entitäts-Themen und Slug-Muster zugeordnet (assign); jeder zugeordnete englische oder deutsche Beitrag zeigt
unten einen Kasten "Teil des Lernpfads" mit Link auf Pillar und Pfad (article_box). Verweise in den Dateien werden beim Bauen geprüft: unbekannte
Entitäten, Beiträge und Pillar-Adressen führen zu einer Warnung im Build-Log, der Link wird dann zu Text (nichts bricht den Bau)."""
import difflib
import html as _html
import json
import re
from functools import lru_cache
from pathlib import Path

import site_infographics as IG   # Kopfbild und Infografiken der Leitfäden (nur mit Freigabe data/infographics_live.json)
import site_pillar_videos as PV   # Karte "Passende Videos" (Sticky-Man-Videos je Leitfaden, data/pillar_videos.json)
import site_certimg as CIMG   # Titelbild mit Zertifikat (Lernpfad-Seite)

ROOT = Path(__file__).resolve().parent
DIR = ROOT / "imports" / "pillars"
LANGS = ("en", "de")   # handgepflegte Fassungen (imports/pillars/en, /de)
TR_LANGS = ("fr", "es", "it", "nl", "pt", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko")   # Haiku-Uebersetzungen der englischen Fassung (translate_pillars.py)
UPDATED = "2026-11-20"
AUTHOR = "mirko-p"
# Lernfortschritt (assets/learnprogress.js, worker/src/learnprogress.js): Kasten "Ihr Lernfortschritt" mit Opt-in, Marker data-lpx, data-vid/-pid/-cid.
# False (oder "progress": false am Pfad in data/pillars.json): HTML wie vor dem 26.11.2026 (byte-gleich, tests/test_pillars.py Progress).
PROGRESS = True

UI = {
    "learn": ("Learn", "Lernen"), "path": ("Learning path", "Lernpfad"), "guide": ("Guide", "Leitfaden"), "step": ("Step {n} of {m}", "Schritt {n} von {m}"),
    "min": ("min read", "Min. Lesezeit"), "updated": ("Updated", "Aktualisiert"), "deeper": ("Go deeper: related articles", "Vertiefen: passende Artikel"),
    "prev": ("Previous step", "Vorheriger Schritt"), "next": ("Next step", "Nächster Schritt"), "author": ("About the author", "Über den Autor"),
    "sources": ("Sources", "Quellen"), "unv": ("unverified", "ungeprüft"), "unv_t": ("Not independently verified yet; see the sources.", "Noch nicht unabhängig belegt, siehe Quellen."),
    "start": ("Start the learning path", "Lernpfad starten"), "all": ("All guides in this path", "Alle Leitfäden in diesem Pfad"), "guides": ("Guides", "Leitfäden"),
    "paths": ("Learning paths", "Lernpfade"), "part": ("Part of the learning path", "Teil des Lernpfads"), "read": ("Read the guide", "Zum Leitfaden"),
    "overview": ("View the whole path", "Ganzen Pfad ansehen"), "disc": ("Note: The author works at iFAKT GmbH.", "Offenlegung: Der Autor arbeitet bei der iFAKT GmbH."), "articles": ("articles", "Artikel"), "toc": ("Contents", "Inhalt"),
    "src_lead": ("All online sources were retrieved on November 20, 2026.", "Alle Online-Quellen wurden am 20.11.2026 abgerufen."),
    "other": ("Deutsche Fassung", "English version"), "tbl": ("Table", "Tabelle"),
    # Vertiefungen (en, de) und Leitfäden ohne Fassung der Sprache
    "deep": ("Deep dives", "Vertiefungen"), "deep_lead": ("Focused articles on single methods of this guide.", "Ausführliche Artikel zu einzelnen Methoden dieses Leitfadens."),
    "deep_one": ("Deep dive", "Vertiefung"), "deep_part": ("part of", "Teil von"), "back": ("Back to the guide", "Zurück zum Leitfaden"),
    "deep_more": ("More deep dives in this guide", "Weitere Vertiefungen dieses Leitfadens"), "en_only": ("in English", "auf Englisch"),
    "rel_g": ("Related guides", "Weiterführende Leitfäden"), "rel_lead": ("Separate guides in this learning path cover these methods in depth.", "Eigene Leitfäden dieses Lernpfads behandeln diese Methoden ausführlich."),
    # Abschlusstest und Zertifikat (Kasten auf der Pfadseite, Testseite, assets/learnquiz.js); uebersetzte Sprachen fallen auf Englisch zurueck
    "q_box": ("Final test & certificate", "Abschlusstest & Zertifikat"),
    "q_box_lead": ("Check what you have learned in this path and get a certificate for your profile.", "Prüfen Sie, was Sie in diesem Pfad gelernt haben, und erhalten Sie ein Zertifikat für Ihr Profil."),
    "q_free": ("Free of charge", "Kostenlos"),
    "q_login_need": ("Sign-in with a free m365.fm account required", "Anmeldung mit einem kostenlosen m365.fm-Konto nötig"),
    "q_count": ("{n} questions from {g} guides", "{n} Fragen aus {g} Leitfäden"),
    "q_pass": ("Pass mark {pct} % ({need} of {n} correct)", "Bestanden ab {pct} % ({need} von {n} richtig)"),
    "q_tries": ("Up to {m} attempts per 24 hours", "Bis zu {m} Versuche je 24 Stunden"),
    "q_certmail": ("Certificate via Certopus to the email address of your sign-in, ready to add to LinkedIn", "Zertifikat über Certopus an die E-Mail-Adresse Ihrer Anmeldung, mit Link für LinkedIn"),
    "q_go": ("Take the final test", "Zum Abschlusstest"),
    "q_soon": ("Test coming soon.", "Test folgt in Kürze."),
    "q_crumb": ("Final test", "Abschlusstest"),
    "q_seo": ("Final test and certificate: {path}", "Abschlusstest und Zertifikat: {path}"),
    "q_desc": ("Free final test for the learning path {path}: {n} questions, certificate by email.", "Kostenloser Abschlusstest zum Lernpfad {path}: {n} Fragen, Zertifikat per E-Mail."),
    "q_intro": ("The questions come from the guides of this path. You can open a guide at any time; after you submit, you see your result for each guide. Correct answers and explanations follow once you pass or have used all attempts.",
                "Die Fragen stammen aus den Leitfäden dieses Pfads. Sie können jederzeit nachlesen; nach der Abgabe sehen Sie Ihr Ergebnis je Leitfaden. Richtige Antworten und Erklärungen folgen nach dem Bestehen oder wenn alle Versuche aufgebraucht sind."),
    "q_back": ("Back to the learning path", "Zurück zum Lernpfad"),
    "q_nojs": ("The test needs JavaScript.", "Der Test braucht JavaScript."),
    "q_loading": ("Loading …", "Wird geladen …"),
    "q_login_h": ("Sign in", "Anmelden"), "q_result_h": ("Your result", "Ihr Ergebnis"),
    "q_login": ("Please sign in to take the test. Test and certificate are free.", "Bitte melden Sie sich an, um den Test zu machen. Test und Zertifikat sind kostenlos."),
    "q_signin": ("Sign in with", "Anmelden mit"),
    "q_start": ("Start the test", "Test starten"),
    "q_resume": ("Continue the test", "Test fortsetzen"),
    "q_left": ("Attempts left in the next 24 hours: {n} of {m}", "Verbleibende Versuche in den nächsten 24 Stunden: {n} von {m}"),
    "q_none_left": ("No attempts left for now. Please try again in 24 hours.", "Im Moment keine Versuche mehr. Bitte versuchen Sie es in 24 Stunden erneut."),
    "q_best": ("Your best result so far: {s} of {n}.", "Ihr bisher bestes Ergebnis: {s} von {n}."),
    "q_of": ("Question {i} of {n}", "Frage {i} von {n}"),
    "q_progress": ("{a} of {n} answered", "{a} von {n} beantwortet"),
    "q_valid": ("This attempt is valid until {t}.", "Dieser Versuch gilt bis {t}."),
    "q_submit": ("Submit answers", "Antworten abgeben"),
    "q_missing": ("{n} questions are still unanswered. Select Submit again to submit anyway.", "Noch {n} Fragen sind unbeantwortet. Zum Abgeben trotzdem erneut auf „Antworten abgeben“ klicken."),
    "q_noq": ("This question is not available on this page. Please reload the page.", "Diese Frage fehlt auf dieser Seite. Bitte laden Sie die Seite neu."),
    "q_result": ("Your result: {s} of {n} ({pct} %)", "Ihr Ergebnis: {s} von {n} ({pct} %)"),
    "q_passed": ("Passed – congratulations!", "Bestanden – herzlichen Glückwunsch!"),
    "q_failed": ("Not passed yet: you need {need} of {n} correct answers.", "Noch nicht bestanden: Nötig sind {need} von {n} richtigen Antworten."),
    "q_by_guide": ("Result by guide", "Ergebnis je Leitfaden"),
    "q_reread": ("Read the guide again", "Leitfaden nachlesen"),
    "q_review": ("Answers and explanations", "Antworten und Erklärungen"),
    "q_hidden": ("Correct answers and explanations for the questions you got wrong are shown once you pass or have used all attempts. Each guide's result shows what to read again.",
                 "Die richtigen Antworten und Erklärungen zu falsch beantworteten Fragen sehen Sie nach dem Bestehen oder wenn alle Versuche aufgebraucht sind. Das Ergebnis je Leitfaden zeigt, was Sie nachlesen sollten."),
    "q_hidden_noans": ("Correct answers are shown for the questions you answered.", "Richtige Antworten sehen Sie zu den Fragen, die Sie beantwortet haben."),
    "q_outdated": ("The test is being updated. Please reload this page later.", "Der Test wird gerade aktualisiert. Bitte laden Sie die Seite später neu."),
    "q_right": ("Correct", "Richtig"), "q_wrong": ("Wrong", "Falsch"),
    "q_yours": ("Your answer", "Ihre Antwort"), "q_correct": ("Correct answer", "Richtige Antwort"), "q_noans": ("no answer", "keine Antwort"),
    "q_retry": ("Try again", "Erneut versuchen"),
    "q_expired": ("This attempt has expired. Please start a new one.", "Dieser Versuch ist abgelaufen. Bitte starten Sie einen neuen."),
    "q_passed_before": ("You have passed this test ({s} of {n}).", "Sie haben diesen Test bestanden ({s} von {n})."),
    "q_cert_h": ("Your certificate", "Ihr Zertifikat"),
    "q_cert_lead": ("Certopus creates your certificate and sends it to the email address of your sign-in. The name appears on the certificate exactly as entered.",
                    "Certopus erstellt Ihr Zertifikat und schickt es an die E-Mail-Adresse Ihrer Anmeldung. Der Name steht genau so auf dem Zertifikat."),
    "q_name": ("Name on the certificate", "Name auf dem Zertifikat"),
    "q_consent": ("I agree that my name and the email address of my sign-in are sent to Certopus (DevSquirrel Technologies Private Limited, India) to create and send the certificate. More in the {link}.",
                  "Ich bin einverstanden, dass mein Name und die E-Mail-Adresse meiner Anmeldung an Certopus (DevSquirrel Technologies Private Limited, Indien) übermittelt werden, um das Zertifikat zu erstellen und zu versenden. Mehr in der {link}."),
    "q_privacy": ("privacy policy", "Datenschutzerklärung"),
    "q_cert_btn": ("Request certificate", "Zertifikat anfordern"),
    "q_cert_ok": ("Your certificate is ready. Certopus has also sent it to you by email.", "Ihr Zertifikat ist fertig. Certopus hat es Ihnen auch per E-Mail geschickt."),
    "q_cert_view": ("View certificate", "Zertifikat ansehen"),
    "q_cert_pdf": ("Download PDF", "PDF herunterladen"),
    "q_linkedin": ("Add to LinkedIn", "Zu LinkedIn hinzufügen"),
    "q_cert_off": ("Your certificate will follow soon – you will receive it by email.", "Ihr Zertifikat folgt in Kürze – Sie erhalten es per E-Mail."),
    "q_cert_err": ("The certificate could not be created right now. Please try again later.", "Das Zertifikat konnte gerade nicht erstellt werden. Bitte versuchen Sie es später erneut."),
    "q_err_name": ("Please enter a name with 2 to 80 characters.", "Bitte geben Sie einen Namen mit 2 bis 80 Zeichen ein."),
    "q_err_name_url": ("Please enter only your name – no web address, domain, @ or /.", "Bitte geben Sie nur Ihren Namen ein – ohne Webadresse, Domain, @ oder /."),
    # Empfaenger: E-Mail-Adresse der Anmeldung (Zusatzschritt beim Anbieter, worker/src/learnquiz.js certMailCallback), kein Eingabefeld
    "q_mail_to": ("The certificate goes to the email address of your sign-in: {email} ({src}).", "Das Zertifikat geht an die E-Mail-Adresse Ihrer Anmeldung: {email} ({src})."),
    "q_mail_src_account": ("confirmed address of your account", "bestätigte Adresse Ihres Kontos"),
    "q_mail_need": ("The certificate goes to the email address of your sign-in. Please take it over from one of your sign-ins – we use it only for this certificate.",
                    "Das Zertifikat geht an die E-Mail-Adresse Ihrer Anmeldung. Bitte übernehmen Sie sie aus einer Ihrer Anmeldungen – wir verwenden sie nur für dieses Zertifikat."),
    "q_mail_none": ("Your account has no sign-in that can provide an email address. Please link a sign-in with LinkedIn, Microsoft, Google or GitHub in your profile settings.",
                    "Ihr Konto hat keine Anmeldung, die eine E-Mail-Adresse liefern kann. Bitte verknüpfen Sie in Ihren Profileinstellungen eine Anmeldung bei LinkedIn, Microsoft, Google oder GitHub."),
    "q_mail_btn": ("Use the email address from your {p} sign-in", "E-Mail aus Ihrer Anmeldung bei {p} übernehmen"),
    "q_mail_other": ("To use a different address, choose another of your sign-ins:", "Für eine andere Adresse wählen Sie eine andere Ihrer Anmeldungen:"),
    "q_mail_hint": ("You will be sent to the provider briefly and then come back here. Your sign-in and your result stay as they are.",
                    "Sie werden kurz zum Anbieter weitergeleitet und kommen dann hierher zurück. Ihre Anmeldung und Ihr Ergebnis bleiben unverändert."),
    "q_mail_ok": ("The email address of your sign-in has been taken over.", "Die E-Mail-Adresse Ihrer Anmeldung wurde übernommen."),
    "q_mail_wrong": ("This sign-in does not belong to your m365.fm account. Please choose, at the provider, the account you use to sign in to m365.fm.",
                     "Diese Anmeldung gehört nicht zu Ihrem m365.fm-Konto. Bitte wählen Sie beim Anbieter das Konto, mit dem Sie sich bei m365.fm anmelden."),
    "q_mail_unverified": ("The provider has not confirmed this email address, so it cannot be used for the certificate (this is often the case with Microsoft work or school accounts). Please choose another sign-in.",
                          "Der Anbieter hat diese E-Mail-Adresse nicht bestätigt, deshalb kann sie nicht für das Zertifikat verwendet werden (bei Microsoft-Arbeits- oder Schulkonten ist das oft so). Bitte wählen Sie eine andere Anmeldung."),
    "q_mail_session": ("Your session has expired. Please try again.", "Ihre Sitzung ist abgelaufen. Bitte versuchen Sie es erneut."),
    "q_mail_cancel": ("The step was cancelled. No email address was taken over.", "Der Schritt wurde abgebrochen. Es wurde keine E-Mail-Adresse übernommen."),
    "q_err_need_email": ("Please first take over the email address of your sign-in.", "Bitte übernehmen Sie zuerst die E-Mail-Adresse Ihrer Anmeldung."),
    "q_err_consent": ("Please confirm that you agree.", "Bitte bestätigen Sie die Einwilligung."),
    "q_err_rate": ("Too many requests. Please try again later.", "Zu viele Anfragen. Bitte versuchen Sie es später erneut."),
    "q_err": ("Something went wrong. Please reload the page.", "Etwas ist schiefgelaufen. Bitte laden Sie die Seite neu."),
    # Lernfortschritt (Kasten auf Pfad-, Leitfaden- und Vertiefungsseiten, assets/learnprogress.js); uebersetzte Sprachen fallen auf Englisch zurueck.
    # Platzhalter {x} ersetzt das Skript (kein str.format).
    "lp_box": ("Your learning progress", "Ihr Lernfortschritt"),
    "lp_save": ("Save learning progress", "Lernfortschritt speichern"),
    # kurz (Kasten steht vor dem Text, auf dem Handy oberhalb des Falzes); die Einzelheiten stehen in der Datenschutzerklaerung (Link im Kasten)
    "lp_optin": ("Remembers what you have read, which videos you opened and where you stopped – in this browser and, when signed in, in your account. Only after you click; you can turn it off at any time.",
                 "Merkt sich, was Sie gelesen und welche Videos Sie geöffnet haben und wo Sie stehen – im Browser und, wenn Sie angemeldet sind, im Konto. Erst nach dem Klick; jederzeit abschaltbar."),
    "lp_privacy": ("Privacy", "Datenschutz"),
    "lp_prog": ("{d} of {n} guides read", "{d} von {n} Leitfäden gelesen"),
    "lp_prog_dd": ("{d} of {n} deep dives read", "{d} von {n} Vertiefungen gelesen"),
    "lp_cont": ("Continue: {t}", "Weiterlesen: {t}"),
    "lp_cont_at": ("Continue: {t} – {s}", "Weiterlesen: {t} – {s}"),
    "lp_resume": ("Continue at “{s}”", "Weiterlesen bei „{s}“"),
    "lp_started": ("Started", "Begonnen"),
    "lp_read": ("✓ Read", "✓ Gelesen"),
    "lp_unread": ("Mark as unread", "Als ungelesen markieren"),
    "lp_auto": ("Counts as read once you have read to the end.", "Zählt als gelesen, wenn Sie bis zum Ende gelesen haben."),
    "lp_opened": ("✓ opened", "✓ geöffnet"),
    "lp_open_q": ("Still to read: {l}", "Noch offen: {l}"),
    "lp_more": ("and {n} more", "und {n} weitere"),
    "lp_ready": ("All guides read – ready for the test", "Alle Leitfäden gelesen – bereit für den Test"),
    "lp_local": ("Saved in this browser · Sign in to continue on other devices", "In diesem Browser gespeichert · Anmelden, um auf anderen Geräten weiterzulesen"),
    "lp_synced": ("Saved in this browser and in your account", "In diesem Browser und in Ihrem Konto gespeichert"),
    "lp_sync_err": ("Account sync unavailable right now – saved in this browser", "Abgleich mit dem Konto gerade nicht möglich – im Browser gespeichert"),
    "lp_signin": ("Sign in with {p}", "Anmelden mit {p}"),
    "lp_reset": ("Reset progress", "Fortschritt zurücksetzen"),
    "lp_reset_q": ("Delete your learning progress in this browser?", "Lernfortschritt in diesem Browser löschen?"),
    "lp_reset_q_acc": ("Delete your learning progress in this browser and in your account?", "Lernfortschritt in diesem Browser und in Ihrem Konto löschen?"),
    "lp_off": ("Stop saving", "Nicht mehr speichern"),
    "lp_off_q": ("Stop saving and delete the saved progress (in this browser{a})?", "Speichern beenden und gespeicherten Fortschritt löschen (in diesem Browser{a})?"),
    "lp_off_acc": ("and in your account", "und in Ihrem Konto"),
    "lp_del_pend": ("Not yet deleted in your account – this is done at the next sync while you are signed in.", "Im Konto noch nicht gelöscht – das geschieht beim nächsten Abgleich, während Sie angemeldet sind."),
    "lp_overview": ("Back to the learning path", "Zur Lernpfad-Übersicht"),
}


@lru_cache(maxsize=1)
def overlay():
    """data/pillars_i18n.json: {"ui": {lang: {key: text}}, "reg": {lang: {path, pillars}}, "index": [lang]} - Texte der uebersetzten Sprachen (translate_pillars.py)."""
    f = ROOT / "data" / "pillars_i18n.json"
    try: return json.loads(f.read_text("utf-8"))
    except (OSError, ValueError): return {}


def active():
    """Sprachen mit Seiten: en, de und jede uebersetzte Sprache, deren Texte und mindestens ein Leitfaden vorliegen."""
    ov = overlay()
    return LANGS + tuple(l for l in TR_LANGS if (ov.get("reg") or {}).get(l) and (ov.get("ui") or {}).get(l) and any((DIR / l).glob("*.md")))


def indexed(lang):
    """en/de immer; uebersetzte Sprachen erst nach Freigabe (data/pillars_i18n.json "index"), vorher noindex und ohne hreflang."""
    return lang in LANGS or lang in (overlay().get("index") or ())


def lp(lang):
    return "" if lang == "en" else f"/{lang}"


def tx(lang, key, **kw):
    if lang in LANGS: s = UI[key][1 if lang == "de" else 0]
    else: s = ((overlay().get("ui") or {}).get(lang) or {}).get(key) or UI[key][1 if key == "other" else 0]
    return s.format(**kw) if kw else s


def esc(s):
    return _html.escape(str(s or ""), quote=True)


def qx(lang, key, **kw):
    """Texte des Abschlusstests: Platzhalter {x} werden ersetzt, ohne str.format (eine Uebersetzung mit veraendertem Platzhalter bricht den Bau nicht,
    dann gilt der englische Text)."""
    s = tx(lang, key)
    for k, v in kw.items(): s = s.replace("{" + k + "}", str(v))
    if re.search(r"\{\w+\}", s) and lang != "en": return qx("en", key, **kw)
    return s


@lru_cache(maxsize=1)
def registry():
    r = json.loads((ROOT / "data" / "pillars.json").read_text("utf-8"))
    for lang, d in ((overlay().get("reg")) or {}).items():   # Texte der uebersetzten Sprachen daneben legen; fehlt ein Feld, gilt Englisch
        pa, dp = r["path"], d.get("path") or {}
        for k in ("title", "seo_title", "short", "intro"):
            pa[k][lang] = dp.get(k) or pa[k]["en"]
        for i, st in enumerate(pa["stages"]):
            stg = dp.get("stages") or []
            ds = stg[i] if i < len(stg) else {}
            for k in ("title", "text"): st[k][lang] = ds.get(k) or st[k]["en"]
        for p in r["pillars"]:
            p["label"][lang] = ((d.get("pillars") or {}).get(p["id"]) or {}).get("label") or p["label"]["en"]
    return r


def pillars():
    return registry()["pillars"]


def by_id(pid):
    return next((p for p in pillars() if p["id"] == pid), None)


def slug_of(p, lang):
    return p["slug"].get(lang) or p["slug"]["en"]   # uebersetzte Sprachen behalten den englischen Slug


def url(BASE, p, lang):
    return f"{BASE}{lp(lang)}/learn/{slug_of(p, lang)}/"


def path_url(BASE, lang):
    return f"{BASE}{lp(lang)}/learn/path/{registry()['path']['id']}/"


def order():
    """Pillars in Lernreihenfolge (Stufe für Stufe)."""
    return [by_id(i) for st in registry()["path"]["stages"] for i in st["pillars"]]


def pillar_file(p, lang):
    return DIR / lang / f"{slug_of(p, lang)}.md"


@lru_cache(maxsize=None)
def _has(pid, lang):
    p = by_id(pid)
    if not p: return False
    if lang == "de" and not p["slug"].get("de"): return False   # Leitfaden ohne deutsche Fassung (nur Englisch)
    return pillar_file(p, lang).exists()


def has(p, lang):
    """Gibt es den Leitfaden in dieser Sprache (Datei vorhanden)? Neue Leitfäden gibt es teils nur auf Englisch."""
    return _has(p["id"], lang)


def order_l(lang):
    """Lernreihenfolge der Leitfäden mit Fassung in dieser Sprache (Schrittzähler, Vor/Zurück: nie ein Link auf eine fehlende Seite)."""
    return [p for p in order() if has(p, lang)]


def pdate(x):
    """Datum eines Leitfadens oder einer Vertiefung (data/pillars.json "date", sonst UPDATED)."""
    return x.get("date") or UPDATED


def clusters():
    """Vertiefungen: [{id, parent, slug: {en, de?}, label: {en, de?}}] in Reihenfolge der Registry (de nur mit slug.de und Datei imports/pillars/de/clusters/)."""
    return [c for c in registry().get("clusters") or [] if by_id(c.get("parent"))]


def clusters_of(pid, lang="en"):
    """Vertiefungen eines Leitfadens mit Fassung dieser Sprache (Standard: englisch, die Grundlage jeder Vertiefung)."""
    return [c for c in clusters() if c["parent"] == pid and has_cluster(c, lang)]


def cslug(c, lang):
    """Slug einer Vertiefung: de mit slug.de, sonst der englische (wie slug_of)."""
    return (c["slug"].get("de") if lang == "de" else None) or c["slug"]["en"]


def cluster_file(c, lang="en"):
    return DIR / lang / "clusters" / f"{cslug(c, lang)}.md"


def has_cluster(c, lang):
    """Gibt es die Vertiefung in dieser Sprache? de nur mit slug.de (wie has bei Leitfäden), dazu die Datei."""
    if lang == "de" and not c["slug"].get("de"): return False
    return cluster_file(c, lang).exists()


def cluster_url(BASE, c, lang="en"):
    return f"{BASE}{lp(lang)}/learn/{slug_of(by_id(c['parent']), lang)}/{cslug(c, lang)}/"


def clabel(c, lang):
    return (c.get("label") or {}).get(lang) or c["label"]["en"]


def find_cluster(parent_slug, slug):
    """Vertiefung zu /learn/<parent>/<slug>/ (Eltern- und Vertiefungs-Slug en oder de) oder None."""
    p = next((q for q in pillars() if parent_slug in (q["slug"]["en"], q["slug"].get("de"))), None)
    if not p: return None
    return next((c for c in clusters() if c["parent"] == p["id"] and slug in (c["slug"]["en"], c["slug"].get("de")) and has_cluster(c, "en")), None)


# ---------- Datei lesen ----------
H1 = re.compile(r"^# (.+)$")
SKIP_H1 = ("competitive", "wettbewerb", "hinweis zur wettbewerb", "editorial", "prüfhinweise", "pruefhinweise")


def _sections(text):
    """Teilt an Überschriften der Ebene 1 (ausserhalb von Codeblöcken) -> [(titel, [zeilen])]."""
    out, cur, fence = [], None, False
    for ln in text.splitlines():
        if ln.startswith("```"): fence = not fence
        m = None if fence else H1.match(ln)
        if m:
            cur = (m.group(1).strip(), []); out.append(cur)
        elif cur is not None:
            cur[1].append(ln)
    return out


def _split_h2(article):
    """Zieht Abschnitte am Ende heraus, die nur für die Redaktion oder als eigene Kästen gedacht sind: Autorenbox, Quellen, Review-Protokoll (## im Artikel)."""
    lines, keep, taken, cur, fence = article.split("\n"), [], {"author": [], "sources": []}, None, False
    for ln in lines:
        if ln.startswith("```"): fence = not fence
        m = None if fence else re.match(r"^##\s+(.*)$", ln)
        if m:
            t = re.sub(r"^\d+\.\s*", "", m.group(1)).strip().lower()
            if t.startswith(("review-protokoll", "review log", "prüfhinweise", "editorial notes")): cur = "drop"; continue
            if t.startswith(("quellen", "sources")): cur = "sources"; continue
            if t.startswith(("über den autor", "ueber den autor", "autorenbox", "author box", "about the author")): cur = "author"; continue
            cur = None
        if cur == "drop": continue
        if cur in taken: taken[cur].append(ln)
        else: keep.append(ln)
    return "\n".join(keep).strip("\n"), "\n".join(taken["author"]).strip("\n"), "\n".join(taken["sources"]).strip("\n")


_PLACEHOLDER = re.compile(r"[ \t]*\*?\[(?:Editor|Redaktion)[^\]]*\]\*?", re.I)
_INTERNAL = re.compile(r"\s*\([^()]*(?:review log|editorial notes|review-protokoll|prüfhinweise|competitive analysis|wettbewerbsanalyse)[^()]*\)", re.I)


_PLAN_PAREN = re.compile(r"\s*\((?:(?:planned|geplant)(?=[,;)])|in preparation|in Vorbereitung|links go live|Links werden)[^()]*\)", re.I)
_PLAN_TAIL = re.compile(r"\s*,\s*planned\)")


_LL = r"(?:\[[^\]]+\]\(https?://(?:www\.)?m365\.fm/(?:en/)?learn/[a-z0-9/-]+\))"   # Link auf einen Leitfaden oder eine Vertiefung
_FR_DE = {"parent-pillar": "Übergeordneter Leitfaden", "übergeordnete pillar": "Übergeordneter Leitfaden", "parent-leitfaden": "Übergeordneter Leitfaden",
          "schwester-cluster": "Weitere Vertiefungen", "geschwister-cluster": "Weitere Vertiefungen", "pillar-leitfäden": "Leitfäden in diesem Lernpfad",
          "verwandte pillars": "Verwandte Leitfäden", "schwesterleitfäden": "Verwandte Leitfäden", "cluster-leitfäden": "Vertiefungen",
          "vertiefungen (cluster, geplant)": "Vertiefungen", "vertiefungsartikel": "Vertiefungen", "verwandte pillars und cluster": "Verwandte Leitfäden und Vertiefungen",
          "verwandte pillars und cluster (vor livegang links prüfen)": "Verwandte Leitfäden und Vertiefungen", "glossarbegriffe (entities)": "Glossarbegriffe",
          "entity-seiten": "Begriffsseiten"}


def _scrub_de(md):
    """Neue deutsche Leitfäden und Vertiefungen (Kursausbau, 26.11.2026): Redaktionssprache der Dateien lesbar machen, die Dateien bleiben unverändert.
    Nur feste Wendungen (Fachbegriffe wie "geplante Instandhaltung" oder das Buch "5 Pillars of the Visual Workplace" bleiben). "Pillar-Seite"/"Pillar-Page"
    der bestehenden Leitfäden bleibt unberührt (eigene Regeln in scrub)."""
    md = re.sub(r"(?m)^\*\*([^*\n]+)\*\*[ \t]*$", lambda m: f"**{_FR_DE[m.group(1).strip().lower()]}**" if m.group(1).strip().lower() in _FR_DE else m.group(0), md)
    md = re.sub(r"(\))\s*\(geplante[rn]? (?:Cluster|Pillar|Leitfaden|Vertiefung)\)", r"\1", md)          # [..](..) (geplanter Cluster)
    md = re.sub(r"(" + _LL + r"), geplant\)", r"\1)", md)                                                 # (siehe [..](..), geplant)
    # "der geplante Leitfaden zu [..]", "im geplanten Pillar [..]", "unser geplanter Pillar zu [..]", "der geplante Cluster [..]"
    md = re.sub(r"\bgeplante[nrs]? (?=(?:Leitf[aä]d\w*|Pillars?|Clusters?|Vertiefung\w*)?\s*(?:zu[rm]?\s+|über\s+)?" + _LL + ")", "", md)
    md = re.sub(r"\b(der|Der) geplante Cluster zur (?=Simulation)", r"die Vertiefung zur ", md)
    md = re.sub(r"\b([Dd])er (?:Schwester-)?Cluster (zu[rm]?|über) (?=" + _LL + ")", lambda m: ("D" if m.group(1) == "D" else "d") + f"ie Vertiefung {m.group(2)} ", md)
    md = re.sub(r"\b([Dd])er Cluster (?=" + _LL + ")", lambda m: ("D" if m.group(1) == "D" else "d") + "ie Vertiefung ", md)
    md = re.sub(r"\bim \[Cluster (zu[rm]?) ", r"in der [Vertiefung \1 ", md)                                # Artikel passend zu "Vertiefung"
    md = re.sub(r"\b(aus|mit|von|in) dem \[Cluster (zu[rm]?) ", r"\1 der [Vertiefung \2 ", md)
    md = re.sub(r"\b([Dd])er \[Cluster (zu[rm]?) ", r"\1ie [Vertiefung \2 ", md)
    md = re.sub(r"\[Cluster (zu[rm]?) ", r"[Vertiefung \1 ", md)
    md = re.sub(r"\bDieser Artikel ist ein Cluster des\b", "Dieser Artikel ist eine Vertiefung des", md)
    md = re.sub(r"(?m)^\*Ein Cluster-Artikel des m365\.fm-Leitfadens \[[^\]]+\]\([^)]+\)\.?\*[ \t]*\n?", "", md)   # die Seite zeigt "Vertiefung · Teil von ..." selbst
    for a, b in ((r"\b([Dd])er Parent-(?:Leitfaden|Pillar)\b", r"\1er übergeordnete Leitfaden"), (r"\bim Parent-(?:Leitfaden|Pillar)\b", "im übergeordneten Leitfaden"),
                 (r"\bden Cluster (?=" + _LL + r"|[A-ZÄÖÜ])", "die Vertiefung "), (r"\bunserem Pillar\b(?!-)", "unserem Leitfaden"),
                 (r"\bdes Parent-Pillars\b(?!-)", "des übergeordneten Leitfadens"), (r"\b([Dd])er Parent-Pillar\b(?!-)", r"\1er übergeordnete Leitfaden"),
                 (r"\bdes Pillars\b(?!-)", "des Leitfadens"), (r"\bin der Pillar\b(?!-)", "im Leitfaden"), (r"\bRegelrunden der Pillar\b(?!-)", "Regelrunden des Leitfadens"),   # "die Pillar" (feminin) vor "der Pillar"
                 (r"\b([Dd])er Pillar\b(?!-)", r"\1er Leitfaden"), (r"\b([Dd])ie Pillar\b(?!-)", lambda m: ("D" if m.group(1) == "D" else "d") + "er Leitfaden"),
                 (r"\b(im|dem|den|unseren|unser|zum) Pillar\b(?!-)", r"\1 Leitfaden"),
                 (r"\[Azure-Pillar\]", "[Leitfaden zu Azure]"), (r"\[Pillar, (Abschnitt [\d.]+)\]", r"[Leitfaden, \1]"),
                 (r"\bSchwesterleitfaden\b", "Leitfaden"), (r"\bSchwesterartikel(n?)\b", r"verwandten Artikel\1"), (r"\bDer verwandten Artikel\b", "Der verwandte Artikel"),
                 (r"\bder verwandten Artikel zu", "der verwandte Artikel zu"), (r"\bim verwandten Artikel\b", "im verwandten Artikel"),
                 (r"\bDer Schwester-Cluster zu\b", "Die Vertiefung zu"),
                 (r"\bdie führenden Erklärseiten und der Leitfaden\b", "verbreitete Erklärseiten und der Leitfaden"),
                 (r"\b(Mehrere|Einige|Manche|Viele) Wettbewerb(?:s|er)seiten\b", r"\1 Webseiten"), (r"\bFast jede Wettbewerberseite\b", "Fast jede Webseite"),
                 (r"\b(von|auf|bei|mit|aus) Wettbewerb(?:s|er)seiten\b", r"\1 anderen Webseiten"), (r"(?m)(?:^|(?<=[.!?:] ))Wettbewerb(?:s|er)seiten\b(?!\s*:)", "Viele Webseiten"),   # nicht "Wettbewerberseiten: ..." (Quelle, entfällt über _DROP_SRC)
                 (r"\bEine gut rankende Seite\b", "Eine viel gelesene Seite"), (r"\bViele hoch rankende Seiten\b", "Viele Ratgeberseiten")):
        md = re.sub(a, b, md)
    return md


def _glink(lab):
    """Deutscher Leitfaden mit dem Namen lab (label.de) -> Markdown-Link (die Adresse bildet Ctx.link auf die gebaute Seite ab), sonst None."""
    p = next((q for q in pillars() if q["label"].get("de") == lab and q["slug"].get("de")), None)
    return f"[{lab}](https://www.m365.fm/learn/{p['slug']['de']}/)" if p else None


def _scrub_old_de(md):
    """Bestehende deutsche Leitfäden (20.11.2026): Verweise auf "geplante Pillar-Seiten" und das "Schwester-Kompendium" zeigen auf Leitfäden, die längst
    veröffentlicht sind. Sie werden zu Links auf den Leitfaden ("im Leitfaden [Produktionskennzahlen](...)"); die Dateien bleiben unverändert.
    Nur Namen, die genau einem deutschen Leitfaden entsprechen (label.de), sonst bleibt der Satz stehen."""
    md = re.sub(r"Eine ausführliche Darstellung der Fertigungs-IT auf Azure ist als eigene Pillar-Seite geplant \(siehe Liste am Ende dieses Artikels\)\.",
                lambda m: f"Eine ausführliche Darstellung der Fertigungs-IT auf Azure gibt der Leitfaden {_glink('Manufacturing IT mit Azure')}." if _glink("Manufacturing IT mit Azure") else m.group(0), md)
    labs = sorted({q["label"]["de"] for q in pillars() if q["slug"].get("de")}, key=len, reverse=True)
    rx = "|".join(map(re.escape, labs))
    if rx:
        md = re.sub(r"\b(in der|die) Pillar-(?:Seite|Page) (?:zu[rm]? )?(" + rx + r")\b(?!\]|-)", lambda m: ("im Leitfaden " if m.group(1) == "in der" else "der Leitfaden ") + _glink(m.group(2)), md)
    md = re.sub(r"(ist im Leitfaden \[[^\]]+\]\(https://www\.m365\.fm/learn/[a-z0-9-]+/\)) vorgesehen\b", r"\1 zu finden", md)   # "... ist in der Pillar-Seite zu X vorgesehen"
    md = re.sub(r"(Leitfaden \[[^\]]+\]\(https://www\.m365\.fm/learn/[a-z0-9-]+/\)) \(siehe (?:Linkliste|Liste) am Ende[^)]*\)", r"\1", md)
    md = re.sub(r"\b([Dd])as Schwester-Kompendium (?=\[)", lambda m: ("D" if m.group(1) == "D" else "d") + "er Leitfaden ", md)
    return md


def scrub(md):
    """Entfernt alles, was nur für die Redaktion gedacht ist: Platzhalter ([Editor: ...]), Klammerverweise auf Prüfhinweise und Review-Protokolle,
    Zeile mit Stand und Lesezeit, Verweiszeile auf die andere Sprachfassung (die Seite setzt hreflang und einen Link selbst), Vermerke "geplant/planned"
    (alle Leitfäden des Pfads sind veröffentlicht), die nicht belegte Gründer-Aussage zu iFAKT."""
    md = _INTERNAL.sub("", _PLACEHOLDER.sub("", md))
    md = re.sub(r"\A\s*\*(?:Updated|Stand)\b[^\n]*\*[ \t]*\n", "", md)
    md = re.sub(r"(?m)^\**(?:German version|English version|Deutsche Fassung|Englische Fassung)\b:?\**.*\n?", "", md)
    md = _PLAN_TAIL.sub(")", _PLAN_PAREN.sub("", md))
    # Vermerke der neuen Leitfäden und Vertiefungen (Kursausbau 26.11.2026): alle Ziele sind veröffentlicht oder werden beim Bau geprüft
    md = re.sub(r"\s*\((?:both |all )?planned(?: (?:clusters?|pillars?|guides?|deep dives?))?\)", "", md)
    md = re.sub(r"\b([Tt]he|[Oo]ur) planned pillars?\b", r"\1 guide", md)
    md = re.sub(r"\b([Tt]he|[Oo]ur) planned clusters?\b", r"\1 deep dive", md)
    md = re.sub(r"\b([Tt]he|[Ss]ee the|[Ii]n the|[Oo]ur|[Ss]ee our) planned (?=\[[^\]]+\]\(https?://(?:www\.)?m365\.fm/(?:en/)?learn/)", r"\1 ", md)
    md = re.sub(r"(\]\(https?://(?:www\.)?m365\.fm/(?:en/)?learn/[a-z0-9/-]+\)) pillar\b", r"\1 guide", md)
    # Wettbewerber-Hinweise aus der SERP-Analyse im Fließtext (die Datei bleibt unverändert)
    md = re.sub(r"\b(Some|Several|Many|Most|Other) competitor pages\b", r"\1 web pages", md)
    md = re.sub(r"\bNearly every competitor page\b", "Nearly every web page", md)
    md = re.sub(r"\bCompetitor pages\b(?!\s*:)", "Many web pages", md)
    md = re.sub(r"\bthe vendor pages in the SERP\b", "vendor pages in search results", md)
    md = re.sub(r"\bthe ranking explainers\b", "common explainers", md)   # SERP-Jargon der neuen Leitfäden (Kursausbau 26.11.2026)
    md = re.sub(r"\bOne ranking page\b", "One widely read page", md)
    md = re.sub(r"\b([Tt]he|[Mm]any|of the) (twelve )?top-ranking pages\b", r"\1 \2widely read pages", md)
    md = re.sub(r"\bis the most common MES question on google\.com\b", "is one of the most common MES questions", md)
    md = re.sub(r"\bsister pillars\b", "related guides", md); md = re.sub(r"\bsister pillar\b", "related guide", md)
    _FR = {"parent pillar": "Parent guide", "sibling clusters": "More deep dives", "sibling cluster": "More deep dives", "sibling deep dives": "More deep dives",
           "cluster guides": "Deep dives", "deep dives (clusters)": "Deep dives", "related pillars and clusters": "Related guides and deep dives",
           "related pillars": "Related guides", "pillar guides": "Guides in this learning path"}   # Zwischentitel der Verweislisten (Fachjargon der Redaktion)
    md = re.sub(r"(?m)^\*\*([A-Za-z ()]+)\*\*[ \t]*$", lambda m: f"**{_FR[m.group(1).strip().lower()]}**" if m.group(1).strip().lower() in _FR else m.group(0), md)
    # Bezeichnungen der Verweislisten: Leitfäden sind veröffentlicht
    md = re.sub(r"(?m)^(\*\*|#{2,4} )(?:Sister guides|Related guides|Sister compendiums|m365\.fm compendiums in English)[^*\n]*(\*\*)?[ \t]*$", lambda m: f"{m.group(1)}Related guides{m.group(2) or ''}", md)
    md = re.sub(r"(?m)^(\*\*|#{2,4} )(?:Geplante )?(?:Schwester-(?:Pillars|Kompendien)|Pillar-Pages|Kompendien)[^*\n]*(\*\*)?[ \t]*$", lambda m: f"{m.group(1)}Weiterführende Leitfäden{m.group(2) or ''}", md)
    for a, b in ((r"\b([Tt]he|[Ss]ee the|[Ii]n the) planned (?=(?:m365\.fm |\[)?[\w .&/-]{0,60}?(?:guide|guides|compendium|compendiums)\b)", r"\1 "),
                 (r"\bplanned (?=(?:m365\.fm |\[)?[\w .&/-]{0,60}?(?:guide|guides|compendium|compendiums)\b)", ""),
                 (r"\bis planned in the\b", "is given in the"),
                 (r"a separate guide is planned at", "a separate guide is at"), (r"A full guide is planned:", "A full guide:"),
                 (r"\s*[;,] eine (?:eigene )?Pillar-(?:Page|Seite)[^.;]*? ist geplant(?: \([^)]*\))?", ""),
                 (r"(?<=[.!?] )Eine (?:eigene )?Pillar-(?:Page|Seite)[^.]*? ist geplant(?: \([^)]*\))?\.[ \t]*", ""),
                 (r"\bEine (?:eigene )?Pillar-(?:Page|Seite)[^.]*? ist geplant(?: \([^)]*\))?\.[ \t]*", ""),
                 (r"geplante[n]? Pillar-(Seiten|Seite|Pages|Page)", r"Pillar-\1"),
                 (r"German version cited in the German article; English version:", "German page; English page:"),
                 (r"Die NEURONwriter-Analyse zeigt, dass Suchende bei „Wertstromanalyse Software“ vor allem wissen wollen,", "Bei der Suche nach Wertstromanalyse-Software wollen die meisten vor allem wissen,"),
                 (r"\bUS competitor pages typically", "Many US pages typically"), (r"viele Wettbewerberseiten datieren", "viele Webseiten datieren"),
                 (r"was founded in 2001 by Jörg Drees", "was, according to the company, founded in 2001"),
                 (r"wurde 2001 von Jörg Drees gegründet", "wurde nach Unternehmensangaben 2001 gegründet")):
        md = re.sub(a, b, md)
    md = re.sub(r"\bcompare the formulas used by ERP vendors and competitors\b", "compare the formulas used by ERP vendors and other guides", md)   # SERP-Vergleich (kanban-pull-system)
    md = re.sub(r"\bvergleichen die Formeln von ERP-Anbietern und Wettbewerbern\b", "vergleichen die Formeln von ERP-Anbietern und Ratgeberseiten", md)
    md = _scrub_old_de(md)
    md = _scrub_de(md)
    # Adressen in Backticks (/learn/<slug>/) werden zu Links auf den Pillar
    md = re.sub(r"(?m)^(\s*[-*]\s+)`(/(?:en/)?learn/[a-z0-9-]+/(?:[a-z0-9-]+/)?)`:\s*(.+?)\s*$", lambda m: f"{m.group(1)}[{m.group(3)}](https://www.m365.fm{m.group(2)})", md)
    md = re.sub(r"(?m)^(\s*[-*]\s+)([^:\n`\[]+?):\s*`(/(?:en/)?learn/[a-z0-9-]+/(?:[a-z0-9-]+/)?)`.*$", lambda m: f"{m.group(1)}[{m.group(2).strip()}](https://www.m365.fm{m.group(3)})", md)
    return md


def scrub_deep(md):
    """Nur Vertiefungen: Fachjargon der Redaktion ("cluster", "pillar" für den Eltern-Leitfaden) im Fließtext lesbar machen (die Datei bleibt unverändert).
    In Leitfäden bleibt "pillar" stehen (TPM-Säulen, Säulen der Operational Excellence)."""
    md = re.sub(r"(?m)^\*A cluster article of the m365\.fm \[[^\]]+\]\([^)]+\)\.?\*[ \t]*\n?", "", md)   # die Seite zeigt "Deep dive · part of ..." selbst
    md = re.sub(r"\bThis article is a cluster of the\b", "This deep dive belongs to the", md)
    md = re.sub(r"\b([Tt])he parent pillar\b", r"\1he parent guide", md)
    md = re.sub(r"\b([Tt])he pillar\b", r"\1he guide", md)
    md = re.sub(r"\bsibling (?:articles|clusters)\b", "related deep dives", md)
    md = re.sub(r"\bsibling (?:article|cluster)\b", "related deep dive", md)
    md = re.sub(r"\bIts sibling,", "Its counterpart,", md)
    md = re.sub(r"\bour pillar guide\b", "our guide", md)
    md = re.sub(r"\[pillar, (Section [\d.]+)\]", r"[guide, \1]", md)
    md = re.sub(r"\bthe cluster (?=\[)", "the deep dive ", md)
    md = re.sub(r"(\]\(https?://(?:www\.)?m365\.fm/(?:en/)?learn/[a-z0-9-]+/[a-z0-9-]+/?\)) cluster\b", r"\1 deep dive", md)   # [Poka-yoke](...) cluster
    md = re.sub(r"(\[[^\]]+) cluster\](?=\(https?://(?:www\.)?m365\.fm/(?:en/)?learn/)", r"\1 deep dive]", md)            # [standard work cluster](...)
    return md


def parse_file(path):
    """-> dict(meta, h1, article, author, sources, multi) oder None, wenn die Datei fehlt. multi: der Artikel hat weitere Überschriften der Ebene 1 (Teile)."""
    path = Path(path)
    if not path.exists(): return None
    secs = _sections(path.read_text("utf-8"))
    d = {"meta": {}, "h1": "", "article": "", "author": "", "sources": "", "multi": False}
    for title, lines in secs:
        t = title.lower()
        body = "\n".join(lines).strip("\n")
        body = re.sub(r"(?:^|\n)---\s*$", "", body).strip("\n")
        if t.startswith(("seo",)):
            for ln in lines:
                c = [x.strip() for x in ln.strip().strip("|").split("|")]
                if len(c) >= 2 and not set(c[0]) <= set("-: ") and c[0].lower() not in ("field", "feld"):
                    d["meta"][c[0].lower()] = c[1].strip("`")
        elif t.startswith(SKIP_H1):
            continue
        elif t.startswith(("author", "autorenbox")):
            d["author"] = body
        elif t.startswith(("sources", "quellen")):
            d["sources"] = body
        elif not d["h1"]:
            d["h1"], d["article"] = title, body
        else:   # weiterer Teil des Artikels ("Part B ...")
            d["article"] += f"\n\n# {title}\n\n{body}"; d["multi"] = True
    a, au, so = _split_h2(d["article"])
    d["article"] = a
    d["author"], d["sources"] = d["author"], d["sources"]
    if au and not d["author"]: d["author"] = au
    if so and not d["sources"]: d["sources"] = so
    for k in ("article", "author", "sources"): d[k] = scrub(d[k])
    return d


def meta_value(meta, *keys):
    for k in keys:
        if k in meta:
            return re.sub(r"\s*\(\d+\s*(characters|zeichen)\b.*$", "", meta[k], flags=re.I).strip()
    return ""


# ---------- Markdown -> HTML ----------
def slugify(s):
    s = re.sub(r"<[^>]+>|[*_`]", "", re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)).strip().lower()
    return re.sub(r"\s", "-", re.sub(r"[^\w\- ]", "", s, flags=re.U))


class Ctx:
    """Prüfstand für Links: ents (Entitäts-IDs), posts (en: {slug}, de: {slug} mit Sprachfassung), pillars. warn sammelt Hinweise."""
    def __init__(self, BASE, ents, en_posts, de_posts, episodes=None, tr_posts=None):
        self.BASE, self.ents, self.en_posts, self.de_posts, self.episodes = BASE, ents, en_posts, de_posts, episodes
        self.tr_posts = tr_posts or {}   # {lang: {slug}} Sprachfassungen der Beitraege (ausser de)
        self.deep_ok = None              # {lang: IDs der gebauten Vertiefungen} (None: alle mit Datei); Links auf andere entfallen
        self.warn = []

    def link(self, u, lang):
        """-> neue Adresse oder None (Link entfällt, Text bleibt)."""
        m = re.match(r"https?://(?:www\.)?m365\.fm(/[^#?\s]*)?(#\S*)?$", u)
        if not m: return u
        path, frag = m.group(1) or "/", m.group(2) or ""
        pre = lp(lang)
        if re.match(r"/(?:en/)?learn/?$", path): return f"{self.BASE}{pre}/learn/{frag}"   # Lern-Hub
        mm = re.match(r"/(?:en/)?learn/course/([a-z0-9-]+)/(?:([a-z0-9-]+)/)?$", path)
        if mm:   # Vorbereitungskurse (site_courses.py): Kursseite in der Sprache der Seite (en/de), Kursleitfaden und Testseite unveraendert
            import site_courses as CRS
            c = CRS.by_id(mm.group(1))
            if not c: self.warn.append(f"Kurs-Adresse unbekannt: {u}"); return None
            if not mm.group(2): return CRS.course_url(self.BASE, c, lang if lang in CRS.LANGS else "en") + frag
            return f"{self.BASE}{path}{frag}"
        mm = re.match(r"/(?:en/)?learn/path/([a-z0-9-]+)/?$", path)
        if mm:
            if mm.group(1) == registry()["path"]["id"]: return path_url(self.BASE, lang) + frag
            self.warn.append(f"Pillar-Adresse unbekannt: {u}"); return None
        mm = re.match(r"/(?:en/)?learn/([a-z0-9-]+)/([a-z0-9-]+)/?$", path)
        if mm:   # Vertiefung /learn/<leitfaden>/<vertiefung>/: auf deutschen Seiten die deutsche Fassung, sonst die englische
            c = find_cluster(*mm.groups())
            ok = lambda l: c and (has_cluster(c, l) if self.deep_ok is None else c["id"] in self.deep_ok.get(l, ()))
            if lang == "de" and ok("de"): return cluster_url(self.BASE, c, "de") + frag   # deutsche Fassung der Vertiefung
            if ok("en"): return cluster_url(self.BASE, c) + frag
            self.warn.append(f"Pillar-Adresse unbekannt: {u}"); return None
        mm = re.match(r"/(?:en/)?learn/([a-z0-9-]+)/?$", path)
        if mm:
            p = next((q for q in pillars() if mm.group(1) in (q["slug"]["en"], q["slug"].get("de"))), None)
            if p: return url(self.BASE, p, lang if has(p, lang) else "en") + frag   # Leitfaden ohne Fassung der Sprache: englische Seite
            self.warn.append(f"Pillar-Adresse unbekannt: {u}"); return None
        mm = re.match(r"/entity/([a-z0-9-]+)/?$", path)
        if mm:
            if mm.group(1) in self.ents: return f"{self.BASE}{pre}/entity/{mm.group(1)}/{frag}"
            self.warn.append(f"Entität unbekannt: {mm.group(1)}"); return None
        mm = re.match(r"/community/u/([a-z0-9-]+)/blog/([a-z0-9-]+)/?$", path)
        if mm:
            h, s = mm.groups()
            if (s in self.de_posts if lang == "de" else s in self.tr_posts.get(lang, ())) and lang != "en": return f"{self.BASE}{pre}/community/u/{h}/blog/{s}/{frag}"
            if s in self.en_posts: return f"{self.BASE}/community/u/{h}/blog/{s}/{frag}"
            self.warn.append(f"Beitrag nicht live: {s}"); return None
        mm = re.match(r"/show/episodes/([a-z0-9-]+)/?$", path)
        if mm and self.episodes is not None and mm.group(1) not in self.episodes:
            self.warn.append(f"Folge unbekannt: {mm.group(1)}"); return None
        return f"{self.BASE}{path}{frag}"


def _hl_en(n, lang, cx):
    """Link einer anderssprachigen Seite auf eine englische Lernpfad-Seite (Leitfaden ohne Fassung der Sprache, Vertiefung): hreflang="en" lang="en"."""
    return ' hreflang="en" lang="en"' if lang != "en" and cx and n.startswith(f"{cx.BASE}/learn/") and n != f"{cx.BASE}/learn/" else ""


def inline(s, lang, cx):
    s = esc(s)

    def _learn(m):   # `/learn/<slug>/` bzw. `/learn/<slug>/<vertiefung>/` im Text: Link auf Pillar oder Vertiefung, sonst Code
        if m.group(2):
            c = find_cluster(m.group(1), m.group(2)); lab = c and clabel(c, lang if lang == "de" and has_cluster(c, "de") else "en")
        else:
            p = next((q for q in pillars() if m.group(1) in (q["slug"]["en"], q["slug"].get("de"))), None); lab = p and p["label"][lang]
        if not lab or not cx: return m.group(0)
        n = cx.link(f"https://www.m365.fm/learn/{m.group(1)}/" + (f"{m.group(2)}/" if m.group(2) else ""), lang)
        return f'<a href="{esc(n)}"{_hl_en(n, lang, cx)}>{esc(lab)}</a>' if n else esc(lab)
    s = re.sub(r"`/(?:en/)?learn/([a-z0-9-]+)/(?:([a-z0-9-]+)/?)?`", _learn, s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<!\*)\*(?!\*)([^*\n]+?)\*(?!\*)", r"<em>\1</em>", s)

    def a(m):
        label, u = m.group(1), _html.unescape(m.group(2))
        if u.startswith("#"): return f'<a href="{esc(u)}">{label}</a>'
        n = cx.link(u, lang) if cx else u
        if n is None: return label
        ext = not n.startswith(cx.BASE) if cx else True
        return f'<a href="{esc(n)}"' + (' rel="noopener" target="_blank"' if ext else _hl_en(n, lang, cx)) + f'>{label}</a>'
    return re.sub(r"\[([^\[\]]+)\]\(((?:https?://|#)[^\s)]+)\)", a, s)


_TROW = re.compile(r"^\s*\|.*\|\s*$")
_TSEP = re.compile(r"^\s*\|[\s:|-]+\|\s*$")
_LI = re.compile(r"^(\s*)([-*]|\d+[.)])\s+(.*)$")


def _cells(r):
    return [c.strip() for c in r.strip().strip("|").split("|")]


def render(md, lang, cx, ids=True, demote=0):   # demote=1: "# Teil" wird h2, "##" h3 (Artikel mit mehreren Teilen)
    """Markdown der Kompendien -> HTML (Überschriften mit Sprungmarke, Absätze, Listen, Zitate, Tabellen, Codeblöcke)."""
    lines, out, seen, i = md.split("\n"), [], {}, 0
    heads = []

    def para(buf):
        return "<p>" + inline(" ".join(x.strip() for x in buf), lang, cx) + "</p>"
    while i < len(lines):
        ln = lines[i]
        if not ln.strip() or re.match(r"^\s*---+\s*$", ln): i += 1; continue
        if ln.startswith("```"):
            j, code = i + 1, []
            while j < len(lines) and not lines[j].startswith("```"): code.append(lines[j]); j += 1
            out.append(f"<pre><code>{esc(chr(10).join(code))}</code></pre>"); i = j + 1; continue
        m = re.match(r"^(#{1,4})\s+(.*)$", ln)
        if m:
            lvl = min(max(len(m.group(1)) + demote, 2), 4); raw = m.group(2).strip(); sid = slugify(raw) or "s"
            if sid in seen: seen[sid] += 1; sid = f"{sid}-{seen[sid]}"
            else: seen[sid] = 0
            heads.append((lvl, raw, sid))
            out.append(f'<h{lvl} id="{sid}">{inline(raw, lang, cx)}</h{lvl}>' if ids else f"<h{lvl}>{inline(raw, lang, cx)}</h{lvl}>"); i += 1; continue
        if _TROW.match(ln) and i + 1 < len(lines) and _TSEP.match(lines[i + 1]):
            j = i + 2
            while j < len(lines) and _TROW.match(lines[j]): j += 1
            head, body = _cells(ln), [_cells(r) for r in lines[i + 2:j]]
            th = "".join(f'<th scope="col">{inline(c, lang, cx)}</th>' for c in head)
            tb = "".join("<tr>" + "".join(f"<td>{inline(c, lang, cx)}</td>" for c in (r + [""] * len(head))[:max(len(head), len(r))]) + "</tr>" for r in body)
            out.append(f'<div class="pl-tbl" role="region" tabindex="0" aria-label="{esc(tx(lang, "tbl"))}"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'); i = j; continue
        if ln.startswith(">"):
            j, buf = i, []
            while j < len(lines) and lines[j].startswith(">"): buf.append(re.sub(r"^>\s?", "", lines[j])); j += 1
            out.append("<blockquote>" + render("\n".join(buf), lang, cx, ids=False)[0] + "</blockquote>"); i = j; continue
        m = _LI.match(ln)
        if m:
            kind = "ol" if m.group(2)[0].isdigit() else "ul"; items, j = [], i
            start = int(re.match(r"\d+", m.group(2)).group()) if kind == "ol" else 0
            while j < len(lines):
                mm = _LI.match(lines[j])
                if mm and (mm.group(2)[0].isdigit()) == (kind == "ol"): items.append(mm.group(3).strip()); j += 1; continue
                if lines[j].strip() and lines[j].startswith("  ") and items and not _LI.match(lines[j]): items[-1] += " " + lines[j].strip(); j += 1; continue
                break
            out.append(f"<{kind}" + (f' start="{start}"' if kind == "ol" and start > 1 else "") + ">" + "".join(f"<li>{inline(x, lang, cx)}</li>" for x in items) + f"</{kind}>"); i = j; continue
        j, buf = i, []
        while j < len(lines) and lines[j].strip() and not re.match(r"^(#{1,4}\s|```|>|\s*---+\s*$)", lines[j]) and not _LI.match(lines[j]) and not (_TROW.match(lines[j]) and j + 1 < len(lines) and _TSEP.match(lines[j + 1])):
            buf.append(lines[j]); j += 1
        out.append(para(buf)); i = j
    return "\n".join(out), heads


_UML = str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss"})


def fix_anchors(h, heads, cx):
    """Sprungmarken des Inhaltsverzeichnisses mit den Überschrift-IDs abgleichen (Doppelstriche und Nummern ignorieren); unbekannte: Hinweis im Build-Log."""
    ids = {x[2] for x in heads}
    flat = lambda a: re.sub(r"-+", "-", a.translate(_UML)).strip("-")
    by_flat = {}
    for x in heads: by_flat.setdefault(flat(x[2]), x[2]); by_flat.setdefault(re.sub(r"^\d+-", "", flat(x[2])), x[2])

    def fix(m):
        a = m.group(1)
        if a in ids or a.startswith("src-"): return m.group(0)
        n = by_flat.get(flat(a)) or by_flat.get(re.sub(r"^\d+-", "", flat(a)))
        if n: return f'href="#{n}"'
        cx.warn.append(f"Sprungmarke ohne Überschrift: #{a}"); return m.group(0)
    return re.sub(r'href="#([^"]+)"', fix, h)


_UNV_WORDS = r"(?:unverified|ungeprüft|ungepruft|unbelegt)"


def _unv_why(why):
    """Grund eines Markers für den Tooltip: Aufträge an die Redaktion ("vor Veröffentlichung bestätigen", "in dieser Sitzung", "check with ...") entfallen."""
    why = re.sub(r"<[^>]+>", "", why or "")
    why = re.sub(r"[;,]?\s*(?:confirm|check|verify|re-check)\b[^;\]]*?\bbefore (?:publication|go-live|publishing)\b", "", why, flags=re.I)
    why = re.sub(r"\s*\bin this (?:session|review)\b", "", why)
    why = re.sub(r"\s*\bin dieser Sitzung\b", "", why)
    why = re.sub(r"(?:^|[;.]\s*|,\s*)[^;.]*\b(?:prüfen|bestätigen|erfragen)\s*\.?\s*$", "", why.strip())   # Auftrag am Ende ("... anhand der Norm prüfen")
    why = re.sub(r"[;,]?\s*(?:die|den|das)?\s*[^;\]]*?\bvor (?:der )?Veröffentlichung\b[^;\]]*", "", why)
    why = re.sub(r"[;,]\s*(?:nur als internes Ziel verwenden|Die Anforderung des Kunden prüfen[^;\]]*)", "", why)
    why = re.sub(r"[;,]\s*(?:check (?:the|with) [^;\]]*|use as an internal target only)", "", why)
    return why.strip().strip(";,").strip().rstrip(".")


def _unv_tag(lang, why=""):
    why = _unv_why(why).replace('"', "&quot;")
    title = f"{tx(lang, 'unv_t')} {why[:1].upper() + why[1:]}." if why else esc(tx(lang, "unv_t"))
    return f'<sup class="pl-unv" title="{title}">{esc(tx(lang, "unv"))}</sup>'


def _unv(h, lang):
    """Marker im HTML -> kleines Etikett, der Grund steht im Tooltip: [unverified], [ungeprüft: Grund], [unbelegt; Grund], Grund mit Verweis [n];
    nachgestellt [Praxiswert, unbelegt], [practitioner range, unverified], [als Statistik unbelegt]."""
    h = re.sub(r"\[" + _UNV_WORDS + r"(?:\s*[:;]\s*|\s+)?((?:[^\[\]]|\[\d{1,3}\])*)\]", lambda m: _unv_tag(lang, m.group(1)), h, flags=re.I)
    return re.sub(r"\[([^\[\]<>]{1,80}?)[,;]?\s+" + _UNV_WORDS + r"\b([^\[\]<>]{0,160})\]", lambda m: _unv_tag(lang, (m.group(1) + " " + m.group(2).strip(" ;,")).strip()), h, flags=re.I)


def finish(h, n_sources, lang, dropped=()):
    """Nachbearbeitung: [12] -> Sprung zur Quelle, Marker [unverified]/[ungeprüft]/[unbelegt] -> kleiner Hinweis, "(planned)"/"(geplant)" entfällt."""
    h = re.sub(r"\s*\((?:planned|geplant)\)", "", h)
    h = _unv(h, lang)

    valid = n_sources if isinstance(n_sources, (set, frozenset)) else set(range(1, n_sources + 1))

    def cites(seg):
        def one(m):
            n = int(m.group(2))
            if n in valid: return f'{m.group(1)}<a class="pl-cite" href="#src-{n}">[{n}]</a>'
            return "" if n in dropped else m.group(0)   # Verweis auf eine entfallene interne Quelle verschwindet samt Leerzeichen davor
        return re.sub(r"(\s?)\[(\d{1,3})\]", one, seg)
    return re.sub(r">([^<]+)<", lambda m: ">" + cites(m.group(1)) + "<", h)


_DROP_SRC = re.compile(r"^(?:NEURONwriter\b|Competitor pages\b|Wettbewerberseiten\b|Wettbewerbsseiten\b)", re.I)
_URL = re.compile(r"(?<![\](\"'=])\bhttps?://[^\s<>)\]]+[^\s<>)\].,;:]")


_ST = r"(?:V|F|S|P)(?:-sister|-Schwester)?"   # Prüfstatus der Faktenprüfung in den Quellenlisten der neuen Leitfäden ((S) geprüft, (V-sister) beim Schwester-Leitfaden geprüft ...)


def _src_status(t):
    """Interne Prüfvermerke einer Quellenangabe entfernen (der Einleitungssatz, der sie erklärt, wird durch den Standardsatz ersetzt).
    Nur genau passende Formen: (S&OP), (UNS), (SMRP ...) bleiben."""
    t = re.sub(r"^\((?:\*|†|" + _ST + r")\)\s*", "", t.strip())                                   # (*) / (†) / (S) am Anfang
    t = re.sub(r"\s*\((?:[^()]*\b(?:sister|sibling|parent|related) (?:pillar|guide)s?\b|[^()]*`?[\w-]+\.md`?|via sibling pillar)[^()]*\)", "", t)   # geprüft beim Schwester-Leitfaden, Dateinamen
    t = re.sub(r"\(" + _ST + r"[;,]\s*re-fetched\b", "(accessed", t)                              # (F, re-fetched D ...) -> (accessed D ...)
    t = re.sub(r"\(re-fetched\b", "(accessed", t)
    t = re.sub(r"\s*\((?:[^()]*\bSchwester-?(?:Pillars?|Leitfadens?|leitfadens?|leitfäden|Clusters?)\b|über Schwester-Pillar)[^()]*\)", "", t)   # geprueft beim Schwester-Leitfaden
    t = re.sub(r"\(" + _ST + r"[;,:]\s*(?=[^()]*\))", "(", t)                                      # (V; vendor page) -> (vendor page)
    t = re.sub(r"\s*\(" + _ST + r"\)(?=\s*(?:[.;,]|$))", "", t)                                   # (S) (V) (F) (V-sister)
    t = re.sub(r"\s*\(" + _ST + r"$", "", t)                                                        # abgeschnittenes "(S" am Ende
    t = re.sub(r"\(erneut abgerufen\b", "(abgerufen", t)
    return t.strip()


def _unv_src(h, lang):
    """Marker in einer Quellenangabe: Etikett wie im Text, der Grund bleibt lesbar in Klammern (er nennt oft die Ersatzquelle mit Link)."""
    def one(m):
        why = re.sub(r"[;,]\s*$", "", m.group(1).strip())
        return _unv_tag(lang) + (f" ({why})" if why else "")
    return re.sub(r"\[" + _UNV_WORDS + r"(?:\s*[:;]\s*|\s+)?((?:[^\[\]])*)\]", one, h, flags=re.I)


def sources_html(md, lang, cx):
    """Quellenliste: Nummern bleiben erhalten (Verweise [n] im Text), interne Quellen (NEURONwriter-Analysen, Wettbewerberseiten) entfallen, Wettbewerber-Marken in
    Klammern ebenfalls; blosse Adressen werden zu Links; der Einleitungssatz ist ein Standardsatz. -> (html, Nummern der veröffentlichten Quellen, Nummern der entfallenen)."""
    items = []
    for ln in md.split("\n"):
        m = re.match(r"^\s*(\d{1,3})[.)]\s+(.*)$", ln)
        if m: items.append([int(m.group(1)), m.group(2)])
        elif items and ln.strip() and not ln.startswith(("#", ">")): items[-1][1] += " " + ln.strip()
    keep, dropped = [], set()
    for n, t in items:
        if _DROP_SRC.match(t.strip()) or re.search(r"\((?:competitor page|Wettbewerbsseite)\b", t, re.I): dropped.add(n); continue   # nur für die SERP-Analyse, im Text nicht zitiert
        t = re.sub(r"\s*\((?:competitor|Wettbewerber)\)", "", t, flags=re.I)
        t = re.sub(r"\((?:competitor|Wettbewerber), ", "(", t, flags=re.I)
        t = re.sub(r"\(used for the competitive analysis and as (?=a pointer)", "(", t)   # Arbeitsvermerke der Redaktion in Quellenangaben
        t = re.sub(r";?\s*re-checked in (?:the )?review round \d+", "", t)
        t = re.sub(r"\s*for the SERP re-check\b", "", t)
        t = re.sub(r"\s*für den SERP-Re-Check\b", "", t); t = re.sub(r";?\s*in Prüfrunde \d+ erneut geprüft", "", t)
        t = re.sub(r"\(genutzt für die Wettbewerbsanalyse und als (?=Verweis)", "(", t)
        t = _src_status(t)
        keep.append((n, _URL.sub(lambda u: f"[{u.group(0)}]({u.group(0)})", t)))
    lis = "".join(f'<li id="src-{n}" value="{n}">{_unv_src(inline(t, lang, cx), lang)}</li>' for n, t in keep)
    lead = f"<p>{esc(tx(lang, 'src_lead'))}</p>" if keep else ""
    return lead + f'<ol class="pl-src">{lis}</ol>', {n for n, _ in keep}, dropped


def faq_of(md):
    """FAQ-Fragen und Antworten aus dem Abschnitt "## FAQ"/"## Häufige Fragen" (### Frage, danach Absätze)."""
    out, inside, q, a = [], False, None, []
    for ln in md.split("\n"):
        m = re.match(r"^##\s+(.*)$", ln)
        if m:
            if q and a: out.append((q, " ".join(a)))
            q, a = None, []; inside = bool(re.match(r"(\d+\.\s*)?(FAQ|Häufige|Frequently)", m.group(1).strip(), re.I)); continue
        if not inside: continue
        m = re.match(r"^###\s+(.*)$", ln) or re.match(r"^\*\*(.+\?)\*\*\s*$", ln)
        if m:
            if q and a: out.append((q, " ".join(a)))
            q, a = m.group(1).strip(), []
        elif q and ln.strip(): a.append(ln.strip())
    if q and a: out.append((q, " ".join(a)))
    clean = lambda s: re.sub(r"\s+", " ", re.sub(r"\[(\d{1,3})\]|\[(?:unverified|ungeprüft|unbelegt)[^\]]*\]", "", re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", re.sub(r"[*`>]", "", s)))).strip()
    return [(clean(q), clean(a)[:1200]) for q, a in out if q and a][:12]


# ---------- Zuordnung der Blogbeiträge ----------
ASSIGN = {}   # (handle, slug) -> [pillar-ids nach Güte]
CLUSTER = {}  # pillar-id -> [post, ...] nach Güte
ASSIGN_DE = {}   # (handle, slug) -> bester Leitfaden mit deutscher Fassung (Kasten auf deutschen und übersetzten Blogseiten, wenn der erste nur Englisch ist)
MIXED = {}       # pillar-id -> CLUSTER + CLUSTER_DE gemeinsam nach Güte (Seiten ausser Englisch)
SCORES = {}      # (handle, slug) -> [(Guete, pillar-id)] ab 2 Punkten, nach Guete (Rueckfall je Sprache: article_box, related)
POOL = {}        # (handle, slug) -> (Beitrag, Datum) der zugeordneten englischen Originalbeitraege
MIXED_L = {}     # Sprache (ausser en/de) -> {pillar-id: [post, ...]} wie MIXED, Rueckfall auf den besten Leitfaden MIT Fassung dieser Sprache
CLUSTER_DE = {}  # pillar-id -> weitere Beiträge, die nur über ASSIGN_DE zugeordnet sind (Liste "Vertiefen" der deutschen und übersetzten Seiten)


def _norm(x):
    return re.sub(r"[^a-z0-9]+", " ", (x or "").lower()).strip()


def _match(p, post):
    """Güte der Zuordnung: Entitäts-Thema 2 Punkte; Slug-Muster (an Wortgrenzen) 2 Punkte, nur Titel 1 Punkt."""
    topics = set(post.get("topics") or [])
    hit = 0
    for t in p.get("topics", []):
        if t.endswith("*"): hit += sum(1 for x in topics if x.startswith(t[:-1]))
        elif t in topics: hit += 1
    rx, rr = p.get("re"), 0
    if rx:
        pat = f"(?<![a-z0-9])(?:{rx})(?![a-z0-9])"
        if re.search(pat, _norm(post.get("slug"))): rr = 2
        elif re.search(pat, _norm(post.get("title"))): rr = 1
    sc = 2 * hit + rr
    return max(sc, 4) if post.get("slug") in (p.get("pins") or ()) else sc   # fest zugeordnete Beiträge (pins) zählen mindestens als deutlicher Treffer


def assign(posts):
    """Ordnet live veröffentlichte englische Originalbeiträge den Pillars zu (Themen und Slug-Muster)."""
    ASSIGN.clear(); CLUSTER.clear(); ASSIGN_DE.clear(); CLUSTER_DE.clear(); SCORES.clear(); POOL.clear(); MIXED_L.clear()
    pool = [x for x in posts if (x.get("lang") or "en") == "en" and not x.get("tr_of") and x.get("slug") and x.get("handle")]
    for p in pillars(): CLUSTER[p["id"]] = []; CLUSTER_DE[p["id"]] = []
    de_ok = {p["id"] for p in pillars() if p["slug"].get("de")}
    for post in pool:
        sc = sorted(((_match(p, post), -i, p["id"]) for i, p in enumerate(pillars())), reverse=True)
        keep = []
        for k, (s, _, pid) in enumerate(sc[:2]):   # erster Pillar ab 2 Punkten, zweiter nur bei deutlichem Treffer (ab 4)
            if s >= (2 if k == 0 else 4): keep.append((s, pid))
        key = (post["handle"], post["slug"])
        if keep: ASSIGN[key] = [pid for _, pid in keep]
        for s, pid in keep: CLUSTER[pid].append((s, post.get("published") or 0, post))
        SCORES[key] = [(s, pid) for s, _, pid in sc if s >= 2]   # alle Treffer nach Guete (Rueckfall je Sprache in article_box und related)
        POOL[key] = (post, post.get("published") or 0)
        de = next(((s, pid) for s, _, pid in sc if pid in de_ok), None)   # wie vor dem Ausbau: bester Leitfaden unter denen mit deutscher Fassung
        if de and de[0] >= 2:
            ASSIGN_DE[key] = de[1]
            if de[1] not in ASSIGN.get(key, ()): CLUSTER_DE[de[1]].append((de[0], post.get("published") or 0, post))
    srt = lambda l: [x[2] for x in sorted(l, key=lambda y: (-y[0], -y[1]))]
    MIXED.clear()
    for pid in CLUSTER:
        MIXED[pid] = srt(CLUSTER[pid] + CLUSTER_DE[pid])   # andere Sprachen: beide Listen gemeinsam nach Güte, dann Datum
        CLUSTER[pid] = srt(CLUSTER[pid]); CLUSTER_DE[pid] = srt(CLUSTER_DE[pid])
    return {pid: len(v) for pid, v in CLUSTER.items()}


def related(pid, lang):
    """Zugeordnete Beiträge eines Leitfadens für Seiten dieser Sprache: en wie assign; andere Sprachen zusätzlich die Beiträge, deren erster Leitfaden
    keine Fassung der Sprache hat (dort gilt der beste Leitfaden mit Fassung der Sprache: de über ASSIGN_DE, übersetzte Sprachen über SCORES), nach Güte."""
    if lang == "en": return CLUSTER.get(pid, [])
    if lang == "de": return MIXED.get(pid, [])
    if lang not in MIXED_L:   # übersetzte Sprachen: neue Leitfäden gibt es dort erst nach dem Übersetzungslauf, ihre Beiträge bleiben beim bisherigen Leitfaden
        acc = {q["id"]: [] for q in pillars()}
        for key, (post, pub) in POOL.items():
            sc = {x: s for s, x in SCORES.get(key, ())}
            for x in ASSIGN.get(key, ()): acc[x].append((sc.get(x, 0), pub, post))
            fb = next((x for s, x in SCORES.get(key, ()) if has(by_id(x), lang)), None)   # bester Leitfaden mit Fassung der Sprache (wie ASSIGN_DE für de)
            if fb and fb not in ASSIGN.get(key, ()): acc[fb].append((sc[fb], pub, post))
        MIXED_L[lang] = {x: [y[2] for y in sorted(v, key=lambda y: (-y[0], -y[1]))] for x, v in acc.items()}
    return MIXED_L[lang].get(pid, [])


def _post_url(BASE, post, lang):
    return f"{BASE}{lp(lang)}/community/u/{post['handle']}/blog/{post['slug']}/"


def article_box(post, lang, BASE):
    """Kasten "Teil des Lernpfads" unter einem Blogbeitrag (nur freigegebene Sprachen, nur zugeordnete Beiträge)."""
    if lang not in active() or not indexed(lang): return ""   # Blogseiten verlinken nur auf freigegebene Sprachfassungen (die anderen sind noindex)
    key = (post.get("handle"), post.get("slug"))
    ids = ASSIGN.get(key)
    if not ids: return ""
    p = next((q for q in map(by_id, ids) if q and has(q, lang)), None)   # erster zugeordneter Leitfaden MIT Fassung der Sprache
    if not p and lang != "en": p = next((q for q in (by_id(pid) for _, pid in SCORES.get(key, ())) if q and has(q, lang)), None)   # erster ohne Fassung der Sprache: bester mit Fassung
    if not p or not has(p, lang): return ""
    st = "margin:1.5em 0;padding:.8em 1em;border:1px solid var(--bd,#ccd);border-left:4px solid var(--ac,#0a6);border-radius:.4em"   # inline: Blogseiten laden das CSS der Pillar-Seiten nicht
    return (f'<aside class="pl-box" style="{st}" aria-label="{esc(tx(lang, "part"))}"><p class="mut" style="margin:.3em 0">{esc(tx(lang, "part"))}: <a href="{path_url(BASE, lang)}">{esc(registry()["path"]["title"][lang])}</a></p>'
            f'<p style="margin:.3em 0"><a href="{url(BASE, p, lang)}"><b>{esc(p["label"][lang])}</b></a> · {esc(tx(lang, "read"))}</p></aside>')


# ---------- Abschlusstest ----------
# Fragen ohne Loesung: data/pillar_quiz.json (tools/pillar_quiz.py). Die Antworten liegen nur im Worker (D1, worker/src/learnquiz.js); die Seite bettet je
# Sprache nur id, Frage und Optionen ein. Fehlt die Datei oder ist sie leer, zeigen Kasten und Testseite "Test folgt in Kürze".
QUIZ_FILE = ROOT / "data" / "pillar_quiz.json"
PER_PILLAR, PASS_PCT, MAX_TRIES = 3, 80, 3   # wie worker/src/learnquiz.js (PER_PILLAR, PASS_PCT, MAX_ATTEMPTS)
QUIZ_TARGET, PER_MIN, PER_MAX = 30, 2, 3   # wie worker/src/learnquiz.js: Fragen je Leitfaden-Gruppe = per_group(Zahl der Gruppen mit Fragen)


def per_group(n_groups):
    """Fragen je Leitfaden-Gruppe: gleichmäßig über alle Gruppen mit Fragen, Ziel QUIZ_TARGET, je Gruppe PER_MIN bis PER_MAX
    (10 Gruppen: 3 -> 30 Fragen; 15: 2 -> 30; 20: 2 -> 40). Gleiche Formel wie perGroup im Worker."""
    return min(PER_MAX, max(PER_MIN, -(-QUIZ_TARGET // max(1, n_groups))))
QUIZ_KEYS = ("id", "q", "opts")   # nur diese Felder einer Frage erreichen die Seite


def quiz_doc():
    """Inhalt von data/pillar_quiz.json für den Pfad dieser Registry, sonst {} (Datei fehlt, kaputt oder für einen anderen Pfad)."""
    try: d = json.loads(QUIZ_FILE.read_text("utf-8"))
    except (OSError, ValueError): return {}
    if not isinstance(d, dict) or not isinstance(d.get("pillars"), dict): return {}
    return d if d.get("path", registry()["path"]["id"]) == registry()["path"]["id"] else {}


def _clean_q(x):
    if not isinstance(x, dict): return None
    qid, q, opts = x.get("id"), x.get("q"), x.get("opts")
    if not (isinstance(qid, str) and re.fullmatch(r"[a-z0-9][a-z0-9-]{1,80}-\d{1,3}", qid) and isinstance(q, str) and q.strip()): return None
    if not (isinstance(opts, list) and 2 <= len(opts) <= 4 and all(isinstance(o, str) and o.strip() for o in opts)): return None
    return {"id": qid, "q": q.strip(), "opts": [o.strip() for o in opts]}


def quiz_groups(doc, lang, guide_url):
    """Fragen der Seite je Leitfaden in Lernreihenfolge: [{id, t (Titel), u (Adresse), qs: [{id, q, opts}]}]. Sprache des Tests: de oder en (andere Sprachen: en);
    fehlt einem Leitfaden die deutsche Fassung, gilt die englische."""
    ql = "de" if lang == "de" else "en"
    out = []
    for p in order():
        d = (doc.get("pillars") or {}).get(p["id"]) or {}
        if not isinstance(d, dict): continue
        qs = [c for c in (_clean_q(x) for x in (d.get(ql) or d.get("en") or [])) if c]
        if qs: out.append({"id": p["id"], "t": p["label"][lang], "u": guide_url(p), "qs": qs})
    return out


def quiz_numbers(groups):
    """-> (Fragen je Versuch, nötig zum Bestehen). Je Gruppe per_group(Zahl der Gruppen) Fragen; ohne Fragen: Annahme für alle Leitfäden des Pfads."""
    if groups:
        k = per_group(len(groups)); n = sum(min(k, len(g["qs"])) for g in groups)
    else:
        n = per_group(len(order())) * len(order())
    return n, -(-n * PASS_PCT // 100)


def quiz_url(BASE, lang):
    return path_url(BASE, lang) + "test/"


def _asset_v(name):
    import hashlib
    try: return hashlib.sha1((ROOT / "assets" / name).read_bytes()).hexdigest()[:8]
    except OSError: return "0"


def quiz_box(lang, BASE, groups, progress=False):
    """Kasten "Abschlusstest & Zertifikat" unter den Stufen der Pfadseite; progress: Zeile "Noch offen" (fuellt assets/learnprogress.js nach dem Opt-in)."""
    n, need = quiz_numbers(groups)
    facts = [qx(lang, "q_free"), qx(lang, "q_login_need"), qx(lang, "q_count", n=n, g=len(groups) or len(order()), k=per_group(len(groups) or len(order()))), qx(lang, "q_pass", pct=PASS_PCT, need=need, n=n),
             qx(lang, "q_tries", m=MAX_TRIES), qx(lang, "q_certmail")]
    act = (f'<p><a class="btn main" href="{quiz_url(BASE, lang)}">{esc(qx(lang, "q_go"))}</a></p>' if groups
           else f'<p class="pl-soon"><strong>{esc(qx(lang, "q_soon"))}</strong></p>')
    qo = f'<p class="pl-qopen"{lp_en(lang)}></p>' if progress else ""   # lang="en": englische Ersatztexte des Skripts (wie Kasten und Endzeile)
    return (f'<section class="pl-box pl-quiz" aria-labelledby="pl-quiz-h"><h2 id="pl-quiz-h">{esc(qx(lang, "q_box"))}</h2><p>{esc(qx(lang, "q_box_lead"))}</p>'
            f'<ul>{"".join(f"<li>{esc(x)}</li>" for x in facts)}</ul>{qo}{act}</section>')


# ---------- Lernfortschritt (Opt-in, assets/learnprogress.js) ----------
LP_KEYS = tuple(k for k in UI if k.startswith("lp_"))
LP_LOGIN = ("linkedin", "microsoft", "google")   # Anmeldelinks im Kasten der Pfadseite (wie der Rueckfall in assets/learnquiz.js), ohne Abfrage von /api/providers
# Vor dem ersten Bild: hat der Browser den Opt-in schon (localStorage m365-learn, nur gelesen), gilt die Klasse lpx-on und der Kasten zeigt gleich den Platz fuer
# den Stand statt des Opt-in-Texts (kein Sprung, wenn das Skript ihn fuellt). Ohne Opt-in wird nichts geschrieben.
LPX_EARLY = '<script>try{if(JSON.parse(localStorage.getItem("m365-learn")||"{}").on===1)document.documentElement.classList.add("lpx-on")}catch(e){}</script>'
LPX_CSS = """<style>
.pl-lpx{margin:.4em 0 1.4em;padding:.7em 1em;border:1px solid var(--bd,#ccd);border-radius:.5em;background:var(--card,transparent);font-size:.95em}
.pl-lpx p{margin:.25em 0}.pl-lpx .btn{margin:.2em 0}.lpx-t{font-size:.88em;color:var(--mut,#667)}
.lpx-a p{display:flex;flex-wrap:wrap;align-items:center;gap:.3em .8em}.lpx-a .btn{margin:0}
.lpx-b{display:none}.lpx-on .lpx-a{display:none}.lpx-on .lpx-b{display:block;min-height:4.8em}.lpx-on .pl-lpx[data-k="p"] .lpx-b{min-height:12em}
@media (max-width:40em){.lpx-on .lpx-b{min-height:9.8em}.lpx-on .pl-lpx[data-k="p"] .lpx-b{min-height:22.5em}}
.lpx-s{font-size:.88em;color:var(--mut,#667)}.lpx-l{background:none;border:0;padding:0;font:inherit;color:var(--ac,#0a6);text-decoration:underline;cursor:pointer}
.lpx-bar{display:block;width:100%;max-width:24em;height:.55em;accent-color:var(--ac,#0a6);margin:.3em 0}
.pl-done{min-height:1.6em;margin:1.2em 0}.pl-qopen{display:none}.lpx-on .pl-qopen{display:block;min-height:3em}
.pl-step-n.ok{background:var(--f-ok,#1e7a4a);color:transparent;position:relative}.pl-step-n.ok::after{content:"✓";position:absolute;inset:0;color:#fff}
.lpx-on a[data-cid]::before,.lpx-on .pl-vline a[data-vid]::before{content:"";display:inline-block;width:1.1em}
a[data-cid].ok::before,.pl-vline a[data-vid].ok::before{content:"✓";color:var(--f-ok,#1e7a4a)}.pl-card h3 a.lpx-ok::before{content:"✓ ";color:var(--f-ok,#1e7a4a)}
.pl-vth{position:relative}.pl-vok{position:absolute;top:.4em;inset-inline-start:.4em;padding:.1em .45em;border-radius:.4em;background:rgba(0,0,0,.72);color:#fff;font-size:.8em;font-weight:600}
</style>"""


def progress_on():
    """Lernfortschritt an? Code-Schalter PROGRESS und optional "progress": false am Pfad in data/pillars.json."""
    return bool(PROGRESS) and registry()["path"].get("progress", True) is not False


def lp_privacy(BASE, lang):
    return f"{BASE}/datenschutz/#lernpfad-fortschritt" if lang == "de" else f"{BASE}/privacy/#learning-progress"


def lp_en(lang):
    """ ' lang="en"', solange die Texte des Kastens in dieser Sprache auf Englisch zurueckfallen (uebersetzte Sprachen ohne lp_*-Overlay; Screenreader)."""
    return ' lang="en"' if lang not in LANGS and not ((overlay().get("ui") or {}).get(lang) or {}).get("lp_box") else ""


def lp_box(lang, BASE, k):
    """Kasten "Ihr Lernfortschritt" unter der Meta-Zeile (Leitfaden: nach dem Kopfbild). Statisch der Opt-in, kompakt (Knopf ohne JS deaktiviert, ein Satz,
    Link zum Datenschutz); nach dem Opt-in fuellt assets/learnprogress.js .lpx-b (fester Mindestplatz je Breite, kein Layout-Sprung; aria-live setzt das Skript
    erst nach dem ersten Bild). data-nosnippet: kein Suchsnippet aus dem Kasten."""
    return (f'{LPX_EARLY}<div class="pl-lpx" id="lpx" data-k="{k}"{lp_en(lang)} data-nosnippet><p class="lpx-h"><b>{esc(tx(lang, "lp_box"))}</b></p>'
            f'<div class="lpx-a"><p><button type="button" class="btn main" id="lpx-save" disabled>{esc(tx(lang, "lp_save"))}</button>'
            f'<span class="lpx-t">{esc(tx(lang, "lp_optin"))} <a href="{lp_privacy(BASE, lang)}" rel="nofollow">{esc(tx(lang, "lp_privacy"))}</a></span></p></div>'
            '<div class="lpx-b"></div></div>')


def lp_done(lang, BASE):
    """Zeile am Artikelende: statisch der Link zur Pfadseite, nach dem Lesen "✓ Gelesen · Als ungelesen markieren" (assets/learnprogress.js)."""
    return f'<p class="pl-done"{lp_en(lang)}><a href="{path_url(BASE, lang)}">{esc(tx(lang, "lp_overview"))}</a></p>'


# Ueberschrift, hoechstens ein kurzer Absatz (z. B. "<p><strong>Teil A</strong></p>" bei ifakt-polaris), dann die Liste
_TOC_RX = re.compile(r'<h([23]) id="([^"]+)"[^>]*>(?:(?!</h[1-6]>).)*</h\1>\s*(?:<p>(?:(?!</p>).){0,200}</p>\s*)?<(ul|ol)>((?:(?!</\3>).)*)</\3>', re.S)
_HEAD_RX = re.compile(r'<h[2-4](?: id="([^"]*)")?[^>]*>(.*?)</h[2-4]>', re.S)


def _plain(x):
    """Text einer Ueberschrift bzw. eines Listenpunkts zum Vergleich (ohne Tags, ohne fuehrende Nummer "1." / "1)")."""
    x = re.sub(r"\s+", " ", _html.unescape(re.sub(r"<[^>]+>", "", x))).strip()
    return re.sub(r"^\d{1,3}[.)]\s*", "", x).casefold()


def _names(item, ids, texts):
    """Nennt der Listenpunkt eine Ueberschrift des Artikels? Sprungmarke auf deren ID oder (auch ohne Link) ihr Text - Uebersetzungen weichen in
    Verzeichnis und Ueberschrift oft leicht ab, daher Aehnlichkeit >= 0.6 statt Gleichheit."""
    a = re.match(r'\s*<a href="#([^"]*)"', item)
    if a and _html.unescape(a.group(1)) in ids: return True
    if re.search(r'href="(?!#)', item): return False
    x = _plain(item)
    if not x or len(x) > 160: return False
    if x in texts: return True
    for t in texts:
        m = difflib.SequenceMatcher(None, x, t)
        if m.real_quick_ratio() >= 0.6 and m.quick_ratio() >= 0.6 and m.ratio() >= 0.6: return True
    return False


def toc_ids(body):
    """IDs der Inhaltsverzeichnis-Ueberschriften im gerenderten Artikel (in jeder Sprache): Ueberschrift, direkt darunter eine Liste mit mindestens
    3 Punkten, die zu mindestens 70 % je eine spaetere Ueberschrift des Artikels nennen - als Sprungmarke (href="#id") oder, ohne Links (z. B.
    manufacturing-kpis), mit deren Text. Gewoehnliche Listen (Saetze, Quellenverweise wie #src-1) sind keine Verzeichnisse. Die Lesestelle wird dort nie
    gespeichert."""
    out = []
    for m in _TOC_RX.finditer(body):
        lis = re.findall(r"<li[^>]*>(.*?)</li>", m.group(4), re.S)
        if len(lis) < 3: continue
        hs = _HEAD_RX.findall(body[m.end():])
        ids, texts = {_html.unescape(i) for i, _ in hs if i}, {_plain(t) for _, t in hs}
        if sum(_names(x, ids, texts) for x in lis) >= 0.7 * len(lis): out.append(_html.unescape(m.group(2)))
    return out


# Texte, die das Skript braucht (die statischen lp_box, lp_save, lp_optin, lp_privacy, lp_overview stehen schon im HTML); je Seitenart nur die noetigen
LP_JS_ALL = ("lp_local", "lp_synced", "lp_sync_err", "lp_signin", "lp_off", "lp_off_q", "lp_off_acc", "lp_del_pend", "lp_auto", "lp_read")
LP_JS = {"g": LP_JS_ALL + ("lp_unread", "lp_resume", "lp_started", "lp_opened"),
         "p": LP_JS_ALL + ("lp_prog", "lp_prog_dd", "lp_cont", "lp_cont_at", "lp_open_q", "lp_more", "lp_ready", "lp_reset", "lp_reset_q", "lp_reset_q_acc")}
LP_JS["c"] = LP_JS["g"]


def lp_data(g, lang, k, id_="", mins=0, toc=(), guides=(), deep=()):
    """Konfiguration fuer assets/learnprogress.js (#lpx-data, Muster #lq-data): API (Staging: Staging-API ueber g["api"]), Pfad, Sprache, Seite
    (k = g Leitfaden, c Vertiefung, p Pfadseite), Texte LP_JS[k]; auf der Pfadseite die Leitfaeden und Vertiefungen [id, Titel, Adresse, Sprache der Seite]
    in Lernreihenfolge."""
    cfg = {"api": g.get("api", "https://api-dub.m365.fm"), "path": registry()["path"]["id"], "lang": lang, "k": k, "privacy": lp_privacy(g["BASE"], lang),
           "login": list(LP_LOGIN), "t": {x: tx(lang, x) for x in LP_JS[k]}}
    if id_: cfg.update(id=id_, min=int(mins), toc=list(toc))
    if guides or deep: cfg.update(g=[list(x) for x in guides], c=[list(x) for x in deep])
    return '<script type="application/json" id="lpx-data">' + json.dumps(cfg, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>"


def lp_article(lang, k, id_, mins):
    """Attribute am Artikel (Marker data-lpx: generate_site.page bindet assets/learnprogress.js nur dann ein)."""
    return f' data-lpx="{esc(registry()["path"]["id"])}" data-k="{k}" data-id="{esc(id_)}" data-l="{lang}" data-min="{int(mins)}"'


LP_END = '<span class="pl-end" aria-hidden="true"></span>'


def lp_parts(g, lang, k, id_, mins, body):
    """-> (Attribute am Artikel, Kasten, Ende-Marker, Zeile am Ende samt Konfiguration, CSS); alles leer ohne Lernfortschritt (HTML wie vorher)."""
    if not progress_on(): return "", "", "", "", ""
    BASE = g["BASE"]
    return (lp_article(lang, k, id_, mins), lp_box(lang, BASE, k), LP_END,
            lp_done(lang, BASE) + lp_data(g, lang, k, id_, mins, toc_ids(body)), LPX_CSS)


JS_KEYS = ("q_loading", "q_login_h", "q_result_h", "q_login","q_signin", "q_start", "q_resume", "q_left", "q_none_left", "q_best", "q_of", "q_progress", "q_valid", "q_submit", "q_missing", "q_noq",
           "q_result", "q_passed", "q_failed", "q_by_guide", "q_reread", "q_review", "q_right", "q_wrong", "q_yours", "q_correct", "q_noans", "q_retry", "q_expired",
           "q_passed_before", "q_cert_h", "q_cert_lead", "q_name", "q_consent", "q_privacy", "q_cert_btn", "q_cert_ok", "q_cert_view", "q_cert_pdf", "q_linkedin",
           "q_cert_off", "q_cert_err", "q_err_name", "q_err_consent", "q_err_rate", "q_err", "q_soon", "q_err_name_url", "q_hidden", "q_hidden_noans", "q_outdated",
           "q_mail_to", "q_mail_src_account", "q_mail_need", "q_mail_none", "q_mail_btn", "q_mail_other", "q_mail_hint", "q_mail_ok", "q_mail_wrong",
           "q_mail_unverified", "q_mail_session", "q_mail_cancel", "q_err_need_email")

QUIZ_CSS = """<style>
.lq-facts{margin:.6em 0 1.2em;padding-left:1.2em}.lq-facts li{margin:.2em 0}
#lq-app{margin:1.5em 0 2em}#lq-app h2{margin-top:1.2em}
.lq-g{margin:2.2em 0 .2em;font-size:1.25rem}.lq-g a{font-size:.8rem;font-weight:500;margin-inline-start:.6em}
.lq-form .qq{margin:1.2em 0 1.6em}html:has(.lq-form){scroll-padding-bottom:7em}
.lq-bar{position:sticky;bottom:0;z-index:5;display:flex;flex-wrap:wrap;align-items:center;gap:.6em 1em;margin:1.5em 0 0;padding:.7em 0;background:var(--bg);border-top:1px solid var(--bd)}
.lq-bar progress{flex:1 1 8em;height:.55em;accent-color:var(--ac)}.lq-bar span{font-size:.92em;color:var(--mut)}
.lq-btns{display:flex;flex-wrap:wrap;gap:.6em;margin:1em 0}
.lq-big{font-size:1.25rem;font-weight:700;margin:.4em 0}
.lq-ok{color:var(--f-ok,#1e7a4a)}.lq-no{color:var(--f-err,#b3261e)}
.lq-pp{padding-left:1.2em}.lq-pp li{margin:.35em 0}
.lq-rev ol{padding-left:1.2em}.lq-rev li{margin:1.1em 0}.lq-rev p{margin:.25em 0}.lq-rev summary{cursor:pointer;font-weight:700;padding:.4em 0}
.lq-cert{margin:1.5em 0;padding:1em;border:1px solid var(--bd);border-radius:.5em;background:var(--card)}
.lq-cert label{display:block;margin:.9em 0 .3em;font-weight:600}.lq-cert input:not([type=checkbox]){width:100%;max-width:28em}
.lq-cert .lq-chk{display:flex;gap:.6em;align-items:flex-start;font-weight:400;line-height:1.45}.lq-chk input{margin-top:.25em;width:18px;height:18px;flex:none;accent-color:var(--ac)}
.lq-err{color:var(--f-err,#b3261e);font-weight:600}
.lq-mail{margin:.8em 0}.lq-mail p{margin:.4em 0}.lq-to{font-weight:600;overflow-wrap:anywhere}.lq-mail .btn{white-space:normal;text-align:center}
</style>"""


def quiz_page(g, lang, groups, pa, crumbs0, langs, urls=None, n_groups=None, texts=None):
    """Testseite (noindex, nicht in der Sitemap): Fragen der Sprache als JSON, Ablauf in assets/learnquiz.js.
    Fuer weitere Pfade (Video-Vorbereitungskurse, site_courses.py): urls(lang) -> (Testseite, Pfadseite), n_groups = Zahl der Gruppen ohne Fragen,
    texts = {Schluessel: Text} ersetzt einzelne Texte (z. B. "Leitfaden" -> "Modul")."""
    BASE, api = g["BASE"], g.get("api", "https://api-dub.m365.fm")
    tu, pu = urls(lang) if urls else (quiz_url(BASE, lang), path_url(BASE, lang))
    title = pa["title"][lang]
    ng = len(groups) or n_groups or len(order())
    n, need = quiz_numbers(groups) if groups or not n_groups else (per_group(ng) * ng, -(-per_group(ng) * ng * PASS_PCT // 100))
    def T(key, **kw):
        if texts and key in texts:
            s = texts[key]
            for a, v in kw.items(): s = s.replace("{" + a + "}", str(v))
            return s
        return qx(lang, key, **kw)
    facts = [T("q_free"), T("q_login_need"), T("q_count", n=n, g=ng, k=per_group(ng)), T("q_pass", pct=PASS_PCT, need=need, n=n),
             T("q_tries", m=MAX_TRIES), T("q_certmail")]
    crumbs = crumbs0 + [(qx(lang, "q_crumb"), tu)]
    nav = '<nav aria-label="breadcrumb">' + " › ".join(f'<a href="{x}">{esc(t)}</a>' for t, x in crumbs[:-1]) + f" › {esc(crumbs[-1][0])}</nav>"
    head = (f'{CSS}{QUIZ_CSS}{nav}<h1>{esc(T("q_box"))}</h1><p class="pl-meta">{esc(T("path") if texts and "path" in texts else tx(lang, "path"))}: <a href="{pu}">{esc(title)}</a></p>'
            f'<ul class="lq-facts">{"".join(f"<li>{esc(x)}</li>" for x in facts)}</ul>')
    if groups:
        priv = f"{BASE}/datenschutz/#lernpfad-zertifikat" if lang == "de" else f"{BASE}/privacy/#learning-path-certificate"
        cfg = {"api": api, "lang": lang, "qlang": "de" if lang == "de" else "en", "path": pa["id"], "privacy": priv, "pathUrl": pu, "max": MAX_TRIES,
               "t": {k: (texts or {}).get(k) or tx(lang, k) for k in JS_KEYS}}
        data = {"path": pa["id"], "lang": cfg["qlang"], "groups": groups}
        js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
        app = (f'<p>{esc(T("q_intro"))}</p><p id="lq-status" class="lq-err" role="alert"></p><div id="lq-app"><p class="mut">{esc(qx(lang, "q_loading"))}</p>'
               f'<noscript><p><strong>{esc(qx(lang, "q_nojs"))}</strong></p></noscript></div>'
               f'<script type="application/json" id="lq-data">{js(data)}</script><script>window.M365LQ={js(cfg)}</script>'
               f'<script defer src="{BASE}/assets/learnquiz.js?v={_asset_v("learnquiz.js")}"></script>')
    else:
        app = f'<div class="pl-box"><p><strong>{esc(qx(lang, "q_soon"))}</strong></p></div>'
    b = _shell(g, lang, head + app + f'<p><a href="{pu}">{esc(T("q_back"))}</a></p>')
    ld = [_crumb_ld(BASE, crumbs)]
    switch = {l: (urls(l)[0] if urls else quiz_url(BASE, l)) for l in langs}
    return g["page"](lang, T("q_seo", path=title), T("q_desc", path=title, n=n), tu, b, None, ld, og_type="website", noindex=True, switch=switch)


# ---------- Seiten ----------
CSS = """<style>
.pl-meta{color:var(--mut,#667);font-size:.92em;margin:.2em 0 1em}
.pl-art{max-width:46em}
.pl-art h2{margin-top:1.8em;scroll-margin-top:5em}.pl-art h3,.pl-art h4{scroll-margin-top:5em}
.pl-art blockquote{margin:1.2em 0;padding:.6em 1em;border-left:4px solid var(--ac,#0a6);background:rgba(120,140,150,.1);border-radius:0 .4em .4em 0}
.pl-art blockquote p{margin:.4em 0}
.pl-tbl{overflow-x:auto;margin:1em 0}.pl-tbl table{border-collapse:collapse;min-width:100%;font-size:.94em}
.pl-tbl th,.pl-tbl td{border:1px solid var(--bd,#ccd);padding:.4em .6em;text-align:left;vertical-align:top}
.pl-tbl th{background:rgba(120,140,150,.14)}
.pl-art pre{overflow-x:auto;padding:.8em;background:rgba(120,140,150,.12);border-radius:.4em}
.pl-unv{font-size:.7em;color:#b45;border:1px solid currentColor;border-radius:.6em;padding:0 .4em;margin-left:.15em;white-space:nowrap}
.pl-cite{text-decoration:none;font-size:.85em}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .pl-unv{color:#f4a3b6}}
:root[data-theme="dark"] .pl-unv{color:#f4a3b6}
.pl-src li{margin:.35em 0;overflow-wrap:anywhere}
.pl-step{display:flex;gap:1em;flex-wrap:wrap;margin:2em 0}.pl-step a{flex:1 1 14em;display:block;padding:.8em 1em;border:1px solid var(--bd,#ccd);border-radius:.5em;text-decoration:none}
.pl-step small{display:block;color:var(--mut,#667)}
.pl-box{margin:1.5em 0;padding:.8em 1em;border:1px solid var(--bd,#ccd);border-left:4px solid var(--ac,#0a6);border-radius:.4em}.pl-box p{margin:.3em 0}
.pl-stage{margin:2em 0 .4em}.pl-step-n{display:inline-block;min-width:2em;height:2em;line-height:2em;text-align:center;border-radius:50%;background:var(--ac,#0a6);color:#fff;margin-right:.5em;font-weight:700}
.pl-card{border:1px solid var(--bd,#ccd);border-radius:.5em;padding:1em;margin:.8em 0}.pl-card h3{margin:.1em 0 .3em}.pl-card ul{margin:.4em 0 0;padding-left:1.2em}
.pl-dd{margin:.6em 0 0}.pl-dd b{display:block;font-size:.92em}.pl-deep li{margin:.35em 0}.pl-deep small{color:var(--mut,#667)}
.pl-see{margin:.3em 0 .8em;font-size:.95em}
</style>"""


_DISC = re.compile(r"Note:|Offenlegung|Hinweis: Der Autor|Disclosure|vendor of iFAKT|Anbieter von iFAKT", re.I)


def _author_html(md, lang, cx, box=None):
    """Autorenbox der Seite: der vorhandene Kasten des Profils mirko-p (Foto, Kurzvita, Expertise; generate_site.author_box) plus der iFAKT-Hinweis aus der Datei.
    Ohne Kasten (z. B. im Test) der Text der Datei."""
    md = re.sub(r"^\*\[(?:Editor|Redaktion)[^\n]*\]\*\s*$", "", md, flags=re.M)   # Platzhalter für die Redaktion nie veröffentlichen
    if box:
        disc = [p for p in re.split(r"\n\s*\n", md) if _DISC.search(p)]
        return box(lang) + (render("\n\n".join(disc), lang, cx, ids=False)[0] if disc else f"<p><strong>{esc(tx(lang, 'disc'))}</strong></p>")   # Pflichthinweis zu iFAKT auf jeder Seite
    return render(md, lang, cx, ids=False)[0]


def _article(p, lang, BASE, cx):
    d = parse_file(pillar_file(p, lang))
    if not d or not d["h1"] or not d["article"]: return None
    src_html, n_src, dropped = sources_html(d["sources"], lang, cx) if d["sources"] else ("", set(), set())
    body, heads = render(d["article"], lang, cx)   # weitere Teile ("# Teil") werden gleichrangige h2, kein Sprung in der Hierarchie
    body = fix_anchors(body, heads, cx)
    body = finish(body, n_src, lang, dropped)
    return d, body, src_html, heads


def _shell(g, lang, b, wide="56em"):
    BASE, header, footer, footer_en, LANGS_ = g["BASE"], g["header"], g["footer"], g["footer_en"], g["LANGS"]
    return f'{header(lang, "")}<main class="wrap" style="max-width:{wide}">{b}</main>{footer(lang) if lang in LANGS_ else footer_en()}'


def _crumb_ld(BASE, items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(items)]}


def hub_card(lang, BASE):
    """Karte des Lernpfads für die Lern-Hubs /learn/ (en) und /de/learn/."""
    if lang not in active() or not registry().get("path"): return ""
    pa = registry()["path"]
    return f'<a class="ln-card" href="{path_url(BASE, lang)}"><b>{esc(pa["title"][lang])}</b><span>{esc(pa["short"][lang])}</span></a>'


def hub_html(lang, BASE):
    c = hub_card(lang, BASE)
    return f'<h2>{esc(tx(lang, "paths"))}</h2><div class="ln-grid">{c}</div>' if c else ""


def _deep_list(BASE, cs, lang, cdocs, cls="pl-deep", mark=False):
    """Liste der Vertiefungen eines Leitfadens (Link, Beschreibung) in der Fassung der Sprache; fehlt sie, die englische mit hreflang="en".
    mark: data-cid am Link (Pfadseite, Lernfortschritt)."""
    out = []
    for c in cs:
        cl = lang if (lang, c["id"]) in cdocs else "en"
        hl = ('' if cl == lang else ' hreflang="en" lang="en"') + (f' data-cid="{esc(c["id"])}"' if mark else "")
        d = cdocs[(cl, c["id"])]
        out.append(f'<li><a href="{cluster_url(BASE, c, cl)}"{hl}>{esc(clabel(c, cl))}</a>' + (f' <small>{esc(d["desc"])}</small>' if cls == "pl-deep" and d["desc"] else "") + "</li>")
    return "<ul>" + "".join(out) + "</ul>"


def build_clusters(g, cx, cdocs, pa):
    """Seiten der Vertiefungen /learn/<leitfaden>/<vertiefung>/ (en) und /de/learn/<leitfaden>/<vertiefung>/ (de, mit slug.de und Datei): Canonical auf sich selbst,
    hreflang-Paar en<->de (x-default en), wenn es beide Fassungen gibt, in der Sitemap (ausser noindex)."""
    BASE, write, page, sitemap = g["BASE"], g["write"], g["page"], g["sitemap"]
    n = 0
    for c in clusters():
        for lang in LANGS:
            d = cdocs.get((lang, c["id"]))
            if not d: continue
            p = by_id(c["parent"])
            u, pu = cluster_url(BASE, c, lang), url(BASE, p, lang)
            crumbs = [(tx(lang, "learn"), f"{BASE}{lp(lang)}/learn/"), (pa["title"][lang], path_url(BASE, lang)), (p["label"][lang], pu), (clabel(c, lang), u)]
            nav = '<nav aria-label="breadcrumb">' + " › ".join(f'<a href="{x}">{esc(t)}</a>' for t, x in crumbs[:-1]) + f" › {esc(crumbs[-1][0])}</nav>"
            sib = [x for x in clusters_of(p["id"]) if x["id"] != c["id"] and ("en", x["id"]) in cdocs]
            if sib and all(f'href="{cluster_url(BASE, x, lang if (lang, x["id"]) in cdocs else "en")}' in d["body"] for x in sib): sib = []   # der Artikel verlinkt schon alle Geschwister (Liste "Weitere Vertiefungen" der Datei): kein zweiter Kasten
            more = (f'<section class="pl-box pl-deep"><h2>{esc(tx(lang, "deep_more"))}</h2>{_deep_list(BASE, sib, lang, cdocs)}</section>' if sib else "")
            noidx = bool(c.get("noindex") or p.get("noindex"))
            alts = {} if noidx else {l: cluster_url(BASE, c, l) for l in LANGS if (l, c["id"]) in cdocs}
            ol = "de" if lang == "en" else "en"
            other = f' · <a href="{alts[ol]}" hreflang="{ol}" lang="{ol}">{esc(tx(lang, "other"))}</a>' if ol in alts else ""
            dt = pdate(c)
            la, lbox, lend, ldone, lcss = lp_parts(g, lang, "c", c["id"], d["mins"], d["body"])   # Lernfortschritt (leer, wenn aus)
            b = _shell(g, lang, f'{CSS}{lcss}{nav}<article class="pl-art"{la}><h1>{esc(d["h1"])}</h1><p class="pl-meta">{esc(tx(lang, "deep_one"))} · {esc(tx(lang, "deep_part"))} <a href="{pu}">{esc(p["label"][lang])}</a> · '
                       f'{d["mins"]} {esc(tx(lang, "min"))} · {esc(tx(lang, "updated"))} <time datetime="{dt}">{dt}</time> · <a href="{path_url(BASE, lang)}">{esc(tx(lang, "overview"))}</a>{other}</p>'
                       f'{lbox}{d["body"]}{lend}</article>{ldone}{more}<nav class="pl-step" aria-label="{esc(tx(lang, "path"))}"><a href="{pu}" rel="up"><small>{esc(tx(lang, "back"))}</small><b>{esc(p["label"][lang])}</b></a></nav>'
                       + (f'<section class="pl-author">{"" if g.get("author_box") else "<h2>" + esc(tx(lang, "author")) + "</h2>"}{d["auth"]}</section>' if d["auth"] else "")
                       + (f'<section class="pl-sources" id="sources"><h2>{esc(tx(lang, "sources"))}</h2>{d["src"]}</section>' if d["src"] else ""))
            art = {"@context": "https://schema.org", "@type": "Article", "@id": u + "#article", "headline": d["h1"][:110], "description": d["desc"], "inLanguage": lang,
                   "url": u, "mainEntityOfPage": u, "datePublished": dt, "dateModified": dt, "wordCount": d["words"],
                   "author": {"@type": "Person", "@id": f"{BASE}/community/u/{AUTHOR}/#person", "name": "Mirko Peters", "url": f"{BASE}/community/u/{AUTHOR}/"},
                   "publisher": {"@id": f"{BASE}/#org"},
                   "isPartOf": [{"@type": "Course", "@id": path_url(BASE, lang) + "#course", "name": pa["title"][lang], "url": path_url(BASE, lang)},
                                {"@id": pu + "#article", "name": p["label"][lang], "url": pu}]}   # Verweis ohne @type: der Article-Knoten steht auf der Seite des Leitfadens (check_schema verlangt sonst headline usw.)
            ld = [art, _crumb_ld(BASE, crumbs)]
            if d["faq"]: ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in d["faq"]]})
            hl = alts if len(alts) > 1 else None
            write(f"{lp(lang)[1:] + '/' if lang != 'en' else ''}learn/{slug_of(p, lang)}/{cslug(c, lang)}/index.html", page(lang, d["title"], d["desc"], u, b, hl, ld, xdefault=alts.get("en") if hl else None, og_type="article", noindex=noidx))
            if not noidx: sitemap.append((u, dt, hl))
            n += 1
    return n


def _cluster_docs(BASE, cx, g):
    """Vertiefungen lesen und rendern -> {(lang, id): {h1, title, desc, body, src, auth, words, mins, faq}} (en und de, nur vorhandene Dateien)."""
    # Eine kaputte Datei kostet nur ihre eigene Fassung: erst alle lesen, dann rendern; Links auf nicht gebaute Vertiefungen (Fließtext, Kasten "Deep dives",
    # hasPart, Pfadseite) entfallen bzw. zeigen auf die englische Fassung, weil cx.deep_ok und cdocs nur die gelesenen enthalten. Eine deutsche Fassung ohne englische
    # wird nicht gebaut (die Vertiefung braucht die englische Seite als x-default).
    parsed = {}
    for c in clusters():
        for lang in LANGS:
            if not has_cluster(c, lang): continue
            try:
                d = parse_file(cluster_file(c, lang))
            except Exception as e:  # noqa: BLE001
                print(f"::warning::Pillars: Vertiefung {lang}/{c['id']} nicht gebaut: {type(e).__name__}: {e}"); continue
            if not d or not d["h1"] or not d["article"]: print(f"Pillars: Vertiefung fehlt oder leer: {lang}/clusters/{cslug(c, lang)}.md"); continue
            d["article"] = scrub_deep(d["article"])
            parsed[(lang, c["id"])] = (c, d, lang)
    parsed = {k: v for k, v in parsed.items() if ("en", k[1]) in parsed}
    while True:
        cx.deep_ok = {l: {cid for (ll, cid) in parsed if ll == l} for l in LANGS}
        out = {}
        bad = [k for k in parsed if not _cluster_doc(*parsed[k], cx, g, out)]
        if not bad: return out
        for k in bad:
            parsed.pop(k)
            if k[0] == "en": parsed.pop(("de", k[1]), None)


def _cluster_doc(c, d, lang, cx, g, out):
    """Rendert eine Vertiefung nach out[(lang, id)]; False bei Fehler (Warnung im Log)."""
    try:
        src_html, n_src, dropped = sources_html(d["sources"], lang, cx) if d["sources"] else ("", set(), set())
        body, heads = render(d["article"], lang, cx)
        body = finish(fix_anchors(body, heads, cx), n_src, lang, dropped)
        words = len(re.sub(r"<[^>]+>", " ", body).split())
        out[(lang, c["id"])] = {"h1": d["h1"], "title": meta_value(d["meta"], "meta title", "meta-title") or d["h1"], "desc": meta_value(d["meta"], "meta description", "meta-description"),
                                "body": body, "src": src_html, "auth": _author_html(d["author"], lang, cx, g.get("author_box")) if d["author"] else "",
                                "words": words, "mins": max(1, round(words / 220)), "faq": faq_of(d["article"])}
        return True
    except Exception as e:  # noqa: BLE001
        print(f"::warning::Pillars: Vertiefung {lang}/{c['id']} nicht gebaut: {type(e).__name__}: {e}"); return False


_SEE = {"en": "In depth:", "de": "Ausführlich:"}


def see_targets(p, lang, BASE, cdocs):
    """data/pillars.json "see" eines Leitfadens: [{"to": [IDs von Leitfäden oder Vertiefungen], "at": {en, de: Sprungmarke des Abschnitts}}] ->
    [(Sprungmarke, [(Adresse, Name, Datum)])] in dieser Sprache (en, de); nur gebaute, indexierbare Ziele mit Fassung dieser Sprache."""
    out = []
    for e in p.get("see") or ():
        at = (e.get("at") or {}).get(lang)
        if not at or lang not in LANGS: continue
        tg = []
        for tid in e.get("to") or ():
            c = next((x for x in clusters() if x["id"] == tid), None)
            if c:
                if (lang, tid) in cdocs and not c.get("noindex"): tg.append((cluster_url(BASE, c, lang), clabel(c, lang), pdate(c)))
                continue
            q = by_id(tid)
            if q and q["id"] != p["id"] and has(q, lang) and not q.get("noindex"): tg.append((url(BASE, q, lang), q["label"][lang], pdate(q)))
        if tg: out.append((at, tg))
    return out


def see_links(body, p, lang, BASE, cdocs):
    """Hinweis "Ausführlich: <Link>" direkt unter der Überschrift des Abschnitts, den ein eigener Leitfaden oder eine Vertiefung ausführlich behandelt
    (gegen Kannibalisierung: der Überblick verweist im Text auf die spezialisierte Seite, nicht nur im Kasten am Seitenende). Ziele, die der Abschnitt schon
    verlinkt, entfallen. Fehlt die Sprungmarke (Überschrift geändert), Hinweis im Log, die Seite bleibt unverändert."""
    for at, tg in see_targets(p, lang, BASE, cdocs):
        m = re.search(r'<h([23]) id="' + re.escape(esc(at)) + r'"[^>]*>.*?</h\1>', body, re.S)
        if not m:
            print(f"Pillars: Sprungmarke für Hinweis „{_SEE[lang]}“ fehlt: {lang}/{slug_of(p, lang)}#{at}"); continue
        nxt = re.search(r"<h[2-" + m.group(1) + r"][ >]", body[m.end():])
        sec = body[m.end(): m.end() + nxt.start() if nxt else len(body)]
        tg = [(u, n) for u, n, _ in tg if f'href="{esc(u)}' not in sec]
        if tg:
            body = body[:m.end()] + f'<p class="pl-see"><b>{esc(_SEE[lang])}</b> ' + ", ".join(f'<a href="{esc(u)}">{esc(n)}</a>' for u, n in tg) + "</p>" + body[m.end():]
    return body


def build(g, posts, ents, written=None):
    """Schreibt alle Pillar-Seiten, die Vertiefungen und die Pfadseiten. g: Kontext wie bei site_library.build. posts: live veröffentlichte Beiträge (aller Sprachen)."""
    BASE, write, page, sitemap = g["BASE"], g["write"], g["page"], g["sitemap"]
    _has.cache_clear()
    reg = registry(); pa = reg["path"]
    en_posts = {x["slug"] for x in posts if (x.get("lang") or "en") == "en" and not x.get("tr_of")}
    de_by_slug = {x["slug"]: x for x in posts if x.get("lang") == "de"}
    de_posts = set(de_by_slug)
    by_lang = {l: {x["slug"]: x for x in posts if x.get("lang") == l} for l in active() if l not in ("en",)}   # Sprachfassungen der Beitraege je Sprache
    ttl = lambda x, lang: (by_lang.get(lang, {}).get(x["slug"]) or x)["title"] if lang != "en" else x["title"]   # Seiten zeigen den Titel der Übersetzung
    cx = Ctx(BASE, ents, en_posts, de_posts, g.get("episode_slugs"), {l: set(v) for l, v in by_lang.items() if l != "de"})
    counts = assign(posts)
    langs = active()
    made = {l: 0 for l in langs}
    cards = {}
    untr = {}   # Sprache -> Leitfäden ohne Übersetzung (noch von keiner Übersetzung erfasst)
    cdocs = _cluster_docs(BASE, cx, g)   # Vertiefungen vorab ({(lang, id): ...}): Kasten "Deep dives"/"Vertiefungen" auf dem Eltern-Leitfaden und Liste auf der Pfadseite
    deep = {p["id"]: [c for c in clusters_of(p["id"]) if ("en", c["id"]) in cdocs] for p in pillars()}
    for lang in langs:
        ordered = order_l(lang); n_pillars = len(ordered)   # Schritte und Vor/Zurück nur über Leitfäden mit Fassung dieser Sprache
        for p in pillars():
            if not has(p, lang):
                if lang == "en" or (lang == "de" and p["slug"].get("de")) or (lang not in LANGS and any(has(p, l) for l in langs if l not in LANGS)):
                    print(f"Pillars: Datei fehlt oder leer: {lang}/{slug_of(p, lang)}.md")   # en/de immer; übersetzte Sprachen nur, wenn eine andere Übersetzung den Leitfaden schon hat
                elif lang not in LANGS: untr[lang] = untr.get(lang, 0) + 1   # noch nicht übersetzt (Normalfall bis translate-pillars.yml): eine Sammelzeile statt je Leitfaden
                continue
            res = _article(p, lang, BASE, cx)
            if not res: print(f"Pillars: Datei fehlt oder leer: {lang}/{slug_of(p, lang)}.md"); continue
            d, body, src_html, heads = res
            u = url(BASE, p, lang)
            idx = next((i for i, q in enumerate(ordered) if q["id"] == p["id"]), None)
            words = len(re.sub(r"<[^>]+>", " ", body).split()); mins = max(1, round(words / 220))
            title = meta_value(d["meta"], "meta title", "meta-title") or d["h1"]
            desc = meta_value(d["meta"], "meta description", "meta-description")
            noidx = not indexed(lang) or bool(p.get("noindex"))
            alts = {} if p.get("noindex") else {l: url(BASE, p, l) for l in langs if indexed(l) and has(p, l)}   # hreflang nur zwischen indexierbaren Fassungen
            pv = ordered[idx - 1] if idx else None
            nx = ordered[idx + 1] if idx is not None and idx + 1 < n_pillars else None
            step = "".join(f'<a href="{url(BASE, q, lang)}"{" rel=" + chr(34) + rel + chr(34)}><small>{esc(tx(lang, key))}</small><b>{esc(q["label"][lang])}</b></a>' for q, key, rel in ((pv, "prev", "prev"), (nx, "next", "next")) if q)
            rel_posts = related(p["id"], lang)
            if lang != "en": rel_posts = [x for x in rel_posts if x["slug"] in by_lang.get(lang, {})]
            ol = "de" if lang == "en" else "en"
            other = f' · <a href="{alts[ol]}" hreflang="{ol}" lang="{ol}">{esc(tx(lang, "other"))}</a>' if ol in alts else ""
            deeper = ""
            if rel_posts:
                deeper = f'<section class="pl-deeper"><h2>{esc(tx(lang, "deeper"))}</h2><ul>' + "".join(f'<li><a href="{_post_url(BASE, x, lang)}">{esc(ttl(x, lang))}</a></li>' for x in rel_posts[:12]) + "</ul></section>"
            dd = ""
            if lang in LANGS and deep.get(p["id"]):   # Kasten "Deep dives"/"Vertiefungen" (en, de; fehlt die deutsche Fassung, Link auf die englische)
                dd = (f'<section class="pl-box pl-deep" aria-labelledby="pl-deep-h"><h2 id="pl-deep-h">{esc(tx(lang, "deep"))}</h2><p>{esc(tx(lang, "deep_lead"))}</p>'
                      f'{_deep_list(BASE, deep[p["id"]], lang, cdocs)}</section>')
            rg = [q for q in map(by_id, p.get("related") or ()) if q and has(q, lang) and not q.get("noindex")] if lang in LANGS else []
            if rg:   # Kasten "Related guides": eigene Leitfäden zu Methoden, die dieser Leitfaden nur kurz behandelt (data/pillars.json related; gegen Kannibalisierung)
                dd += (f'<section class="pl-box pl-deep pl-relg" aria-labelledby="pl-relg-h"><h2 id="pl-relg-h">{esc(tx(lang, "rel_g"))}</h2><p>{esc(tx(lang, "rel_lead"))}</p><ul>'
                       + "".join(f'<li><a href="{url(BASE, q, lang)}">{esc(q["label"][lang])}</a></li>' for q in rg) + "</ul></section>")
            _pv = g.get("pillar_videos")   # Karte "Passende Videos" (site_pillar_videos.py, data/pillar_videos.json); ohne Zuordnung bleibt die Seite unveraendert
            vids = PV.card(_pv["doc"], p["id"], lang, _pv["pages"], _pv["r2"], _pv["dims"], mark=progress_on()) if _pv else ""
            _ig = bool(IG.get("pillar", p["id"], lang))   # Kopfbild (Teilen-Bild) und 9-10 Infografiken im Text; ohne Freigabe in data/infographics_live.json bleibt die Seite unveraendert
            if _ig: body = IG.inject(body, "pillar", p["id"], lang)
            body = see_links(body, p, lang, BASE, cdocs)   # nach den Infografiken: deren Platz hängt an den Überschriften
            auth = _author_html(d["author"], lang, cx, g.get("author_box")) if d["author"] else ""
            crumbs = [(tx(lang, "learn"), f"{BASE}{lp(lang)}/learn/"), (pa["title"][lang], path_url(BASE, lang)), (p["label"][lang], u)]
            nav = '<nav aria-label="breadcrumb">' + " › ".join(f'<a href="{x}">{esc(n)}</a>' for n, x in crumbs[:-1]) + f" › {esc(crumbs[-1][0])}</nav>"
            dt = pdate(p)
            la, lbox, lend, ldone, lcss = lp_parts(g, lang, "g", p["id"], mins, body)   # Lernfortschritt (leer, wenn aus)
            b = _shell(g, lang, f'{CSS}{lcss}{nav}<article class="pl-art"{la}><h1>{esc(d["h1"])}</h1><p class="pl-meta">{esc(tx(lang, "guide"))} · {esc(tx(lang, "step", n=idx + 1, m=n_pillars))} · '
                       f'{mins} {esc(tx(lang, "min"))} · {esc(tx(lang, "updated"))} <time datetime="{dt}">{dt}</time> · <a href="{path_url(BASE, lang)}">{esc(tx(lang, "overview"))}</a>{other}</p>'
                       f'{IG.hero_figure("pillar", p["id"], lang) if _ig else ""}{lbox}{body}{lend}</article>{ldone}{dd}{vids}{deeper}<nav class="pl-step" aria-label="{esc(tx(lang, "path"))}">{step}</nav>'
                       + (f'<section class="pl-author">{"" if g.get("author_box") else "<h2>" + esc(tx(lang, "author")) + "</h2>"}{auth}</section>' if auth else "")
                       + (f'<section class="pl-sources" id="sources"><h2>{esc(tx(lang, "sources"))}</h2>{src_html}</section>' if src_html else ""))
            author_id = f"{BASE}/community/u/{AUTHOR}/#person"
            art = {"@context": "https://schema.org", "@type": "Article", "@id": u + "#article", "headline": d["h1"][:110], "description": desc, "inLanguage": lang,
                   "url": u, "mainEntityOfPage": u, "datePublished": dt, "dateModified": dt, "wordCount": words,
                   "author": {"@type": "Person", "@id": author_id, "name": "Mirko Peters", "url": f"{BASE}/community/u/{AUTHOR}/"},
                   "publisher": {"@id": f"{BASE}/#org"},
                   "isPartOf": {"@type": "Course", "@id": path_url(BASE, lang) + "#course", "name": pa["title"][lang], "url": path_url(BASE, lang)}}
            if lang in LANGS and deep.get(p["id"]):   # nur Verweise (s. o.), in der Fassung der Sprache, sonst englisch
                art["hasPart"] = [{"@id": cluster_url(BASE, c, cl) + "#article", "name": clabel(c, cl), "url": cluster_url(BASE, c, cl)} for c in deep[p["id"]] for cl in [lang if (lang, c["id"]) in cdocs else "en"]]
            _vref = PV.ld_refs(_pv["doc"], p["id"], lang, _pv["pages"], lambda x: x in _pv["ld"]) if _pv else []
            if _vref: art["video"] = _vref   # nur Verweise auf die VideoObject-Knoten der Videoseiten, keine zweite Beschreibung
            ld = [art, _crumb_ld(BASE, crumbs)] + (IG.image_ld(BASE, "pillar", p["id"], lang, u, title=d["h1"], date=dt) if _ig else [])
            faq = faq_of(d["article"])
            if faq: ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]})
            write(f"{lp(lang)[1:] + '/' if lang != 'en' else ''}learn/{slug_of(p, lang)}/index.html", page(lang, title, desc, u, b, alts if len(alts) > 1 and not noidx else None, ld, xdefault=alts.get("en"), og_type="article", noindex=noidx, **(IG.page_kw("pillar", p["id"], lang) if _ig else {})))
            # lastmod: neue Links im Kasten "Vertiefungen"/"Weiterführende Leitfäden" und unter "Ausführlich:" ändern die Seite (Google: Links zählen als
            # wesentliche Änderung) -> jüngstes Datum dieser Ziele, damit die neuen internen Links schneller neu gecrawlt werden; dateModified bleibt das der Datei
            lm = max([dt] + [pdate(c) for c in (deep.get(p["id"]) or []) if lang in LANGS] + [pdate(q) for q in rg]
                     + [x for _, tg in see_targets(p, lang, BASE, cdocs) for _, _, x in tg])
            if not noidx: sitemap.append((u, lm, alts if len(alts) > 1 else None))
            made[lang] += 1
            cards[(lang, p["id"])] = (desc, mins)
    if untr: print("Pillars: noch ohne Übersetzung (translate-pillars.yml): " + ", ".join(f"{l} {n}" for l, n in untr.items()))
    n_deep = build_clusters(g, cx, cdocs, pa)   # ohne try: die Links darauf (Kasten, hasPart, Pfadseite) stehen schon fest, ein Fehler hier soll den Bau sichtbar stoppen
    # Pfadseiten (mit Kasten "Abschlusstest & Zertifikat") und Testseiten
    qdoc = quiz_doc()
    path_langs = []
    prog = progress_on()
    for lang in langs:
        pu = path_url(BASE, lang)
        stages = ""
        items = []
        lpd = []   # Vertiefungen der Karten [id, Titel, Adresse] fuer den Lernfortschritt
        n = 0
        for si, st in enumerate(pa["stages"]):
            blk = ""
            for pid in st["pillars"]:
                p = by_id(pid)
                own = (lang, pid) in cards
                if not own and ("en", pid) not in cards: continue
                # Leitfaden ohne Fassung dieser Sprache (neu, nur Englisch): Karte mit Link auf die englische Seite, denn der Abschlusstest fragt ihn ab
                cl = lang if own else "en"
                desc, mins = cards[(cl, pid)]
                if own: n += 1   # Nummern wie "Schritt n von m" der Leitfadenseiten dieser Sprache; Karten nur auf Englisch ohne Nummer
                rel = related(pid, lang)
                if lang != "en": rel = [x for x in rel if x["slug"] in by_lang.get(lang, {})]
                lst = ("<ul>" + "".join(f'<li><a href="{_post_url(BASE, x, lang)}">{esc(ttl(x, lang))}</a></li>' for x in rel[:5]) + "</ul>") if rel and own else ""
                _pv = g.get("pillar_videos")
                vl = PV.path_line(_pv["doc"], pid, lang, _pv["pages"], mark=prog) if _pv and own else ""   # passende Videos des Leitfadens als Links (ohne Bilder)
                dl = f'<div class="pl-dd"><b>{esc(tx(lang, "deep"))}</b>{_deep_list(BASE, deep[pid], lang, cdocs, cls="pl-dd", mark=prog)}</div>' if deep.get(pid) else ""
                if prog: lpd += [[c["id"], clabel(c, ccl), cluster_url(BASE, c, ccl), ccl] for c in deep.get(pid) or () for ccl in [lang if (lang, c["id"]) in cdocs else "en"]]
                hl = "" if own else ' hreflang="en"'
                mark = "" if own else f' <small lang="{lang}">({esc(tx(lang, "en_only"))})</small>'
                blk += (f'<div class="pl-card"{f' data-pid="{esc(pid)}"' if prog else ""}><h3>{f'<span class="pl-step-n">{n}</span>' if own else ""}<a href="{url(BASE, p, cl)}"{hl}>{esc(p["label"][lang])}</a>{mark}</h3><p{"" if own else " lang=" + chr(34) + "en" + chr(34)}>{esc(desc)}</p>'
                        f'<p class="mut">{mins} {esc(tx(lang, "min"))}</p>{lst}{vl}{dl}</div>')
                items.append((n, p, cl))
            if blk: stages += f'<h2 class="pl-stage">{esc(st["title"][lang])}</h2><p class="mut">{esc(st["text"][lang])}</p>{blk}'
        if not items or not any(cl == lang for _, _, cl in items): continue
        first = url(BASE, items[0][1], items[0][2])
        crumbs = [(tx(lang, "learn"), f"{BASE}{lp(lang)}/learn/"), (pa["title"][lang], pu)]
        nav = f'<nav aria-label="breadcrumb"><a href="{crumbs[0][1]}">{esc(crumbs[0][0])}</a> › {esc(crumbs[1][0])}</nav>'
        groups = quiz_groups(qdoc, lang, lambda q, _l=lang: url(BASE, q, _l if (_l, q["id"]) in cards else "en"))   # Leitfaden ohne Fassung der Sprache: englische Seite
        lpx = ""
        if prog:   # Kasten "Ihr Lernfortschritt" (Opt-in) mit Marker data-lpx und Konfiguration (Leitfaeden der Karten, Vertiefungen)
            lpx = (lp_box(lang, BASE, "p").replace('<div class="pl-lpx" id="lpx"', f'<div class="pl-lpx" id="lpx" data-lpx="{esc(pa["id"])}"', 1)
                   + lp_data(g, lang, "p", guides=[[q["id"], q["label"][lang], url(BASE, q, cl), cl] for _, q, cl in items], deep=lpd))
        b = _shell(g, lang, f'{CSS}{LPX_CSS if prog else ""}{nav}<h1>{esc(pa["title"][lang])}</h1><p class="pl-meta">{esc(tx(lang, "path"))} · {len(items)} {esc(tx(lang, "guides"))}</p>'
                   f'{CIMG.figure(pa["title"][lang], lang, "path")}{lpx}<p>{esc(pa["intro"][lang])}</p><p><a class="btn main" href="{first}">{esc(tx(lang, "start"))}</a></p>{stages}{quiz_box(lang, BASE, groups, progress=prog)}')
        alts = {l: path_url(BASE, l) for l in langs if indexed(l)}
        noidx = not indexed(lang)
        if g.get("og_cover") is not None: g["og_cover"][pu] = CIMG.svg(pa["title"][lang], lang, "path")   # Teilen-Bild: Titelbild mit Zertifikat
        parts = []
        for _, q, cl in items:
            parts.append({"@type": "WebPage", "name": q["label"][lang], "url": url(BASE, q, cl), **({} if cl == lang else {"inLanguage": "en"})})
            parts += [{"@type": "WebPage", "name": clabel(c, cl), "url": cluster_url(BASE, c, cl), **({} if cl == lang else {"inLanguage": "en"})}
                      for c in deep.get(q["id"], []) for cl in [lang if (lang, c["id"]) in cdocs else "en"]]
        ld = [{"@context": "https://schema.org", "@type": "Course", "@id": pu + "#course", "name": pa["title"][lang], "description": pa["short"][lang], "inLanguage": lang, "url": pu,
               "provider": {"@id": f"{BASE}/#org"}, "isAccessibleForFree": True, "hasPart": parts},
              {"@context": "https://schema.org", "@type": "ItemList", "name": pa["title"][lang], "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": url(BASE, q, cl), "name": q["label"][lang]} for i, (_, q, cl) in enumerate(items)]},
              _crumb_ld(BASE, crumbs)]
        write(f"{lp(lang)[1:] + '/' if lang != 'en' else ''}learn/path/{pa['id']}/index.html", page(lang, pa["seo_title"][lang], (pa.get("seo_desc") or {}).get(lang) or pa["short"][lang], pu, b, None if noidx else alts, ld, xdefault=alts["en"], og_type="website", noindex=noidx))
        if not noidx: sitemap.append((pu, max([UPDATED] + [pdate(p) for p in pillars()] + [pdate(c) for c in clusters()]), alts))
        path_langs.append((lang, groups, crumbs))
    for lang, groups, crumbs in path_langs:   # Testseiten: noindex, nie in der Sitemap
        write(f"{lp(lang)[1:] + '/' if lang != 'en' else ''}learn/path/{pa['id']}/test/index.html", quiz_page(g, lang, groups, pa, crumbs, [l for l, _, _ in path_langs]))
    if cx.warn:
        print(f"Pillars: {len(cx.warn)} Hinweise zu Links (Link entfällt, Text bleibt):")
        for w in sorted(set(cx.warn))[:40]: print("  ", w)
    print(f"Pillars: {made['en']} englische und {made['de']} deutsche Seiten" + "".join(f", {n} {l}" for l, n in made.items() if l not in LANGS) + f", {n_deep} Vertiefungen; Pfad mit {len(order())} Leitfäden; Cluster-Artikel je Pillar:", {k: v for k, v in counts.items()})
    return made
