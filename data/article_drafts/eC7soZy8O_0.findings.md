# Befunde Intune (eC7soZy8O_0)
Geprüft gegen Microsoft Learn (what-is-intune, ref-supported-platforms, enroll-devices, Apple User Enrollment, Android Work Profile, App Protection, Noncompliance Actions, Sync-Intervalle, Entra new-name) und Tech-Community-Blog 4529335. Fast alle Zahlen/Namen bestätigt (8 h/6,5 h, 0 Tage, 6 h E-Mail, 30-min-SDK-Check, Android 10 / iOS 17, Ubuntu 24.04/26.04, RHEL 9/10, 30-Tage-Test, Admin ohne Lizenz, Autopilot Entra P1/P2, 1.7.2026).

Kritisch (3)
1. Widerspruch/Überzeichnung: "Intune ist weder VPN noch Fernwartung" vs. Suite-Funktionen Remote Help, Microsoft Tunnel. Umformuliert (Kern vs. Zusatzfunktionen), FAQ und Grenzen-Liste angepasst.
2. Nicht belegte Lizenzdetails: "Funktionen aus Intune Plan 2 für mobile Geräte" und "Geräteabfragen nahezu in Echtzeit" gestrichen; ersetzt durch die im Blog tatsächlich genannten Punkte (Microsoft Tunnel für MAM, Spezialgeräte, Zebra-Firmware).
3. Zeitlich überholt (heute 15.12.2026): "Zugriff bis August 2026" stand im Futur. Auf Vergangenheit umgestellt, 30-Tage-Hinweis ergänzt, Prüfempfehlung im Mandanten.

Klein (4)
4. Mobile-Geräte-Absatz ("weder Passcode noch Datenentfernung möglich") überzogen (EAS gab es); abgeschwächt.
5. "Änderungen zeitnah" präzisiert: laut Learn von sofort bis einige Stunden, Offline-Geräte beim nächsten Sync.
6. Quelle Produktfamilien-Blog stützt die Endpoint-Manager-Aussage nicht (erwähnt den Namen nicht): Aussage auf "kommt in aktueller Intune-Doku nicht mehr vor" reduziert, Quelle entfernt.
7. Jamf-Satz ("wenn Mac-Admins tiefere Kontrolle brauchen") unbelegt, gestrichen.

Formal: Tags ok, keine Links/Bilder, Titel 60, Meta 140, hypothetisches Beispiel gekennzeichnet, FAQ konsistent mit Text.
Freigabe: JA (nach den Korrekturen). Restpunkte siehe "unverified" (E3/E5-Aufteilung, Security Copilot, Jamf/Workspace-Vergleich).
