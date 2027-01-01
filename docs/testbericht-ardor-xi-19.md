# Prüfbericht ARDOR XI · Paket 19 · Endkontrolle (21.12.2026, lokal)

Stand: Branch `feat/ardor-xi-16-quality` ab `ff06e33`, lokal, **nicht gepusht, nicht deployt**. Geprüft mit
Beispieldaten in der lokalen Datenbank `fcwbDB_test` (127.0.0.1, vorher `scripts/testdb-pruefung.js`). Alle Ergebnisse
sind **automatisierte oder technische Prüfungen**, keine Tests mit Menschen. Durchgeführt mit Claude Code (KI), Auftrag
und Freigabe des Plans durch die Projektleitung.

## 1. Änderungen

| ID     | Befund                                                                                   | Änderung                                                                                                         | Beleg                                                                                                |
| ------ | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| P19-01 | Profilfragebogen verlängert die Profilseite deutlich (Sichtung, Vorschlag aus 07)        | Eingeklappt hinter «Trainingsprofil bearbeiten»; offen beim ersten Start, bei Fehlern und mit `?bearbeiten=1`    | [profil.spec.js](../tests/e2e/profil.spec.js), [06-profil](screenshots/ardor-xi-19/06-profil.webp)   |
| P19-02 | Trainer-Übersicht: Untertitel nannte den ersten Spieler («Einheiten für …»)              | Untertitel «Spieltag, Planung und Kader der 2. Mannschaft»                                                       | [08-trainer](screenshots/ardor-xi-19/08-trainer.webp)                                                |
| P19-03 | Trainer-Übersicht: Hauptaktion nicht beim nächsten Termin (Vergleich mit `Trainer.html`) | Knopf «Aufgebot festlegen» bzw. «Rückmeldungen verwalten» auf der Terminkarte; doppelter Knopf darunter entfernt | [08-trainer](screenshots/ardor-xi-19/08-trainer.webp), [design.spec.js](../tests/e2e/design.spec.js) |
| P19-04 | Aufgabenliste: Aufzählungspunkt rutschte bei Umbruch auf die zweite Zeile                | Link als Inline-Element                                                                                          | [08-trainer](screenshots/ardor-xi-19/08-trainer.webp)                                                |
| P19-05 | README 4.1.8–4.1.18 ohne die fünf Pflichtfelder der Vorlage (laut Vorlage keine Punkte)  | Inhalte in die Pflichtfelder umgeordnet, «Bezug zur Evaluation» nur aus Kap. 3.5                                 | Skriptprüfung, Abschnitt 3                                                                           |
| P19-06 | Kap. 3.5 ohne Gesamtübersicht der Befunde                                                | Tabelle «Befund → Änderung → Beleg → Stand der Nachprüfung»                                                      | [README 3.5](../README.md#35-validate)                                                               |

Angepasster Test: `profil13.spec.js` erwartete den offenen Fragebogen. Er öffnet jetzt zuerst «Trainingsprofil
bearbeiten» und prüft danach unverändert, dass «Flügel» gewählt ist. Keine Prüfung entfernt oder gelockert.

## 2. Testläufe

| Prüfung                                  | Ergebnis                                                                                                                             |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run lint`                           | 0 Fehler                                                                                                                             |
| `npm run check`                          | 571 Dateien, 0 Fehler, 0 Warnungen                                                                                                   |
| `npm run test` (Vitest)                  | 37 Dateien, 394 Tests bestanden                                                                                                      |
| Teil-E2E Profil (vor dem Gesamtlauf)     | 14 bestanden                                                                                                                         |
| Teil-E2E Trainer, Design, Screenshots    | 60 bestanden                                                                                                                         |
| `npm run test:e2e` (iPhone 13 + Desktop) | 2. Lauf: 331 bestanden, 15 übersprungen, 0 fehlgeschlagen, 14.6 Min., Exit 0. 1. Lauf: 329 bestanden, 2 fehlgeschlagen (siehe unten) |
| `npm run pruefe:repo`                    | 560 getrackte Dateien, keine lokalen Bilder                                                                                          |
| Build ohne `lokal/` und `spieler.png`    | keine Datei und kein Verweis auf das private Porträt im Build                                                                        |

Erster Gesamtlauf: `spielerkarte.spec.js:13` schlug in beiden Profilen fehl, weil er den Fragebogen offen erwartete (gleiche Ursache wie bei `profil13.spec.js`). Der Test öffnet ihn jetzt über den Direktlink `?bearbeiten=1` und prüft unverändert; danach Einzellauf 6 bestanden und zweiter Gesamtlauf grün.

Übersprungene Tests (15): Die Screenshot-Specs (7 Fälle in 5 Dateien × 2 Profile = 14) laufen nur mit `SCREENSHOTS=1`. Dazu der Tastaturtest in `startansicht-zusatz.spec.js`, in WebKit bewusst übersprungen (wie in Paket 18).

## 3. README gegen die Vorlage

Ein Skript hat jede Erweiterung 4.1.1–4.1.19 und 4.2.1–4.2.3 auf die fünf Felder «Beschreibung & Nutzen ·
Abgrenzung zum Mindestumfang · Umsetzung · Nachweise · Bezug zur Evaluation» (unveränderte Bezeichnung, Reihenfolge,
keine Doppelung) und Kap. 3.5 auf seine neun Felder geprüft. Vorher wichen 4.1.8–4.1.18 ab, nachher keine.
Kapitelstruktur 1–7 entspricht der Vorlage; 3.4.3 ist ein zusätzlicher Unterabschnitt.

## 4. Abnahme 08 (Zuordnung zu Belegen)

Gerät: Playwright-Emulation iPhone 13 (WebKit) und Desktop Chrome; **kein echtes Gerät**.

| Prüffall     | Beleg                                                                                                                                                            | Stand                                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Heute        | `startansicht.spec.js` (6 Grössen inkl. 360 × 640), `naechste-aufgabe.spec.js`                                                                                   | automatisiert ✅                                                                 |
| Training     | `naechste-aufgabe.spec.js` (Turnier genau einmal, Rückgängig), `ersatz.spec.js`, `belohnung.spec.js`                                                             | automatisiert ✅                                                                 |
| Saisonreise  | `ardor-heute-training.spec.js` (12 Etappen, Woche 5 wartet auf Freigabe), Erholungsregel in `planung.test.js`                                                    | automatisiert ✅; Verständlichkeit nicht mit Menschen geprüft                    |
| Trainer      | `teamwoche.spec.js` (Entwurf, Vorschau, Freigabe, getrennte Spielersitzung), `team-spieltag.spec.js` (Zeitänderung verlangt neue Bestätigung)                    | automatisiert ✅; kein Trainertest                                               |
| Team         | `team-spieltag.spec.js` (Grund nur für Trainer), `trainer16-helfer.spec.js` (letzter Platz genau einmal)                                                         | automatisiert ✅                                                                 |
| Spieltag     | `trainer16-aufstellung.spec.js` (Ersatz nach Stammposition), `trainer16-live.spec.js` (Korrektur, Bericht erst nach Bestätigung), `team-spieltag.spec.js`        | automatisiert ✅                                                                 |
| Profil       | `profil13.spec.js` (Teamansicht und PNG-Export ohne private Ziele, OVR als Simulation), `profil.spec.js` (Profiländerung auffindbar)                             | automatisiert ✅                                                                 |
| Erwachen     | `erwachen.spec.js` («Später» und Fortsetzen, Gleichstand, überspringen), `paket18.spec.js` (Figur wechseln, Torwart, fehlendes Bild)                             | automatisiert ✅                                                                 |
| Kabine       | `paket18.spec.js` und Profil «Angelegte Ausstattung», `kabine.spec.js`, `kabine15.spec.js` (Bedingungen, überspringbar, reduzierte Bewegung)                     | automatisiert ✅                                                                 |
| Regeln       | `belohnung.test.js`, `punkte-grenzen.test.js`, `kabine.test.js`, `wochenabschluss.spec.js`                                                                       | automatisiert ✅                                                                 |
| Bedienung    | `ardor-design.spec.js` (320–412 px, Desktop, 200 %, Tastatur, reduzierte Bewegung), `startansicht-zusatz.spec.js`, `dialog-a11y.spec.js`, `design.spec.js` (axe) | automatisiert ✅; Tastaturtest der Startseite nur in Chromium                    |
| Auslieferung | Commit, Testbericht, Linkprüfung, entpacktes ZIP (Abschnitt 5)                                                                                                   | lokal ✅; **Vorschau #52 zeigt diesen Stand erst nach Push** (nicht freigegeben) |

## 5. Stand

Lokaler Commit auf `feat/ardor-xi-16-quality` (Hash im Namen des ZIP und in `git log`). ZIP mit `git archive` ausserhalb des Repos erstellt, entpackt und geprüft: ohne `.env`, `.claude`, `node_modules`, `static/lokal` und private Bilder. Push, Merge und Deployment nur nach Freigabe der Projektleitung.

## 6. Grenzen

- Keine Ergebnisse mit Spielern oder dem Trainer zu ARDOR XI und Paket 19.
- Die Gerätegrössen sind emuliert; ein echtes iPhone wurde in diesem Paket nicht verwendet.
- Die Live-App und die Vorschau #52 zeigen diesen Stand nicht, solange nicht gepusht und deployt wird.
