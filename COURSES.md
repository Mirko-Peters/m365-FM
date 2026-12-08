# Video-Vorbereitungskurse (m365.fm)

Auftrag Mirko (04.12.2026): Jede YouTube-Kurs-Playlist von @m365-show mit mindestens 30 Sticky-Man-Videos (keine Podcast-Folgen) bekommt auf m365.fm
einen eigenen Vorbereitungskurs mit **mindestens 20 Lerneinheiten** (je 2-3 Videos), **einem eigenen Lernartikel je Lerneinheit** (20 je Kurs, je etwa 4.000 Wörter, zwei Prüfrunden; die Videos der Einheit stehen vor der ersten H2, Mirko 04.12.2026), Abschlusstest und eigenem Certopus-Zertifikat (Mirko 04.12.2026). Kurs- und Zertifikatsnamen enthalten **keine** Prüfungscodes
(AZ-104, AB-730 …) und keinen Bezug auf Microsoft-Zertifizierungen. Kurse wachsen mit: jeden Dienstag kommen neue passende Videos dazu.

## Bausteine

| Teil | Datei |
|---|---|
| Kursliste, Lerneinheiten (`modules`), Videos, Lernartikel (`guides`) | `data/courses.json` (`"hold": true` = noch nicht gebaut), Titel/Dauer `data/course_videos.json` |
| Seiten | `site_courses.py`: `/learn/course/<id>/` (en), `/de/learn/course/<id>/`, Testseite `…/test/` (noindex), Lernartikel `…/<slug>/` (en) |
| Top-Lernartikel | `imports/courses/en/<slug>.md` (Format wie `imports/pillars/en/*.md`, 9k+ Wörter, Quellen, Review-Log mit mehreren Prüfrunden) |
| Testfragen | `tools/course_quiz.py`, Workflow `course-quiz.yml` (Sonnet erzeugt, Haiku prüft/übersetzt); öffentlich `data/course_quiz.json`, Lösungen verschlüsselt `data/course_quiz_keys.enc` |
| Worker | `worker/src/learnquiz.js` (pfad-generisch, Pfad = Kurs-ID); Schlüssel per `worker.yml` nach dem Merge; Zertifikat über `CERTOPUS_PATHS` in `worker/wrangler.toml` |
| Dienstag | `tools/courses.py sync <playlists.json> [--write]` |

## Neuer Kurs (Reihenfolge)

1. Namen vorschlagen, Mirkos OK abwarten. Eintrag in `data/courses.json` mit mindestens 20 Lerneinheiten (zuerst `"hold": true`).
2. Je Lerneinheit einen Lernartikel schreiben (keine YouTube-Linklisten) und in zwei Runden prüfen lassen (Faktencheck; Kritik/SEO/Fachexperte); `guides` mit Slug und `units: [n, n]`.
3. Certopus (Browser 1): Event eines bestehenden Kurses duplizieren (Vorlage nutzt `{credential.eventName}` und `{Name}`), Beschreibung, Skills,
   Fußzeile der Vorlage und Zertifikats-E-Mail anpassen. IDs mit `certopus-ids.yml` (Event-ID eingeben) auslesen, Eintrag in `CERTOPUS_PATHS`.
4. `hold` entfernen, PR. Nach dem Merge: `course-quiz.yml` mode=run courses=<id> (Kosten im Log, Obergrenze `COURSE_QUIZ_RUN_EUR`), dann Seitenbau.

## Kurse

| Kurs | Playlist | Certopus-Event | Kategorie |
|---|---|---|---|
| copilot-productivity-professional | PLTvgVVLIoRnc | 7c21ff20-efc3-11f1-b1be-550ffbcf5b25 | Completion 7c21d810-efc3-11f1-b1be-550ffbcf5b25 |
| m365-administration-professional | PLPAefYcfc51k | db9ba611-efc6-11f1-a203-e189e00bfc84 | Completion db9ba610-efc6-11f1-a203-e189e00bfc84 |
| power-platform-advanced | PLFzLS1lYP9uw | 00151551-efca-11f1-9c71-e57d6d460e75 | Completion 00151550-efca-11f1-9c71-e57d6d460e75 |
| ai-agent-engineering-professional | PLPMCiKptJcew | e8881260-efca-11f1-b304-df6a044b1d6e | Completion e887eb50-efca-11f1-b304-df6a044b1d6e |
| ai-transformation-leader | PLFr3WefRC-gA | 15e5bae0-efcc-11f1-8f6f-17f18921336f | Completion 15e593d0-efcc-11f1-8f6f-17f18921336f |
| power-platform-foundations | PLUcGdcjAi6Nc | b92b1011-efcc-11f1-b56c-99c288806efa | Completion b92b1010-efcc-11f1-b56c-99c288806efa |
| data-security-compliance-professional | PLZudZoZ18_1g | ee6e4181-f002-11f1-8403-c17d89be87a6 | Completion ee6e4180-f002-11f1-8403-c17d89be87a6 |
| power-platform-developer-advanced | PLFQaliR4Zxfo | fa3f2881-f002-11f1-8403-c17d89be87a6 | Completion fa3f2880-f002-11f1-8403-c17d89be87a6 |
| azure-administration-professional | PLcLz-Iy_dj0k | 7c883e20-f2fc-11f1-9a6b-150b8660d282 | Completion 7c881710-f2fc-11f1-9a6b-150b8660d282 |
| fabric-analytics-professional | PLSlIGslXuoZw | b3549021-f2fc-11f1-8f0d-a5308cb71286 | Completion b3549020-f2fc-11f1-8f0d-a5308cb71286 |
| identity-access-professional | PLcm92hmUBsK8 | c7375a51-f2fc-11f1-8f0d-a5308cb71286 | Completion c7375a50-f2fc-11f1-8f0d-a5308cb71286 |
| azure-architecture-professional | PLWeW-BnnKW38 | d6e37fb1-f2fc-11f1-8f0d-a5308cb71286 | Completion d6e37fb0-f2fc-11f1-8f0d-a5308cb71286 |
| power-bi-reporting-professional | PLduamHVl6J7k | e96692d1-f2fc-11f1-8f0d-a5308cb71286 | Completion e96692d0-f2fc-11f1-8f0d-a5308cb71286 |
