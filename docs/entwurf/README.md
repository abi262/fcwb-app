# Entwurf «Laser-Cyan» (Phase 2, 25.12.2026)

Statische HTML-Entwürfe auf Basis von ARDOR XI (`eba3f36`). Kein Code in `src/`, die App lädt diese Dateien nicht.
**Mit niemandem getestet.** Entwurf der KI, meine Freigabe steht aus.

| Datei                                                      | Zeigt                                         | Screenshot (360 × 740)                                                                               |
| ---------------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [01-woche.html](01-woche.html)                             | Woche mit Quests und Plan                     | [Bild](screenshots/01-woche.png) · [ganz](screenshots/01-woche-ganz.png)                             |
| [01b-woche-nach-eintrag.html](01b-woche-nach-eintrag.html) | Meldung oben, echte Aktivität in der Liste    | [Bild](screenshots/01b-woche-nach-eintrag.png) · [ganz](screenshots/01b-woche-nach-eintrag-ganz.png) |
| [02-einheit.html](02-einheit.html)                         | Einheit mit drei gleich grossen Aktionen      | [Bild](screenshots/02-einheit.png)                                                                   |
| [02b-einheit-mit-badge.html](02b-einheit-mit-badge.html)   | Dieselbe Seite mit Netlify-Badge              | [Bild](screenshots/02b-einheit-mit-badge.png)                                                        |
| [03-meldungen.html](03-meldungen.html)                     | Ein Muster für alle Meldungen                 | [Bild](screenshots/03-meldungen.png) · [ganz](screenshots/03-meldungen-ganz.png)                     |
| [04-entdecken.html](04-entdecken.html)                     | Bonus-Training                                | [Bild](screenshots/04-entdecken.png) · [ganz](screenshots/04-entdecken-ganz.png)                     |
| [05-team.html](05-team.html)                               | Teamziel vor Rangliste                        | [Bild](screenshots/05-team.png) · [ganz](screenshots/05-team-ganz.png)                               |
| [06-ich.html](06-ich.html)                                 | Spielerkarte, Radar, Typ, Rang, Einstellungen | [Bild](screenshots/06-ich.png) · [ganz](screenshots/06-ich-ganz.png)                                 |
| [07-weg.html](07-weg.html)                                 | Rückrunden-Weg                                | [Bild](screenshots/07-weg.png) · [ganz](screenshots/07-weg-ganz.png)                                 |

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
- **Widerspruch in den Unterlagen:** README 3.4.1 sagt, alle Besuchenden sehen das Badge. `src/app.css` sagt, nur
  angemeldete Teammitglieder (Prüfung vom 20.12.2026). Ich habe es nicht online nachgeprüft. Der Entwurf zeigt beide Fälle.

## 3. Gestaltung

- **Leitidee:** HUD-Rahmen als Spielfeldlinien. Die Eckfahnen-Viertelkreise markieren genau eine Karte pro Seite, der
  Mittelkreis trägt das Radar. Der Rest bleibt ruhig.
- **Schrift:** Titel in einer DIN-Schrift vom Gerät (iOS «DIN Condensed», Windows «Bahnschrift», sonst Roboto Condensed),
  Text in der Systemschrift. Keine neue Abhängigkeit. Auf einem iPhone nicht geprüft.
- **Eigenständig:** keine Marken, Bilder, Figuren oder Namen aus Life Reset oder Blue Lock.
- **Ränge:** sechs Fussball-Ränge auf den bestehenden sechs XP-Stufen (0, 100, 250, 450, 700, 1000). Schwellen unverändert.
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

Automatische Prüfung der neun Entwürfe mit axe (WCAG A und AA): 0 Befunde. Kein seitliches Scrollen bei 360 und 320 px.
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
| F-B2 nächstes Trikot schwer zu finden                   | mittel, keine Massnahme geplant         | ein Satz auf «Woche»                                  |

**Weiterhin offen:** E1 #12 Grund beim Auslassen, #16 Match und Turnier zusammenlegen, #18 Dauer-Chips, #30/#32/#33
Trainer ersetzt direkt, F-B1 Einstieg, F-B4 Benachrichtigungen. Das Formular «Andere Aktivität» und der Trainer-Bereich sind nicht
neu entworfen.

## 6. Ethik

Teamziel vor Rangliste. Neustart jeden Montag. Kein letzter Platz sichtbar. Ausschalten ohne Verlust. Pause-Woche ohne
Nachteil. Höchstens zwei Bonus-Trainings. Keine Schuld- oder Drohtexte, keine ablaufenden Angebote.

## 7. Offene Entscheide

1. **Rangliste (K7):** Als Erweiterung am 24.12.2026 gewählt, laut Auftrag hier trotzdem «offen». Was zählt: Wochen-XP oder
   geschaffte Einheiten? Vorschlag KI: geschaffte Einheiten, weil XP längere Pläne bevorzugen. Der Entwurf zeigt XP.
   Ebenso: Teilnahme zuerst aus (freiwillig, wie bisher in ARDOR XI vorgesehen) oder zuerst ein? Vorschlag KI: zuerst aus.
2. **Reiter (K9):** Woche, Entdecken, Team, Ich oder weiterhin Heute, Training, Team, Profil? Der Folgetest lief mit den heutigen Namen.
3. **Bonus:** 50 % XP ist eine neue Regel. Heute gibt freies Training volle XP, höchstens zweimal pro Woche beim Generator.
4. **Spielertyp:** ARDOR XI hat schon zehn Typen aus dem «Erwachen» und einen Trainingsstil. Ersetzen «Der Antreiber» und
   «Der Fels» diese, oder kommen sie weg? Ein drittes System wäre verwirrend.
5. **Rangnamen:** «Ersatzspieler» kann kränken, «Captain» kann mit dem echten Captain verwechselt werden.
6. **Teamziel:** Eine gemeinsame Zahl ist neu, heute ist es ein Satz des Trainers. Die Werte im Entwurf sind erfunden.
