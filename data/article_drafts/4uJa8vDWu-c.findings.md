# Befunde 4uJa8vDWu-c (Dynamics 365 E-Mail-zu-Fall / Unified Routing)

| # | Befund | Schwere | Änderung |
|---|---|---|---|
| 1 | Verweis auf Folgen-Bildsprache ("Fallscanner, Verkehrsleiter, Schattenoperator") | kritisch | Satz gestrichen |
| 2 | Meta-Formulierungen "in der geprüften Dokumentation nicht belegt" (Anhänge/OCR, Copilot Studio) im Artikel und in der FAQ | kritisch | sachlich umformuliert; Copilot-Studio-Spekulation entfernt |
| 3 | Regelname ungenau: Learn heißt "Automatic record creation and update rules" im Copilot Service admin center | klein | korrigiert |
| 4 | Warteschlangen-Regel: "Wechsel nicht möglich" unvollständig; neue Regel nötig, Queue nicht in beiden Typen, doppelte Fälle bei mehreren Regeln | klein | präzisiert |
| 5 | "Doppelte Fälle bei mehreren Postfächern/Cc/Bcc" ungenau (Learn: mehrere Regeln, Queue-Adresse in Cc/Bcc bei Server-Side-Sync) | klein | korrigiert |
| 6 | Routing-Diagnose: Entfernung zum 31.3.2026 liegt vor dem heutigen Datum (15.12.2026) | klein | Zeitform/Hinweis angepasst; Datum 9.5.2024/31.3.2026 sowie Application Insights bestätigt |
| 7 | Copilot-E-Mail: Länge/Tonfall nur Englisch pauschal; Übersetzung "vom Administrator" nicht belegt | klein | an Learn angepasst |
| 8 | ML-Fähigkeitserkennung setzt AI-Builder-Modell voraus | klein | ergänzt |
| 9 | Lizenz/Status der Copilot-Entwürfe nicht auf Learn | klein | Hinweis im Text |
| 10 | "Zeit- oder Kapazitätsversprechen sind nicht belegt" meta | klein | umformuliert |

Bestätigt: ARC (Queue nötig, mind. eine Bedingung, Power Automate, Reihenfolge/erste Regel, unbekannte Absender, Entitlement, Wartezeit nach gelösten Fällen, kein Wiederöffnen, On-Premises nicht unterstützt, Auto-Antwort mit Vorlage), Unified Routing (Klassifizierung/Zuweisung, Copilot Service admin center/workspace), Copilot-Entwurf (bis zu 5 Domänen, Check sources, Vorlage nur bei leerem Editor, bis zu 5 Folge-Prompts, immer prüfen).

Seite ARC-Learn/Routing/Copilot-E-Mail abgerufen (Cache-Stand 10-12/2026). Titel 51, Meta 152. Freigabe: ja (nach Änderungen).
