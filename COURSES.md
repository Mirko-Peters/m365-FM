# Video-Vorbereitungskurse (m365.fm)

Auftrag Mirko (04.12.2026): Jede YouTube-Kurs-Playlist von @m365-show mit mindestens 30 Sticky-Man-Videos (keine Podcast-Folgen) bekommt auf m365.fm
einen eigenen Vorbereitungskurs mit Abschlusstest und eigenem Certopus-Zertifikat. Kurs- und Zertifikatsnamen enthalten **keine** Prüfungscodes
(AZ-104, AB-730 …) und keinen Bezug auf Microsoft-Zertifizierungen. Kurse wachsen mit: jeden Dienstag kommen neue passende Videos dazu.

## Bausteine

| Teil | Datei |
|---|---|
| Kursliste, Module, Videos | `data/courses.json` (`"hold": true` = noch nicht gebaut), Titel/Dauer `data/course_videos.json` |
| Seiten | `site_courses.py`: `/learn/course/<id>/` (en), `/de/learn/course/<id>/`, Testseite `…/test/` (noindex), Lernartikel `…/<guide.slug>/` (en) |
| Top-Lernartikel | `imports/courses/en/<id>.md` (Format wie `imports/pillars/en/*.md`, 9k+ Wörter, Quellen, Review-Log mit mehreren Prüfrunden) |
| Testfragen | `tools/course_quiz.py`, Workflow `course-quiz.yml` (Sonnet erzeugt, Haiku prüft/übersetzt); öffentlich `data/course_quiz.json`, Lösungen verschlüsselt `data/course_quiz_keys.enc` |
| Worker | `worker/src/learnquiz.js` (pfad-generisch, Pfad = Kurs-ID); Schlüssel per `worker.yml` nach dem Merge; Zertifikat über `CERTOPUS_PATHS` in `worker/wrangler.toml` |
| Dienstag | `tools/courses.py sync <playlists.json> [--write]` |

## Neuer Kurs (Reihenfolge)

1. Namen vorschlagen, Mirkos OK abwarten. Eintrag in `data/courses.json` mit Modulen (zuerst `"hold": true`).
2. Lernartikel schreiben und mehrfach prüfen lassen (Faktencheck, Kritik/SEO, Fachexperte), Slug in `guide.slug`.
3. Certopus (Browser 1): Event eines bestehenden Kurses duplizieren (Vorlage nutzt `{credential.eventName}` und `{Name}`), Beschreibung, Skills,
   Fußzeile der Vorlage und Zertifikats-E-Mail anpassen. IDs mit `certopus-ids.yml` (Event-ID eingeben) auslesen, Eintrag in `CERTOPUS_PATHS`.
4. `hold` entfernen, PR. Nach dem Merge: `course-quiz.yml` mode=run courses=<id> (Kosten im Log, Obergrenze `COURSE_QUIZ_RUN_EUR`), dann Seitenbau.

## Kurse

| Kurs | Playlist | Certopus-Event | Kategorie |
|---|---|---|---|
| copilot-productivity-professional | PLTvgVVLIoRnc | 7c21ff20-efc3-11f1-b1be-550ffbcf5b25 | Completion 7c21d810-efc3-11f1-b1be-550ffbcf5b25 |
