# Mit Apple bei M365.FM anmelden

Der Schalter ist standardmäßig aus. Die Funktion ergänzt die Anmeldung bei M365.FM sowie die bestehende Freigabe für Factory Legends. Wer sein Konto schon mit Google, LinkedIn, Microsoft oder GitHub nutzt, kann Apple als weiteren Zugang im Profil hinzufügen. Ein bereits vorhandenes zweites Profil wird erst nach einer gesonderten Bestätigung zusammengeführt.

## Einrichtung

1. Aktive Mitgliedschaft im Apple Developer Program und Zugriff auf die Identifiers der Organisation prüfen. Für die App-ID, die den Dienst tragen soll, **Sign in with Apple** aktivieren. Die primäre App-ID und das zugehörige Team vor der ersten echten Anmeldung festlegen. Ein späterer Teamwechsel erfordert eine Übertragung der Benutzerkennungen.
2. In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list) eine **Services ID** für die Webanmeldung registrieren. Unter **Sign in with Apple** die primäre App-ID auswählen. Die Domains der Webanmeldung mit `api-dub.m365.fm` einrichten und etwaige Verifizierungsanweisungen von Apple ausführen. Weitere tatsächlich genutzte Einstiegsdomains unter demselben Webdienst konfigurieren. Als exakte Rücksprungadresse `https://api-dub.m365.fm/auth/callback/apple` eintragen.
3. Einen Schlüssel für **Sign in with Apple** mit derselben primären App-ID erstellen. Schlüssel-ID, Team-ID und den einmaligen Download der privaten Datei sicher im geschützten Bereich des Betreibers verwalten. Die Datei gehört weder in das Repository noch in die App.
4. Die folgenden Werte im produktiven M365.FM-Worker als eigene Bindungen setzen. Die Vertrauensstellung zwischen Spiel und M365.FM bleibt unverändert. Die Testumgebung sperrt Apple ausdrücklich.

| Bindung | Inhalt |
| --- | --- |
| `APPLE_CLIENT_ID` | Services ID der Webanmeldung |
| `APPLE_TEAM_ID` | Team-ID aus der Apple-Mitgliedschaft |
| `APPLE_KEY_ID` | ID des bei Apple eingerichteten Schlüssels |
| `APPLE_PRIVATE_KEY` | Geschütztes Secret mit dem vollständigen PKCS#8-Inhalt der P8-Datei |
| `APPLE_TOKEN_KEY` | Separates, zufälliges Secret aus 32 Byte, als Base64url ohne Gleichheitszeichen kodiert |
| `APPLE_ENABLED` | Nur im freigegebenen Betrieb auf `1` setzen |

Der bestehende `SESSION_SECRET` bleibt erhalten. `APPLE_TOKEN_KEY` separat sichern. Vor dem Austausch dieses Schlüssels die gespeicherten Freigaben mit dem alten Schlüssel entschlüsseln und neu verschlüsseln oder kontrolliert widerrufen. Ein Wechsel des Apple-Signaturschlüssels allein erfordert keine neue Verschlüsselung.

## Abnahme

Im Ordner `worker` unter Node.js 24 ausführen.

```sh
npm ci
node --test test/apple_login.test.mjs test/apple_routes.test.mjs test/factory_legends.test.mjs test/account_linking.test.mjs test/mvp-game-web-login.test.mjs
```

Die Tests erzeugen kurzlebige Testschlüssel und verwenden eine Datenbank im Arbeitsspeicher. Apple-Anfragen enden in den Tests bei einem lokalen Ersatzdienst. Für die Abnahme mit dem echten Anbieter sind ein eingerichteter Webdienst, geprüfte Datenschutzhinweise und ein eigenes Testkonto nötig. Die Anbieterliste unter `/api/providers` kann bis zu fünf Minuten zwischengespeichert sein.

- Anmeldung abbrechen, erneut starten, mit Apple anmelden und nach Abmeldung dieselbe Kennung wiedererkennen.
- Im Profil einen zweiten Anmeldeweg verbinden. Verknüpfung und Zusammenführung kontrollieren. Der letzte verfügbare Zugang darf nicht entfernt werden.
- Bei Factory Legends **M365.FM** wählen. Erst auf der M365.FM-Seite Apple wählen und danach der Freigabe für das Spiel zustimmen. Der direkte Apple-Knopf im Spiel setzt eine gesondert freigeschaltete Anbieterwahl voraus. Diese Änderung reicht dafür allein nicht aus.
- Vor der Einwilligung, bei Abbruch und bei erneuter Verwendung eines verbrauchten Freigabecodes darf keine neue Spielsitzung entstehen.
- Einen Apple-Zugang mit verbleibendem zweiten Zugang entfernen und den Widerruf prüfen. Anschließend die Kontolöschung separat mit einem Wegwerfkonto testen. Bei einer Störung des Anbieters verweist die Oberfläche auf [die Apple-Kontoverwaltung](https://account.apple.com/).

## Daten und Abschaltung

M365.FM fordert bei Apple weder Namen noch E-Mail-Adresse an. Für die Zuordnung dient die bestätigte Apple-Kennung. Der für den Widerruf erforderliche Refresh-Token liegt mit AES-GCM verschlüsselt in `apple_login_grants` in der bestehenden D1-Datenbank. Die Migration `0068_apple_login_grants.sql` legt die Tabelle an. Für die erste Verbindung mit Apple lässt sich dieselbe leere Tabelle auch direkt im Worker anlegen. Bei einer Profilzusammenführung bleibt der Widerruf an die jeweilige Apple-Kennung gebunden.

Factory Legends erhält nach der Freigabe eine eigene zufällige Kennung, die Ausstellerangabe und die Anwendungskennung. Der Austausch ist durch PKCE und einen einmalig verwendbaren Code geschützt. Die Zertifikatsadresse muss unabhängig bestätigt werden. Zugangscodes, Token und Cookies dürfen nicht protokolliert werden.

Zum Abschalten `APPLE_ENABLED` deaktivieren. Vorher sicherstellen, dass Nutzer mit Apple als einzigem Zugang eine Alternative haben. Die übrigen Bindungen für Widerrufe aufbewahren. Eine Deaktivierung entfernt keine Konten und löscht keine Lernfortschritte.
