# Befunde Restricted Boltzmann Machines (LMuPjI9sON0)
Geprüft gegen Hinton 2002 (nccd.pdf), Salakhutdinov/Mnih/Hinton 2007, Hinton/Osindero/Teh 2006, Fischer/Igel (arXiv 1806.07066), Wikipedia. Hintons Practical Guide war nicht abrufbar (nur Suchtreffer).
Nachgerechnet: E(v,h) = -a·v - b·h - v·W·h; Energiedifferenz beim Umschalten von h_j ergibt P(h_j=1|v)=sigmoid(b_j + sum v_i w_ij); P=exp(-E)/Z. Alles korrekt. CD-1-Ablauf entspricht Hinton 2002. Jahreszahlen (2002, 2006, 2007), Smolensky/Harmonium 1986 bestätigt.

Kritisch (1)
1. Netflix-Aussage unpräzise: Das Modell nutzt Softmax-Sichtbare, nicht binäre. Mit Zahlen (100 Mio., 480.000 Nutzer, 17.770 Filme), "nur leicht besser als SVD" und ">6 % besser in Kombination" belegt ergänzt.

Klein (3)
2. "Bilder und Sprache": Sprach-Anwendung und "kantenartige Merkmale" nicht belegt; auf Bilder reduziert, vorsichtig formuliert.
3. CD: Präzisierung, dass ein Term des Gradienten weggelassen wird und die Regel nicht immer die Likelihood erhöht (Hinton 2002).
4. Quellenverzeichnis: nicht abgerufene DOI/Leitfaden-URLs entfernt, durch tatsächlich gelesene PDFs ersetzt.

Formal: Titel 50, Meta 146, Tags ok, keine Links, Beispiel als erfunden gekennzeichnet, FAQ konsistent.
Freigabe: JA. Restpunkt: Leitfaden nur per Suchtreffer bestätigt; "heute meist andere Modellfamilien" ist Einschätzung.
