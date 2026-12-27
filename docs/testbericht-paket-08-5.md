# Testbericht Paket 08.5 · Startansicht, Kristall und Wochenserie (20.12.2026)

> **Wer hat was geprüft?** Dieser Bericht trennt vier Quellen. **Codex** (KI) prüfte den Stand `ab0d22b` technisch
> (Review, [Belege](tests-paket-08-5/codex-review-08/Review.md)). **Claude Code** (KI) setzte die Befunde um und
> wiederholte alle Tests. **Entscheide des Projektinhabers** (E1–E6) sind als solche markiert. **Tests mit Menschen**
> gab es in diesem Paket nicht: Alle Ergebnisse unten sind technische Prüfungen mit Beispieldaten, keine
> Usability-Ergebnisse.

## 1. Rahmen

| Angabe                  | Wert                                                                                                                                                      |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ausgangsstand           | `feat/anpfiff-vorschau` @ `ab0d22b` (= Deploy Preview #49, unverändert)                                                                                   |
| Geprüfter Stand         | Branch `feat/paket-08-5`, Basis `ab0d22b` + lokale Änderungen; Commit siehe Abschnitt 9                                                                   |
| Umgebung (Entscheid E1) | Lokale MongoDB 7.0.14 auf `127.0.0.1`, eigener Datenordner, eigener Port, Datenbank `fcwbDB_test`. Kein Atlas, keine Live-Datenbank, kein Push            |
| Schutz                  | `.env.test` (nicht versioniert) mit `FCWB_NUR_LOKAL=1`: [playwright.config.js](../playwright.config.js) bricht ab, wenn `DB_URI` nicht auf Loopback zeigt |
| Testdaten               | Beispieldaten aus `scripts/seed-data.js`, vor jedem E2E-Test neu gesetzt; Profil «Testspieler», Wochentag fest Mittwoch (`FCWB_HEUTE=Mi`)                 |
| Browser                 | Playwright: WebKit im Profil iPhone 13 und Chromium Desktop. Keine echten Geräte, keine Netlify-Vorschau                                                  |

## 2. Befunde und Änderungen

| ID      | Quelle                                    | Betroffener Ablauf                      | Änderung                                                                                                                                                                                                                                                                                | Vorher → Nachher                                                                                                  | Restproblem                                                                                            |
| ------- | ----------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| P085-01 | Codex B1 (Messung 360 × 640, 375 × 667)   | K1/K2: erste Ansicht der Woche          | [NaechsteAufgabe.svelte](../src/lib/components/NaechsteAufgabe.svelte): Kopf «Woche 5 · Flügel», Titel, «15 Min. · Zuhause», dann beide Aktionen. Termin als Zeile «Termin: Mittwoch (heute)» mit «Termin ändern» zum Aufklappen; bei vergangenem Tag offen mit Erklärung               | Aktionen unter der Navigation (y 563–632, Leiste ab 583) → beide Aktionen y 271–340, Abstand > 240 px             | Bei 320 px und 200 % Text muss gescrollt werden (erlaubt, geprüft in B1a)                              |
| P085-02 | Paket 08.5, 01-Umsetzung                  | Trainerzugang im Kopf                   | [AppHeader.svelte](../src/lib/components/AppHeader.svelte): «Trainer-Bereich» als kompakte Pille neben der Begrüssung statt eigener Zeile                                                                                                                                               | Kopf 3.5 rem → 3 rem Überlappung, Link bleibt ohne Scrollen erreichbar (navigation.spec.js, auch 320 px)          | –                                                                                                      |
| P085-03 | Projektfeedback (Play-Symbol, Gelb/Braun) | Hervorgehobene Karte in der Wochenliste | [Kristall.svelte](../src/lib/components/Kristall.svelte) (dekorativ, `aria-hidden`) statt Dreieck; Karte Nachtblau mit Kante #48D9FF; separater Pfeil rechts; Fokusrahmen weiss, vom Hervorheben unterscheidbar. Gelb nur noch für echte Warnungen, Gold nur für Abzeichen              | gelbe Karte mit Play-Dreieck → blaue Karte mit Kristall ([Bild](screenshots/paket-08-5/nachher-wochenliste.webp)) | Gestaltungshypothese: Ob Spieler den Kristall verstehen, zeigt erst der Folgetest (Frage 6 nach K1–K4) |
| P085-04 | Codex B2, Entscheid E2                    | Wochenserie                             | [belohnung.js](../src/lib/belohnung.js): Bei Plänen mit Kennzeichen `freiwillig` zählt die Woche, wenn **alle Pflichteinheiten** erledigt oder ersetzt sind. Schalter `SERIENREGEL_VORSCHLAG`. Alte Wochen ohne Kennzeichen: bisherige Regel (min. 2). Texte in Level-Karte und Verlauf | Pflicht erledigt + freiwillig offen: Serie **zählt nicht** → **zählt**                                            | **Vorschlag**, Bestätigung durch den Trainer offen. Saisonpunkte unverändert                           |
| P085-05 | Entscheid E1                              | Testumgebung                            | Lokale MongoDB statt Atlas-Testdatenbank; Schutz `FCWB_NUR_LOKAL` in [playwright.config.js](../playwright.config.js)                                                                                                                                                                    | `fcwbDB_test` lag auf demselben Atlas-Cluster wie die Live-Datenbank → getrennte lokale Instanz                   | Die CI nutzt weiterhin ihren eigenen MongoDB-Container (unverändert)                                   |
| P085-06 | Sichtprüfung Claude (Einheit bei 360 px)  | Seitentitel                             | [AppHeader.svelte](../src/lib/components/AppHeader.svelte): Silbentrennung (`hyphens: auto`, Sprache `de-CH`) statt Umbruch mitten im Wort; Grösse passt sich schmalen Handys an                                                                                                        | «RICHTUNGSWE / CHSEL» → Trennung an Silbengrenze                                                                  | Trennstellen bestimmt der Browser                                                                      |
| P085-07 | Sichtprüfung Claude (Einheit bei 360 px)  | Knöpfe nach dem Antippen                | [app.css](../src/app.css), [EinheitKarte.svelte](../src/lib/components/EinheitKarte.svelte): Hover-Effekte nur auf Geräten mit Maus (`@media (hover: hover)`)                                                                                                                           | «Als erledigt markieren» wirkte nach dem Antippen dunkel wie deaktiviert → bleibt blau                            | –                                                                                                      |
| P085-08 | Sichtprüfung Claude (Start bei 360 px)    | Terminzeile                             | «Termin ändern» bricht nicht mehr um                                                                                                                                                                                                                                                    | zweizeilig → einzeilig                                                                                            | –                                                                                                      |
| P085-09 | Paket 08.5, 04-README-und-KI              | Folgetest K1                            | [aufgabenblatt-anpfiff.md](aufgabenblatt-anpfiff.md): K1 neu «Finde deine nächste Einheit und lege in der App fest, an welchem Tag du sie machen möchtest.»; Symbolfrage erst nach K1–K4                                                                                                | Aufgabe verlangte Speichern nicht ausdrücklich → eindeutig                                                        | Version vor Testbeginn fixieren                                                                        |

| P085-10 | Zusatztest B1a (Claude, 200 % Text bei 360 px) | Ganze Startseite mit grosser Schrift | Fünf Zeilen ohne Umbruch: Aktionen ([NaechsteAufgabe.svelte](../src/lib/components/NaechsteAufgabe.svelte), jetzt flexibel statt festem Raster), Terminzeile, Kopf der Einheitskarte ([EinheitKarte.svelte](../src/lib/components/EinheitKarte.svelte)), Quiz/Rückblick ([Wochenabschluss.svelte](../src/lib/components/Wochenabschluss.svelte)), Level-Karte ([LevelKarte.svelte](../src/lib/components/LevelKarte.svelte)); Silbentrennung für alle Titel ([app.css](../src/app.css)) | Seite 605 px breit (seitliches Scrollen, Navigation mitgezogen) → 360 px; bei normaler Schrift unverändert (Aktionen y 267, 170 × 69 und 116 × 69 px) | Bestand seit Paket 08, durch den neuen Test gefunden |
| P085-11 | Zusatztest B1a (Claude, Tastatur, Chromium) | Tab durch die Startseite | [app.css](../src/app.css): `scroll-padding-bottom` in Höhe der Navigation, damit der Browser das fokussierte Element über die feste Leiste scrollt | Tab-Stopp 9 (Link zur Kabine) lag teilweise unter der Navigation → frei | WebKit überspringt Links mit Tab (Systemeinstellung), dort nicht automatisch geprüft |

Issue-Nummern: offen (GitHub-CLI nicht angemeldet, Commits tragen «issue pending»).

**Nicht umgesetzt (Entscheid E3):** keine Spielerfigur neben dem Wochenkopf. Der Kopf der Karte lässt links Platz (dort
steht jetzt der Kristall), eine freigegebene Figur kann später dort erscheinen.

## 3. Testläufe

Alle Läufe am 20.12.2026 auf dem PC des Projektinhabers durch Claude Code. Logs in
[tests-paket-08-5/](tests-paket-08-5/).

| Nr. | Befehl / Inhalt                                                                                   | Stand                      | Ziel-DB              | Browser                      | Bestanden             | Übersprungen           | Fehlgeschlagen | Exit | Log                                                                                       |
| --- | ------------------------------------------------------------------------------------------------- | -------------------------- | -------------------- | ---------------------------- | --------------------- | ---------------------- | -------------- | ---- | ----------------------------------------------------------------------------------------- |
| V1  | `playwright test startansicht` (Vorlage 03a), vorher                                              | `ab0d22b` ohne Änderung    | Atlas, `fcwbDB_test` | WebKit + Chromium, 6 Grössen | 8                     | 0                      | 4              | 1    | [startansicht-vorher-atlas-test.log](tests-paket-08-5/startansicht-vorher-atlas-test.log) |
| V2  | dito, nach Umstellung auf lokale DB (E1)                                                          | `ab0d22b` ohne Änderung    | lokal, `fcwbDB_test` | WebKit + Chromium, 6 Grössen | 8                     | 0                      | 4              | 1    | [startansicht-vorher-lokal.log](tests-paket-08-5/startansicht-vorher-lokal.log)           |
| V3  | B2 auf altem Stand: Serientest gegen `belohnung.js` aus `ab0d22b`                                 | `ab0d22b` (Datei temporär) | –                    | Node (Vitest)                | 0                     | 0                      | 1              | 1    | [serienregel-vorher.log](tests-paket-08-5/serienregel-vorher.log)                         |
| N1  | `npm run lint`                                                                                    | Basis + Diff               | –                    | –                            | sauber                | –                      | –              | 0    | [lint.log](tests-paket-08-5/lint.log)                                                     |
| N2  | `npm run check` (svelte-check)                                                                    | Basis + Diff               | –                    | –                            | 0 Fehler, 0 Warnungen | –                      | –              | 0    | [check.log](tests-paket-08-5/check.log)                                                   |
| N3  | `npm test` (Vitest)                                                                               | Basis + Diff               | –                    | Node                         | 207 (17 Dateien)      | 0                      | 0              | 0    | [unit.log](tests-paket-08-5/unit.log)                                                     |
| N4  | `npm run build`                                                                                   | Basis + Diff               | –                    | –                            | ok                    | –                      | –              | 0    | [build.log](tests-paket-08-5/build.log)                                                   |
| N5  | betroffene E2E: startansicht, naechste-aufgabe, belohnung, navigation, design                     | Basis + Diff               | lokal                | WebKit + Chromium            | 56                    | 0                      | 0              | 0    | Konsole (vor N8 neu gelaufen)                                                             |
| N6  | Screenshots «nachher» (`SCREENSHOTS=1`)                                                           | Basis + Diff               | lokal                | WebKit                       | 1                     | 0                      | 0              | 0    | [Bilder](screenshots/paket-08-5/)                                                         |
| N7  | Kontrast aus den Farbwerten                                                                       | Basis + Diff               | –                    | Node                         | alle ≥ 4.5:1          | –                      | –              | 0    | [kontrast.log](tests-paket-08-5/kontrast.log)                                             |
| N8  | `npx playwright test`, erster voller Lauf (vor P085-10/11 und dem Aufleuchten des Kristalls)      | Zwischenstand              | lokal                | WebKit + Chromium            | 166                   | 10                     | 0              | 0    | Konsole; Log durch N11 überschrieben (Zusatztest N9 noch nicht enthalten)                 |
| N9  | B1a und B3, erster Lauf ([startansicht-zusatz.spec.js](../tests/e2e/startansicht-zusatz.spec.js)) | Zwischenstand              | lokal                | WebKit + Chromium            | 4                     | 1                      | 3              | 1    | [zusatz-erstlauf.log](tests-paket-08-5/zusatz-erstlauf.log) → Befunde P085-10/11          |
| N10 | B1a, B3 und `startansicht` (03a) nach P085-10/11, frischer Build                                  | Basis + Diff               | lokal                | WebKit + Chromium, 6 Grössen | 19                    | 1 (Tastatur in WebKit) | 0              | 0    | [zusatz-nachher.log](tests-paket-08-5/zusatz-nachher.log)                                 |
| N11 | Endstand: check, unit, build (N2–N4) und voller E2E-Lauf 1                                        | Endstand                   | lokal                | WebKit + Chromium            | 172                   | 11                     | 1              | 1    | [e2e-voll-lauf1-timeout.log](tests-paket-08-5/e2e-voll-lauf1-timeout.log)                 |
| N12 | `wochenabschluss.spec.js --repeat-each=3` (Prüfung des Fehlers aus N11)                           | Endstand                   | lokal                | WebKit + Chromium            | 42                    | 0                      | 0              | 0    | [wochenabschluss-wiederholung.log](tests-paket-08-5/wochenabschluss-wiederholung.log)     |
| N13 | `npm run lint` (N1) und voller E2E-Lauf 2                                                         | Endstand                   | lokal                | WebKit + Chromium            | 173                   | 11                     | 0              | 0    | [e2e-voll.log](tests-paket-08-5/e2e-voll.log)                                             |

**Fehler in N11:** Ein Test («skipping a unit is neutral …», iPhone) brach mit «Test timeout of 30000ms exceeded» beim
Klick auf die erste Einheit ab. Die gemessene Dauer war aber 21,0 Minuten, und das Protokoll zeigt keinen Klickversuch:
Der Prozess stand still (vermutlich Ruhezustand des PCs; nicht belegt). In N12 bestand derselbe Test sechsmal, die
ganze Datei 42 von 42, und im vollständigen Lauf N13 gab es keinen Fehler. Kein App-Fehler nachgewiesen; das Protokoll
bleibt als Beleg erhalten. In N11 schlug zudem `lint` fehl, weil die übernommene Codex-Datei `zusatz.test.js` nicht im
Projektstil formatiert war. Sie liegt jetzt unverändert als `zusatz.test.js.txt` bei den Belegen.

**Übersprungen (11):** 10 Screenshot-Skripte (laufen nur mit `SCREENSHOTS=1`) und der Tastaturtest in WebKit (WebKit
überspringt Links mit Tab, Systemeinstellung).

**Unit-Tests 191 → 207:** neu [serienregel.test.js](../src/lib/serienregel.test.js) (B2: Pflicht erledigt/ersetzt,
freiwillig offen/ausgelassen, Reihenfolge, nur freiwillig, laufende Woche, Pause, Spielwoche ohne Pflicht, Verlauf,
Rückgängig, Altplan ohne Kennzeichen, Schalter aus, Saisonpunkte unverändert) und
[punkte-grenzen.test.js](../src/lib/punkte-grenzen.test.js) (64 Kombinationen aus Status, Quiz und Rückblick sowie alle
481 Rangwerte 0–480 als Schleifen in zwei Tests, wie im Codex-Zusatztest).

**Angepasste E2E-Tests (keine gelockerte Assertion):** In
[naechste-aufgabe.spec.js](../tests/e2e/naechste-aufgabe.spec.js) öffnen die Tests vor der Terminwahl «Termin ändern»,
weil die Auswahl jetzt eingeklappt ist (gewollte Änderung P085-01). Die Kopfzeile wird als «Woche 5 · Flügel» und
«15 Min. · Zuhause» geprüft statt als «Diese Woche · Flügel · 15 Min. Zuhause». Neu: Nach dem Neuladen steht
«Termin: Freitag» sichtbar, und K1 an einem Teamtrainingstag (Donnerstag) speichert mit Warnung.

## 4. Abnahmematrix (03-Tests) · technisches Ergebnis

| ID  | Prüfung                                              | Ergebnis Claude Code                                                                                                                                                                                                                                                                                                                                                                                                       | Nachweis                                                                                                                       |
| --- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| B1  | Erste Ansicht ohne Scrollen, 6 Grössen               | 12 von 12 bestanden (vorher 8 von 12): beide Aktionen ganz sichtbar, ≥ 44 px hoch, mit Abstand über der Navigation, Mittelpunkt trifft den Link; Desktop mit Navigation oben                                                                                                                                                                                                                                               | N10, [Vorher](screenshots/paket-08-5/vorher-start-360x640.webp) / [Nachher](screenshots/paket-08-5/nachher-start-360x640.webp) |
| B1a | 320 × 568, 200 % Text, Tastatur, reduzierte Bewegung | Nach P085-10/11 bestanden: 320 × 568 ohne seitliches Scrollen, beide Aktionen per Scrollen ganz sichtbar; 200 % Text ohne seitliches Scrollen; 12 Tab-Stopps nie unter der Navigation (Chromium). Reduzierte Bewegung: einmaliges Aufleuchten des Kristalls und Pfeil-Bewegung nur bei `prefers-reduced-motion: no-preference` (Code geprüft, keine Endlosschleife); Screenshots mit `reduce` erstellt                     | N9                                                                                                                             |
| B2  | Serienregel                                          | Unit-Tests bestanden (N3); auf altem Stand reproduziert (V3). Im Browser (lokal, 360 px): Testspieler mit altem Plan zeigt weiter «mind. 2 Einheiten»; nach Zuweisung «Saison 12 Wochen: Gemischt» an Verteidiger Test erscheinen «Serie: neue Serie startet mit deiner Pflichteinheit» und der neue Erklärtext. In den Beispieldaten hat kein Spieler einen Saisonplan: Die Regel wird erst nach einer Zuweisung sichtbar | serienregel.test.js                                                                                                            |
| B3  | Überfällige Aufgabe                                  | Bestanden: «Nachholen · Montag», Kristall, keine Wiedergabe-Schaltfläche, Klick öffnet die Details; vergangener Tag nicht wählbar, heute vorausgewählt, Speichern geht (naechste-aufgabe.spec.js)                                                                                                                                                                                                                          | N8, N9                                                                                                                         |
| K1  | Termin wählen, speichern, neu laden                  | Freitag gespeichert, nach Neuladen «Termin: Freitag»; Donnerstag (Teamtraining) gespeichert mit Warnung; Sonntag-Fall: vergangene Tage nicht angeboten, heute vorausgewählt                                                                                                                                                                                                                                                | naechste-aufgabe.spec.js                                                                                                       |
| K2  | Privates Turnier 35 Min.                             | genau einmal «Ersetzt · Privates Turnier · 35 Min.» nach Neuladen                                                                                                                                                                                                                                                                                                                                                          | naechste-aufgabe.spec.js                                                                                                       |
| K3  | Rückgängig / später korrigieren                      | Original wieder offen, Ersatztext weg                                                                                                                                                                                                                                                                                                                                                                                      | naechste-aufgabe.spec.js, ersatz.spec.js                                                                                       |
| K4  | Punkte bis zum nächsten Trikot bei 100               | «Noch 40 Punkte bis Rang B»; bei 480 kein negativer Rest (`naechsterRang(480) = null`)                                                                                                                                                                                                                                                                                                                                     | punkte-grenzen.test.js, [Bild](screenshots/paket-08-5/nachher-wochenliste.webp)                                                |
| B4  | Punktegrenzen                                        | 64 Kombinationen und 481 Rangwerte bestanden                                                                                                                                                                                                                                                                                                                                                                               | punkte-grenzen.test.js                                                                                                         |
| B5  | Trainer: Entwurf, Freigabe                           | bestehende Tests im vollen Lauf                                                                                                                                                                                                                                                                                                                                                                                            | teamwoche.spec.js (N8)                                                                                                         |
| B6  | Clips nur bei Datei + Freigabe                       | bestehende Tests im vollen Lauf                                                                                                                                                                                                                                                                                                                                                                                            | uebungen.spec.js (N8)                                                                                                          |
| B7  | Smoke, leere Woche, 404                              | bestehende Tests im vollen Lauf                                                                                                                                                                                                                                                                                                                                                                                            | navigation.spec.js, design.spec.js (N8)                                                                                        |

**Menschlicher Folgetest K1–K4:** nicht erhoben (offen). Automatisiertes Bedienen belegt nicht, dass Spieler die Wege
selbst finden.

## 5. Analyse der Hintergrund-Befehle (Paket 08)

Der Projektinhaber meldete 22 fehlgeschlagene Hintergrund-Befehle. Vorhanden sind 21 Protokolle; das 22. fehlt und
lässt sich nicht zuordnen. Ergebnis der Durchsicht:

- **8** Server oder Abfragen, die absichtlich beendet wurden (kein Fehler der App).
- **1** QR/PDF-Auftrag lief erfolgreich, aber ohne Abschlusszeile; **1** Protokoll ist leer.
- **Mehrere** mit Exit 0.
- **Exit 1 durch eigene Testfehler**, alle später behoben: Teamwoche/Training mit 3 Fehlern (19.12.), eine
  Quiz-Überschrift, 5 Fehler nach Paket 08 (behoben in `329c34e`).
- **1 Umgebungsfehler:** `MongoNetworkError` zum Atlas-Cluster. Er zeigt, dass `fcwbDB_test` auf demselben Cluster lag
  wie die Live-Datenbank. Deshalb jetzt die lokale MongoDB (E1, P085-05).

## 6. 150 oder 152 bestandene E2E-Tests?

Beide Zahlen stimmen, sie gehören zu verschiedenen Ständen:

- **150 / 8 / 0** auf `329c34e` (Abschluss Paket 08, im KI-Logbuch eingetragen).
- **152 / 8 / 0** auf `ab0d22b` (danach: vergangener Tag, heute vorausgewählt, plus ein neuer E2E-Test in zwei
  Browsern = +2). Diese Zahl steht im Claude-Bericht und im Codex-Protokoll `e2e.log` (152 ok-Zeilen, endet bei Fall
  160 ohne Abschlusszeile; daraus ist kein Exitcode ableitbar).
- Der Vorher-Test `startansicht` (V1/V2) ist **nicht** Teil der 152.

## 7. Grenzen

- Keine echten Geräte, keine Netlify-Vorschau, kein Screenreader. axe-Prüfungen decken nur ausgewählte WCAG-Regeln ab.
- Kontrast aus Farbwerten berechnet (Verläufe an beiden Enden), nicht aus gerenderten Pixeln.
- Die Serienregel ist ein Vorschlag (E2): Der Trainer muss sie bestätigen.
- Kein Penetrationstest; die App bleibt ein Demo ohne Login, nur mit Beispieldaten.

## 8. Paket 09 · Stand je Modul (nur Übersicht, nichts davon in 08.5 umgesetzt)

Grundlage: Liste in `01-Umsetzung` von Paket 08.5; `Referenz-09` nur als Hintergrund gelesen. Keine dieser Funktionen
gehört in die Messung K1–K4.

| Modul                                        | Stand                  | Heute in der App                                            |
| -------------------------------------------- | ---------------------- | ----------------------------------------------------------- |
| Story                                        | offen                  | –                                                           |
| Freiwilliger Test und Titel                  | teilweise              | Freiwillige Spielerkarte (4.1.11), kein Test und kein Titel |
| Entwicklung bis 99                           | offen                  | –                                                           |
| Missionen                                    | offen                  | Wochenquiz und Rückblick sind etwas anderes (4.1.8)         |
| Duelle                                       | entscheidungsbedürftig | bewusst nicht übernommen (4.1.13)                           |
| Fitnesschecks                                | offen                  | –                                                           |
| Taktik                                       | teilweise              | Team-Seite mit 4-3-3 und Rollenhinweis als Entwurf (4.1.13) |
| Trainingsanmeldung mit Verspätung und Absage | entscheidungsbedürftig | – (keine verbindliche Anmeldung parallel zu SpielerPlus)    |
| Spielanalyse                                 | offen                  | –                                                           |
| Trophäen                                     | teilweise              | Abzeichen (4.1.1), Ränge und Trikots (4.1.5, 4.1.8)         |
| Spielerwahl, doppelte Stimme Haupttrainer    | entscheidungsbedürftig | –                                                           |
| Shop, Vereinsabo                             | zurückgestellt         | –                                                           |

## 9. Commit

Auf `feat/paket-08-5` (Basis `ab0d22b`). Gepusht nach ausdrücklicher Freigabe vom 20.12.2026; PR #50 gegen
`feat/anpfiff-vorschau` und PR #51 gegen `main` (für die Netlify-Vorschau). Nichts gemergt, kein
Produktiv-Deployment.

| Commit    | Inhalt                                                                                                   |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `cfe1d05` | Regressionstest erste Ansicht, Schutz `FCWB_NUR_LOKAL`                                                   |
| `9a042a5` | Serienregel als Vorschlag mit Unit-Tests                                                                 |
| `8ac85c2` | Startkarte, Kopf, Kristall, Farben, grosse Schrift und Tastatur, angepasste E2E-Tests                    |
| `25ae844` | Doku: Testbericht, Codex-Belege, KI-Logbuch, README 3.5/4.1.14, Aufgabenblatt K1                         |
| `4c4fd52` | bereinigte Testprotokolle als Belege                                                                     |
| `18362be` | Korrektur nach rotem GitHub-Lauf: Umbruch langer Wörter bei 200 % Text, Test prüft abgeschnittene Karten |

Der Code-Stand der lokalen Läufe N10–N13 entspricht `8ac85c2`; danach wurden nur Dokumente geändert.

**Roter GitHub-Lauf und Korrektur (nach dem Push):** Der erste CI-Lauf auf `50d02ad` schlug fehl: 171 bestanden,
11 übersprungen, 2 fehlgeschlagen (`B1a: 200 % text`, iphone und desktop). Auf dem Linux-Runner war die Seite bei
200 % Text 371 statt höchstens 360 px breit; lokal unter Windows war sie 360 px breit, wegen anderer Systemschrift.
Der lokale grüne Lauf N13 hatte diese Abweichung also nicht gezeigt. `18362be` (nicht in dieser Claude-Code-Sitzung
entstanden, sondern von dir gepusht) lässt lange Wörter umbrechen (`overflow-wrap: anywhere`), entfernt `nowrap` bei «Termin ändern» und
beim Status-Badge und ergänzt im Test eine Prüfung auf abgeschnittene Einheiten-Karten. Danach waren alle drei
CI-Läufe grün. Dieser Stand wurde von Claude Code **nicht lokal** wiederholt, nur die CI-Ergebnisse und eine
Sichtprüfung der Vorschau (375 × 667, Torwart Test: Kristall sichtbar, kein Play-Symbol, beide Aktionen über der
Navigation, keine seitliche Überbreite) liegen vor.

**Vorschau:** https://deploy-preview-51--fcwb-rueckrunde.netlify.app (PR #51). Die Datenbank der Vorschau ist laut
`netlify.toml` `fcwbDB_preview`; das wurde nicht in der laufenden Vorschau nachgemessen. Eine menschliche
Sichtprüfung durch dich am Handy ergab «funktioniert, einigermassen logisch»; sie ist kein K1–K4-Ergebnis.
