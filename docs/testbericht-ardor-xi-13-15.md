# Testbericht ARDOR XI · Profil, Erwachen, Kabine (Pakete 13–15, 21.12.2026)

> **Wer hat was geprüft?** Alle Tests unten hat **Claude Code** (KI) mit Beispieldaten ausgeführt. Es sind technische
> Prüfungen, **keine Usability-Ergebnisse**. Tests mit Menschen zu den Paketen 13–15 gibt es noch keine
> (Aufgabenblatt: [aufgabenblatt-ardor-xi-13-15.md](aufgabenblatt-ardor-xi-13-15.md)).

## 1. Rahmen

| Angabe          | Wert                                                                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Ausgangsstand   | `feat/ardor-xi` @ `1ebb6ba`                                                                                                                    |
| Geprüfter Stand | Branch `feat/ardor-xi-13-15` @ `5f15272`, lokal, nicht gepusht                                                                                 |
| Umgebung        | lokale MongoDB 7.0.14 auf `127.0.0.1:27027`, Datenbank `fcwbDB_test`, Schutz `FCWB_NUR_LOKAL=1`. Keine Live-Datenbank, keine produktiven Daten |
| Testdaten       | Beispieldaten, vor jedem E2E-Test neu gesetzt; Wochentag fest Mittwoch                                                                         |
| Browser         | Playwright: WebKit (iPhone 13) und Chromium (Desktop), Produktions-Build. Keine echten Geräte, keine Netlify-Vorschau                          |

## 2. Testarten

| Art                    | Was                                                                                                                                                                                                                              | Wo                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Unit / Whitebox        | Typen und Auswertung, Gleichstände, Haupt-/Nebentyp, Wiederholung, Entwicklung, Sichtbarkeit, Aussehen, Kabine (481 Punktestände × 8 Grenzen), Erwachen-Zustände, Build-Schutz, Trainer-Schnittstelle, Clips ohne lokalen Ordner | `src/lib/**/*.test.js`, `scripts/build-schutz.test.js`                        |
| Blackbox / E2E         | Erwachen von Anfang bis Mission, «Später» und Fortsetzen, Pakt mit/ohne Halten, Profil, Ziele, Sichtbarkeit, PNG, Kabine, Verbindungen                                                                                           | `erwachen`, `profil13`, `kabine`, `kabine15`, `ardor-verbindung` (`.spec.js`) |
| Sicherheit (defensiv)  | Gefälschte Formulare (400/409), private Felder per Formular, gesperrte Trikots, doppeltes Teilen, Rolle für Paket 16 (403)                                                                                                       | dito, `trainerAktionen.test.js`                                               |
| Datenschutz            | Ziele, Pakt, Rohantworten nie in Teamansicht, Kader, PNG-Seite, Trainer-Schnittstelle; keine Rohantworten in der DB                                                                                                              | `profil13`, `ardor-verbindung`, `erwachen`                                    |
| Zugänglichkeit         | axe WCAG 2 A/AA inkl. Kontrast auf allen neuen Seiten und allen Erwachen-Schritten, 200 % Text, Tastatur, reduzierte Bewegung                                                                                                    | `design.spec.js`, `ardor-design.spec.js`                                      |
| Breiten                | 320, 360, 375, 390, 412 px und 1280 px Desktop ohne seitliches Scrollen                                                                                                                                                          | `ardor-design.spec.js`                                                        |
| Ohne Bilder            | Alle lokalen Bilder blockiert: gezeichnete Figuren, keine kaputten Bilder                                                                                                                                                        | `ardor-design.spec.js`, `erwachen.spec.js`                                    |
| Smoke / Regression     | Ganze E2E-Suite, verglichen mit dem Basislauf                                                                                                                                                                                    | Abschnitt 3                                                                   |
| Performance            | Bundle-Grösse, keine lokalen Bilder in Build-Ausgaben                                                                                                                                                                            | Abschnitt 6                                                                   |
| UI/UX (Browserprüfung) | Sichtprüfung im Browser-Fenster neben den Entwürfen, Screenshots                                                                                                                                                                 | Abschnitt 7                                                                   |

## 3. Testläufe

| Lauf                                   | Stand         | Ergebnis                                                                                 | Beleg                                               |
| -------------------------------------- | ------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Basislauf vor den Änderungen           | `1ebb6ba`     | Unit 255 bestanden; E2E 207 bestanden, 11 übersprungen, 0 fehlgeschlagen (8.9 min)       | [e2e-basis.log](tests-ardor-xi-13-15/e2e-basis.log) |
| Erwachen-Specs                         | `bf0d161`     | 12 bestanden                                                                             | –                                                   |
| Profil-Specs und betroffene alte Specs | vor `55e4692` | 1. Lauf 33 bestanden, 5 fehlgeschlagen (Testfehler, siehe F6–F8); danach 12/12 und 38/38 | –                                                   |
| Kabine-Specs                           | vor `25e130f` | 1. Lauf 19 bestanden, 5 fehlgeschlagen (F9, F10); danach 24/24                           | –                                                   |
| Verbindungs-Specs                      | vor `21fae92` | 1. Lauf 7 bestanden, 3 fehlgeschlagen (Testfehler F11); danach 10/10                     | –                                                   |
| Voller Lauf (Regression)               | `21fae92`     | 250 bestanden, 11 übersprungen, 3 fehlgeschlagen (F12, F13)                              | –                                                   |
| Querschnitt und Design                 | vor `5f15272` | 32 bestanden, 2 fehlgeschlagen (F14); danach 40/40                                       | –                                                   |
| **Endlauf (voll)**                     | `5f15272`     | **265 bestanden, 11 übersprungen, 0 fehlgeschlagen (13.4 min)**                          | [e2e-final.log](tests-ardor-xi-13-15/e2e-final.log) |
| Unit-Endlauf                           | `5f15272`     | 343 bestanden in 32 Dateien                                                              | –                                                   |
| Lint / svelte-check                    | `5f15272`     | Prettier und ESLint sauber; 553 Dateien, 0 Fehler, 0 Warnungen                           | –                                                   |

**Übersprungen (11, wie im Basislauf):** 10 Screenshot-Specs laufen nur mit `SCREENSHOTS=1`; 1 Tastatur-Test ist in WebKit
übersprungen, weil Tab dort Links standardmässig auslässt (`startansicht-zusatz.spec.js`).

## 4. Abdeckung der verlangten Fälle

| Fall                                                             | Test                                                                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Alle 481 Saisonpunktwerte, 8 Ranggrenzen                         | `kabine15.test.js`, `punkte-grenzen.test.js`                                    |
| Trikotwechsel, gesperrt, Rückwechsel ohne Rangverlust            | `kabine.spec.js`, `kabine15.spec.js`                                            |
| Persönlichkeitstest, Gleichstände, Haupt-/Nebentyp               | `charaktere.test.js`, `erwachen.test.js`, `erwachen.spec.js`, Verteilungsskript |
| Überspringen und Fortsetzen                                      | `erwachen.spec.js`                                                              |
| Pakt mit und ohne Animation (halten, Tastatur, Klick, ohne Pakt) | `erwachen.spec.js`                                                              |
| Teamansicht und private Felder                                   | `profil13.spec.js`, `ardor-verbindung.spec.js`, `sichtbarkeit.test.js`          |
| PNG-Export ohne unerwünschte Daten                               | `profil13.spec.js`, `sichtbarkeit.test.js`                                      |
| Fehlende Bilddateien                                             | `ardor-design.spec.js`, `erwachen.spec.js`                                      |
| Reduzierte Bewegung                                              | `kabine15.spec.js`, `ardor-design.spec.js`                                      |
| 200 % Text, Tastatur                                             | `ardor-design.spec.js`, `erwachen.spec.js` (Enter halten)                       |
| 320/360/375/390/412 px und Desktop                               | `ardor-design.spec.js`, `design.spec.js`                                        |
| Saisonpunkte ändern sich nie durch Erwachen, Kabine, Teilen      | `erwachen.spec.js`, `kabine15.spec.js`                                          |

## 5. Gefundene Fehler und Korrekturen

| Nr. | Fehler                                                                   | Ursache                                                                                     | Korrektur                                                                            |
| --- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| F1  | Build-Schutz löschte die Route `trainer/videos` im Netlify-Ausgabeordner | Suche nach Ordnernamen `videos` in allen Ausgaben                                           | Nur oberste Ebene der statischen Ausgaben; Test ergänzt                              |
| F2  | Porträt zeigte die ganze Figur                                           | SVG `overflow: visible`                                                                     | `overflow: hidden`                                                                   |
| F3  | Leere Antwort galt als «Trifft zu»                                       | `Number('') = 0`                                                                            | strenge Prüfung per Regex; Unit-Test                                                 |
| F4  | Wiederholung ohne Antworten sprang zur Mission                           | Zustandslogik                                                                               | korrigiert; Unit-Test                                                                |
| F5  | Pakt in WebKit sofort besiegelt                                          | Test drückte Enter vor dem Laden von JavaScript (Knopf sendet dann als Klick, gewollt)      | Test wartet auf `networkidle`; offene Frage 51                                       |
| F6  | Spitzname in WebKit nicht gesendet                                       | Test füllte das Feld vor der Hydration                                                      | Test wartet auf `networkidle`                                                        |
| F7  | Ziel-Auswahl mehrdeutig                                                  | Label enthält die Optionstexte                                                              | Test wählt nach Feldname                                                             |
| F8  | Hinweistext nicht gefunden                                               | Zeilenumbruch im Quelltext, RegExp                                                          | Textsuche statt RegExp                                                               |
| F9  | Gesperrte Trikots als schwarze Quadrate                                  | Trikotbilder haben deckenden Hintergrund                                                    | Silhouette der gezeichneten Figur                                                    |
| F10 | Doppelte Bildrollen                                                      | inneres SVG ohne `aria-hidden`                                                              | `aria-hidden="true"` am SVG                                                          |
| F11 | Verbindungs-Tests: falscher Text, Navigation vor dem Speichern           | Testfehler                                                                                  | Test korrigiert                                                                      |
| F12 | `uebungen.spec.js`: Video angezeigt, Datei fehlt                         | Build-Schutz entfernt `static/videos`, die Asset-Liste des Builds nennt die Clips aber noch | Clips gelten in jedem Build als fehlend («Video folgt.»); Unit-Test; offene Frage 55 |
| F13 | `ardor-heute-training.spec.js` (Generator), nur iPhone                   | axe lief während der Weiterleitung (Zeitproblem, Code unverändert)                          | Kein Codefehler; danach in 2 Läufen bestanden. Bleibt beobachten                     |
| F14 | 200 % Text: Entwicklung, Ziele, Aura breiter als 360 px                  | Spalten in `rem`, Auswahlfelder ohne Breite                                                 | flexible Spalten, `width: 100%`                                                      |

## 6. Angepasste bestehende Tests (keine Abschwächung)

`kabine.spec.js` prüft dieselben Regeln wie vorher; geändert haben sich nur gewollte Texte und die Darstellung:

- Trikotnamen gemäss Paket 15 (Ursprung statt Heimblau, Sturmfront für C, Kristallherz für B, Apotheosis, Seraphim,
  Silberfunke); Ranggrenzen und Punkte unverändert.
- Angelegtes Trikot wird als Überschrift «C · Sturmfront» statt als Lore-Text geprüft; Bild-Locator `exact`, weil die
  Figur jetzt «Deine Figur im Trikot Sturmfront …» heisst.
- Bildtest: Statt 9 Fotos jetzt 3 Fotos (freigeschaltete Trikots) **plus** 5 Silhouetten mit Bedingung.
- Torwart: Der Beispieltorwart erhält im Test 4 erledigte Wochen (80 Punkte), damit E und D (schwarz) und C als Foto
  sichtbar sind; vorher waren gesperrte Trikots Fotos. Zusätzlich wird jetzt auch D geprüft.
- `design.spec.js` wurde nur erweitert (8 neue Seiten).

## 7. Performance und Bilder

- Client-Bundle (JS und CSS, unkomprimiert): 499 KB in 121 Dateien; grösste Datei 53.6 KB. Alle Figuren, Siegel und
  Silhouetten sind SVG im Code, keine zusätzlichen Bilddateien.
- Lokale Dateien (`lokal/`, `videos/`) in `build/`, `.svelte-kit/output/client` und `.netlify`: **0** nach dem Endlauf.
- Kein Lighthouse-Lauf für diese Pakete (nicht durchgeführt).

## 8. Screenshots

Nur Beispieldaten und gezeichnete Figuren, lokale Bilder blockiert, reduzierte Bewegung
(`scripts/screenshots-ardor-xi-13-15.js`):

- Vorher: [Profil 360](screenshots/ardor-xi/nachher/profil-360.webp), [Heute 360](screenshots/ardor-xi/nachher/heute-360.webp)
  (Stand `1ebb6ba`), [Kabine](screenshots/paket-08-5/nachher-kabine.webp) (Stand Paket 08.5, Kabine bis `1ebb6ba` gleich aufgebaut).
- Nachher: [`screenshots/ardor-xi-13-15/nachher/`](screenshots/ardor-xi-13-15/nachher/) (Heute, Profil in drei
  Ansichten, Entwicklung, Ziele, Sichtbarkeit, Bild, Erwachen, Kabine mit Aura und Sammlung, Trikot-Show, Kader;
  je 360 und 1280 px).

## 9. Nicht geprüft

Echte Geräte, Screenreader (VoiceOver, TalkBack), Netlify-Vorschau, Lastverhalten mit vielen Spielern, Lighthouse,
Verständlichkeit und Motivation (nur im Usability-Test prüfbar).
