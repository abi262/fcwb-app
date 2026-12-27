# Prüfbericht ARDOR XI · Paket 22 · Rückmeldungen und Einstieg (22.12.2026, lokal)

Stand: Branch `feat/ardor-xi-16-quality` ab `9b93de2`, lokal, **nicht gepusht, nicht deployt**. Die Testversion
`adf7ffd` für die Nutzertests blieb unverändert. Geprüft mit Beispieldaten in lokalen Datenbanken `fcwbDB_test`
(127.0.0.1, MongoDB in Docker). Alle Ergebnisse sind **technische Prüfungen [Test]**, keine Tests mit Menschen.
Durchgeführt mit Claude Code (KI), Auftrag und Entscheide durch die Projektleitung.

## 1. Änderungen

| ID     | Änderung                                                                     | Beleg                                                                                                            |
| ------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| P22-01 | Startseite nach Variante D, zwei Hauptwege, «Demo fortsetzen» zuerst         | [paket22.spec.js](../tests/e2e/paket22.spec.js), [demo.spec.js](../tests/e2e/demo.spec.js)                       |
| P22-02 | Einmalige Bewegung von Logo, Augen, Aura, Lichtpunkten und Slogan            | [paket22.spec.js](../tests/e2e/paket22.spec.js)                                                                  |
| P22-03 | Typentest mit 9 oder 12 Fragen, Fortschritt, Unterbrechen und Fortsetzen     | [erwachen.spec.js](../tests/e2e/erwachen.spec.js), [charaktere.test.js](../src/lib/charaktere.test.js)           |
| P22-04 | Hüftheben in drei Zeichnungen an vier Orten                                  | [paket22.spec.js](../tests/e2e/paket22.spec.js)                                                                  |
| P22-05 | «Wo finde ich was?» auf Wunsch; Trainingsplan-Woche und Saisonwoche getrennt | [paket22.spec.js](../tests/e2e/paket22.spec.js), [wochenabschluss.spec.js](../tests/e2e/wochenabschluss.spec.js) |
| P22-06 | Gleiche kurze Bewegungen für Karten, Balken und Navigation                   | [design.spec.js](../tests/e2e/design.spec.js), Sichtkontrolle                                                    |

Gründe und Abweichungen: [Designentscheide 22](designentscheide-22.md).

## 2. Testläufe

| Prüfung                 | Ergebnis                                                               |
| ----------------------- | ---------------------------------------------------------------------- |
| `npm run lint`          | 0 Fehler                                                               |
| `npm run check`         | 583 Dateien, 0 Fehler, 0 Warnungen                                     |
| `npm run test` (Vitest) | 39 Dateien, 419 Tests bestanden (Paket 21: 413)                        |
| `npm run build`         | erfolgreich, Build-Schutz ohne lokale Bilder                           |
| E2E 1. Gesamtlauf       | 361 bestanden, 4 fehlgeschlagen, 15 übersprungen (siehe unten)         |
| E2E Schlusslauf         | **367 bestanden, 0 fehlgeschlagen**, 15 übersprungen (118 + 142 + 107) |
| `npm run pruefe:repo`   | 614 getrackte Dateien, keine lokalen Bilder                            |

**Ausführung:** Ein Build, danach drei Teile gleichzeitig mit eigenem Port und eigener Testdatenbank, je auf iPhone 13
(WebKit) und Desktop (Chromium).

**Fehler im ersten Gesamtlauf und ihre Ursache:**

- `erwachen.spec.js` (iPhone): **echter Fehler der neuen Auswahl.** Wer «12 Fragen» antippte, bevor die Seite fertig
  geladen war, bekam 9 Fragen. Behoben in [`erwachen/+page.svelte`](../src/routes/erwachen/+page.svelte). Der neue Test
  «a quick choice of twelve questions survives slow loading» scheiterte vor der Korrektur auf beiden Geräten und besteht
  danach.
- `wochenabschluss.spec.js` (beide Geräte): erwartete noch «Woche 1» statt der neuen Bezeichnung «Saisonwoche 1». Test
  angepasst.
- `team-spieltag.spec.js` (iPhone): Der Test wechselte die Seite, bevor das Speichern sicher fertig war. Kein Fehler der
  App. Er wartet jetzt zusätzlich auf «Sichtbarkeit gespeichert.»; vier Wiederholungen bestanden schon vorher.

Ein noch früherer Lauf wurde abgebrochen und zählt nicht: Der Build war ohne Namen der Testdatenbank erstellt und las
eine leere lokale Datenbank. Live-Daten waren nicht betroffen.

Keine Prüfung wurde entfernt oder gelockert. Übersprungen sind wie in Paket 21 die Screenshot-Specs und ein
Tastaturtest in WebKit.

## 3. Startseite

![Vorher, nachher und mit bestehender Demo](screenshots/ardor-xi-22/01-startseite-vorher-nachher.webp)

![Vorlage Variante D neben der App bei 390 × 845](screenshots/ardor-xi-22/02-startseite-vorlage-vergleich.webp)

| Prüffall                                                                               | Ergebnis          |
| -------------------------------------------------------------------------------------- | ----------------- |
| 320 × 568, 360 × 640, 390 × 844: beide Hauptwege und Trainer-Bereich sichtbar          | automatisiert ✅  |
| 360 px mit 200 % Text: kein seitliches Scrollen (abgeschnittener Text: Sichtkontrolle) | automatisiert ✅  |
| Bewegung endet nach höchstens 5 Sekunden, bei «reduziert» gar keine                    | automatisiert ✅  |
| Mit der Tastatur bedienbar, axe ohne Verstösse                                         | automatisiert ✅  |
| Demo fortsetzen steht zuerst, neue Demo warnt vor dem Löschen                          | automatisiert ✅  |
| Bilddateien zusammen 233 KB (166, 59 und 8 KB)                                         | gemessen          |
| Beim Öffnen der Beispielprofile bleibt das Bild gleich gross                           | Sichtkontrolle ✅ |

![Ablauf der Bewegung nach 0.9, 1.7, 2.2 und 5.1 Sekunden](screenshots/ardor-xi-22/07-bewegung-ablauf.webp)

![Startseite am Desktop vorher und nachher](screenshots/ardor-xi-22/03-startseite-desktop.webp)

## 4. Typentest, Übung und Orientierung

![Typentest vorher und nachher](screenshots/ardor-xi-22/04-erwachen-vorher-nachher.webp)

![Übungen vorher und nachher mit den drei Zeichnungen](screenshots/ardor-xi-22/05-hueftheben-bildfolge.webp)

![Seite Wo finde ich was](screenshots/ardor-xi-22/06-wo-finde-ich-was.webp)

Zuteilung mit neun Fragen über alle 262 144 Kombinationen: 9.0 bis 11.4 % je Typ (zwölf Fragen: 9.8 bis 10.5 %).

## 5. Grenzen

- Keine Prüfung mit Menschen. Ob der Einstieg klarer ist und neun Fragen reichen, ist offen.
- Die Haltung in den Zeichnungen zum Hüftheben hat noch kein Trainer geprüft.
- Kein echtes iPhone oder Android-Gerät und kein Lighthouse-Lauf in diesem Paket.
- Startbild: mit ChatGPT erstellt. Alle vier Varianten zeigen laut Projektleitung fiktive Figuren. Die motivierende
  Wirkung ist beabsichtigt, nicht nachgewiesen. Eine technische Prüfung auf Ähnlichkeit mit realen Personen gab es nicht.
