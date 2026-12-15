# Befunde Markov-Ketten und HMM (izOXu56dzm0)
Geprüft gegen Rabiner 1989 (Volltext, ca. 2/3 ausgelesen). Sutton/Barto-Seite nicht abrufbar.
Bestätigt: drei Grundprobleme (Evaluation/Dekodierung/Lernen), HMM = (A,B,pi), Vorwärts-Aufwand ~N^2·T vs. direkte Aufzählung exponentiell, Baum-Welch nur lokale Maxima, Gauß-Mischungen, Spracherkennungsanwendungen. Nachgerechnet: Markov-Eigenschaft, Zeilensumme 1, Viterbi = Maximum statt Summe korrekt.

Kritisch (1)
1. "Standardmodell der Spracherkennung, wie Rabiner dokumentiert": Rabiner belegt nur die Anwendung, nicht die Dominanz. Umformuliert.

Klein (4)
2. Rechenbeispiel zur Übergangsmatrix war unvollständig (keine Zahl für B): mit ausgedachten Zahlen ergänzt (0,9*0,9+0,1*0,5=0,86; stationär 5/6, 1/6, Flussgleichgewicht geprüft).
3. Bayes-Netz-Satz (medizinische Diagnose, "verwandt betrachten") unscharf, bereinigt.
4. Aufwandsangabe dem Vorwärts-Algorithmus zugeordnet (Viterbi analog) und mit direkter Aufzählung verglichen.
5. Sutton/Barto aus Quellen entfernt (nicht abgerufen); "Folge" im Text nur mathematisch (Zustandsfolge), keine Verweise auf eine Sendung.

Formal: Titel 45, Meta 148, Tags ok, keine Links, Dienst-Beispiel gekennzeichnet, FAQ konsistent.
Freigabe: JA. Restpunkte: MDP/MCMC/N-Gramm/DBN-Einordnung und Sprachmodell-Einschätzung ohne abgerufene Quelle (Lehrbuchwissen).
