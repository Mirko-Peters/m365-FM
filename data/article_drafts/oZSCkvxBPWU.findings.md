# Befunde Potenzgesetz-Verteilungen (oZSCkvxBPWU)
Geprüft gegen Clauset/Shalizi/Newman (arXiv 0706.1062 und CMU-Report, ca. 5/6 des Volltexts).
Nachgerechnet: Pareto-Typ-I, Anteil Top-p = p^(1-1/k); 0,2^(1-1/k)=0,8 -> k=1,161, alpha=k+1=2,161. Korrekt. Momente: Mittelwert endlich für alpha>2, Varianz für alpha>3 korrekt. Skaleninvarianz 2^-alpha korrekt.
Bestätigt: SIAM Review 51 (2009), 24 Datensätze, MLE, x_min per KS-Abstand, Anpassungstest, Likelihood-Quotienten, Log-Log-Regression verzerrt, Lognormal kaum unterscheidbar.

Kritisch (1)
1. Beispiele "Wortfrequenzen und Stadtgrößen als klassische Kandidaten" ohne Einordnung: Clauset findet nur die Wortverteilung (Moby Dick) überzeugend, Städte nur moderat; viele Datensätze eher mit Cut-off. Ergänzt; Aussage über "einige vereinbar, andere abzulehnen" präzisiert.

Klein (4)
2. Einleitung zu pauschal ("wenige Kunden bringen den Großteil") -> "oft", "vermutet".
3. 80/20-Rechnung im Text hergeleitet (Formel angegeben), statt nur Ergebnis.
4. Anpassungstest präzisiert (p <= 0,1 schließt aus, großer p-Wert beweist nicht); Lognormal-Schwierigkeit ergänzt; FAQ angepasst.
5. DOI-Quelle entfernt (nicht abgerufen), CMU-Volltext ergänzt.

Formal: Titel 53, Meta 154, Tags ok, keine Links, Beispiel Onlineshop gekennzeichnet.
Freigabe: JA. Restpunkte: Pareto-Zeitangabe und Beispiele soziale Netze/Empfehlungssysteme ohne Einzelquelle (vorsichtig formuliert).
