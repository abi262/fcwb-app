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

**Nachtest auf dem Endstand `c41e89c` (23.12.2026, vor dem Push):** Ein Gesamtlauf mit einem Worker gegen eine eigene
MongoDB (`127.0.0.1`, `fcwbDB_test`). Lint ohne Fehler, Check 599 Dateien ohne Fehler, Vitest 45 Dateien und 464 Tests
bestanden. E2E 412 Tests: **394 bestanden, 1 fehlgeschlagen, 17 übersprungen** (20.7 Min.). Fehlgeschlagen ist
`team-datenschutz.spec.js:89` nur auf dem iPhone mit «Frame load interrupted» (abgebrochener Seitenwechsel); auf Desktop
bestand derselbe Test. Die Datei lief danach fünfmal auf dem iPhone: 25 von 25 bestanden. Ein durchgehend grüner
Gesamtlauf auf diesem Stand fehlt damit. Nach dem Push: Vorschau #52 setzt die Schutz-Header, die Seiten Start, Heute,
Training, Team und Profil laden ohne Fehler in der Konsole.

## 2. Prüfbereiche

| Bereich             | Was geprüft wurde                                                                                                  | Art                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| Unit, Whitebox      | Spielminuten, Anfragen, Bilder, Steuerzentrale, Gutschriften                                                       | Vitest                                    |
| Integration         | Formular, Prüfung auf dem Server, Datenbank, neue Anzeige                                                          | E2E gegen MongoDB                         |
| Blackbox, Workflows | Spielbericht mit Rückwechsel, Ämtli anfragen, absagen, Ersatz                                                      | E2E                                       |
| Smoke, Regression   | Alle bisherigen E2E-Tests auf dem Schlussstand                                                                     | E2E                                       |
| Validierung, Fehler | Unmöglicher Wechsel wird abgelehnt, Eingaben bleiben stehen                                                        | Vitest, E2E                               |
| Berechtigungen      | Trainerbereiche bleiben ohne Anmeldung geschlossen                                                                 | E2E                                       |
| Datenschutz, Bilder | Keine lokalen Bilder in Build und Repository                                                                       | `build-schutz`, Skript                    |
| Barrierefreiheit    | axe mit Kontrast, Tastatur, reduzierte Bewegung                                                                    | E2E                                       |
| Breiten             | Trainerbereiche bei 320, 390, 430, 768 und 1280 px ohne seitliches Scrollen; die übrige App bei 360 px und Desktop | E2E                                       |
| Export              | PNG der Spielerkarte mit Emblem                                                                                    | E2E                                       |
| Leistung            | Neue Bilder: Trikots 21 bis 127 KB, Coach 159 KB, Köpfe 226 KB, Saisonkarte 322 KB. Kein neuer Lighthouse-Lauf     | gemessen                                  |
| Usability           | Nicht geprüft                                                                                                      | später: [Nachtest](usability/nachtest.md) |
| Sicherheit          | 57 defensive Prüfungen lokal (siehe Abschnitt 3)                                                                   | Skript, nur localhost                     |

## 3. Sicherheitsprüfung (defensiv, lokal)

Nur gegen die eigene App auf `localhost` mit Beispieldaten und einer Wegwerf-Datenbank. Kein Trainer-Zugang in eigenen
Skripten; echte Codes und fremde Dienste waren nie betroffen.

**Beim ersten Lauf gefunden und am selben Tag behoben:**

| Befund                                                                                                          | Schwere       | Behebung                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `/%74rainer` (kodiert für `/trainer`) umging die Anmeldeprüfung und lieferte Trainerseiten und -daten ohne Code | hoch          | Prüfung nutzt jetzt den dekodierten Pfad **und** die erkannte Route ([`hooks.server.js`](../src/hooks.server.js))                   |
| Keine Schutz-Header (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, HSTS)                       | mittel        | In der gebauten Version auf jeder Antwort gesetzt; CSP im Dev-Modus aus, weil der Vite-Server sie bräche                            |
| Keine Bremse bei falschen Trainer-Codes                                                                         | gering–mittel | Bremse nach zehn Fehlversuchen je Adresse in fünf Minuten ([`drossel.js`](../src/lib/server/drossel.js)); best effort, da serverlos |
| `sicheresZiel` liess Steuerzeichen durch (möglicher Open-Redirect)                                              | gering        | Pfade mit Steuerzeichen werden abgewiesen ([`rolle.js`](../src/lib/server/rolle.js))                                                |

Nach der Behebung: **57 Prüfungen, 0 Befunde.** Regressionstests dazu in [`rolle.spec.js`](../tests/e2e/rolle.spec.js)
und [`drossel.test.js`](../src/lib/server/drossel.test.js).

**Sauber bestanden (Auswahl):** NoSQL-Einschleusung wirkungslos, XSS (gespeichert und in der Adresse) maskiert,
Pfad-Tricks und `.env` blockiert, Cookies HttpOnly und SameSite, gefälschte Sitzungen und fremde Herkunft (CSRF)
abgelehnt, überlange Anfragen abgewiesen, Fehlerseiten verraten keine Interna.

**Offen:** `npm audit` meldet eine kritische Lücke im Treiber `mongodb` 6.22 (SRV/OIDC); hier nicht ausnutzbar (fester
Adress-String), Fix nur per grossem Versionssprung. Die CSP erlaubt noch Inline-Skripte (SvelteKit-Start). Beides in
[`offene-fragen.md`](offene-fragen.md), Fragen 71–72. _Berichtigung 29.12.2026: «Nicht ausnutzbar» war nicht belegt, siehe
[Bewertung](sicherheit-datenbanktreiber.md)._

## 4. Bildvergleich mit den Vorlagen

Die Bilder zeigen die **öffentliche Fassung** mit Beispielspielern bei 390 px. Verglichen von Auge durch die KI.

| Ansicht                                                                                                                                                                                                                                     | Ergebnis und Unterschied zur Vorlage                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [Startseite](screenshots/ardor-xi-23/01-start.webp), [Einführung](screenshots/ardor-xi-23/20-einfuehrung.webp), [Erwachen](screenshots/ardor-xi-23/21-erwachen.webp)                                                                        | Stand Paket 22, neu mit dem Logo                                                                                             |
| [Heute](screenshots/ardor-xi-23/02-heute.webp), [Woche](screenshots/ardor-xi-23/03-woche.webp), [Training](screenshots/ardor-xi-23/22-training.webp)                                                                                        | Heute und gewählter Tag klar verschieden                                                                                     |
| [Übung im Detail](screenshots/ardor-xi-23/10-uebung.png)                                                                                                                                                                                    | Klare Zeichnungen statt Anime-Figur, damit die Haltung lesbar ist                                                            |
| [Saisonreise](screenshots/ardor-xi-23/04-saisonreise.webp)                                                                                                                                                                                  | Gleiche Karte. Die Etappen sind auf dem gemalten Weg verteilt, ohne leuchtende Verbindungslinien                             |
| [Team](screenshots/ardor-xi-23/09-team.webp)                                                                                                                                                                                                | Keine neue Vorlage                                                                                                           |
| [Spielerkarte](screenshots/ardor-xi-23/05-spielerkarte.webp), [Ganzkörper](screenshots/ardor-xi-23/06-ganzkoerper.webp)                                                                                                                     | Fiktive Figur mit dem angelegten Trikot. Die persönliche Figur der Vorlage bleibt lokal                                      |
| [Kabine](screenshots/ardor-xi-23/07-kabine.webp), [Trikot-Show](screenshots/ardor-xi-23/08-trikots.webp), [alle Trikots](screenshots/ardor-xi-23/08b-trikots-alle.webp)                                                                     | Trikots wie die Vorlagen, Emblem statt Wappen. Kopf und Trikot sind zwei Bilder: Der Hals wirkt weniger natürlich als gemalt |
| [Anmeldung](screenshots/ardor-xi-23/19-trainer-anmeldung.webp), [Dashboard](screenshots/ardor-xi-23/11-trainer.webp)                                                                                                                        | Coach der Vorlage, knapper Text                                                                                              |
| [Aufstellung](screenshots/ardor-xi-23/16-aufstellung.webp), [Spielbericht](screenshots/ardor-xi-23/17-spielbericht.webp), [Wechsel](screenshots/ardor-xi-23/23-auswechslungen.png), [Ämtliplan](screenshots/ardor-xi-23/18-aemtliplan.webp) | Zweckmässige Formulare in den App-Farben, bewusst ohne Bilder                                                                |

**Beim Vergleich gefunden und vor dem Schlusslauf behoben:**

- Helle Trikots hatten am Hals eine gerade dunkle Kante.
- Zurück-Links im Trainerbereich nannten ein falsches Ziel.
- Lokal lag das Vereinswappen als weisser Kasten auf dem Trikot.

![Alle acht Trikots in der öffentlichen Fassung](screenshots/ardor-xi-23/08b-trikots-alle.webp)

## 5. Grenzen

- Keine Prüfung mit Menschen, kein echtes iPhone oder Android-Gerät, kein neuer Lighthouse-Lauf.
- Übungstexte und Zeichnungen hat noch kein Trainer geprüft.
- Die Nutzungsrechte der KI-Bilder hat die Projektleitung am 29.12.2026 bestätigt ([Rechteverzeichnis](rechte-und-quellen.md)).
- Ein Teil des Stadions aus dem Originalbild bleibt hinter den Köpfen sichtbar.
