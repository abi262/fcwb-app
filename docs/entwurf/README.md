# Entwurf «Laser-Cyan» (Phase 2, 25.12.2026)

Statische HTML-Entwürfe auf Basis von ARDOR XI (`eba3f36`). Kein Code in `src/`, die App lädt diese Dateien nicht.
**Mit niemandem getestet.** Entwurf der KI, meine Freigabe steht aus.

| Datei                                                      | Zeigt                                                 | Screenshot (360 × 740)                                                                               |
| ---------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [01-heute.html](01-heute.html)                             | Heute mit Einheiten und Plan                          | [Bild](screenshots/01-heute.png) · [ganz](screenshots/01-heute-ganz.png)                             |
| [01b-heute-nach-eintrag.html](01b-heute-nach-eintrag.html) | Meldung oben, echte Aktivität in der Liste            | [Bild](screenshots/01b-heute-nach-eintrag.png) · [ganz](screenshots/01b-heute-nach-eintrag-ganz.png) |
| [02-einheit.html](02-einheit.html)                         | Einheit mit drei gleich grossen Aktionen              | [Bild](screenshots/02-einheit.png) · [ganz](screenshots/02-einheit-ganz.png)                         |
| [02b-einheit-mit-badge.html](02b-einheit-mit-badge.html)   | Dieselbe Seite, falls das Netlify-Badge sichtbar ist  | [Bild](screenshots/02b-einheit-mit-badge.png) · [ganz](screenshots/02b-einheit-mit-badge-ganz.png)   |
| [03-meldungen.html](03-meldungen.html)                     | Ein Muster für alle Meldungen                         | [Bild](screenshots/03-meldungen.png) · [ganz](screenshots/03-meldungen-ganz.png)                     |
| [04-training.html](04-training.html)                       | Training mit den bestehenden Bereichen                | [Bild](screenshots/04-training.png) · [ganz](screenshots/04-training-ganz.png)                       |
| [05-team.html](05-team.html)                               | Teamziel, Rangliste mit Teilnahme aus (Standard)      | [Bild](screenshots/05-team.png) · [ganz](screenshots/05-team-ganz.png)                               |
| [05b-team-mitmachen.html](05b-team-mitmachen.html)         | Rangliste nach dem Einschalten                        | [Bild](screenshots/05b-team-mitmachen.png) · [ganz](screenshots/05b-team-mitmachen-ganz.png)         |
| [06-profil.html](06-profil.html)                           | Spielerkarte, Radar, Spielertyp, Level, Einstellungen | [Bild](screenshots/06-profil.png) · [ganz](screenshots/06-profil-ganz.png)                           |
| [07-saisonreise.html](07-saisonreise.html)                 | Weg zum Rückrundenstart                               | [Bild](screenshots/07-saisonreise.png) · [ganz](screenshots/07-saisonreise-ganz.png)                 |

## Entscheide

Alle entschieden am 25.12.2026 durch mich.

| Thema          | Entscheid                                                                                    | Im Entwurf                   |
| -------------- | -------------------------------------------------------------------------------------------- | ---------------------------- |
| Rangliste (K7) | zählt geschaffte Einheiten, nicht XP; Teilnahme standardmässig aus                           | 05 und 05b                   |
| Reiter (K9)    | Heute, Training, Team, Profil wie im Folgetest; neu sind nur Layout und Stil                 | alle Seiten                  |
| Bonus          | bestehende Regel bleibt: volle XP, höchstens zwei pro Woche; keine 50-%-Regel                | 04                           |
| Spielertyp     | nur die bestehenden Typen aus ARDOR XI                                                       | 06, Beispiel «Himmelsläufer» |
| Rangnamen      | Junior, Talent, Stammspieler, Leistungsträger, Teamstütze, Vereinslegende; Schwellen bleiben | 06                           |
| Teamziel       | bleibt ein Satz des Trainers, keine Zahl                                                     | 05                           |
| Netlify-Badge  | keine Annahme, ich prüfe es selbst online                                                    | Abschnitt 2, offen           |

## 1. Pflicht zuerst: Statusmeldungen sichtbar machen (E1 #4, #8)

Gemessen am 25.12.2026 mit Playwright (Chromium, 360 × 740, lokale Testdaten, Scrollposition 0). Die Reiterleiste
beginnt bei 683 px; alles darunter ist beim Laden nicht sichtbar. Stichprobe, nicht jede Meldung der App.

| Seite und Meldung                   | Oberkante | Unter dem sichtbaren Bereich |
| ----------------------------------- | --------: | ---------------------------: |
| Heute: andere Aktivität eingetragen |   2365 px |                  **1682 px** |
| Heute: erledigt                     |   2296 px |                  **1613 px** |
| Heute: Zusatzmission abgehakt       |   2119 px |                  **1436 px** |
| Heute: wieder offen, Rückgängig     |   2110 px |                  **1427 px** |
| Heute: ausgelassen                  |   2098 px |                  **1415 px** |
| Heute: Termin verschoben            |    955 px |                   **272 px** |
| Einheit: Feedback gespeichert       |    938 px |                   **255 px** |

Sichtbar (Oberkante): Profil 76, Einstellungen 124, Kabine 134, Training 152, Quiz und Ziele 200, Sichtbarkeit 206,
Rückblick 234, Trainer-Übersicht 236, Teamwochen 264, Helfereinsätze 298, Verlauf 488 bis 511 px. Nicht gemessen: Spielerkarte,
Team, Fehlermeldungen und die übrigen Trainerseiten.

**Lösung:** Die Meldung ist auf jeder Seite das erste Element, bleibt beim Scrollen oben stehen und verschwindet nicht
von selbst. Im Entwurf nachgemessen: Oberkante 0 px, nach 500 px Scrollen weiterhin 0 px.

## 2. Unterer Rand: Reiter, Aktionsleiste und Netlify-Badge (offene Fragen 29 und 36)

- Reihenfolge von unten: Badge (falls sichtbar, 64 px), Reiter (60 px), Aktionsleiste. Nichts überlappt.
- Ohne Badge beginnt der untere Stapel bei 583 px, mit Badge bei 519 px. So viel Höhe bleibt für den Inhalt.
- **Offen, ob Besuchende das Badge sehen:** README 3.4.1 und `src/app.css` widersprechen sich. Ich prüfe es selbst online.
  Bis dahin zeigt der Entwurf beide Fälle (02 und 02b) und setzt keinen voraus.

## 3. Gestaltung

- **Leitidee:** HUD-Rahmen als Spielfeldlinien. Die Eckfahnen-Viertelkreise markieren genau eine Karte pro Seite, der
  Mittelkreis trägt das Radar. Der Rest bleibt ruhig.
- **Schrift:** Titel in einer DIN-Schrift vom Gerät (iOS «DIN Condensed», Windows «Bahnschrift», sonst Roboto Condensed),
  Text in der Systemschrift. Keine neue Abhängigkeit. Auf einem iPhone nicht geprüft.
- **Eigenständig:** keine Marken, Bilder, Figuren oder Namen aus Life Reset oder Blue Lock.
- **Level:** Die sechs neuen Namen ersetzen die heutigen Levelnamen. XP-Schwellen unverändert (0, 100, 250, 450, 700, 1000;
  `src/lib/belohnung.js:11`). Im Entwurf heissen sie «Level», weil «Rang» in der App schon die Trikotstufen E bis SSS meint.
- **Radar:** die sechs Werte aus ARDOR XI statt Technik, Taktik und Mentalität aus dem Moodboard. Werte im Entwurf erfunden.
- **Weg:** Ziel ist der Rückrundenstart am 3.4.2027 gegen FC Eschlikon 1 (Spielplan in der App).

## 4. Kontrast nach WCAG 2.x AA

Berechnet nach der WCAG-Formel. Text braucht 4.5:1, Bedienelemente und Icons 3:1.

| Vordergrund               | auf `--bg` #02273A | auf `--surface` #003B4B | Ergebnis                                         |
| ------------------------- | -----------------: | ----------------------: | ------------------------------------------------ |
| `--text` #E6FCFF          |              14.57 |                   11.42 | gut                                              |
| `--glow` #0BD4E4          |               8.53 |                    6.69 | gut, für Links und Status «Offen»                |
| `--accent` #14B7C5        |               6.36 |                    4.98 | gut                                              |
| `--border` #00606F        |           **2.14** |                **1.68** | **zu schwach** für Bedienelemente, nur Zierlinie |
| Ersatz `--linie` #3AA6B4  |               5.39 |                    4.22 | gut, Rand von Knöpfen und Feldern                |
| `--leise` #A9D3DB (neu)   |               9.62 |                    7.54 | gut, Nebentext                                   |
| Erledigt #8BE8AE (neu)    |              10.53 |                    8.25 | gut                                              |
| Ersetzt #CDBBFF (neu)     |               8.97 |                    7.03 | gut                                              |
| Ausgelassen #C5D6DB (neu) |              10.35 |                    8.11 | gut                                              |
| Fehler #FFA59B (neu)      |               8.20 |                    6.43 | gut                                              |

| Text auf Knopf `--accent` #14B7C5 | Kontrast | Ergebnis            |
| --------------------------------- | -------: | ------------------- |
| `--text` #E6FCFF                  | **2.29** | **nicht verwenden** |
| Weiss #FFFFFF                     | **2.44** | **nicht verwenden** |
| Ersatz `--bg` #02273A             |     6.36 | gut                 |

`--surface` auf `--bg` hat nur 1.28:1. Flächen trennt deshalb nie die Farbe allein.

Automatische Prüfung der zehn Entwürfe mit axe (WCAG A und AA): 0 Befunde. Kein seitliches Scrollen bei 360 und 320 px.
Nicht geprüft: 200 % Schrift, Screenreader, WebKit, echtes Handy.

## 5. Befunde

| Befund                                                  | Stand in ARDOR XI                       | Im Entwurf                                            |
| ------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------- |
| E1 #4/#8 Meldungen verdeckt                             | offen, siehe Abschnitt 1                | gelöst                                                |
| E1 #20 echte Aktivität in der Woche                     | gelöst                                  | Aktivität ist neu der Titel, «statt …» steht darunter |
| E1 #11, T2/S8 Andere Aktivität gleichwertig             | sichtbar, aber schwächer als «Erledigt» | gleiche Grösse und Farbe wie «Erledigt»               |
| E1 #10 XP-Abzug in der Meldung                          | nicht geprüft                           | gezeigt                                               |
| E1 #15 Feedback nach «Erledigt»                         | Link in der verdeckten Meldung          | Link in der sichtbaren Meldung                        |
| E1 #21 nach anderer Aktivität kein «Wie war die Übung?» | offen, Link erscheint weiterhin         | gelöst                                                |
| F-B2 nächstes Trikot schwer zu finden                   | mittel, keine Massnahme geplant         | ein Satz auf «Heute»                                  |

**Weiterhin offen:** E1 #12 Grund beim Auslassen, #16 Match und Turnier zusammenlegen, #18 Dauer-Chips, #30/#32/#33
Trainer ersetzt direkt, F-B1 Einstieg, F-B4 Benachrichtigungen. Das Formular «Andere Aktivität» und der Trainer-Bereich sind nicht
neu entworfen.

## 6. Trikots in ARDOR XI

Namen aus `src/lib/kabine.js`, Schwellen (Saisonpunkte) aus `static/fcwb/manifest.json`. Verknüpft in `src/lib/kabine.js:94`
(Name) und `:98` (Schwelle).

| Rang | Name         | Zeile in `kabine.js` | ab Punkten | Zeile in `manifest.json` | Früherer Name (`manifest.json`) |
| ---- | ------------ | -------------------: | ---------: | -----------------------: | ------------------------------- |
| E    | Ursprung     |                   34 |          0 |                       80 | Heimblau                        |
| D    | Silberfunke  |                   41 |         40 |                       91 | Funkenflug                      |
| C    | Sturmfront   |                   48 |         80 |                      102 | Eiskristall                     |
| B    | Kristallherz |                   55 |        140 |                      112 | Sturmfront                      |
| A    | Königsblau   |                   62 |        200 |                      122 | Mondwächter                     |
| S    | Obsidian     |                   69 |        260 |                      132 | Azurdrache                      |
| SS   | Seraphim     |                   76 |        320 |                      142 | Sonnenfinsternis                |
| SSS  | Apotheosis   |                   83 |        380 |                      152 | Götterkrone                     |

Name und Punktzahl unter «Nächstes Trikot» stimmten schon im ersten Entwurf: 100 Punkte, noch 40 bis B «Kristallherz». Angepasst
ist nur der Wortlaut: «Rang B» statt «Trikot B» wie in der App, dazu die Schwelle von Rang C.

## 7. Ethik

Teamziel vor Rangliste. Teilnahme nur nach eigenem Einschalten. Neustart jeden Montag. Gleich viele Einheiten ergeben den gleichen
Platz. Sichtbar sind die ersten drei und der eigene Platz. Pause-Woche ohne Nachteil. Keine Schuld- oder Drohtexte.

## 8. Noch zu klären

1. **Lücke in der Bonusregel:** Die Grenze von zwei pro Woche gilt heute nur für «Training zusammenstellen»
   (`src/lib/generator.js:38`). «Frei trainiert» prüft sie nicht (`src/routes/training/+page.server.js:166`). So lassen oder auch
   dort begrenzen?
2. **Doppelter Name:** «Vereinslegende» heisst auch eine Sonderedition der Trikots (`src/lib/kabine.js:272`).
3. **Freiwillige Einheiten in der Rangliste:** Der Entwurf zählt nur den Wochenplan, damit niemand für einen Platz mehr trainiert
   als geplant. Annahme der KI, noch nicht bestätigt. Nachtrag 26.12.2026: mit dem Auftrag zu Paket 25 so festgelegt.
4. **Netlify-Badge:** meine Online-Prüfung.
