# Befunde l9Lh_b41OlY (Azure Bastion)

| # | Befund | Schwere | Änderung |
|---|---|---|---|
| 1 | Einleitung: "standardmäßig öffentliche IP samt offenem RDP-Port" nicht belegt | kritisch | abgeschwächt auf "schnell eingerichtet" |
| 2 | Entra-RDP im Portal: Artikel sagt "noch nicht GA/unklar"; Learn: RDP im Portal = Public Preview, SSH im Portal = GA | kritisch | exakt benannt (Text + FAQ) |
| 3 | FAQ "Nur der Bastion-Host braucht öffentliche IP bei Basic, Standard und Premium" ist wegen Premium-Privatbereitstellung widersprüchlich | klein | FAQ präzisiert, Developer ergänzt |
| 4 | "Zero-Trust"-Satz und "Lange war das Problem bei Bastion die Identität" unbelegte Wertungen | klein | entschärft |
| 5 | "Microsoft betreibt die Infrastruktur" nicht einzeln belegt | klein | "vollständig verwalteter Dienst" (Learn) |
| 6 | Kosten: "Sparen durch Hub/Peering" nicht belegt | klein | auf belegte Peering-Fähigkeit reduziert |
| 7 | Subnetz: "nur umständlich änderbar" nicht belegt | klein | ersetzt durch Learn-Aussage zu /27 und Host-Skalierung |
| 8 | Fehlende Angaben: Developer ohne Peering, benutzerdefinierte Ports, Upgrade ca. 10 Min, Portal nur RDP-Windows/SSH-Linux, IP-Connect-Details | klein | ergänzt |
| 9 | cdn.bastion.azure.com-Hinweis gehört zur Entra-Seite | klein | Kontext ergänzt |
| 10 | NSG-Härtung als Best Practice ohne Learn-Beleg | klein | als allgemeine Empfehlung gekennzeichnet |
| 11 | Default-Route-Hinweis in Checkliste fehlte | klein | ergänzt |

Bestätigt: PaaS/TLS/443, keine öffentliche IP an Ziel-VMs, /26 (ältere /27 laufen), Peering nur gleicher Tenant, Default-Route-Problem, Gäste können sich nicht per Entra anmelden, SKU-Matrix (Developer/Basic/Standard/Premium), Host-Skalierung 2-50, 20 RDP/40 SSH je Instanz, kein Downgrade, stündliche Abrechnung, 5 GB frei, OS- und Rollenanforderungen für Entra, Unvereinbarkeit mit Sitzungsaufzeichnung.

Preise wurden bewusst nicht genannt (Preisseite nicht geprüft). Titel 46, Meta 145. Freigabe: ja (nach Änderungen); vor Veröffentlichung Entra-RDP-Status prüfen.
