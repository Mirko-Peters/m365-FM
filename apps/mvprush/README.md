# MVP Rush! für Android, iPhone und iPad

**Beta 0.14.0 · Build 14**

Das [Probeduell mit Captain Replay](https://mvprush.m365.fm/de/play/#practice) verwendet ein Leihdeck. Nach der Anmeldung sind drei Aufträge mit neun Entscheidungen spielbar. Dabei wird nichts verbraucht oder verdient.

[Spiel](https://mvprush.m365.fm/de/play/) · [Kartensuche](https://mvprush.m365.fm/de/cards/) · [Captain Replay](https://mvprush.m365.fm/de/card/special-youtube/) · [Server und Spielregeln](https://github.com/Mirko-Peters/m365-FM/tree/main/worker/mvpgame)

Die Apps greifen auf dieselbe Liga und denselben Spielstand wie die Website zu. Das Spiel benötigt eine Internetverbindung. Der Einstieg erfolgt über [M365.FM](https://api-dub.m365.fm/auth/mvprush?lang=de) mit LinkedIn, GitHub oder Google. Der Startbildschirm der App öffnet die gewünschte Sprachfassung. Die Betriebssysteme bieten Kurzbefehle für Captain Replay, die M365 Show und Ideen für Mirko.

## Schnellstart

| Ziel | Projekt | Voraussetzungen |
| --- | --- | --- |
| Android-Vorschau | `android/` | Android Studio oder JDK 21, Android SDK 36. Gerät ab Android 8.0. |
| iOS-Vorschau | `ios/MVPRushPreview.xcodeproj` | Mac mit Xcode und iPhone- oder iPad-Simulator ab iOS 16. |
| Android mit Firebase | `android/` | Gültige `android/app/google-services.json` des registrierten Pakets. |
| iOS mit Firebase | `ios/MVPRush.xcodeproj` | Xcode 26.2 oder neuer, `ios/MVPRush/GoogleService-Info.plist`, für Zustellung signiertes Gerät mit Apple Push Notification service. |

Der Paketname und die Bundle-ID lauten jeweils `fm.m365.mvprush`. Die Vorschau und die spätere Store-App verwenden dieselbe Kennung. Ein Wechsel des Android-Signaturzertifikats kann eine Deinstallation der Vorschau erfordern. Zuvor den Spielstand mit dem gewünschten M365.FM-Konto prüfen.

### Android

Öffne `android/` in Android Studio oder nutze dort den Gradle-Wrapper. Unter Windows heißt er `gradlew.bat`.

```sh
./gradlew :app:assembleDebug :app:testPreviewDebugUnitTest :app:lintPreviewDebug
```

Ohne Firebase-Konfiguration entsteht `app/build/outputs/apk/preview/debug/app-preview-debug.apk`. Liegt die Konfiguration vor, wählt Gradle ausschließlich die Push-Variante. Für diese Variante gelten andere Testnamen.

```sh
./gradlew :app:assembleDebug :app:testPushDebugUnitTest :app:lintPushDebug
```

Der Play Store erfordert ein mit dem eigenen Upload-Schlüssel signiertes Android App Bundle. Den privaten Schlüssel außerhalb des Repositorys verwahren. Android App Links verwenden den Fingerabdruck des **Play-App-Signaturzertifikats**.

### iOS

Für den ersten Test `MVPRushPreview.xcodeproj` öffnen, das Schema **MVPRushPreview** und einen Simulator wählen und mit **Run** starten. Das zweite Projekt **MVPRush** bindet die Firebase-Pakete über Swift Package Manager ein. Es teilt sich Quellcode, 15 Sprachen und Bilder mit der Vorschau. Konfigurationsdateien, Schlüssel und Provisioning-Profile gehören nicht ins Repository.

Eine bereits kompilierte Simulator-App lässt sich auf einem Apple-Silicon-Mac mit installiertem Xcode und einem gestarteten iPhone-Simulator öffnen.

```sh
ditto -x -k MVP-Rush-0.14.0-iOS-Simulator.zip sim
xcrun simctl install booted sim/MVPRushPreview.app
xcrun simctl launch booted fm.m365.mvprush -AppleLanguages "(de)" -AppleLocale de_DE
```

Die Simulator-App ist nur für den Simulator gebaut. Eine Installation auf dem iPhone erfordert eine Geräte-Signatur oder TestFlight.

## Anmeldung, Freigaben und Benachrichtigungen

- Die Anmeldung läuft im Systembrowser. Ein zufälliger Einmalschlüssel bleibt im Arbeitsspeicher der App. Der Anmeldecode gilt 90 Sekunden und ist nur mit dem zugehörigen Schlüssel einlösbar. Die API gibt ausschließlich eine signierte Spielsitzung an die App zurück.
- Die Webansicht lädt Seiten der Spieldomain. Einladungen, Ligasiege, Karten und Themen werden anhand der erlaubten Pfade geprüft. Die Schnittstelle für haptisches Feedback akzeptiert vier feste Ereignisse. Inhalte fremder Seiten haben darauf keinen Zugriff.
- Ein Link teilt eine öffentliche Spieladresse. **Bild teilen** lädt ein PNG im Format 1080 × 1350 und öffnet das Teilen-Menü des Geräts. Du entscheidest über das Ziel und das Absenden. Es gibt keinen automatischen Post.
- Für Push können Spieler Duellzüge und Ergebnisse sowie den Tagesbonus getrennt aktivieren. Beide Optionen sind zunächst aus. Die Registrierung erfolgt nach Einwilligung über die Firebase Installation ID. Die App speichert lokal Prüfsummen, die API verschlüsselt die Kennung. Die Zuordnung gilt für die aktuelle Spielsitzung.
- Die Vorschau funktioniert ohne Firebase. Im Web bleibt die vorhandene Web-Push-Lösung aktiv. Firebase Analytics ist im mobilen Projekt deaktiviert.

## Firebase-Projekt und Apps einrichten

Im Ordner `setup/` liegen die offizielle Firebase CLI als fixierte npm-Abhängigkeit, ein Einrichtungsprogramm und eine Prüfung der App-Verknüpfungen. Nutze Node.js ab 22.12. Setze `MVP_FIREBASE_ACCOUNT` in der lokalen Shell auf die gewünschte Google-Kontoadresse. Optional legt eine lokale Datei `setup/.firebase-owner` genau ein Konto fest. Ihr Inhalt hat Vorrang. Die Datei ist von Git ausgeschlossen.

```sh
cd setup
npm ci --ignore-scripts
npm test
npm run login
node firebase.mjs PROJEKT-ID --create
```

Ersetze `PROJEKT-ID` durch eine gültige, verfügbare Kennung. Der letzte Befehl zeigt die geplanten Schritte an. Nur mit zusätzlichem `--apply` legt er das Projekt **MVP Rush** an. Für die App-Registrierungen in einem vorhandenen Firebase-Projekt `--create` weglassen. Bei mehreren Konten kann `npm run add-account` die zusätzliche Google-Anmeldung starten. Der Einrichter bindet alle Projekt- und App-Befehle an das gewählte Konto. Er richtet keine Abrechnung ein.

```sh
node firebase.mjs PROJEKT-ID --apply
npm run check
npm run check:live
```

Das Programm verwendet vorhandene Registrierungen für `fm.m365.mvprush` oder legt sie bei Bedarf an. Vor der Installation prüft es beide SDK-Dateien auf App, Projektnummer und Paket. Abweichende oder fremde Konfigurationen bleiben unverändert. Der Live-Check liest ausschließlich die öffentlichen HTTPS-Dateien der Spieldomain. Für einen strikten Abgleich `MVP_FIREBASE_PROJECT_ID`, `MVP_ANDROID_CERT_SHA256` und `MVP_APPLE_APP_ID_PREFIX` lokal setzen und `node check.mjs --strict` aufrufen.

## Vor dem Store-Test

1. Beide App-Registrierungen im selben Firebase-Projekt prüfen. Für Apple die Capabilities **Push Notifications** und **Associated Domains** aktivieren. Im Apple-Entwicklerkonto einen APNs-Schlüssel für das richtige Team einrichten und direkt im Firebase-Projekt hinterlegen.
2. In Google Cloud die Firebase Cloud Messaging API aktivieren. Für den Worker ein eigenes Dienstkonto mit `cloudmessaging.messages.create` verwenden. Die Zugangsdaten ausschließlich als verschlüsseltes Worker-Secret `MVP_FCM_SERVICE_ACCOUNT` setzen. Kein Server-Schlüssel gehört in die Apps.
3. Am Worker `MVP_ANDROID_CERT_SHA256` und `MVP_APPLE_APP_ID_PREFIX` konfigurieren. Die App-Domain ist `applinks:mvprush.m365.fm`. Bis die echten Kennungen hinterlegt sind, liefern beide Zuordnungsdateien bewusst HTTP 404.
4. Anmelden, abmelden und den Kontowechsel auf zwei realen Geräten testen. Eine deaktivierte Kategorie muss deaktiviert bleiben. Einen gespielten Zug auf dem jeweils anderen Gerät prüfen. Testbenachrichtigungen gehen nur an Testkonten mit aktiver Einwilligung.
5. Vor einem Store-Upload die Datenschutzangaben, die Kontolöschung, die Anforderungen an alternative Anmeldemöglichkeiten und die Rechte an Namen, Porträts und Marken prüfen. Die mitgelieferte Datenschutzdatei beschreibt den vorgesehenen Stand der App und muss mit der endgültigen Konfiguration abgeglichen werden.

## Tests

Die manuellen Build-Prüfungen im [iOS-Workflow](https://github.com/Mirko-Peters/m365-FM/actions/workflows/mvprush-ios.yml) und [Android-Workflow](https://github.com/Mirko-Peters/m365-FM/actions/workflows/mvprush-android.yml) nutzen frische Simulatoren ohne persönliche Konten. Sie verteilen keine Store-Version.

Die Tests für die iOS-Linkregeln und den API-Client laufen auch unter Linux mit Swift 6.2.3. Das optionale Argument ist eine PNG-Karte im Hochformat.

```sh
swiftc -parse-as-library ios/MVPRush/RushLinks.swift ios/MVPRush/RushAPI.swift tests/TestLinks.swift -o verify-links
./verify-links
```
