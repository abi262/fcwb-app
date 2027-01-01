# ARDOR XI · Testbericht Paket 16

21.12.2026 · lokaler Branch `feat/ardor-xi-16-quality` · Basis `cdc3500`

**[TEST]** Die Resultate betreffen Beispieldaten in der lokalen fcwbDB_test. Für diese Version gibt es hier keine Ergebnisse von Testpersonen. [Aufgaben für den Trainertest](aufgabenblatt-ardor-xi-16.md) und [Designentscheide](designentscheide-16.md).

## 1. Technische Vorprüfung

| Befund | Umsetzung und Nachweis                                                                                                                                      |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1–P3  | Gemeinsame Datenquelle für Kader und Kartenvorschau. `tests/e2e/team-datenschutz.spec.js` prüft auch die vollständigen Serverantworten auf private Inhalte. |
| P4     | `scripts/testdb-pruefung.js` prüft lokale Adresse und Datenbanknamen vor Testzugriffen.                                                                     |
| P5     | Nativer Freischaltdialog für Fokus und Escape. Siehe `src/lib/formular.js`.                                                                                 |
| P6     | Der lokale Build meldete keine lokalen Bilder, Kopien oder eingebetteten Rasterbilder in seinen Ausgaben. Das sagt nichts über ältere Git-Versionen aus.    |
| P7     | Beispieldaten und ihre Speicherung sind getrennt. Die Testskripte ausserhalb von src verwenden eigene MongoDB-Zugriffe.                                     |
| P8     | Formularfokus und Timer nutzen Svelte-Attachments.                                                                                                          |

## 2. Testläufe und Grenzen

**[TEST] Claude Code, anhand der lokalen Playwright-Protokolle geprüft**

- Erster Vollauf (e2e-voll.log) mit 313 bestanden, 11 übersprungen, 4 fehlgeschlagen. Betroffen waren Erwachen und Aufstellungsfreigabe auf iPhone sowie die Statistik auf beiden Profilen.
- Nach den Korrekturen bis `2479f58` warteten Tests auf die aktive Oberfläche und berücksichtigten die Statistikfreigabe. Zweiter Vollauf (e2e-voll2.log) mit **317 bestanden, 11 übersprungen, 0 fehlgeschlagen** in 10,9 Minuten. Die 11 Ausnahmen betreffen Screenshot-Skripte und den Tastaturlauf unter WebKit.
- Unter anderem geprüft wurden konkurrierende Zusagen für den letzten Helferplatz, gleichzeitiges Bearbeiten und Versionskonflikte bei der Wochenplanung. Siehe `tests/e2e/trainer16-*.spec.js`.
- Die lokalen Rohprotokolle sind nicht im Repository. Der Vollauf liegt vor der abschliessenden CSS-Anpassung und der Korrektur der Beispieldaten für die Bilder.

**[TEST] Codex, lokaler Abschluss**

- 394 Unit-Tests in 37 Dateien bestanden. Svelte-Check ohne Fehler oder Warnungen. Der erste Vitest-Start scheiterte am Schreibort für die temporäre Datei. Wiederholung mit beschreibbarem lokalen Cache.
- Der erste Aufnahmeversuch blockierte den lokalen Vorschauprozess. Nach getrenntem Start gelangen die Aufnahmen. Sechs Trainerseiten in Chromium bei 360 × 740 und 1280 × 800, alle zwölf Aufrufe mit HTTP 200. Reduzierte Bewegung, keine persönlichen Bilder. Der Beispielbericht verwendet zwei Halbzeiten.
- Bei 360 px brach «Aufstellung» vor dem letzten Buchstaben um. Die vier Links verteilen den Platz nun nach Textlänge und können als ganze Elemente umbrechen. Nach dem Build auf /trainer mit Chromium und WebKit bei 320, 360, 390 und 1280 px und je 100 % und 200 % CSS-Grundschrift geprüft. In allen 16 Kombinationen vier Links, mindestens 44 px hoch, kein horizontaler Seitenüberlauf. Kein Test auf einem physischen Gerät.
- Vor dem Push den vollständigen E2E-Lauf auf dem finalen Stand wiederholen. Kein Nachweis vollständiger Barrierefreiheit oder einer Sicherheitsprüfung.

## Gestaltung im Vergleich mit den Prototypen

**[TEST]** Sichtvergleich der lokalen Entwürfe mit mobilen Aufnahmen. Die Aufnahmen sind vollständige Seiten. Die feste Fussnavigation liegt im Bild auf Höhe des ersten Bildschirmendes.

| Paket | Beobachtung                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10    | [Heute](screenshots/ardor-xi-13-15/nachher/heute-360.jpg) behält die Aufgabe und beide Aktionen. Die gezeichnete Figur ersetzt das persönliche Anime-Porträt.                                                                                                                                                                                                                                                                                      |
| 11    | Der Entwurf zeigt eine Spielwoche. Ein direkter Bildvergleich der Trainingsseite fehlt in dieser Serie.                                                                                                                                                                                                                                                                                                                                            |
| 12    | [Kader](screenshots/ardor-xi-13-15/nachher/team-kader-360.jpg) zeigt die Spieler als Liste. Der Entwurf öffnet mit der Teamübersicht.                                                                                                                                                                                                                                                                                                              |
| 13    | [Profil](screenshots/ardor-xi-13-15/nachher/profil-karte-360.jpg) behält drei Ansichten. Der lange Beispielname bricht innerhalb des Wortes um.                                                                                                                                                                                                                                                                                                    |
| 14    | [Erwachen](screenshots/ardor-xi-13-15/nachher/erwachen-start-360.jpg) nutzt eine gezeichnete Figur und bietet «Später» an.                                                                                                                                                                                                                                                                                                                         |
| 15    | [Kabine](screenshots/ardor-xi-13-15/nachher/kabine-360.jpg) zeigt die aktive Stufe mit Aura. Der Entwurf nutzt ein grossflächiges Trikotbild.                                                                                                                                                                                                                                                                                                      |
| 16    | [Übersicht](screenshots/ardor-xi-16/dashboard-360.jpg), [Spieltag](screenshots/ardor-xi-16/spieltag-360.jpg), [Einsätze](screenshots/ardor-xi-16/einsaetze-360.jpg), [Taktik](screenshots/ardor-xi-16/taktiktafel-360.jpg), [Live](screenshots/ardor-xi-16/live-bericht-360.jpg), [Planung](screenshots/ardor-xi-16/planung-360.jpg). Oben steht die Trainersteuerung, unten bleibt die Spielernavigation. Der Entwurf hat nur eine Trainerleiste. |

**[KI]** Beim nächsten Durchgang «Bearbeiten» in der Einheitenliste und lange Profilnamen auf schmalen Geräten besser umbrechen. **[HYP]** Die doppelte Navigation könnte den Rollenwechsel erschweren. Im Trainertest beobachten, welchen Weg die Person nach der Aufstellung zur Planung wählt.

**[TEST]** 32 neu aufgenommene JPEGs für 13–15 mit neutralem Abzeichen belegen zusammen 4,14 MB statt 15,68 MB. Die ursprünglichen PNGs sind ausserhalb des Repositorys lokal gesichert. Die neuen Bilder zeigen den Stand von Paket 16.
