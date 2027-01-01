# Prüfbericht ARDOR XI · Paket 21 · Feinschliff vor der Nutzerevaluation (22.12.2026, lokal)

Stand: Branch `feat/ardor-xi-16-quality` ab `09e3f9d`, lokal, **nicht gepusht, nicht deployt**. Geprüft mit
Beispieldaten in lokalen Datenbanken `fcwbDB_test` (127.0.0.1, MongoDB 7.0.14 in Docker). Alle Ergebnisse sind
**automatisierte oder technische Prüfungen [TEST]**, keine Tests mit Menschen. Durchgeführt mit Claude Code (KI), Auftrag
und Freigabe des Plans durch die Projektleitung.

## 1. Änderungen

Befund, Entscheid und Nachweis je Änderung stehen in den [Designentscheiden 21](designentscheide-21.md). Kurz:

| ID     | Änderung                                                                                                     | Beleg                                                                                     |
| ------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| P21-01 | Eigene, getrennte Demo pro Testperson mit Fortsetzen und Zurücksetzen                                        | [demo.spec.js](../tests/e2e/demo.spec.js), [demo.test.js](../src/lib/server/demo.test.js) |
| P21-02 | Einführung in sechs überspringbaren Schritten                                                                | [demo.spec.js](../tests/e2e/demo.spec.js)                                                 |
| P21-03 | Verteidigung: Innen, Aussen, Flexibel oder keine Angabe                                                      | [paket21.test.js](../src/lib/paket21.test.js)                                             |
| P21-04 | Quiz: Gutschrift mit altem und neuem Punktestand, nur einmal                                                 | [demo.spec.js](../tests/e2e/demo.spec.js)                                                 |
| P21-05 | Eigene Figur in Kabine, Trikot-Show und Team-Kopf; Stufenübersicht im Profil                                 | [paket18.spec.js](../tests/e2e/paket18.spec.js), Sichtkontrolle                           |
| P21-06 | Trainerbereich: genau eine Navigation, Rolle, Abmelden, Weg zurück; nächstes Spiel und aktuelle Woche zuerst | [design.spec.js](../tests/e2e/design.spec.js), [demo.spec.js](../tests/e2e/demo.spec.js)  |

## 2. Testläufe

| Prüfung                 | Ergebnis                                                                                                                                                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`          | 0 Fehler                                                                                                                                                                                                                            |
| `npm run check`         | 579 Dateien, 0 Fehler, 0 Warnungen                                                                                                                                                                                                  |
| `npm run test` (Vitest) | 39 Dateien, 413 Tests bestanden (vorher 394)                                                                                                                                                                                        |
| `npm run build`         | erfolgreich, Build-Schutz ohne lokale Bilder                                                                                                                                                                                        |
| E2E 1. Gesamtlauf       | iPhone 13: 172 bestanden, 3 fehlgeschlagen. Desktop: 172 bestanden, 4 fehlgeschlagen                                                                                                                                                |
| E2E Schlusslauf         | **351 bestanden** (iPhone 13: 175, Desktop: 176), 15 übersprungen, keine offenen Fehler. Drei Fälle mit fest eingetragenem Port 4173 schlugen in den Teilen auf anderen Ports fehl und bestanden danach auf Port 4173 (siehe unten) |
| `npm run pruefe:repo`   | 597 getrackte Dateien, keine lokalen Bilder                                                                                                                                                                                         |

**Ausführung:** Die App wurde einmal gebaut. Danach liefen drei Teile gleichzeitig gegen denselben Build, jeder mit
eigenem Port und eigener Testdatenbank. Der übliche Befehl `npm run test:e2e` führt dieselben Tests nacheinander aus.

**Fehler im ersten Gesamtlauf und ihre Ursache:**

- `design.spec.js` (beide Geräte): erwartete im Trainerbereich die Spielernavigation. Paket 21 zeigt dort bewusst nur
  die Trainernavigation. Der Test prüft jetzt den aktiven Punkt je Trainerseite und dass nie beide Navigationen da sind.
- `profil.spec.js` (beide Geräte): die gemeinsamen Beispielspieler liegen neu in einem eingeklappten Bereich. Der Test
  öffnet ihn zuerst und prüft danach unverändert.
- `ardor-heute-training.spec.js` (iPhone): die Barrierefreiheitsprüfung startete während des Seitenwechsels. Der Test
  wartet jetzt auf die neue Einheit.
- `navigation.spec.js` (Desktop) und `trainer16-live.spec.js` (Desktop, im Schlusslauf auch iPhone): je ein Test erwartet
  fest Port 4173, der Teil lief auf einem anderen Port. Kein Fehler der App; auf Port 4173 wiederholt und bestanden.
- Im zweiten Gesamtlauf rief der neue Abmelde-Test in `demo.spec.js` (iPhone) die nächste Seite auf, bevor das Abmelden
  gesendet war. Er wartet jetzt auf die Folgeseite; fünf Wiederholungen bestanden.

Nach der Sichtkontrolle wurden noch zwei CSS-Stellen korrigiert. Darum gab es einen neuen Build und den Schlusslauf auf
genau diesem Stand.

Keine Prüfung wurde entfernt oder gelockert. Übersprungen sind wie in Paket 19
die Screenshot-Specs (laufen nur mit `SCREENSHOTS=1`) und ein Tastaturtest in WebKit.

## 3. Getrennte Demos im Detail

| Prüffall                                                         | Ergebnis                     |
| ---------------------------------------------------------------- | ---------------------------- |
| Zwei unabhängige Browser: Einträge der einen Demo nicht sichtbar | automatisiert ✅             |
| Fremde Demo mit bekannter ID öffnen                              | abgewiesen ✅                |
| Abgelaufene Demo                                                 | Hinweis statt Fehler ✅      |
| Zurücksetzen betrifft nur die eigene Demo                        | automatisiert ✅             |
| Team in der Demo nur zum Ansehen                                 | automatisiert ✅             |
| Demo in der Live-Datenbank                                       | gesperrt ✅ (`demo.test.js`) |

## 4. Sichtkontrolle

Bildschirmfotos in 360 × 640 und 1280 × 800 mit synthetischen Beispieldaten; private Bilder waren gesperrt. Dabei
gefunden und behoben: Lange Wörter wie «Zusammenspiel» brachen in der Zielauswahl mitten im Wort um, das Bild im ersten
Einführungsschritt war auf kleinen Handys zu hoch, und der Hauptknopf der Trainer-Übersicht war nicht zentriert. Der Bildausschnitt wurde
für alle acht Figuren geprüft. Bei 200 % Text und ohne Bilder bleiben 14 geprüfte Seiten bei 360 px ohne seitliches
Scrollen; die Trainer-Reiter trennen lange Wörter jetzt richtig.

| Bereich  | Vorher                                                                         | Nachher                                                                                |
| -------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Einstieg | ![Einstieg vorher](screenshots/ardor-xi-21/vorher-einstieg-handy.webp)         | ![Einstieg nachher](screenshots/ardor-xi-21/nachher-einstieg-handy.webp)               |
| Quiz     | ![Quiz vorher, vor der Abgabe](screenshots/ardor-xi-21/vorher-quiz-handy.webp) | ![Quiz nachher mit Gutschrift](screenshots/ardor-xi-21/nachher-quiz-fertig-handy.webp) |
| Trainer  | ![Trainer vorher](screenshots/ardor-xi-21/vorher-trainer-handy.webp)           | ![Trainer nachher](screenshots/ardor-xi-21/nachher-trainer-handy.webp)                 |

Weitere Bilder: [Einführung](screenshots/ardor-xi-21/nachher-einfuehrung-handy.webp) · [Position und Abwehrrolle](screenshots/ardor-xi-21/nachher-position-handy.webp) ·
[Trikot-Show](screenshots/ardor-xi-21/nachher-trikots-handy.webp) · [Trainer am Desktop](screenshots/ardor-xi-21/nachher-trainer-desktop.webp). Das Vorher-Bild des Quiz
zeigt die Seite vor der Abgabe; nach der Abgabe erschien damals nur «Quiz gespeichert.» mit den Erklärungen.

## 4a. Trainerzugang: Nachprüfung (22.12.2026)

**Befund:** Die Vorschau #52 mit Commit `9972699` meldet «Der Trainer-Code ist auf diesem Server nicht eingerichtet».

**Ursache eingegrenzt:** Kein Fehler im Code. Das Netlify-Bundle wurde ohne Codes gebaut und danach lokal mit
zufälligen Wegwerfcodes gestartet. Es liest beide Variablen erst zur Laufzeit. Die Meldung erscheint nur, wenn der Code
fehlt oder kürzer als 8 Zeichen ist. Die Kontrolle in Netlify zeigte: Beide Variablen waren **nicht angelegt**. Sie sind
seit 22.12.2026, 12:28 Uhr, als geheime Werte nur für Deploy Previews gesetzt. Wirksam sind sie seit dem Build von `adf7ffd` (13:10 Uhr).

| Prüfung (lokal, Netlify-Bundle, `fcwbDB_test`)                      | Ergebnis                                              |
| ------------------------------------------------------------------- | ----------------------------------------------------- |
| Kein Code oder zu kurzer Code                                       | Anmeldung gesperrt (503), Hinweis sichtbar            |
| Zwei verschiedene Codes                                             | Trainer und Co-Trainer getrennt erkannt               |
| Gleicher Code für beide                                             | nur Trainer, Co-Trainer-Code wird ignoriert           |
| Anmelden, abmelden, erneut anmelden, beide Rollen                   | ✅                                                    |
| Aufgebot, Planung, Aufstellung, Helfereinsätze, Live, beide Rollen  | alle Seiten 200                                       |
| Ohne Anmeldung: Seiten und Aktionen dieser Bereiche                 | Seiten zur Anmeldung (303), Aktionen abgewiesen (403) |
| Gefälschte Signatur, vertauschte Rolle, Anmeldung von fremder Seite | abgewiesen                                            |
| Cookie bei HTTPS                                                    | HttpOnly, Secure, SameSite=Lax, 12 Stunden            |

Dazu gezielt wiederholt (iPhone 13): `rolle`, `trainer16-*`, `team-spieltag`, `teamwoche` und der Trainertest aus
`demo.spec.js`, **36 bestanden**. Darin enthalten sind Aufgebot, Wochenplanung, Aufstellung, Helfereinsätze, Live-Modus,
Spielbericht nach Bestätigung und die Trainerstimme (pro Spiel genau einmal, Gewicht 2). Kein App-Code geändert, deshalb
kein neuer Volllauf.

**Grenze:** Abmelden löscht das Cookie auf dem Gerät. Eine vorher kopierte Sitzung bliebe bis zu 12 Stunden gültig; ein
neuer Code beendet sie sofort. Diese Grenze gilt auch in der Vorschau.

**Prüfung in der Vorschau #52** (22.12.2026, `adf7ffd`, automatisiert mit Chromium in Handygrösse, Codes nicht ausgegeben):

- Trainer und Co-Trainer: falscher Code abgelehnt, anmelden, abmelden, erneut anmelden ✅. Beide Rollen richtig erkannt.
- Übersicht, Team, Teamwochen, Aufstellung, Einsätze und Helfer, Live-Modus: für beide Rollen 200. Nur geöffnet, dort
  nichts gespeichert. Spielbericht und Trainerstimme sind nur lokal geprüft.
- Nach dem Abmelden und als Spieler ohne Code ist der Trainerbereich gesperrt ✅.
- Zwei Personen mit eigener Demo: Training, Fortschritt und Zurücksetzen der einen ändern die andere nicht ✅.
- Schönheitsfehler ohne Folgen: Nach der Anmeldung steht `/trainer?/anmelden` in der Adresszeile.
- **Nicht geprüft:** echtes iPhone mit Safari.

## 5. Verträglichkeit mit den Testunterlagen (Paket 20)

- Testaufgaben und Reihenfolge bleiben gleich. Neu ist nur der Start: «Flügel mit laufender Woche» als eigene Demo.
- Die Einführung kommt höchstens nach den Aufgaben, weil sie sonst Antworten vorwegnimmt.
- In der eigenen Demo sind Antworten und Abstimmungen im Team gesperrt. Aufgaben dazu brauchen einen gemeinsamen
  Beispielspieler.

## 6. Grenzen

- Noch **keine Ergebnisse mit Spielern oder dem Trainer** zu diesem Stand.
- Alle Geräte sind emuliert (iPhone 13 in WebKit, Desktop Chrome). Kein echtes Handy.
- Netlify-Vorschau und Trainer-Code sind nicht geprüft, solange nicht gepusht und eingerichtet
  ([Anleitung](anleitung-trainerzugang.md)).
- Ein neuer Vorschau-Build löscht alle laufenden Demos.
