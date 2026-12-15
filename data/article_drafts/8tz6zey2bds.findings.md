# Befunde Deep Equilibrium Models (8tz6zey2bds)
Geprüft gegen arXiv 1909.01377 (Abstract + Volltext-Auszug), NeurIPS-Seite, MDEQ (2006.08656) und MonDEQ (2006.08591).
Bestätigt: Autoren/NeurIPS 2019; Fixpunkt, Wurzelsuche mit Broyden (vorwärts und rückwärts), implizites Differenzieren mit (I - J_f)^-1, O(1)-Speicher, WikiText-103/PTB, Input-Re-Injection; Taschenrechner-Kosinus-Fixpunkt 0,739 nachgerechnet (nach 16 Iterationen auf 3 Stellen).

Kritisch (2)
1. Vergleichsaussage "mit dem Stand der Technik vergleichbar" ungenau: Abstract nennt Transformer/Trellis-Netze, oft bessere Leistung bei bis zu 88 % weniger Speicher. Präzisiert mit Zahlen (3,3 GB vs. 24,7 GB WT103). Synthetische Kopieraufgabe ergänzt.
2. "Langsamer"/"instabil" war nur aus dem Gedächtnis. Jetzt belegt: DEQs typischerweise langsamer, 2,82x Training, 1,76x Inferenz (18-Schicht-Transformer, Tab. 4); Instabilität/fehlende Existenzgarantie laut MonDEQ-Abstract. Die Behauptung "schlecht konditioniertes f" (Folgeliteratur, unbelegt) ersetzt.

Klein (3)
3. Formulierung "Folgearbeiten" (mehrdeutig) ersetzt; Verweise auf MDEQ (ImageNet/Cityscapes) und MonDEQ jetzt mit Quelle.
4. Rückwärts-Löser (Broyden) und "konstant in der effektiven Tiefe" präzisiert.
5. Fehlende Quellen ergänzt (arXiv-Volltext, MDEQ, MonDEQ).

Formal: Titel 54, Meta 152, Tags ok, keine Links, hypothetisches Beispiel gekennzeichnet, FAQ angepasst (Geschwindigkeit, Einsatzfelder). Mathe geprüft (z* = f(z*;x), Nullstellenform, Inverse von I - J_f).
Freigabe: JA. Restpunkte: allgemeine Aussagen zu Werkzeugunterstützung; Volltext nur über Zusammenfassung des Abrufwerkzeugs.
