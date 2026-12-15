# Befunde nOcg5GvGlbs (Azure Disk Storage)
Freigabe: ja. Zahlen waren korrekt; nur kleine Präzisierungen.

| # | Befund | Schwere | Änderung |
|---|---|---|---|
| 1 | "Änderungen von Kapazität, IOPS und Durchsatz ... viermal in 24 h": Learn nennt das Limit für Leistungsanpassungen (IOPS/Durchsatz) | klein | Text und FAQ auf Leistung beschränkt |
| 2 | Standard SSD "Antwortzeit schwankt stärker" unbelegt | klein | durch Learn-Angabe ersetzt (Ziel zu 99 % der Zeit, Premium 99,9 %) |
| 3 | Instant Access Snapshots: Learn zeigt nur Preview seit Q4 2025, kein GA-Eintrag gefunden | klein | Formulierung vorsichtig ("zuletzt als Vorschau dokumentiert") |
| 4 | "Premium SSD v2 für viele Datenbanken naheliegender Standard" ist Wertung | klein | durch Learn-Szenario (produktiv, leistungsempfindlich) ersetzt |
| 5 | "vier Leistungsklassen" ohne Hinweis auf Standard HDD | klein | ergänzt |
| 6 | Premium-SSD-Beispiel (P60) vereinfachte Basisleistung; Bursting nicht berücksichtigt | klein | Hinweis ergänzt; P1-P20-Bursting erwähnt |
| 7 | Überschrift "Betriebssystem- und Datenträger" holprig | klein | geändert |
| 8 | Bestätigt: Standard SSD 6.000 IOPS/750 MB/s; P30 5.000/200; P60 16.000/500, 8.192 GiB; Bursting 30.000/1.000; v2 3.000 IOPS/125 MB/s Basis, 80.000 IOPS, 2.000 MB/s ab 8.000 IOPS, 1 GiB bis 64 TiB, 4 Änderungen/24 h, kein OS-Datenträger, kein Host-Caching, zonale VMs; Ultra 400.000 IOPS/10.000 MB/s, 4 GiB-64 TiB, kein ZRS/OS/Caching/Availability Sets, nur leer; ZRS nur Standard/Premium SSD; Haltbarkeit 11/12 Neunen; VM-Drosselungshinweis | - | keine |
| 9 | Titel 49, Meta 154 Zeichen, Tags ok | - | ok |

Nicht abrufbar: keine.
