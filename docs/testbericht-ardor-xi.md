# Testbericht ARDOR XI · Heute, Training, Team (21.12.2026)

> **Wer hat was geprüft?** Alle Tests unten hat **Claude Code** (KI) mit Beispieldaten ausgeführt. Es sind technische
> Prüfungen, **keine Usability-Ergebnisse**. Tests mit Menschen zu ARDOR XI gibt es noch keine (Aufgabenblatt:
> [aufgabenblatt-ardor-xi.md](aufgabenblatt-ardor-xi.md)). Entscheide des Projektinhabers sind in den
> [Designentscheiden](designentscheide-ardor-xi.md) markiert.

## 1. Rahmen

| Angabe          | Wert                                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Ausgangsstand   | `feat/paket-08-5` @ `7618293`                                                                            |
| Geprüfter Stand | Branch `feat/ardor-xi`, lokal; Commits siehe Abschnitt 7                                                 |
| Umgebung        | lokale MongoDB auf `127.0.0.1`, Datenbank `fcwbDB_test`, Schutz `FCWB_NUR_LOKAL=1`. Keine Live-Datenbank |
| Testdaten       | Beispieldaten, vor jedem E2E-Test neu gesetzt; Profil «Testspieler», Wochentag fest Mittwoch             |
| Browser         | Playwright: WebKit (iPhone 13) und Chromium (Desktop). Keine echten Geräte, keine Netlify-Vorschau       |
| Trainer-Code    | nur für den Testserver (`e2e-trainer-code`), kein Geheimnis, nie in einer Vorschau                       |

## 2. Testarten

| Art            | Was                                                                                                                                     | Wo                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Unit           | reine Funktionen: OVR, Tageslage, Mission, Saisonreise, Generator, Teamlogik, Ranglisten, Rolle, Seed                                   | `src/lib/**/*.test.js`                                            |
| Whitebox       | Grenzfälle in den Unit-Tests: Ablauf und Fälschung des Tokens, Gleichstand, Mindeststimmen, nie «0 von 0»                               | dito                                                              |
| Blackbox       | Abläufe über die Oberfläche: Aufgebot → Antwort → Trainer sieht Grund, Generator vor dem Spiel, freies Training                         | `tests/e2e/team-spieltag.spec.js`, `ardor-heute-training.spec.js` |
| Sicherheit     | POST ohne Trainer-Sitzung (403), gefälschtes Cookie, nicht aufgebotener Spieler (403), manipulierte Minuten (400), offene Weiterleitung | `rolle.spec.js`, `rolle.test.js`, `team-spieltag.spec.js`         |
| Datenschutz    | Spieler sehen keine Gründe und keine Namensliste; Beispiel E ohne Zustimmung erscheint nicht                                            | `team-spieltag.spec.js`, `ranglisten-beispiel.test.js`            |
| Smoke          | alle Seiten laden, Navigation auf jeder Seite                                                                                           | `design.spec.js`                                                  |
| Regression     | ganze bisherige E2E-Suite, verglichen mit dem Basislauf                                                                                 | Abschnitt 3                                                       |
| Zugänglichkeit | axe (WCAG 2 A/AA) auf allen Seiten, 200 % Text, Tastatur, reduzierte Bewegung, 320–412 px                                               | `design.spec.js`, `startansicht*.spec.js`                         |

## 3. Testläufe

| Lauf                               | Stand     | Ergebnis                                                        | Beleg                                             |
| ---------------------------------- | --------- | --------------------------------------------------------------- | ------------------------------------------------- |
| E2E-Basislauf vor den Änderungen   | `7618293` | 173 bestanden, 11 übersprungen, 0 fehlgeschlagen (18.4 min)     | [e2e-basis.log](tests-ardor-xi/e2e-basis.log)     |
| Betroffene Specs, 1. Lauf          | lokal     | 38 bestanden, 6 fehlgeschlagen (F1, F3)                         | –                                                 |
| Betroffene und neue Specs, 2. Lauf | lokal     | 58 bestanden, 5 fehlgeschlagen, 1 übersprungen (F3–F6)          | –                                                 |
| Nach den Korrekturen               | lokal     | 46 bestanden                                                    | –                                                 |
| Voller Lauf (Regression)           | `9c3626f` | 201 bestanden, 11 übersprungen, 6 fehlgeschlagen (F7, F8)       | –                                                 |
| Betroffene Specs nach F7/F8        | lokal     | 42 bestanden                                                    | –                                                 |
| **Voller Lauf, Endstand**          | `be06d1e` | **207 bestanden, 11 übersprungen, 0 fehlgeschlagen (11.7 min)** | [e2e-nachher.log](tests-ardor-xi/e2e-nachher.log) |
| Unit-Tests (Vitest)                | `be06d1e` | 255 bestanden in 24 Dateien                                     | `npm run test`                                    |
| Format, Lint, svelte-check         | `be06d1e` | ohne Befund, 0 Fehler, 0 Warnungen                              | `npm run lint`, `npm run check`                   |
| Screenshots nachher                | `be06d1e` | 23 Aufnahmen, alle Seiten mit Status 200                        | [nachher](screenshots/ardor-xi/nachher)           |

Die 11 übersprungenen Tests sind dieselben wie im Basislauf. Neu dazugekommen sind 17 E2E-Tests, die je auf
iPhone (WebKit) und Desktop (Chromium) laufen: 207 − 173 = 34.

Die Zwischenläufe sind nur zusammengefasst; vollständig protokolliert sind der Basislauf und der Endstand.

## 4. Gefundene und behobene Fehler

| Nr. | Gefunden durch                                   | Fehler                                                                                                                                                 | Behebung                                                                                                                                                                                                                              |
| --- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | E2E `rolle.spec.js`                              | Nach einem falschen Trainer-Code ging das Ziel verloren: Die Anmeldung führte zu `/trainer` statt zur gewünschten Seite                                | Ziel wird bei einem Fehler zurückgegeben ([anmelden](../src/routes/trainer/anmelden/+page.server.js))                                                                                                                                 |
| F2  | Unit `beispieldaten.test.js`                     | Test kannte die neuen, leer gestarteten Team-Sammlungen nicht                                                                                          | Test erweitert: Sammlungen werden geleert und nicht befüllt                                                                                                                                                                           |
| F3  | E2E `team-spieltag.spec.js` (Testfehler)         | Test wählte «Stürmer Test» ohne Profil und eine falsche Beschriftung                                                                                   | Test korrigiert, App unverändert                                                                                                                                                                                                      |
| F4  | E2E `team-spieltag.spec.js`, nur WebKit (iPhone) | Auf langsamen Geräten löschte die App beim Fertigladen Werte, die schon eingetippt waren (z. B. «Tore FCWB»); danach meldete der Browser «Pflichtfeld» | Formularfelder übernehmen gespeicherte Werte nur noch als Startwert (`defaultValue`, `selected`) in [trainer/team](../src/routes/trainer/team/+page.svelte) und [RueckmeldeFormular](../src/lib/components/RueckmeldeFormular.svelte) |
| F5  | E2E `navigation.spec.js` (Test)                  | Der Test suchte «Heute» auf der ganzen Seite; seit ARDOR XI heisst so auch der erste Reiter                                                            | Suche auf den Inhalt (`main`) beschränkt                                                                                                                                                                                              |
| F6  | E2E `design.spec.js` (Test)                      | Zeitlimit von 120 s reichte für die zusätzlichen Seiten in WebKit nicht                                                                                | Zeitlimit für diesen einen Test auf 300 s                                                                                                                                                                                             |
| F7  | Regression `trainingsplan.spec.js`               | «0 von 1» stand auf Heute doppelt: im Wochenstand und im neuen Wochenstreifen                                                                          | Wochenstreifen zeigt auf Heute keinen eigenen Stand mehr ([+page.svelte](../src/routes/+page.svelte))                                                                                                                                 |
| F8  | Regression `profil.spec.js` (Test)               | Der Test löscht alle Cookies und öffnete danach den Trainer-Bereich, der jetzt den Trainer-Code verlangt                                               | Test meldet sich mit dem Testcode an                                                                                                                                                                                                  |

## 5. Vorher / Nachher

Screenshots in [screenshots/ardor-xi](screenshots/ardor-xi) (`vorher/` vom Stand `7618293`, `nachher/` vom
geprüften Stand). Personenbilder sind blockiert; sichtbar ist der SVG-Ersatz.

## 6. Grenzen

- Kein Penetrationstest; die Sicherheitstests sind defensiv und decken nur die genannten Fälle ab.
- Die Abstimmung ist eine Demo: Ohne persönliche Konten kann ein Spieler einen anderen Spieler wählen und für ihn
  abstimmen.
- Kein Test auf echten Geräten und keiner in der Netlify-Vorschau.
- Ob Heute, Saisonreise und Ranglisten verständlich und motivierend sind, zeigt erst der Usability-Test.

- Der Countdown zum Anpfiff rechnet mit dem echten Datum, die App mit der simulierten Saisonwoche 5. In der
  Studienversion steht deshalb z. B. «Noch 62 Tage» neben Woche 5.

## 7. Commits

Alle lokal auf `feat/ardor-xi`, nicht gepusht:

| Commit    | Inhalt                                                     |
| --------- | ---------------------------------------------------------- |
| `8bc2650` | A0: Basislauf, Vorher-Screenshots, Issue-Entwürfe          |
| `2305a51` | A1/A2: Navigation, Trainer-Code, neutrale Beispielnamen    |
| `9c3626f` | A3–A5: Heute, Training mit Saisonreise und Generator, Team |
| `be06d1e` | A6: Korrektur F7 und Profiltest F8                         |
| letzter   | A7: Dokumentation, Nachher-Screenshots, Log des Endlaufs   |
