# Cloudflare vor der Plattform (dub.m365.fm)

Die Seite liegt auf GitHub Pages. Mit dem Cloudflare-Proxy kommen CDN-Cache, Bildoptimierung (Polish), Header und Weiterleitungen dazu.

## Einmalig im Dashboard (Zone m365.fm)
1. **DNS**: Eintrag `dub` (CNAME → `mirko-peters.github.io`) auf **Proxied** (orange Wolke) stellen.
2. **SSL/TLS → Overview**: Modus **Full (strict)**. Edge Certificates: *Always Use HTTPS* an, *Automatic HTTPS Rewrites* an, *Minimum TLS 1.2*.
3. **Speed → Optimization**: *Brotli*, *HTTP/3*, *Early Hints* an. **Polish** auf *Lossy* mit *WebP* (und AVIF, wenn angeboten), **Mirage** an.
4. **Caching → Configuration**: *Browser Cache TTL* = *Respect Existing Headers* (der Site-Worker setzt die Header), *Tiered Cache* an.
5. **Rules → Cache Rules** (optional, der Worker erledigt das schon): URI beginnt mit `/api` nie cachen (die API läuft auf `api-dub.m365.fm`, ist nicht betroffen).
6. API-Token (Secret `CLOUDFLARE_API_TOKEN`) braucht zusätzlich **Zone → Cache Purge** und **Zone → Zone: Read**, optional Secret `CF_ZONE_ID`.

## Was im Repo schon läuft
- `sitewrk/` – Worker `m365-dub-site` auf `dub.m365.fm/*`: HTML 10 Min am Rand (stale-while-revalidate), Bilder/Fonts/Assets lange im Cache, Polish/Mirage-Hinweise, Sicherheits-Header (HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options). Deploy: Workflow *Site-Worker*.
- **Vorabruf der nächsten Seite** (Speculation Rules, seit 16.11.2026): HTML-Seiten (200/304) auf `www.m365.fm` tragen den Header `Speculation-Rules: "/speculation.json"`, egal ob aus R2 oder von GitHub Pages; die Regeln beantwortet der Worker selbst (`application/speculationrules+json`, 1 h Cache, `SPEC_RULES` in `sitewrk/index.js`). Nur `prefetch` mit `eagerness: moderate` (Hover/Antippen lädt das HTML vor, ohne Skripte und Bilder), nie `prerender`. Nur gleiche Herkunft: Kurzlinks (`c.m365.fm`) und Zähler (`api-dub.m365.fm`) sind nie betroffen. Zahlen: Web Analytics (RUM, `tools/cf_rum.py`) zählt nur per JavaScript, das beim Vorabruf nicht läuft – die Hauptzahlen bleiben gleich. Die ungefilterte Zonen-Statistik, die `tools/sponsor_metrics.py` und `tools/mediakit.py` nur nutzen, wenn RUM scheitert, zählt jede HTML-Antwort am Rand und damit auch vorabgerufene Seiten, die nie geöffnet werden; sie ist darum als „ungefiltert inkl. Bots und Vorabrufe“ beschriftet. Ausgenommen: `/community/`, Admin, Redaktion, Moderation, Sponsor-Dashboard, `/callback/`, `/einladung/`, Suche, `/api/`, `/auth/`, Adressen mit Query, Dateien (Feeds, JSON, Bilder, PDF; nur kleingeschriebene Endungen, wie sie der Seitenbau erzeugt), die Sprachwahl (Flaggenmenü, Sprach-Kacheln, `data-setlang`: deren Klick setzt erst das Cookie `m365_lang`, ein Vorabruf von `/` davor bekäme noch die Weiterleitung auf `/de/`) und Links mit `rel=nofollow`, `download`, `target=_blank` oder `data-no-prefetch` (für einzelne Links im HTML setzen). Nicht auf `partner.m365.fm`, Staging oder BYOD-Domains. **Cloudflare Speed Brain muss in der Zone aus sein** (Speed → Optimization → Content Optimization): es setzt sonst einen eigenen Header `Speculation-Rules: "/cdn-cgi/speculation"`, der jeden Link gleicher Herkunft vorabruft (auch `/community/` und die Sprachwahl, ausgenommen nur `rel=nofollow`) und die Ausnahmen hier aushebelt. Prüfen nach dem Deploy: `curl -sI https://www.m365.fm/show/ | grep -i speculation-rules` darf nur `"/speculation.json"` zeigen. Abschalten: Header-Zeile in `withSpeculation` entfernen. Tests: `sitewrk/test/speculation.test.mjs`.
- `site.yml` leert nach jedem Deploy gezielt die geänderten Adressen (`tools/purge_changed.py`, 30 je Aufruf, bis 15.000 Adressen, erst darüber alles). „Geändert“ heißt Purge-Hash (`tools/page_hashes.py`): ohne die Liste „neueste Folgen“ der Seitenleiste und ohne `DTSTAMP` der `.ics` – kommt nur eine neue Folge dazu, werden die übrigen Seiten nicht geleert und bleiben bis zum Ablauf ihrer Laufzeit im Kanten-Cache (`EDGE_HTML` bzw. `R2_TTL` = 4 h in `sitewrk/index.js`), ihre Seitenleiste ist dann höchstens 4 h alt. Mit R2 als Ursprung (Bau-Kennung mit Endung `-pfad`) cacht der Site-Worker R2-Antworten unter `/__r2f<pfad>` ohne Bau-Kennung; diese Adressen leert der Deploy-Job nach dem vollständigen R2-Spiegel und **vor** dem Setzen der Kennung (`purge_changed.py --r2`, offene Liste `.pagehashes/r2-pending.json` im Actions-Cache, bleibt bis zum Erfolg). Scheitert das, setzt er die Kennung nicht, und die Website läuft bis zum nächsten Deploy über GitHub Pages. Rückweg: in `site.yml` die Endung `-pfad` an der Bau-Kennung entfernen, dann gilt wieder der Schlüssel mit Bau-Kennung (`/__r2c/@<kennung><pfad>`).
  - **Wirkung: erwartet, nicht gemessen** (Stand 17.11.2026). Belegt ist nur der Ersatz von „alles leeren“: Lauf #709 mit 3261 geänderten Adressen läge jetzt unter der Grenze von 15.000 und würde gezielt geleert. Ob die Seiten dadurch schneller ankommen (TTFB), ist offen und aus drei Gründen begrenzt: (1) Ein Eintrag lebt ohnehin höchstens 4 h (`EDGE_HTML`/`R2_TTL`, unverändert); bei 6–9 Deploys am Tag (alle 2,7–4 h) gewinnt er nur die Zeit zwischen Deploy und Ablauf. (2) Ändern sich CSS oder JS (`site.<hash>.css` aus den CSS-Konstanten der Python-Bauskripte, `page.<hash>.js`, `a11y.<hash>.js`), ändert sich der Purge-Hash jeder Seite – richtig so, sonst bliebe HTML mit einem gelöschten Stylesheet stehen; über 15.000 Adressen wird dann wie bisher alles geleert. (3) Im langen Schwanz (1264 verschiedene Pfade bei 1675 Beacons) ist eine Seite selten zweimal in 4 h im selben Rechenzentrum gefragt.
  - **Messen nach dem Merge**: Workflow *Cache-Check* (`cache-check.yml`, `tools/cache_check.py`) vor dem Merge einmal und danach über einige Deploys je etwa 1–2 h nach dem Deploy starten; zählen, wie oft der **erste** Abruf der R2-Seiten (`pl`-Folge, `pl`-Blog) `x-m365-cache: HIT` bzw. der GitHub-Pages-Seiten `cf-cache-status: HIT` zeigt, dazu die TTFB dieses ersten Abrufs. Ergebnis hier eintragen; erst dann gilt die Wirkung als belegt.
  - **Seit 25.11.2026 umgesetzt: längeres Höchstalter für `/__r2f`** (Kostenanalyse D1/R2). Die Liste „neueste Folgen“ gibt es nicht mehr (feste „Ähnliche Folgen“ je Inhalt, `site_related.py`), und der Purge-Hash zählt jetzt die ganze Seite (`tools/page_hashes.py`). Damit wird jede geänderte Adresse beim Deploy gezielt geleert, und Einträge unter `/__r2f` dürfen länger leben: `R2_EDGE_TTL` in `sitewrk/wrangler.toml` (86400 = 1 Tag; erlaubt 600 bis 604800, sonst 4 h). Notschalter: `R2_EDGE_TTL = "14400"`. Schlüssel mit Bau-Kennung (`/__r2c/@<kennung>`) und der alte R2-Rückfall (`/__r2c<pfad>`) bleiben bei 4 h. Der Browser bekommt weiter `HTML_CC`. Bis 25.11. stand hier: „Nicht umgesetzt, weil das Höchstalter der Liste ‚neueste Folgen‘ mitstiege.“
  - **Seit 25.11.2026 außerdem:** Die Auffrischung der Bau-Kennung liest zuerst den geteilten Stand `/__r2c/~ready` und prüft nur ohne jüngeren Stand selbst (etwa eine Prüfung je Rechenzentrum und 30 s statt je Isolat). Ein echtes 404 mit gültiger Bau-Kennung kostet eine R2-Lesung statt zwei. Scanner-Adressen (`.php`, `wp-admin` usw., `.env`, `.git`) bekommen früh ein 404 ohne Ursprung und ohne R2. Das Live-Profil merkt öffentliche Profile 120 s und fehlende 600 s. Der Suchindex-Rückfall liest über den Kanten-Cache (600 s, Schlüssel `/__r2f/search/…`, vom Deploy-Purge geleert).
- **Kalter Zustand, Seiten nur im Bucket** (seit 24.11.2026): Kennt ein Isolat keine gültige Bau-Kennung (Server-Timing `ready` = `cold`, oder „nicht bereit“ während des Spiegelns), holt der Site-Worker Seiten, die es nur in R2 gibt (`R2_ONLY_PAGE` in `sitewrk/index.js`, Nachbau von `site_size.r2_only`: `/entity/<id>/` aller Sprachen und alle Seiten der Sprachen außer en/de, nicht `/<l>/` selbst), gleich aus dem Bucket (`src=r2direct`) statt erst GitHub Pages (404) und dann den R2-Rückfall. Cache-Schlüssel wie der Rückfall (`/__r2c<pfad>`, Schritt 1 von `tools/purge_changed.py` leert ihn nach dem Deploy), nie `/__r2f`. Fehlt die Seite im Bucket, geht es wie bisher über GitHub Pages. **Messung:** Workers Logs sind an (`[observability]` in `sitewrk/wrangler.toml`); je Seitenaufruf dieser Pfade schreibt der Worker eine JSON-Zeile `{"m":"r2page", p, src, ready, st, cache, edge, r2, origin, rdy, rmap, rmapsrc, w, colo, country}` (ohne Query, IP oder User-Agent), seit 8.12.2026 für alle anderen Seiten dieselbe Zeile mit `"m":"page"` (`logPage`). Abfrage im Dashboard: siehe „Messzeilen des Site-Workers auswerten“ unten. Tests: `sitewrk/test/r2cold.test.mjs`, `sitewrk/test/pagelog.test.mjs`.
- `/show/redirects.json` – Weiterleitungsliste für den Umzug von www.m365.fm.

## Vollumzug nach R2 und Notfall-Rückfall (seit 16.12.2026)

Anlass: `docs/` wuchs in einer Woche von 756 auf 884 MB (GitHub-Pages-Grenze 980 MB). Mirko am 15.12.2026: „alles umziehen“. Ziel: Der Site-Worker liefert alles außer Bildern aus dem R2-Bucket, GitHub Pages hält nur noch einen kleinen **Rückfall-Satz**.

**Bausteine**
- `site_size.DATA_RX` (Schritt 1): `i18n-units/<art>/<sprache>.json` und `i18n-stale.json` (~85 MB) liegen nur noch in `r2out/`. Gleiche Regel in `sitewrk/index.js` (`DATA_R2`), `tools/r2_pages_upload.py` und `tools/page_hashes.py`. Rückweg: `OVR.publish(OUT)` in `generate_site.py`.
- `R2_ALL` im Site-Worker (`sitewrk/index.js`, `r2All`): bei `"1"` (und `R2_PRIMARY = "1"`) kommen alle Seiten und Dateien ohne Bau-Kennung aus dem Bucket. Auch Spiegel-Objekte (`src=docs`) gelten. Kanten-Cache `/__r2f<pfad>`, Server-Timing `ready="all"`. Ausnahmen: Bilder, `/r2-build.txt`, Suchindex. Range auf Dateien liefert die ganze Datei (200). Was im Bucket fehlt oder `gone=1` trägt, geht durch die 404-Kette wie bisher (englisches Original, Einladung, Live-Profil, Events). Merker `x-m365-r2all: 1` auf `/` und `/sitemap.xml`.
- Lesefehler (gilt immer, auch ohne `R2_ALL`): Wirft die Bindung beim Lesen, merkt der Worker das **nicht** mehr 600 s als „fehlt“. Liefert GitHub Pages dann ein 404, gibt es mit `R2_OUTAGE_503 = "1"` eine **503** mit `Retry-After: 300`, `noindex`, `no-store` und der Wartungsseite `/wartung/` (aus GitHub Pages; sonst ein kurzer eingebauter Text). Dateien bekommen eine 503 als Text.
- Rückfall-Satz (`tools/pages_fallback.py`, Zusätze in `data/pages_fallback.json`): CNAME, `.nojekyll`, robots, ads.txt, IndexNow-Schlüssel, `r2-build.txt`, `build-size.json`, `.well-known/**`, `sitemap.xml` und die en/de-Sitemaps, Startseiten (`/`, `/<l>/`), 404, `/wartung/`, Feeds (`feed.xml`, `<l>/feed.xml`), `llms.txt`, `sw.js`, `assets/**`, alle Bilder und die Dateien, die Worker direkt bei GitHub Pages holen (`show/redirects.json`, `episodes.json`, `entities*.json`, `translation-status.json`, `sponsors.json`, `spreaker-urls.json`, `live.json`, `m365con_program*.json`, `show-notes/<l>.json`, `blog-content/index.json`, `topics.json`, `quotes.json`, `speakers.json`, `articles.json`, `ui_js_en.json`), dazu `openapi.json`, `agent.json`, `llms-entities.txt`. Warnung ab 250 MB, Abbruch ab 400 MB, Abbruch bei fehlender Pflichtdatei. Merker `pages-fallback.json`.
- **Regel:** Ein neuer direkter Abruf der Website durch einen Worker (`fetch(env.SITE …)` im Community-Worker, `fetch("https://www.m365.fm/…")` im Site-Worker) braucht einen Eintrag im Rückfall-Satz. Solche Abrufe laufen an keinem Worker vorbei durch R2. `tests/test_pages_fallback.py` (Wächter) wird sonst rot. Ausnahme: Dateien nur in `r2out/`, die über `siteFetch` gelesen werden.
- `site.yml`: Repo-Variable `PAGES_MODE` (Standard `full`). Der Schritt „Modus festlegen“ wählt `fallback` nur, wenn drei Dinge zutreffen: die Variable steht auf `fallback`, der Bau läuft auf main, und `/sitemap.xml` trägt den Merker `x-m365-r2all: 1`. Sonst gilt `full` mit der 980-MB-Grenze. Im Modus `fallback` laufen diese Schritte anders:
  - Der Build-Job spiegelt das **volle** `docs/` vor dem Deploy in den Bucket (blockierend) und leert danach `/__r2f`.
  - GitHub Pages bekommt nur `.pages`.
  - Der Deploy-Job prüft den Merker, spiegelt nicht, leert `R2_PENDING` und setzt die Bau-Kennung.

  Jeder Bau vermisst den Satz mit `--plan` und schreibt das Ergebnis in die Step-Summary. Der r2out-Upload läuft seit diesem Umbau erst nach allen blockierenden Prüfungen.

**Wege**
| Zustand | Was passiert |
|---|---|
| kalt (neues Isolat) | `R2_ALL`: sofort aus R2, keine Kennung nötig (vorher `ready=cold` → GitHub Pages bzw. `r2direct`) |
| bereit | aus dem Kanten-Cache `/__r2f`, sonst eine R2-Lesung |
| R2 fehlt ein Objekt | GitHub Pages (im Modus `fallback` nur der Satz), danach die 404-Kette |
| R2-Ausfall | Rückfall-Satz aus GitHub Pages, gecachte Antworten unter `/__r2f` bis zu 1 Tag (`R2_EDGE_TTL`), alles andere 503 mit Wartungsseite |

**Schalter (nichts wird gelöscht)**
| Schalter | Wo | Wirkung |
|---|---|---|
| `R2_ALL` | `sitewrk/wrangler.toml` | `"1"` = alles aus R2; `"0"` = Bau-Kennung wie bisher (Notschalter, Merge + `sitewrk.yml`, ~2 min) |
| `R2_OUTAGE_503` | `sitewrk/wrangler.toml` | `"1"` = 503 bei Lesefehler; `"0"` = 404 wie früher |
| `PAGES_MODE` | Repo-Variable | `fallback` = GitHub Pages nur Rückfall-Satz; `full` (oder leer) = ganzes `docs/` ab dem nächsten Bau |
| `R2_TOMBSTONE_FORCE` | Umgebung von `tools/r2_site_sync.py` | bewusst viele Markierungen zulassen (sonst Abbruch, wenn mehr markiert würde, als die Quelle Dateien hat) |
| `SITEMAP_WORKER_CHECK` | Repo-Variable | `0` = Prüfung der Sitemap-/Export-Merker aus; die `x-m365-r2all`-Prüfung im Modus `fallback` bleibt |

**Reihenfolge beim Einschalten:**
1. PR mit `R2_ALL = "0"` mergen (`sitewrk.yml`).
2. Eigener kleiner PR `R2_ALL = "1"`. Stichproben: `curl -sI https://www.m365.fm/de/` zeigt `server-timing: src;desc="r2", ready;desc="all"`, und `/sitemap.xml` trägt `x-m365-r2all: 1`.
3. Erst danach `PAGES_MODE=fallback` setzen. Das tut Mirko selbst, oder Claude nach seiner ausdrücklichen Freigabe. Die Variable wirkt ab dem nächsten Bau.

**Rückweg:**
- `PAGES_MODE=full`: Der nächste Bau veröffentlicht wieder das volle `docs/`. Dank Schritt 1 bleibt es unter 980 MB.
- `R2_ALL = "0"` allein genügt im Modus `fallback` nicht. GitHub Pages hat dann nur den Satz, und die Bau-Kennung passt zwar, aber erst ein voller Bau stellt alles wieder her. Deshalb beides zusammen.
- Bau-Kennung ohne Treffer: Der Worker fällt auf GitHub Pages zurück.

## Messzeilen des Site-Workers (seit 8.12.2026)
Freigabe Mirko 8.12.2026 (Ladezeiten-Check, Vorschlag 3). Der Site-Worker schreibt für **jede Seitenantwort des Hauptwegs** (`src` = `r2`, `r2direct`, `r2fallback` oder `pages`, auch 404-Seiten von GitHub Pages) eine JSON-Zeile in die Workers Logs (`logPage` in `sitewrk/index.js`). Keine Zeile für Dateien (CSS, Bilder, Exporte), Weiterleitungen, `partner`/`admin`/`profile`, BYOD und Staging. Das Verhalten der Antworten bleibt gleich; neu sind nur die Zeile und zwei Server-Timing-Einträge.

| Feld | Bedeutung |
|---|---|
| `m` | `r2page` (R2-only-Seite: `/entity/*`, Sprachseiten außer en/de – Format wie seit 24.11.2026) oder `page` (alle anderen Seiten) |
| `p` | Pfad ohne Query |
| `src`, `ready` | Weg der Seite und Herkunft der Bau-Kennung (`mem`, `cache`, `cold`, `off`) – wie Server-Timing |
| `st`, `cache`, `edge` | Status, `x-m365-cache` (HIT/MISS des R2-Wegs), `cf-cache-status` |
| `r2`, `origin`, `rdy` | Dauer in ms: Bucket bzw. Kanten-Cache, GitHub Pages, Ermitteln der Bau-Kennung (`null` = Schritt nicht gelaufen) |
| `rmap`, `rmapsrc` | Dauer in ms für `show/redirects.json` (`null` = nicht gebraucht) und Herkunft `mem` (Isolat), `fetch`, `err` |
| `w` | Gesamtzeit im Worker bis zu den Kopfzeilen (ms) |
| `colo`, `country` | Cloudflare-Rechenzentrum und Land (wie bisher) |

Server-Timing auf denselben Antworten: zusätzlich `rmap;dur=…;desc="mem|fetch|err"` (nur wenn die Tabelle gebraucht wurde – bei jeder Seite außerhalb von `/show/`, solange `MIGRATED=1`) und `w;dur=…`. Datenschutz: keine IP, kein User-Agent, keine Query, keine Stadt/ASN – nur Rechenzentrum und Land wie bisher. Hinweis: Zeiten im Worker laufen nur bei Ein-/Ausgabe weiter (Cloudflare-Uhr), reine Rechenzeit erscheint als 0.

**Volumen und Kosten:** ~25.000 Seitenaufrufe/Woche (Web Analytics, echte Browser); mit Bots und Crawlern grob 2–4 × so viele Seitenantworten → etwa 50.000–100.000 Zeilen/Woche, 0,2–0,45 Mio./Monat, je Zeile ~300 Byte. Workers Logs zählen heute schon jede Anfrage (`head_sampling_rate = 1`, auch Dateien); dazu kommt je Seitenantwort ein Ereignis. Laut Cloudflare-Preisliste (Stand meines Wissens, hier nicht live geprüft): Workers Paid enthält 20 Mio. Log-Ereignisse/Monat (darüber 0,60 $/Mio.), Free 200.000/Tag – beides weit über diesem Volumen. Abschalten ohne Deploy des Codes: `[observability] enabled = false` in `sitewrk/wrangler.toml` (Deploy über *Site-Worker*), oder `head_sampling_rate` senken.

### Messzeilen auswerten (Dashboard, kein Werkzeug)
Freigabe Mirko 8.12.2026 (Vorschlag 2). **Per API gibt es dafür im Repo keinen Zugang:** Kein Workflow und kein Werkzeug fragt Workers Logs ab (geprüft 8.12.2026: `.github/workflows/`, `tools/` – `cf_rum.py`/`slow_pages.py` lesen Web Analytics per GraphQL, `cf_usage.py` Nutzungszahlen, `cache_check.py` nur Worker-Routen). Workers Logs stehen nicht in den GraphQL-Analytics-Datensätzen; ein Abruf ginge nur über die Observability-Schnittstelle der Workers (Telemetry-Abfrage), für die keines der vorhandenen Secrets nachweislich das Recht hat und deren Format hier nicht geprüft werden konnte (Cloudflare-Doku aus der Sitzung nicht erreichbar). Deshalb kein Werkzeug, nur diese Anleitung. Die Logs bleiben 7 Tage (Workers Paid) bzw. 3 Tage (Free) – Auswertung also spätestens eine Woche nach dem Zeitraum.

1. Cloudflare-Dashboard → *Workers & Pages* → `m365-dub-site` → *Observability* (bzw. *Logs*) → *Query Builder* (Visualisierung), Zeitraum z. B. *Last 7 days*. Die Felder der JSON-Zeile (`m`, `p`, `src`, …) erscheinen dort als eigene Spalten.
2. **Filter** (UND):
   - Entitäten: `p` *starts with* `/entity/` – ODER mit Sprache: `p` *matches regex* `^/([a-z]{2}/)?entity/`.
   - Schlagwortseiten aller Sprachen: `p` *matches regex* `^/([a-z]{2}/)?tag/`. (`/tag/` und `/de/tag/` haben `m = page`, die anderen Sprachen `m = r2page` – deshalb über `p` filtern, nicht über `m`.)
   - Nur echte Seiten: `st` *equals* `200`.
3. **Anteil kalt / MISS:** Berechnung *Count*, Gruppierung nach `ready` (Anteil `cold` = Zahl `cold` / Summe), danach nach `cache` (Anteil `MISS` unter `src` = `r2`/`r2direct`) und nach `src` (wie oft `r2fallback` oder `pages` – also der Umweg über GitHub Pages).
4. **Dauer R2:** Berechnung *P50* und *P75* auf `r2` (zusätzlich Filter `r2` *exists*), gruppiert nach `src`. Ebenso `w` (Gesamtzeit im Worker), `origin` (GitHub Pages), `rdy` (Bau-Kennung) und `rmap` (Tabelle `show/redirects.json`; gruppiert nach `rmapsrc` zeigt, wie oft sie im Isolat fehlte).
5. **Je Rechenzentrum / Land:** dieselben Berechnungen (*Count*, *P75* von `w` und `r2`) gruppiert nach `colo` bzw. `country`, absteigend nach Count; Gruppen mit weniger als 20 Zeilen nicht deuten.
6. Abgleich mit den Nutzerwerten: `tools/slow_pages.py` (Workflow *Langsame Seiten*) zeigt für denselben Zeitraum das echte p75 je Seitentyp mit Aufteilung nach Land. TTFB beim Nutzer minus `w` ≈ Netz und Verbindungsaufbau.

Schnellprüfung einzelner Seiten ohne Dashboard: `curl -sI https://www.m365.fm/entity/<id>/ | grep -i server-timing` zeigt `src`, `ready`, `r2`, `rmap` und `w` dieser einen Anfrage.

## Umzug dub.m365.fm → www.m365.fm (wenn die englischen Inhalte komplett sind)
Podpage-URLs heute: Folgen `/<slug>/`, Blog `/blog/<slug>/`, Videos `/videos/<slug>/`, Gäste `/guests/<slug>/`, Seiten `/<slug>/`. Die Plattform liefert sie unter `/show/…`; `/show/redirects.json` (vom Build erzeugt, aktuell ~1.160 Einträge) ordnet jede alte Adresse der neuen zu. `/show/redirect-conflicts.json` listet Adressen, die auch die Plattform selbst belegt (aktuell `/about` – die Plattform-Seite bleibt, Podpage-About liegt unter `/show/about/`).

**Reihenfolge am Umzugstag**
1. Vorher: Alle Inhalte (Folgen, Gäste, Blog, Seiten) fertig, Weiterleitungsliste prüfen (Stichprobe der 50 meistbesuchten alten URLs in der Google Search Console → Leistung → Seiten).
2. `domain.txt` und `docs/CNAME` auf `www.m365.fm` ändern, im Worker `worker/wrangler.toml` die Variablen `SITE` auf `https://www.m365.fm` setzen (Login-Rückleitungen, CORS), Google/Microsoft/LinkedIn-OAuth-Rückruf-URLs ergänzen.
3. In GitHub Pages die Custom Domain `www.m365.fm` eintragen; Cloudflare-DNS: `www` CNAME → `mirko-peters.github.io` (Proxied), Apex `m365.fm` Proxied (Dummy-A-Eintrag), Podpage-Eintrag entfernen.
4. `sitewrk/wrangler.toml`: Routen für `www.m365.fm/*` und `m365.fm/*` aktivieren und `MIGRATED = "1"` setzen, pushen. Der Worker leitet dann per 301 um: `dub.m365.fm/*` und `m365.fm/*` → `www.m365.fm/*` (gleicher Pfad), alte Podpage-Adressen → `/show/…`, unbekannte `/blog/*` und `/videos/*` → `/show/`.
5. Site neu bauen (alle Canonicals, hreflang, Sitemaps zeigen dann auf www), IndexNow wird automatisch gesendet.
6. Search Console: Property `www.m365.fm` anlegen, Sitemap `https://www.m365.fm/sitemap.xml` einreichen; für `dub.m365.fm` ist „Adressänderung“ möglich (Property-Typ Domain).
7. Spreaker, Apple Podcasts, Spotify, LinkedIn, YouTube-Beschreibungen: Show-URL auf `https://www.m365.fm/show/` ändern.
8. 301-Regeln mindestens 12 Monate lassen; 404-Berichte in der Search Console die ersten Wochen täglich prüfen.

**Videos** (`/videos/<slug>/`) waren bewusst nicht Teil der Übertragung und laufen auf `/show/`. Wenn Videoseiten Traffic haben, später auf passende Folgen oder die Videos der Plattform mappen.

## Bilder
Cover, Teilen-Bilder und Porträts liefert der Worker mit `polish: lossy` aus; Polish erzeugt WebP/AVIF je nach Browser (`Vary: Accept`). Originale bleiben PNG/JPG im Repo.
