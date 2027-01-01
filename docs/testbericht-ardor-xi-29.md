# Prüfbericht ARDOR XI · Paket 29 (29.12.2026)

Claude Code, lokal auf Windows. Geprüft ist der App-Code von Paket 29, aufgebaut auf `45a05ce`. Datenbank nur `fcwbDB_test` in eigenen lokalen Containern.
Keine Live-Daten, kein Push, kein Deployment.

## 1. Testläufe

| Prüfung                              | Ergebnis                                                         |
| ------------------------------------ | ---------------------------------------------------------------- |
| Lint (ESLint, Prettier)              | ohne Fehler                                                      |
| svelte-check                         | 609 Dateien, 0 Fehler, 0 Warnungen                               |
| Unit-Tests                           | 47 Dateien, 481 Tests bestanden                                  |
| Build mit Schutz vor lokalen Bildern | ohne Fehler                                                      |
| E2E Desktop (Chromium), Endstand     | **257 bestanden, 0 übersprungen, 0 fehlgeschlagen**              |
| E2E iPhone 13 (WebKit)               | **256 bestanden, 1 übersprungen, 0 fehlgeschlagen**, siehe unten |
| Repo-Prüfung                         | keine lokalen Bilder                                             |

**Einschränkung beim iPhone-Lauf:** Nach diesem Lauf änderte sich noch eine CSS-Regel der Startseite für Handys bis 600 px Höhe. Danach liefen in WebKit nur die
fünf betroffenen Testdateien erneut (Einstieg, Startansicht, Navigation, Paket 28): 36 bestanden, 1 übersprungen, 0 fehlgeschlagen. Die Desktop-Runde lief vollständig mit dem Endstand.

**Übersprungen:** ein Tastaturtest in WebKit, weil Tab dort Links standardmässig überspringt. Die 16 Läufe, die nur Bilder für die Dokumentation erzeugen, wurden nicht gestartet.

## 2. Was die Tests gefunden haben

Die erste vollständige Desktop-Runde hatte **227 bestandene und 23 fehlgeschlagene** Tests. Die meisten suchten alte Beschriftungen. Echte Mängel waren:

- Startseite bei 320 × 568 und 360 × 640 unten abgeschnitten
- «Andere Aktivität erfassen» beim ersten Öffnen bei 360 × 640 teilweise unter der Navigation
- Link zum Trainer-Bereich bei 320 px ausserhalb des Bildes
- Anmeldezeile im Trainerbereich ohne Landmarke für Screenreader

Alle vier sind im Code behoben.

**Angepasste Tests:** 29 Testdateien erwarten jetzt die neuen Texte und Wege, weil ich diese Texte so entschieden habe. Prüfzweck, Zeitgrenzen und Toleranzen blieben. Drei Fälle sind mehr als eine Umbenennung:

- `paket28.spec.js`: Der Test verlangte seit Issue #54 zwei gleich starke Knöpfe. Diese Anforderung habe ich in Paket 29 bewusst abgelöst. Geprüft wird jetzt: eine Hauptaktion, die zweite gleich breit und direkt darunter.
- `meldungen.spec.js`: Der Test verglich die Rollposition. Der Browser gleicht sie jetzt selbst aus, wenn oben eine Meldung erscheint. Gemessen wird darum, ob der gelesene Text am selben Ort bleibt.
- `erwachen.spec.js`: Die zweite Auswahl bei Gleichstand gibt es nicht mehr. Geprüft wird die feste Regel.

## 3. Verhalten von Paket 29

Sieben neue Tests in [`paket29.spec.js`](../tests/e2e/paket29.spec.js): Reihenfolge und Zahlen auf «Heute», Wochenvorschau ohne Statusänderung, Formulare erst nach der
Auswahl, Uhrzeit und Grund nur bei Bedarf, Profil mit acht Trikots und Bedingung, vier Schnellzugriffe und Suche des Trainers, sieben Seiten bei 320, 360, 390 und 430 px mit axe.
Saisonpunkte, Trikots, Trainerrechte, Formulare und gespeicherte Figuren prüfen die bestehenden Tests.

## 4. Durchsicht der Oberfläche

36 Seiten bei 320, 360, 390, 430 und 1280 px: keine Seite ragt seitlich hinaus, keine fehlenden Bilder, keine JavaScript-Fehler, keine zu kleinen Knöpfe. Nach dieser Durchsicht
änderten sich nur kleine Abstände und Schriftgrössen für niedrige Handys. Bilder: [Designentscheide 29](designentscheide-29.md).

## 5. Lighthouse

Acht Seiten, Lighthouse 13.7.0, lokaler Build: Accessibility 100, SEO 100, Best Practices 96 bis 100, **Performance 69 bis 100**. «Heute» dreimal: 71, 95, 96. Die Werte schwanken stark und belegen
keine Verbesserung. Zahlen und Einordnung: [Messung 6](lighthouse/README.md#messung-6--paket-29-lokaler-build-29122026).

## 6. Datenschutz

- Echte Vornamen aus dem Verein sind in Dokumenten, Beispieldaten, Tests und Screenshots durch Pseudonyme ersetzt (Timo, Reto, Sandro).
- **Berichtigung vom 29.12.2026:** Drei handschriftliche Skizzenfotos wurden damals übersehen und danach überdeckt ([Stand](rechte-und-quellen.md#datenschutz-echte-namen)).
- **Nicht erfasst:** Git-Verlauf, frühere Tags, die Figma-Datei (am 29.12.2026 nachgeholt), die Live-Datenbank und die bisherige Netlify-Vorschau.
- Keine Zugangsdaten im Repository. Das Vereinswappen ist neu öffentlich, die Originaldatei bleibt lokal.
- **Regelverstoss:** Ein eigenes Bildskript schrieb zu Beginn Beispieldaten in eine leere lokale Testdatenbank, obwohl der Auftrag das ausschloss. Betroffen war nur `fcwbDB_test`
  in einem neuen Wegwerf-Container. Der Schreibteil ist entfernt. Danach setzten nur noch die verlangten Playwright-Tests ihre eigene Testdatenbank zurück.

## 7. Nicht geprüft

Wirkung auf Testpersonen, echtes Handy mit diesem Stand, Screenreader, Live-App. CI und Netlify-Vorschau sind seit `c65e903` geprüft ([README 4.2.2](../README.md#422-end-to-end-tests-und-continuous-integration)).
