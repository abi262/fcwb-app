# Prüfbericht ARDOR XI · Paket 23 · Trainerbereich und Spielwelt (22.12.2026, lokal)

Stand: Branch `feat/ardor-xi-16-quality`, Build aus dem App-Code von `d6372c5`, **nicht gepusht, nicht deployt**. Die
Testversion `adf7ffd` für die Nutzertests blieb unverändert. Beispieldaten in lokalen Datenbanken `fcwbDB_test`
(127.0.0.1). Alle Ergebnisse sind **technische Prüfungen [Test]**, keine Tests mit Menschen. Durchgeführt mit Claude
Code (KI), Auftrag und Entscheide durch die Projektleitung.

## 1. Testläufe

| Prüfung                 | Ergebnis                                                                          |
| ----------------------- | --------------------------------------------------------------------------------- |
| `npm run lint`          | 0 Fehler                                                                          |
| `npm run check`         | 597 Dateien, 0 Fehler, 0 Warnungen                                                |
| `npm run test` (Vitest) | 44 Dateien, 460 Tests bestanden (Paket 22: 419)                                   |
| `npm run build`         | erfolgreich, Build-Schutz findet keine lokalen Bilder                             |
| E2E Schlusslauf         | 408 Tests: **391 bestanden, 0 fehlgeschlagen**, 17 übersprungen                   |
| E2E 1. Gesamtlauf       | 387 bestanden, 10 fehlgeschlagen, 17 übersprungen (mit doppelt gezählten Dateien) |
| `npm run pruefe:repo`   | keine lokalen Bilder im Repository                                                |

**Ausführung:** Ein Build, drei Teile gleichzeitig, je eigener Port und eigene Datenbank, iPhone 13 (WebKit) und Desktop
(Chromium). 22 Tests lagen in zwei Teilen und liefen doppelt. Die Tabelle zählt jeden Test des Schlusslaufs einmal.

**Fehler im ersten Gesamtlauf (acht Tests, zwei davon auf beiden Geräten):**

| Test                                                                                    | Ursache                                                        | Lösung                                                    |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------- |
| `navigation` (beide Geräte)                                                             | Der Test hatte einen festen Port                               | Adresse aus der Testeinstellung                           |
| `trainer` (beide Geräte)                                                                | Ein Link steht wegen der fünf Bereiche an einem anderen Ort    | Der Test nutzt den neuen Link                             |
| `ardor-design`, `belohnung`, `demo` (2), `paket23-spiel-aemtli`, `profil` (alle iPhone) | Zeitüberschreitung; vier Teile gleichzeitig bei wenig Speicher | Unverändert mit weniger Last wiederholt, danach bestanden |

Die Ursache «Last» ist aus der bestandenen Wiederholung geschlossen, nicht einzeln bewiesen.

**Übersprungen (17):** 16 Läufe mit Bildschirmfotos für die Dokumentation, sie laufen nur auf Wunsch. Ein Tastaturtest in
WebKit, weil die Tabulatortaste dort Links standardmässig überspringt; in Chromium besteht er.

## 2. Prüfbereiche

| Bereich             | Was geprüft wurde                                                                                                  | Art                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| Unit, Whitebox      | Spielminuten, Anfragen, Bilder, Steuerzentrale, Gutschriften                                                       | Vitest                   |
| Integration         | Formular, Prüfung auf dem Server, Datenbank, neue Anzeige                                                          | E2E gegen MongoDB        |
| Blackbox, Workflows | Spielbericht mit Rückwechsel, Ämtli anfragen, absagen, Ersatz                                                      | E2E                      |
| Smoke, Regression   | Alle bisherigen E2E-Tests auf dem Schlussstand                                                                     | E2E                      |
| Validierung, Fehler | Unmöglicher Wechsel wird abgelehnt, Eingaben bleiben stehen                                                        | Vitest, E2E              |
| Berechtigungen      | Trainerbereiche bleiben ohne Anmeldung geschlossen                                                                 | E2E                      |
| Datenschutz, Bilder | Keine lokalen Bilder in Build und Repository                                                                       | `build-schutz`, Skript   |
| Barrierefreiheit    | axe mit Kontrast, Tastatur, reduzierte Bewegung                                                                    | E2E                      |
| Breiten             | Trainerbereiche bei 320, 390, 430, 768 und 1280 px ohne seitliches Scrollen; die übrige App bei 360 px und Desktop | E2E                      |
| Export              | PNG der Spielerkarte mit Emblem                                                                                    | E2E                      |
| Leistung            | Neue Bilder: Trikots 21 bis 127 KB, Coach 159 KB, Köpfe 226 KB, Saisonkarte 322 KB. Kein neuer Lighthouse-Lauf     | gemessen                 |
| Usability           | Nicht geprüft                                                                                                      | Nachtest mit Menschen 🔲 |

## 3. Bildvergleich mit den Vorlagen

Die Bilder zeigen die **öffentliche Fassung** mit Beispielspielern bei 390 px. Verglichen von Auge durch die KI.

| Ansicht                                                                                                                                                                                                                                  | Ergebnis und Unterschied zur Vorlage                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [Startseite](screenshots/ardor-xi-23/01-start.png), [Einführung](screenshots/ardor-xi-23/20-einfuehrung.png), [Erwachen](screenshots/ardor-xi-23/21-erwachen.png)                                                                        | Stand Paket 22, neu mit dem Logo                                                                                             |
| [Heute](screenshots/ardor-xi-23/02-heute.png), [Woche](screenshots/ardor-xi-23/03-woche.png), [Training](screenshots/ardor-xi-23/22-training.png)                                                                                        | Heute und gewählter Tag klar verschieden                                                                                     |
| [Übung im Detail](screenshots/ardor-xi-23/10-uebung.png)                                                                                                                                                                                 | Klare Zeichnungen statt Anime-Figur, damit die Haltung lesbar ist                                                            |
| [Saisonreise](screenshots/ardor-xi-23/04-saisonreise.png)                                                                                                                                                                                | Gleiche Karte. Die Etappen sind auf dem gemalten Weg verteilt, ohne leuchtende Verbindungslinien                             |
| [Team](screenshots/ardor-xi-23/09-team.png)                                                                                                                                                                                              | Keine neue Vorlage                                                                                                           |
| [Spielerkarte](screenshots/ardor-xi-23/05-spielerkarte.png), [Ganzkörper](screenshots/ardor-xi-23/06-ganzkoerper.png)                                                                                                                    | Fiktive Figur mit dem angelegten Trikot. Die persönliche Figur der Vorlage bleibt lokal                                      |
| [Kabine](screenshots/ardor-xi-23/07-kabine.png), [Trikot-Show](screenshots/ardor-xi-23/08-trikots.png), [alle Trikots](screenshots/ardor-xi-23/08b-trikots-alle.png)                                                                     | Trikots wie die Vorlagen, Emblem statt Wappen. Kopf und Trikot sind zwei Bilder: Der Hals wirkt weniger natürlich als gemalt |
| [Anmeldung](screenshots/ardor-xi-23/19-trainer-anmeldung.png), [Dashboard](screenshots/ardor-xi-23/11-trainer.png)                                                                                                                       | Coach der Vorlage, knapper Text                                                                                              |
| [Aufstellung](screenshots/ardor-xi-23/16-aufstellung.png), [Spielbericht](screenshots/ardor-xi-23/17-spielbericht.png), [Wechsel](screenshots/ardor-xi-23/23-auswechslungen.png), [Ämtliplan](screenshots/ardor-xi-23/18-aemtliplan.png) | Zweckmässige Formulare in den App-Farben, bewusst ohne Bilder                                                                |

**Beim Vergleich gefunden und vor dem Schlusslauf behoben:**

- Helle Trikots hatten am Hals eine gerade dunkle Kante.
- Zurück-Links im Trainerbereich nannten ein falsches Ziel.
- Lokal lag das Vereinswappen als weisser Kasten auf dem Trikot.

![Alle acht Trikots in der öffentlichen Fassung](screenshots/ardor-xi-23/08b-trikots-alle.png)

## 4. Grenzen

- Keine Prüfung mit Menschen, kein echtes iPhone oder Android-Gerät, kein neuer Lighthouse-Lauf.
- Übungstexte und Zeichnungen hat noch kein Trainer geprüft.
- Die Nutzungsrechte der KI-Bilder bestätigt die Projektleitung vor einer Veröffentlichung. 🔲
- Ein Teil des Stadions aus dem Originalbild bleibt hinter den Köpfen sichtbar.
