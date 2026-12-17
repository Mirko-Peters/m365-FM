# MVP Rush!

[MVP Rush! auf Deutsch](https://mvpgame.m365.fm/de/) · [Direkt spielen](https://mvpgame.m365.fm/de/play/) · [Alle Sprachen](https://mvpgame.m365.fm/sitemap.xml)

Ein unabhängiges Sammelkartenspiel von M365.FM. Du leitest eine Consulting-Firma. Die Spielwerte und Spezialfähigkeiten sind erfunden und sagen nichts über die Fähigkeiten der dargestellten Personen aus.

## Die ersten fünf Minuten

1. Melde dich über LinkedIn, GitHub oder Google an. Wähle einen von zwölf Themenboostern. Du bekommst einen Microsoft MVP mit passendem Produkt, zwei Spezialisten und ein Training. Der zweite Booster hat ein anderes, zufälliges Thema.
2. Stell vier Karten auf. Für die drei Aufträge kannst du jede davon einmal einsetzen. Der Fachbonus bringt drei Punkte. Fünf Energiepunkte stehen für das gesamte Duell zur Verfügung.
3. Tempo schlägt Planung, Planung schlägt Qualität und Qualität schlägt Tempo. Ein erfolgreicher Konter gibt drei Punkte. Es zählen erst gewonnene Aufträge, bei Gleichstand die Gesamtpunkte.
4. In einem abgeschlossenen Duell gewinnen beide Firmen einen Booster. Wer gewinnt, wählt aus drei Themen. In Online-Duellen werden Einsatz und Belohnung pro Firma gespeichert. Ein Privatduell erfordert zwei getrennt angemeldete Konten.
5. Verbessere Produkte bis Stufe 3, trainiere die Karten bis Stufe 5 und verteile vier Punkte auf sechs Talente. Ab Stufe 5 hat die Karte einen Holo-Rahmen. Ein Produkt lässt sich kostenlos auf eine andere Karte übertragen.

| Duell | Sieg | Unentschieden | Niederlage | MVP-Chance |
| --- | --- | --- | --- | --- |
| Computer | 90 Credits, 10 EP | 60 Credits, 8 EP | 35 Credits, 5 EP | 20 % |
| Mensch | 270 Credits, 30 EP | 180 Credits, 24 EP | 105 Credits, 15 EP | 40 % |

Die EP zählen je gespielter Karte. Reguläre Kaufbooster und der zweite Startbooster haben 20 % MVP-Chance. Nach vier Boostern ohne MVP enthält der nächste garantiert einen. Unter **Sammlung → MVP-Verzeichnis** kannst du einen Wunsch hinterlegen. Nach fünf weiteren Duellen gehört der nächste MVP-Treffer im Duellbooster diesem Profil, sofern es weiter im Verzeichnis steht.

Jedes der 365 Großprojekte ist einmal 30 Credits wert. Beim „Datenumzug“ zählt die Herkunft aus je einem Azure- und einem Fabric-Booster. Für „Projekt 365“ müssen drei Karten aus drei Boostern alle drei Aufträge gewinnen und dabei die gesamte Energie einsetzen. Unter **Erfolge** lassen sich Projekte markieren und verdiente Abzeichen als Firmenwappen anheften. Duelle haben kein Saisonende. „Erste Stunde“ erhalten Firmen, die bis einschließlich Januar 2027 gegründet wurden.

## Sonderkarten freigeben

**M365Con 2027** hat 92 Speakerkarten in 88 Sessions. Ein Live-Nachweis gilt für genau eine Session und schaltet die Karten aller dort aufgeführten Speaker frei. Mehrere Auftritte derselben Person ergeben eine einzige Speakerkarte. Die Karten sind keine normalen Boosterfunde. Das Eventprogramm vergibt keinen MVP-Status.

* [Marcel Broschk bei der Eröffnung](https://mvpgame.m365.fm/de/play/#session=917909) bringt im letzten Auftrag zwei zusätzliche Punkte. Marcel ist eine eigenständige Eventkarte. Die gemeinsame [Abschlusssession](https://mvpgame.m365.fm/de/play/#session=1105812) zählt für ihn und Mirko Peters.
* [Mirko, der Vernetzer](https://mvpgame.m365.fm/de/play/#linkedin) hat „Lass uns kurz syncen“. Die Karte erhält zwei Punkte, wenn im vorherigen Auftrag eine Karte aus einem normalen Booster gespielt wurde. Diese Edition ist unabhängig von der Speakerkarte und der normalen MVP-Karte.

### Persönliche Kennung

1. Mit M365.FM anmelden und unter **Sammlung → Specials** die Person sowie gegebenenfalls den Vortrag auswählen. Die Anmeldung übernimmt eine Gastfirma, falls das Konto noch keinen Spielstand hat. Du kannst vor der Prüfung eine Kennung erstellen.
2. Für eine Session prüft die Eventleitung die Anwesenheit im Live-Bericht. Für die LinkedIn-Karte teilt der Spieler Mirko seine Kennung im bestehenden persönlichen LinkedIn-Chat mit. Mirko prüft, ob eine direkte Verbindung besteht. Folgen oder OAuth-Anmeldung allein reichen nicht.
3. Ein anderer M365.FM-Administrator öffnet **Sammlung → Specials → Kennung prüfen**. Er wählt die genaue Session oder „LinkedIn · 1°“, trägt die Kennung ein und bestätigt die erfolgte Prüfung. Selbstbestätigung ist ausgeschlossen.
4. Auf der Karte **Erneut prüfen** und anschließend **Karte abholen** wählen. Vor dem Abholen beide Startbooster öffnen und ein laufendes Duell beenden.

### Live-Bericht für mehrere Teilnehmer

Unter **Kennung prüfen** die Session wählen und **Live-Bericht importieren** öffnen. Die CSV-Datei benötigt die Spalten `Talk ID`, `Email` und `Attended Live` oder `Live Minutes`. Komma, Semikolon und Tabulator werden erkannt. Bei zwei Nachweisspalten müssen beide positiv sein. Beispiel mit fiktiven Daten

```csv
Talk ID,Email,Attended Live,Live Minutes
917909,spielerin@example.test,yes,37
917909,replay@example.test,no,0
```

Nur die erste Zeile des Beispiels berechtigt zur Karte. Der Import akzeptiert erst begonnene Sessions. Eine Registrierung, eine angeklickte Einladung oder ein Replay genügt nicht. Die Datei bleibt im Browser der Eventleitung. Der Browser bildet einen SHA-256-Wert pro Session und normalisierter Adresse. Der Server speichert einen geheimnisgebundenen HMAC dieses Werts für maximal 180 Tage nach der Session. Eine positive Prüfung bindet den Nachweis an ein einziges Konto. Das Spiel liest keine Kontakte oder Chats.

Teilnehmer wählen **Teilnahme abgleichen**. Die im M365.FM-Konto bestätigte Mailadresse muss der für die Session verwendeten Adresse entsprechen. Anschließend lassen sich die Karten abholen. Der persönliche Weg bleibt verfügbar, etwa bei abweichenden Adressen. Die direkte Übernahme aus HeySummit per MCP ist für eine spätere Ausbaustufe vorgesehen.

## Daten und Betrieb

* Der [öffentliche Microsoft-Katalog](https://mvp.microsoft.com/de-DE/search?target=Profile&program=MVP) liefert die aktuelle Edition. `directory.js` verwendet die öffentliche MVP-Suche und deren Technologiefilter. Nur ID, Anzeigename, Region, Fachgebiete und die Angabe, ob ein passendes Profilbild vorliegt, werden übernommen. Das vollständige Verzeichnis wird in D1 gespeichert und gehört nicht ins Git-Repository.
* Der erste Katalogaufruf initialisiert eine leere Datenbank. Danach prüft die bestehende tägliche Wartung um 06:00 UTC, ob der Kalendermonat gewechselt hat. Eine Sperre verhindert parallele Importe. Nur eine vollständige, plausibel große Edition ersetzt den bisherigen Bestand. Fehler lassen die vorige Edition intakt. Beim nächsten Wartungslauf wird erneut geprüft. `/directory?topic=azure` liefert `updatedAt`, `total`, `found` und maximal 16 öffentliche Profile.
* Vor der Kartenvergabe wird der Versionsstand nochmals geprüft. Fehlt ein Profil in einer folgenden Edition, bleiben bereits gesammelte Karten mit ihrem Namen und Fachgebiet spielbar. Fotos entfallener Profile werden nicht neu geladen. Die Abwesenheit im Verzeichnis erlaubt keine Aussage über den Grund.
* `public/artist.js` erstellt im Browser ein statisches Kartenbild mit Konturen und Rasterpunkten. Der lokale MediaPipe-Segmentierer isoliert den Vordergrund. Er identifiziert keine Personen. Bei fehlenden Fotos wird ein Monogramm eingesetzt. Gerahmte Karten werden im Verhältnis 63 zu 88 dargestellt. Grafik, Schriften und Lizenzen liegen unter `public/`.
* `public/program.js` wird in `worker/mvpgame` mit `node build-event.mjs` aus `data/m365con_program.json` erzeugt. Die ursprünglichen Speaker- und Talk-IDs bleiben erhalten. `public/links.js` enthält einzeln zugeordnete Verweise auf öffentliche MVP-Profile für die Illustrationen. Prüfe bei Programmänderungen insbesondere Namensgleichheiten, alle Links und die Zahlen auf den Startseiten. Die Redaktion kann einen Verweis für eine Korrektur entfernen. Das Spiel ordnet Personen nie automatisch nach ähnlich klingenden Namen zu.
* Die Startseite und die Sprachvarianten werden serverseitig erzeugt. Die Sprachcodes entsprechen M365.FM. Englisch liegt auf `/`, Deutsch auf `/de/`. Die Spielansichten unter `play/` sind von der Indexierung ausgenommen.
* Die Route `/api/mvpgame` liegt auf `api-dub.m365.fm` und akzeptiert nur den Spielursprung. Sie nutzt die dort bereits konfigurierten Anbieter, Callback-URLs und Sitzungen. Geheimnisse und Tokens gehören weder in den Browsercode noch ins Repository. Der Server berechnet Kartenziehungen, Kosten, Fortschritt, verdeckte Züge und Belohnungen. Versionsprüfungen verhindern, dass zwei Tabs dieselbe Belohnung zweimal buchen.
* Die öffentliche Startseite ist ohne Anmeldung lesbar. Das Spiel verlangt die M365.FM-Sitzung und den beim OAuth-Rücksprung gesetzten, an diese Sitzung gebundenen Anbieternachweis. Beide Cookies sind auf den API-Host beschränkt und maximal 60 Tage gültig. Ein alter Gastspielstand kann binnen 30 Tagen einmalig nach Anmeldung auf ein leeres Konto übertragen werden. Danach werden inaktive Gastspielstände gelöscht. Einladungen gelten 30 Minuten, aktive Räume eine Stunde nach dem letzten Zug, abgeschlossene Duelle sieben Tage. **Konto → Spielstand löschen** entfernt die eigene Firma samt Sammlung und Bestätigungen. Bereits erspielte Belohnungen der Gegenseite bleiben verfügbar.

## Veröffentlichung und Tests

Das bestehende Worker-Deployment richtet die Spiel-Domain, die statischen Dateien und die D1-Migration `0059_mvp_game.sql` ein. Die vorhandene API und die Kurzlink-Domain laufen im selben Worker. Die Spiel-Domain ist von den übrigen Community-Routen getrennt.

Ab `worker/` mit Node 24 und installierten Abhängigkeiten ausführen

```sh
node --test test/mvp-game-*.test.mjs
node --test
node ../tools/check_mcp_coverage.mjs
npx wrangler deploy --dry-run --outdir /tmp/mvp-rush-build
```

Vor dem Start einer neuen Edition den Katalogzeitpunkt, alle zwölf Themen, die Anmeldung, ein Duell gegen den Computer und eine zweite getrennte Browsersitzung prüfen. Eine echte Teilnahme nur anhand des belegten Live-Berichts freigeben.
