# Sticky-Man-Pillar: ein Leitartikel je Sticky-Man-Video (Arbeitsanweisung und Stand)

Mirko Peters (M365.FM) will für **jedes veröffentlichte Sticky-Man-Video** einen englischen Blogartikel auf m365.fm mit klarer Suchintention (Auftrag vom 21.12.2026). Die Artikel sind **Pillar Pages**, also Leitartikel, auch wenn sie im Blog veröffentlicht werden. Sie verlinken intern (Entitäten und andere Artikel) und zeigen auf das YouTube-Video. Dieser Zweig (`claude/sticky-man-pillar`) legt die Reihe an und bringt die ersten drei Artikel. **Nichts geht ohne Merge live** (`status: review`, `publish: false`); nur Mirko oder der Dev-Chef merged den Pull Request.

## Ist-Stand vor dieser Arbeit (belegt)
- Die tägliche Routine „Tageslauf Blog“ hat bereits für **645 verschiedene Videos** einen Artikel mit Feld `video:` erzeugt (2.107 Artikel mit Video-Bezug im Bestand). Diese Artikel haben meist etwa 1.200 Wörter.
- **45 Videos** aus `data/videos.json` (Stand bis 2026-12-04) haben noch keinen Artikel (Tabelle unten). Die Liste ist für Videos nach dem 04.12.2026 veraltet; die aktuelle YouTube-Liste war aus dieser Sitzung nicht abrufbar.
- Neu ist also nicht „ein Artikel je Video“, sondern der **Pillar-Standard** (unten) und die **mehrstufige Prüfkette**.

## Pillar-Standard
- 1.900 bis 3.100 Wörter, bis zu 12 H2, jede H2 beantwortet ihre Frage in den ersten zwei Sätzen.
- Mindestens 8 Entitätslinks (höchstens 20), mindestens 4 Querverweise auf andere Artikel, mindestens eine Tabelle, ein durchgerechnetes Beispiel, Abschnitt „Sources“.
- Das Video steht als Feld `video`/`video_title`/`video_date` im Kopf (Klick-Player nach dem ersten Absatz) **und** in einem Satz mit Link im Text.
- Fakten nur aus Quellen, die die Prüfer selbst abgerufen haben, mit Seite und Datum im selben Satz; Praxisregeln sind als „My rule of thumb:“ oder „My view:“ gekennzeichnet; keine Superlative, keine Gedankenstriche, US-Englisch.
- Keine Kannibalisierung: Der Artikel nimmt eine eigene Suchintention (z. B. „Architektur, Daten und Grenzen“ statt „Was ist AVD“) und verweist für die Nachbarthemen auf die vorhandenen Artikel.

## Prüfkette (je Artikel, höchstens 3 Runden, danach Lektorat)
Fünf Rollen prüfen unabhängig vom Schreiber: **fachlich** (Fakten gegen Quellen, neu abgerufen), **SEO** (Suchintention, Kannibalisierung, interne Links, nur lokal), **GEO** (Zitierfähigkeit für KI-Antworten: eigenständige Antworten, Datum und Quelle im Satz), **Zielgruppe** (kann der Leser es umsetzen), **Experte** (Praxis, Lücken, falsche Vereinfachungen). PASS nur bei Note 8 oder höher und ohne offene Pflichtkorrektur. Danach das **Lektorat** (Rechtschreibung, Stil, Frontmatter) mit Gegenlesung. Die Rollenbeschreibungen standen in `REVIEW_ROLES.md` der Arbeitsmappe, sind aber nicht Teil des Repos.

| Artikel (Video) | Runde 1 | Runde 2 | Runde 3 | Lektorat | Wörter |
|---|---|---|---|---|---|
| `what-is-mcp-model-context-protocol-explained-for-ai-agents` ([sOxE3zGOtNw](https://www.youtube.com/watch?v=sOxE3zGOtNw)) | alle 5 FAIL (7) | alle 5 FAIL (7 bis 8) | 2 PASS, 3 FAIL mit je einer Zeile; Zeilen eingearbeitet, Abschlussgegenlesung PASS | R1 FAIL (15), R2 FAIL (3), danach Abschlussgegenlesung PASS | 3.098 |
| `azure-virtual-desktop-architecture-components-data-and-limits` ([1by_3iVXlWw](https://www.youtube.com/watch?v=1by_3iVXlWw)) | alle 5 FAIL (6 bis 7) | alle 5 FAIL (7 bis 8) | **alle 5 PASS** (fachlich 9, sonst 8) | R1 FAIL (10), R2 **PASS** (8) | 3.096 |
| `mqtt-vs-opc-ua-what-each-does-and-how-to-use-both-in-a-plant` ([6rpROFFTNF4](https://www.youtube.com/watch?v=6rpROFFTNF4)) | alle 5 FAIL (6 bis 8) | alle 5 FAIL (7 bis 8) | SEO PASS, 4 FAIL mit je 1 bis 2 Zeilen; Zeilen eingearbeitet, Gegenlesung aller 4 **PASS** (8 bis 9) | R1 FAIL (21), R2 **PASS** (9) | 3.096 |

Die Zahlen sind die Noten der Prüfer. Wo „Zeilen eingearbeitet“ steht, hat die Koordination die letzten Pflichtzeilen selbst umgesetzt (Obergrenze 3.100 Wörter) und sie danach von den Prüfern gegenlesen lassen; `validate.py` (echter `site_content_blog.check` plus Pillar-Regeln) meldet für alle drei OK. Die AVD-Datei heißt im Repo `azure-virtual-desktop-architecture-components-data-and-limits.md` (SEO-Empfehlung, „explained“ zielt auf Anfänger).

## Freigabe über die Reihe (ohne KI)
`imports/blog-queue/sticky-man-pillar/` ist eine Reihe wie die Nerdio-Reihe (`NERDIO_ARTIKEL.md`): `blog-release.yml` (täglich 22:40 UTC) gibt über `tools/blog_release.py` je Lauf-Tag **eine** Welle frei (`welle-NN/`, kleinste Nummer zuerst), unabhängig vom Limit der Tagesordner. Beim Freigeben setzt das Skript `status: approved`, `publish: true` und `date` = Lauf-Tag + 1; danach bauen Seitenbau und Worker-Import die Seite.

`reihe.json` enthält `nach`: Ein Artikel geht erst, wenn die Artikel, auf die er verlinkt und die noch in der Tagesqueue liegen, schon in `imports/blog/en/` stehen, sonst rückt er eine Welle weiter:
- `what-is-mcp-model-context-protocol-explained-for-ai-agents` wartet auf `connect-mcp-server-to-copilot-studio-agent` (heute in `blog-queue/2026-12-25/`).
- `mqtt-vs-opc-ua-what-each-does-and-how-to-use-both-in-a-plant` wartet auf `get-started-with-eventstreams-fabric-real-time-intelligence` (heute in `blog-queue/2026-12-31/`).

**Probelauf (belegt, auf einer Kopie mit `release_series`):** Lauf 1: AVD geht frei, MCP und MQTT rücken in `welle-02`. Lauf 2 (Copilot-Studio-Artikel vorhanden): MCP geht frei, MQTT rückt in `welle-03`. Lauf 3: nichts frei, MQTT rückt in `welle-04`. Lauf 4 (Eventstreams-Artikel vorhanden): MQTT geht frei. Alle freigegebenen Dateien hatten danach `status: approved`, `publish: true`.

**Start:** mit dem ersten Abend-Lauf nach dem Merge. **Anhalten:** `reihe.json` entfernen oder den Ordner umbenennen. **Einzelne Artikel zurückhalten:** Datei aus dem Wellenordner nehmen. Ein Slug, der in `imports/blog/en/` schon existiert, wird nicht überschrieben (`_blockiert/`). **Übersetzungen:** `translate-blog.yml` übersetzt freigegebene Artikel automatisch (Monatsdeckel `BLOG_BUDGET_USD`); jeder Pillar ist mit rund 3.000 Wörtern etwa doppelt so lang wie die bisherigen Videoartikel.

## Bilder und Infografiken (Annahme, nicht erledigt)
Kopf- und Infografik-Bilder entstehen nach der Veröffentlichung über `tools/infographics.py` (Samstagslauf, `data/infographics_live.json`, Art `blog`: 1 Kopfbild plus 2 bis 3 Infografiken). Die Art `pillar` mit 9 bis 10 Infografiken gilt bisher nur für die `/learn/`-Leitfäden. **Annahme:** Die drei Artikel bekommen die Bilder der Art `blog` automatisch. Wenn sie Pillar-Umfang haben sollen, muss `infographics.py` erweitert werden (nicht Teil dieses PR). Alle Bilder gehören nach CLAUDE.md in den R2-Bucket `m365-fm` (`img.m365.fm`); die Artikel enthalten keine Bilder.

## Rücklinks nach der Freigabe (nicht Teil dieses PR)
Damit die Pillar ihre Wirkung entfalten, sollten Bestandsartikel nach der Freigabe auf sie zurückverlinken:
- **MCP:** `mcp-explained-for-microsoft-365-admins`, `azure-mcp-server-what-it-does-setup-security`, `mcp-vs-api-do-enterprises-really-need-mcp`, `secure-mcp-server-entra-id`, `webmcp-explained-browser-tools-for-ai-agents-and-edge-status`, `what-is-the-a2a-protocol-agent2agent-explained`.
- **MQTT vs OPC UA:** `smart-factory-technologies-starter-guide`, `what-is-a-smart-factory-explained`, `oee-software-choose-and-roll-out`, `shop-floor-digitalization-without-replacing-mes`, `digital-twin-software-manufacturing-buyers-checklist` (nicht vor dem Eventstreams-Artikel, der selbst auf den Pillar zeigen sollte).
- **AVD:** die vorhandenen AVD-Artikel zu Host-Pools, Sizing, FSLogix und Lizenzen (Liste in den Prüfnotizen).

## Rückstand: 45 Videos ohne Artikel (Stand `data/videos.json` bis 2026-12-04)
Nächster Schritt ist, die übrigen Videos in Wellen nach demselben Standard abzuarbeiten. Ausgenommen sind das Duplikat `kXMu4fA_qrU` („Kopie“), Videos ohne Titel und Transkript und die zwei Gastinterviews (Freigabe des Gasts offen). Die vier Machine-Learning-Videos von 2025 passen thematisch nicht zu m365.fm und brauchen eine Entscheidung.

| Video | Datum | Titel | Stand |
|---|---|---|---|
| [g0zwTXXuvLg](https://www.youtube.com/watch?v=g0zwTXXuvLg) | 2025-03-21 | (Titel aus Transkript) | ausgenommen: altes 2025er Video ohne Titel und Transkript |
| [_iin54ddHe0](https://www.youtube.com/watch?v=_iin54ddHe0) | 2025-03-27 | (Titel aus Transkript) | ausgenommen: altes 2025er Video ohne Titel und Transkript |
| [LMuPjI9sON0](https://www.youtube.com/watch?v=LMuPjI9sON0) | 2025-03-29 | How Restricted Boltzmann Machines Learn Representations | alt (2025, Machine-Learning-Thema), später entscheiden |
| [izOXu56dzm0](https://www.youtube.com/watch?v=izOXu56dzm0) | 2025-03-29 | Why Stochastic Processes Matter in Machine Learning | alt (2025, Machine-Learning-Thema), später entscheiden |
| [8tz6zey2bds](https://www.youtube.com/watch?v=8tz6zey2bds) | 2025-04-08 | How Deep Equilibrium Models are Changing AI | alt (2025, Machine-Learning-Thema), später entscheiden |
| [oZSCkvxBPWU](https://www.youtube.com/watch?v=oZSCkvxBPWU) | 2025-04-08 | Why Power Law Distributions Matter in Data Science | alt (2025, Machine-Learning-Thema), später entscheiden |
| [jOViTCV2Z7s](https://www.youtube.com/watch?v=jOViTCV2Z7s) | 2026-10-16 | Beyond Prompting: How to Extend Microsoft 365 Copilot | offen |
| [rec7hLyITmU](https://www.youtube.com/watch?v=rec7hLyITmU) | 2026-10-21 | Copilot Learning Center   Stop Training Your Users Wrong and Build a Governed Hub | offen |
| [sOxE3zGOtNw](https://www.youtube.com/watch?v=sOxE3zGOtNw) | 2026-10-21 | What is MCP? Model Context Protocol Explained for AI Agents | Artikel in welle-01 (MCP) |
| [p1702pHbwxM](https://www.youtube.com/watch?v=p1702pHbwxM) | 2026-10-21 | Dynamics 365 Autonomous Agents vs. Copilot: The Key Differences | offen |
| [xCUlnlV97zE](https://www.youtube.com/watch?v=xCUlnlV97zE) | 2026-10-26 | Stop AI Chaos: Master the RFI Action in Microsoft Copilot Studio | offen |
| [fbf2voNehGg](https://www.youtube.com/watch?v=fbf2voNehGg) | 2026-10-28 | Fix Power Pages Form Validation Fast with GitHub Copilot | offen |
| [lnA-DiS1RSk](https://www.youtube.com/watch?v=lnA-DiS1RSk) | 2026-10-29 | Viva Topics and Microsoft Search   How to Turn AI Topic Detection in SharePoint into Trusted Knowled | offen |
| [RtbPsEoaspo](https://www.youtube.com/watch?v=RtbPsEoaspo) | 2026-10-30 | Microsoft Mesh   Simply Explained | offen |
| [iqeRp2WQorI](https://www.youtube.com/watch?v=iqeRp2WQorI) | 2026-10-31 | Azure Sphere   Simply Explained | offen |
| [ZY12nBEY2qc](https://www.youtube.com/watch?v=ZY12nBEY2qc) | 2026-11-19 | Copilot on the Shop Floor  What Industrial AI Can and Cannot Do Today | offen |
| [AXT4Qac8mQ8](https://www.youtube.com/watch?v=AXT4Qac8mQ8) | 2026-11-22 | Improving Production Decisions: A Roadmap for Manufacturers | offen |
| [iWYk5Ix7pSs](https://www.youtube.com/watch?v=iWYk5Ix7pSs) | 2026-11-23 | (Titel aus Transkript) | offen |
| [_F8j7UZzJWY](https://www.youtube.com/watch?v=_F8j7UZzJWY) | 2026-11-24 | Process Historian vs. Cloud: Why Your Batch Data Doesn't Match | offen |
| [1by_3iVXlWw](https://www.youtube.com/watch?v=1by_3iVXlWw) | 2026-11-24 | Azure Virtual Desktop   Simply Explained | Artikel in welle-01 (AVD-Architektur) |
| [3EA-eeSI1jI](https://www.youtube.com/watch?v=3EA-eeSI1jI) | 2026-11-24 | Quality Nonconformance Workflows With Power Platform   From Defect to Corrective Action | offen |
| [FLfkCkthm8I](https://www.youtube.com/watch?v=FLfkCkthm8I) | 2026-11-24 | Warehouse and Intralogistics Optimization With Azure and Dynamics 365 | offen |
| [Q-8BnZy6SJ8](https://www.youtube.com/watch?v=Q-8BnZy6SJ8) | 2026-11-24 | (Titel aus Transkript) | offen |
| [6rpROFFTNF4](https://www.youtube.com/watch?v=6rpROFFTNF4) | 2026-11-24 | (Titel aus Transkript) | Artikel in welle-01 (MQTT vs OPC UA) |
| [A80IXIrEgbU](https://www.youtube.com/watch?v=A80IXIrEgbU) | 2026-11-24 | (Titel aus Transkript) | offen |
| [kXMu4fA_qrU](https://www.youtube.com/watch?v=kXMu4fA_qrU) | 2026-11-24 | (Titel aus Transkript) | ausgenommen: Duplikat von Q-8BnZy6SJ8 (Titel enthält "Kopie") |
| [-KLKqMlNAbE](https://www.youtube.com/watch?v=-KLKqMlNAbE) | 2026-11-24 | (Titel aus Transkript) | offen |
| [uZcKvHNXN84](https://www.youtube.com/watch?v=uZcKvHNXN84) | 2026-11-24 | (Titel aus Transkript) | offen |
| [8s0W4dxoEp8](https://www.youtube.com/watch?v=8s0W4dxoEp8) | 2026-11-24 | (Titel aus Transkript) | offen |
| [546x5ZtQ0_Y](https://www.youtube.com/watch?v=546x5ZtQ0_Y) | 2026-11-25 | Designing Manufacturing Apps Operators Will Actually Use | offen |
| [vixE3rUOwVU](https://www.youtube.com/watch?v=vixE3rUOwVU) | 2026-11-25 | Why Your Factory Dashboards Are Wrong: ERP vs MES vs IoT | offen |
| [W_4IGrJScZ0](https://www.youtube.com/watch?v=W_4IGrJScZ0) | 2026-11-25 | Forklifts vs Pedestrians: Improving Safety with AI Detection | offen |
| [T9C6qaeNrfs](https://www.youtube.com/watch?v=T9C6qaeNrfs) | 2026-11-26 | (Titel aus Transkript) | offen |
| [nUDQ7gnmrZY](https://www.youtube.com/watch?v=nUDQ7gnmrZY) | 2026-12-02 | (Titel aus Transkript) | offen |
| [aMz9mYlxZvc](https://www.youtube.com/watch?v=aMz9mYlxZvc) | 2026-12-02 | (Titel aus Transkript) | ausgenommen: Gastinterview (Gast-Freigabe offen) |
| [KbLfIIbA4WY](https://www.youtube.com/watch?v=KbLfIIbA4WY) | 2026-12-02 | (Titel aus Transkript) | offen |
| [ddaZl_F0uqg](https://www.youtube.com/watch?v=ddaZl_F0uqg) | 2026-12-02 | (Titel aus Transkript) | ausgenommen: ohne Titel und Transkript |
| [pHNlu7kmXgc](https://www.youtube.com/watch?v=pHNlu7kmXgc) | 2026-12-02 | (Titel aus Transkript) | offen |
| [UtZqPW9SjZg](https://www.youtube.com/watch?v=UtZqPW9SjZg) | 2026-12-02 | (Titel aus Transkript) | offen |
| [iaxbJz8kmAc](https://www.youtube.com/watch?v=iaxbJz8kmAc) | 2026-12-02 | (Titel aus Transkript) | offen |
| [jA5-3z1R6n0](https://www.youtube.com/watch?v=jA5-3z1R6n0) | 2026-12-02 | (Titel aus Transkript) | ausgenommen: Gastinterview (Gast-Freigabe offen) |
| [vb91bQ44nj0](https://www.youtube.com/watch?v=vb91bQ44nj0) | 2026-12-03 | (Titel aus Transkript) | offen |
| [vzsU55nysSU](https://www.youtube.com/watch?v=vzsU55nysSU) | 2026-12-03 | (Titel aus Transkript) | offen |
| [m_ieh9UjIFg](https://www.youtube.com/watch?v=m_ieh9UjIFg) | 2026-12-04 | (Titel aus Transkript) | offen |
| [AIdgtx183Gc](https://www.youtube.com/watch?v=AIdgtx183Gc) | 2026-12-04 | (Titel aus Transkript) | offen |

## Offene Punkte und Risiken
1. **Fakten vor dem Merge live prüfen.** Die Prüfer konnten nur gespeicherte Kopien der Microsoft-Seiten abrufen (Stand 2026-10 bis 2026-12-21). Preview- und GA-Status (z. B. Azure IoT Operations 1.5.x, AVD-Juni-Funktionen, Direct Stream) vor der Freigabe auf der echten Seite gegenlesen. Der Tech-Community-Beitrag zu den AVD-Funktionen vom Juni 2026 war nur als Metadaten lesbar; der Artikel behauptet dazu kein GA.
2. **Widerspruch im Bestand:** Der Live-Artikel `dynamics-365-erp-mcp-server-explained` sagt, der statische Server sei am 1. Oktober 2026 abgeschaltet worden. Die Learn-Seite (Kopie vom 2026-12-20, „Last updated 2026-08-19“) sagt nur „will be retired“. Prüfen und ggf. korrigieren.
3. **GA-Angabe AVD uneinheitlich:** Der Pillar nennt den GA-Stand der Juni-2026-Funktionen offen als nicht bestätigt; die vorhandenen Spokes nennen „9. Juli 2026“. Nach der Live-Prüfung angleichen.
4. **Die Pillar ersetzen die kürzeren Videoartikel nicht.** Ob für diese Videos künftig nur noch Pillar entstehen oder die Routine „Tageslauf Blog“ daneben weiterläuft, ist eine Entscheidung von Mirko.
5. **Tests im Sparse-Clone:** `tests/test_blog_release.py` 9/9, `tests/test_entity_nerdio.py` 24/24 (darin der Entitäts-Scan über alle Queue-Dateien), `tests/test_entity_merge.py` 11/11 sowie die Blog-Tests `test_blog_en_fallback`, `test_blog_html_fetch`, `test_blog_i18n_content`, `test_blog_index_r2`, `test_blog_infographics`, `test_content_blog_keypoints`, `test_content_blog_video`, `test_indexnow_content` grün. `tests/test_blog_alias.py` läuft in diesem Sparse-Clone nicht (3 Failures, 1 Error, weil `data/podpage/blog_posts.json.gz` nicht ausgecheckt ist); die gleichen Fehler treten auf `main` ohne diese Änderung auf. Das muss die CI im vollen Checkout bestätigen. Der vollständige Seitenbau-Probelauf wurde hier nicht gefahren.
6. **Eventstreams-Abhängigkeit:** Der MQTT-Pillar sollte nicht vor dem Eventstreams-Artikel live gehen; `nach` sorgt dafür, solange `reihe.json` aktiv ist.
