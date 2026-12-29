# Freigegebene Inhalte auf M365.FM veröffentlichen

Neue Beiträge, Übersetzungen, Podcastfolgen, Videos, Events, Kurse und öffentliche Community-Änderungen können unabhängig vom vollständigen Mittwochs-Bau erscheinen. Der Zielwert für die Zeit bis zur Veröffentlichung beträgt fünf Minuten im 95. Perzentil. Erst Betriebsdaten zeigen, wie häufig dieses Ziel erreicht wird.

## Einmalige Inbetriebnahme

1. Im Pull Request den Gesamtcheck `staging-geprueft` abwarten. Die Tests bauen mit öffentlichen Quellen, ohne eine Website umzuschalten. Auf der Testseite Startseite, Sprachwechsel, Suche, eine Lösung und die Navigation mit der Tastatur prüfen.
2. Nach Freigabe auf `main` beide Worker über die vorhandenen Deploy-Workflows ausrollen. Die Community-API benötigt die D1-Migration `0068_content_queue.sql` und die bestehende R2-Bindung `PAGES`. Der Site-Worker muss `meta/*` und `pages/*` auf der Bilddomain weiter sperren. Staging hat einen eigenen Bucket und keine Cron-Aufrufe.
3. Für zeitnahe Freigaben ein auf dieses Repository beschränktes GitHub-Token mit **Actions schreiben** als Secret `CONTENT_DISPATCH_TOKEN` hinterlegen. Die GitHub-Variable `CONTENT_RELEASES` auf `1` setzen und `worker.yml` auf `main` starten. Der einmalige manuelle Worker-Lauf überträgt das Secret. Eine spätere Rotation läuft genauso. Es steht weder in der Website noch im Inhaltsbestand.
4. `site.yml` auf `main` mit `mode=full` ausführen oder den nächsten Mittwoch um 13:07 UTC abwarten. Erst ein erfolgreicher vollständiger Lauf legt den aktivierten Ausgangsstand in R2 an. Für den Teilbau werden dieselben R2-Zugänge und der Cloudflare-Token zum gezielten Leeren des Caches benötigt. Die sechs Portalillustrationen liegen unter inhaltsabhängigen Namen auf `img.m365.fm/ui/portal/`.
5. In **Freigegebene Inhalte veröffentlichen** zuerst mit `dry=true` prüfen. Danach mit `dry=false` auf `main` den aktuellen öffentlichen Stand abgleichen. Eine freigegebene Änderung, die spätere Übersetzung und die Rücknahme jeweils über die normale Redaktion prüfen. Den Zeitpunkt des sichtbaren Starts als GitHub-Variable `CONTENT_LAUNCH` in der Form `JJJJ-MM-TT` eintragen.

Fehlt der Dispatch-Zugang, kann `CONTENT_POLL=1` den R2-Eintrag alle fünf Minuten über GitHub Actions abfragen. Die Laufzeit und mögliche Verzögerungen bei GitHub kommen hinzu. Bei Problemen mit dem Dispatch-Token dieses auch im Worker korrigieren oder entfernen. Ein abgelehnter Aufruf wird erneut versucht. Ein trocken gestarteter Lauf schreibt keine Daten in R2.

## Wann erscheint ein Inhalt?

| Quelle | Auslöser und Grenzen |
|---|---|
| Community, Profile, Wiki, Themen | D1 meldet sichtbare Änderungen einschließlich Sperrung und Rücknahme. Mehrere Änderungen werden zusammen verarbeitet. Die Warteschlange enthält nur Zeit und eine zufällige Kennung. Der Renderer liest die öffentlichen Exporte. |
| Artikelpakete | Der Indexlauf übernimmt geprüfte Dateien aus `imports/blog/`. Der Worker prüft die Freigabe, den Veröffentlichungstermin und die Regeln für automatische Veröffentlichung. Eine ausstehende Moderation bleibt wirksam. |
| Übersetzungen und Korrekturen | Geänderte Artikel, Sprachfassungen, Kapitel und Transkripte werden anhand ihrer Quelle zugeordnet. Änderungen an Sprachdateien berücksichtigen auch die Verweise auf die übrigen Sprachfassungen. |
| Podcast und Video | Die API prüft die erste öffentliche Folge der Hauptshow, die Kanäle mit ausstehenden Sprachfassungen und den konfigurierten YouTube-Kanal. Für neue Folgen der Hauptshow müssen auch die Show Notes vorliegen. Die Prüfung wartet auf den Publikationszeitpunkt. Bereits erfasste Neuankömmlinge bleiben bei Feed-Ausfällen erhalten. |
| Kurse und Lernpfade | Änderungen an freigegebenen Kursdateien, Leitfäden und Fragensätzen aktualisieren auch die Lernübersichten. Der vorhandene Freigabeweg für Prüfungsschlüssel bleibt bestehen. |

Der Minutenlauf der API startet `content-release.yml` auf `main`. Änderungen an Inhaltsdateien starten ihn über `push` oder nach erfolgreichen Import- und Übersetzungs-Workflows. Letzteres ist für Commits mit `GITHUB_TOKEN` wichtig. Ein neuer Inhaltslieferant braucht einen passenden Auslöser und eine Zuordnung in `site_publish.py`.

Der Teilbau und der vollständige Bau verwenden für Medien einen festen UTC-Stichtag. Der Worker prüft die nächste hinterlegte Freigabezeit im Minutenlauf. Öffentlich angekündigte Streams behalten ihre Terminseite. Aufzeichnungen erscheinen erst, wenn sie verfügbar sind. Der Wochenbau übernimmt bereits veröffentlichte Feed-Einträge aus dem privaten Ausgangsstand, solange der reguläre Import sie noch nicht erfasst hat. Eine neuere redaktionelle Fassung hat Vorrang.

## Was wird umgeschaltet?

- Der Generator vergleicht die Quellen mit dem zuletzt **veröffentlichten** Stand. Jeder erzeugte Pfad gehört zu einem definierten Bereich. Nur ein vollständig neu erzeugter Bereich darf frühere Pfade zurückziehen. Betroffene Listen, Nachbarn, Sprachverweise, Autoren- und Themenseiten, Feeds sowie die maschinenlesbaren Verzeichnisse werden mitgeführt.
- Die Sitemap enthält die erhaltenen und die neu erzeugten Seiten. Ungültiges XML, fehlende Sprachziele, falsche Canonicals, defektes JSON-LD, fehlende Pflichtquellen und unerwartet große Verluste stoppen die Freigabe. Die interne Suche berücksichtigt zusätzlich kurze öffentliche Personenprofile mit `noindex`.
- `tools/content_release.py` lädt zuerst die geänderten Dateien und Verzeichnisse nach `meta/editions/<id>/`. Die bedingte Aktualisierung von `meta/editions/current.json` schaltet sie gemeinsam um. Bei konkurrierenden Läufen gewinnt nur eine Fassung. Der Wochenbau darf eine zwischenzeitlich veröffentlichte Änderung nicht zurücksetzen. Der Site-Worker merkt sich die Zuordnung für bis zu zwölf Sekunden. Zurückgezogene Seiten antworten mit HTTP 410.
- Die Suche übernimmt geänderte Dokumente und Löschungen im nächsten Minutenlauf in Paketen. Ein verspäteter älterer Import überschreibt sie nicht. Der Suchcache, die Vektorverarbeitung und Suchmaschinen haben eigene Aktualisierungszeiten. Das Anstoßen von IndexNow ist keine Garantie für Aufnahme oder Ranking.
- Teilen-Bilder für neue oder geänderte Seiten entstehen zusammen mit dem Beitrag. Playwright nutzt dafür das installierte Chrome oder Chromium des Runners ohne JavaScript und externe Anfragen. Der Site-Worker liefert die freigegebenen PNGs unter `img.m365.fm/release-share/` aus. Bei einer Rücknahme antwortet er mit HTTP 410. Nach dem Wochenabgleich verweist die Adresse wieder auf das reguläre Bild unter `img.m365.fm/og/`. Ein fehlgeschlagenes Rendering stoppt den Versionswechsel.
- Dateien unter `meta/editions/` gehören ausschließlich in den privaten Verwaltungsbereich. Die aktuelle Zuordnung kann auf Dateien älterer Versionen verweisen. Niemals einen Teilbau durch den vollständigen R2-Abgleich mit Löschlauf schicken. Keine pauschale Löschfrist für aktive Versionspfade einrichten.

## Fehlerbehandlung

Im Teilbau werden alle Sitemap-Dateien aus dem zusammengeführten Bestand erzeugt. Nur für bereits geprüfte, bytegleiche Sprach-Sitemaps entfällt der erneute Linkdurchlauf. Ändert sich die Weiterleitungstabelle oder wird eine Seite entfernt, werden wieder alle Sitemaps geprüft. Der Sitemap-Index und die RSS-Feeds werden bei jedem Teilbau geprüft, der sie erzeugt.

Bei großen Sammeländerungen können viele Tausend verlinkte Seiten betroffen sein. GitHub beendet einen Lauf nach spätestens 60 Minuten. Ein abgebrochener Lauf vor dem Versionswechsel lässt die letzte veröffentlichte Fassung aktiv. Die Übernahme umfangreicher Änderungen an Vorlagen und Übersetzungsarchiven sollte mit dem vollständigen Wochenbau erfolgen.

| Beobachtung | Prüfung und Vorgehen |
|---|---|
| Keine Wochenbasis | Vollständigen autorisierten `site.yml`-Lauf prüfen. Ohne Basis bleibt die bisherige Website aktiv. |
| `PreconditionFailed` | Ein neuer Stand ist aktiv. Mit einem neuen Lauf die aktuellen Quellen erneut abgleichen. Keine alte Reservierung wiederverwenden. |
| Upload abgebrochen | Der Zeiger bleibt auf dem vorherigen Stand. Ursache beheben und einen neuen Lauf starten. |
| Cache oder IndexNow nach dem Umschalten fehlgeschlagen | Den Inhaltslauf wiederholen. Die Empfangsbestätigung verhindert doppelte erfolgreiche Meldungen. Bei der nächsten Freigabe werden noch offene URLs mitgenommen. |
| Fehlerhafte Inhalte | Im Ursprung korrigieren bzw. zurückziehen, erneut freigeben, HTTP-Status und Suche prüfen. Eine Rücknahme muss auch im Wochenstand ankommen. |
| Teilbauten anhalten | GitHub-Variable `CONTENT_RELEASES` auf `0` setzen. Den Minutenlauf bei Bedarf separat über die gleichnamige Worker-Variable stoppen. Die zuletzt freigegebene Fassung bleibt aktiv. Den Site-Worker erst nach einem überprüften vollständigen Neuabgleich auf den Wochenstand zurückschalten, damit gesperrte Seiten gesperrt bleiben. |

## Ratgeber pflegen und prüfen

Für einen veröffentlichten Ratgeber enthält `data/guide_answers.json` die Kurzantwort mit erstem Schritt, Überschrift, Suchbeschreibung und Primärquelle. Das Feld `reviewed` enthält den fachlichen Prüftag der jeweiligen Sprachfassung im Format JJJJ-MM-TT. Bei einer erneuten Prüfung nur die betroffene Fassung aktualisieren. Eine neue Zeile gibt keinen Beitrag frei. Die deutsche Fassung wartet auf das zugehörige freigegebene Original. Auf den Themenseiten und in `/guides.json` erscheinen nur verfügbare Fassungen. Die Einträge im Feed enthalten dieselben Antworten, Schritte, Quellen und Prüfdaten wie auf den Artikelseiten. Die Verweise in `/llms.txt` und `/agent.json` machen den Feed auffindbar. Eine Aufnahme in Antworten einzelner Suchdienste lässt sich daraus nicht ableiten.

Für die Sichtprüfung eine URL in `/guides.json` öffnen, die Kurzantwort und die Microsoft-Quelle abgleichen und anschließend in der internen Suche nach dem Thema suchen. Bei einer Rücknahme muss der Eintrag auch aus dem Feed verschwinden. `data/article_metadata.json` enthält davon unabhängig die Suchergebnistitel gleichnamiger Beiträge und Ersatztexte für leere Übersetzungsfelder. Vorhandene Überschriften und Kurzbeschreibungen haben Vorrang vor den Ersatztexten.

## Interne Suche und öffentliche Suchlisten

Auf Start- und Suchseiten stehen die Links zu Suchanfragen und Themen bereits im HTML. Die Suchseiten (`/search/` und `/<sprache>/search/`) liefern auch mit Parametern `noindex,follow` im HTML und als HTTP-Header. Sie bleiben für Crawler erreichbar und fehlen in der Sitemap. Die Themenseiten haben eigene Adressen.

Der Site-Worker holt die beiden Listen über `GET /api/search/trends` und speichert sie je Standort zehn Minuten zwischen. Die API gibt nur IDs aus `data/search_topics.json` zurück. Die erste Schreibweise jedes Eintrags ist die sichtbare Bezeichnung. Nur exakte, normalisierte Treffer der aufgeführten Varianten zählen, über alle Sprachen zusammen. Für Änderungen an dieser Datei beide Worker und die Website veröffentlichen.

- „Häufig gesucht“ zeigt bis zu drei Themen der letzten 28 UTC-Tage, sortiert nach Häufigkeit. Die Schwelle liegt bei mindestens drei gezählten Suchen an mindestens zwei Tagen. Ein höherer Wert von `SEARCH_DEMAND_MIN` hebt die Schwelle an.
- „Zuletzt gesucht“ verwendet dieselbe Schwelle und verlangt einen Treffer innerhalb der letzten sieben UTC-Tage. Das Datum der letzten Suche entscheidet, bei gleichem Tag die Häufigkeit.
- Fehlen genügend Daten oder ist die API nicht erreichbar, bleiben die Links zu aktuellen Beitragsthemen bzw. die Suchtipps sichtbar. Eine Vorschau beim Tippen zählt erst beim Öffnen eines Treffers. Erkannte Crawler und Vorabrufe beeinflussen die Zähler nicht.

Die Website nutzt `faceted=1` für die Vorschau und die vollständige Suche. Filter und Zahlen beziehen sich auf dieselbe begrenzte Treffermenge aus Text- und Vektorsuche. Übersetzungen einer Seite zählen pro Filterwert einmal. Bei einem Ausfall der Vektorsuche bleibt die Textsuche verfügbar. Zum Prüfen ohne Einfluss auf die Zähler den Parameter `c` weglassen.

Jede Option zeigt die Anzahl der Treffer, die nach ihrer Auswahl bleiben. `unfilteredTotal` zählt alle Treffer für den Suchbegriff, `withoutFacet` die Treffer beim Entfernen eines aktiven Filters. Zum Prüfen einen Filter wählen, wechseln und entfernen. Die Zahl neben der Option muss jeweils mit der neuen Trefferzahl übereinstimmen. Auf dem Handy stehen die vier Auswahlfelder über der Liste.

Für vorgegebene Schreibweisen aus `data/search_topics.json` teilen sich die Standorte fünf Minuten lang die Rangfolge der Vektortreffer. Bei einem Ausfall bleibt die reine Textsuche für 30 Sekunden bestehen. In `meta` gibt es je Schreibweise einen festen Platz mit Referenzen, Gewichtung, Übersetzungsgruppe und Ablaufzeit. Der nächste Abruf ersetzt einen abgelaufenen Eintrag. Freie Eingaben erzeugen dort keinen Eintrag. Sichtbarkeit und Inhalt jeder Seite werden bei jeder Vektorsuche neu geprüft.

Ab 50 Treffern vor der Gruppierung behält die Suche die Reihenfolge der Treffer pro Seitensprache für bis zu 90 Sekunden. Bei den vorgegebenen Themen nutzen alle Standorte dieselbe Reihenfolge. Für freie Suchbegriffe kommt ausschließlich der Kurzzeitspeicher des Standorts infrage. Angaben wie E-Mail-Adressen sind ausgenommen. Die Liste enthält nur numerische Zeilennummern, Versionsstände und Gruppen. Bei jedem Klick prüft die Suche, welche Einträge noch öffentlich und aktuell sind. Änderungen oder Rücknahmen lösen eine neue Suche aus. Für unveränderte Treffer werden nur die Titel, Bilder und Kurztexte der sichtbaren Ergebnisse geladen.

## Sucherfolg und Ladezeit prüfen

`team-analytics.yml` legt `organic.md` im verschlüsselten Artefakt `team-analytics` ab. Google-Webklicks und Bing-Webklicks werden auf gleichen, vollständigen 28-Tage-Zeiträumen verglichen. Ziel nach 90 Tagen sind 25 Prozent mehr gemeinsame Suchklicks gegenüber den 28 Tagen vor dem Start. Google-KI-Impressionen, Zitate bei Bing und Copilot sowie tatsächliche Einstiege über Assistenten stehen getrennt. Fehlende Daten bleiben offen. Die KI-Berichte stammen aus `data/stats/ai_performance.json` und brauchen regelmäßige Aktualisierung aus den jeweiligen Konsolen.

Die Seitenübersicht im Bericht trennt Deutsch und Englisch. Pro Themenbereich zählen die Themenseite und die in `data/guide_answers.json` aufgeführten Ratgeber. Google fragt diese URLs gezielt ab. Bei Bing fließen die Adressen aus dem verfügbaren Seitenexport ein. Fehlende Einträge bleiben offen.

Der Site-Worker erkennt die Herkunft eines Einstiegs, ohne Prompt, Referrer oder Suchbegriff zu protokollieren. Bots und Vorabrufe sind ausgeschlossen, soweit die Anfrage sie erkennen lässt. Für die zusätzliche Auswertung im geschützten Arbeitsverzeichnis den entschlüsselten Datenordner und einen zeitlich passenden Workers-Logs-Export verwenden.

```sh
python tools/content_metrics.py analytics --launch "$CONTENT_LAUNCH" \
  --logs site-worker.jsonl --latencies analytics/latencies.json
```

`latencies.json` enthält nur Sekunden je gemessenem Freigabepaket der letzten 90 Tage. Das Intervall beginnt am letzten zusammengefassten Warteschlangeneintrag und endet am Versionswechsel in R2. Reine Git-Änderungen, die Auslieferung an Browser und die nachgelagerte Suchübernahme separat messen. Die erste Stichprobe mit englischer und deutscher Startseite, AADSTS53003, einer Übersetzung und einem Rückzug wiederholen. Für die Qualitätskontrolle die Klickrate nach Seite, Suchbegriff, Sprache und Gerät sowie die Core Web Vitals vor und nach dem Start vergleichen.
