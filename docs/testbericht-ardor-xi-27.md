# Prüfbericht ARDOR XI · Paket 27 (27.12.2026)

Claude Code, lokal auf Windows. App-Code: Commit `9acce9f`, Ausgangspunkt `5f9e15d`. Datenbank nur `fcwbDB_test` in eigenen lokalen Containern. Kein
Seed und kein Schreibzugriff ausserhalb davon, kein Push, kein Deployment.

## 1. Testläufe

| Prüfung                                                     | Ergebnis                                                             |
| ----------------------------------------------------------- | -------------------------------------------------------------------- |
| Lint und Formatierung                                       | ohne Fehler                                                          |
| svelte-check                                                | 0 Fehler, 0 Warnungen                                                |
| Unit-Tests                                                  | 47 Dateien, 478 Tests bestanden                                      |
| E2E, alle 482 Läufe (iPhone in WebKit, Desktop in Chromium) | **464 bestanden, 17 übersprungen, 1 fehlgeschlagen**                 |
| Der fehlgeschlagene Test allein                             | 15 von 15 Wiederholungen bestanden, danach die ganze Datei 11 von 11 |
| Repo-Prüfung                                                | keine lokalen Bilder                                                 |

**Zum Fehler:** `demo.spec.js` («genau eine Navigation») brach in WebKit ab, weil der Test eine Seite aufrief, während die vorige noch lud. Zu dieser Zeit
liefen auf demselben Computer weitere Prüfungen. Einen Fehler in der App habe ich nicht gefunden. Test und App sind unverändert. Einen vollständigen
Lauf ohne Fehler gibt es für diesen Stand also nicht, für den Vorgänger schon ([Prüfbericht 26, Abschnitt 6](testbericht-ardor-xi-26.md)).

## 2. Durchsicht der Oberfläche

49 Seiten bei 360 und 1280 px fotografiert: keine Seite ragt seitlich hinaus, keine JavaScript-Fehler. Dazu 46 Seiten bei 320, 360, 768 und 1280 px
automatisch auf Wörter untersucht, die mitten im Wort brechen, und auf zu kleine Knöpfe.

| Befund                                                                                   | Schwere     | Stand                                            |
| ---------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------ |
| Navigation des Trainers am Desktop: «Mannsch-aft», «Organisat-ion»                       | gering      | behoben, `9acce9f`                               |
| Aufgebot bei 360 px: Position brach mitten im Wort                                       | gering      | behoben, `9acce9f`                               |
| Bei 320 px brechen «Innenverteidiger» (Rangliste) und «Reaktionsfähigkeit» (Entwicklung) | sehr gering | belassen, der Text bleibt lesbar                 |
| Unter der ersten Karte auf «Heute» ist die ganze Woche erst nach dem Scrollen sichtbar   | zu klären   | Beobachtung im [Nachtest](usability/nachtest.md) |

Neu ist ein Test in `design.spec.js`. Er prüft Navigation und Aufgebot des Trainers bei vier Breiten.

**Nachtrag 28.12.2026:** Dieser Test schlug in GitHub Actions fehl. Mit der breiteren Schrift dort brachen «Mannschaft» und «Organisation» bei
360 px weiterhin um. Die Breite der fünf Einträge richtet sich jetzt nach dem Text. Der Test prüft zusätzlich mit einer breiten Schrift.

Die Workflows für Spieler und Trainer deckt der E2E-Lauf ab: erledigen, auslassen, andere Aktivität, korrigieren, Rangliste, Kabine, Saisonreise,
Demo, Planung, Aufgebot, Aufstellung, Spielbericht, Rollen und Fehlermeldungen.

## 3. Lighthouse

Acht Seiten gemessen: Accessibility 100, SEO 100, Best Practices 96 bis 100, **Performance 50 bis 100**. Zahlen, Einordnung und Grenzen:
[Messung 4](lighthouse/README.md#messung-4--ardor-xi-lokaler-build-27122026).

## 4. Datenschutz und Rechte

- Testpersonen erscheinen nur mit Code. Die zwei Protokollbilder aus Runde 1 enthalten keinen Namen einer Testperson.
- Aussagen eines Mitspielers standen mit Vornamen in drei Dateien und sind jetzt ohne Namen formuliert. Im Verlauf bleiben sie sichtbar.
- Nachtrag 27.12.2026: Befragung nach der Auswertung der Originale korrigiert ([Befragung](usability/befragung-uebung9.md)). Unbelegte wörtliche
  Zitate sind sinngemäss formuliert, eine weitere Rückmeldung steht jetzt ohne Vornamen. Aufnahmen und PDF liegen nicht im Repository.
- **Offen:** Die Personas heissen wie die befragten Personen ([Frage 78](offene-fragen.md)). Der Umfang der Wappen-Erlaubnis ist ungeklärt (Frage 56).

## 5. Nicht geprüft

Echtes Handy, Screenreader, Live-App mit diesem Stand, Datenbankrechte in Netlify, Wirkung auf Testpersonen.
