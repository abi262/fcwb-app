# Bereinigungsplan für Issues und Pull Requests (29.12.2026)

> **Nur ein Plan.** Nichts davon ist ausgeführt: kein Issue geschlossen, kein PR gemergt oder geschlossen, keine Git-Historie verändert. Jeder Schritt braucht meine Freigabe.
> Stand auf GitHub am 29.12.2026: 14 offene und 27 geschlossene Issues, 5 offene und 15 gemergte PRs.

## Pull Requests

| PR                                                | Inhalt                                                  | Enthalten in #59?                                                                                     | Vorschlag                                                                         | Wann                                                    |
| ------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------- |
| [#59](https://github.com/abi262/fcwb-app/pull/59) | aktueller Stand bis Paket 29, Paket 30 liegt noch lokal | –                                                                                                     | mergen, ohne Squash und ohne Rebase                                               | nach dem Abschlusstest, Netlify-Variablen und grüner CI |
| [#52](https://github.com/abi262/fcwb-app/pull/52) | ARDOR XI, Pakete 10 bis 23                              | ja, alle Commits                                                                                      | schliesst sich beim Merge von #59 vermutlich selbst, sonst schliessen mit Verweis | nach #59                                                |
| [#37](https://github.com/abi262/fcwb-app/pull/37) | sieben Beispielspieler (18.12.)                         | nein, überholt durch den Beispielkader von ARDOR XI                                                   | schliessen                                                                        | nach #59                                                |
| [#44](https://github.com/abi262/fcwb-app/pull/44) | Testablauf Runde 2                                      | Commits nein, das Dokument liegt aber im Stand von #59 ([Testablauf](../testablauf-runde2.md))        | schliessen                                                                        | nach #59                                                |
| [#45](https://github.com/abi262/fcwb-app/pull/45) | Auswertung T2                                           | Commits nein, das Dokument liegt aber im Stand von #59 ([Nachweis T2](../usability/auswertung-T2.md)) | schliessen                                                                        | nach #59                                                |

Branches nicht löschen, solange die Bewertung läuft: Links in der Dokumentation zeigen darauf.

## Offene Issues

| Issue                                                                                                       | Thema                             | Beleg                                                                          | Vorschlag                                                                                                   |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| [#30](https://github.com/abi262/fcwb-app/issues/30), [#33](https://github.com/abi262/fcwb-app/issues/33)    | Runde 2 vorbereiten und auswerten | [Abschnitt 10](../usability-test.md#10-runde-2--wirken-die-korrekturen) und 11 | schliessen als erledigt                                                                                     |
| [#38](https://github.com/abi262/fcwb-app/issues/38), [#39](https://github.com/abi262/fcwb-app/issues/39)    | Testablauf, T2 eintragen          | Dokumente oben, README 3.5                                                     | schliessen als erledigt                                                                                     |
| [#36](https://github.com/abi262/fcwb-app/issues/36)                                                         | Beispieldaten für alle Positionen | überholt durch den Beispielkader                                               | schliessen als «not planned» mit einem Satz                                                                 |
| [#53](https://github.com/abi262/fcwb-app/issues/53) bis [#56](https://github.com/abi262/fcwb-app/issues/56) | Redesign                          | README 4.1.23 mit Tests                                                        | schliessen nach dem Merge                                                                                   |
| [#57](https://github.com/abi262/fcwb-app/issues/57), [#58](https://github.com/abi262/fcwb-app/issues/58)    | vollständige Figuren, Rangliste   | README 4.1.24 und 4.1.25                                                       | schliessen nach dem Merge                                                                                   |
| [#60](https://github.com/abi262/fcwb-app/issues/60), [#61](https://github.com/abi262/fcwb-app/issues/61)    | Abgabe-Audit, Beispielranglisten  | [Prüfbericht 26](../testbericht-ardor-xi-26.md)                                | schliessen nach dem Merge                                                                                   |
| [#43](https://github.com/abi262/fcwb-app/issues/43)                                                         | Pilot mit persönlichen Zugängen   | nicht umgesetzt                                                                | **offen lassen**, gehört zum Ausblick. Zuerst den Vornamen in der Beschreibung durch «der Trainer» ersetzen |

**Vorgeschlagener Kommentar beim Schliessen:** «Umgesetzt in PR #59, Nachweis: README 4.1.x.» Kein nachträgliches Umdatieren.

## Fehlende Issues

- **Paket 28 bis 30:** je ein Issue nachträglich anlegen, mit dem Vermerk «nachträglich erstellt am …» ([Entwurf 29](paket-29.md), [Entwurf 30](paket-30.md)). Nur sinnvoll, solange #59 offen ist.
- **Pakete 08.5 bis 23:** keine Issues erfinden. Sie sind über [Entwürfe](ardor-xi.md), Prüfberichte und Pakete nachvollziehbar, das steht so im README.
- **Offene Befunde als Issues:** nur noch R2-8 (Einheiten aus einem Plan nicht direkt bearbeitbar) aus der [Issue Map](../usability/issue-map.md). R2-3, R2-6 und R2-10 sind mit Paket 30 umgesetzt, dafür kein eigenes Issue mehr.

## Reihenfolge

1. Freigabe für Push der lokalen Korrekturen, CI abwarten.
2. Vornamen in #43 ersetzen, Titel und Beschreibung von #59 nachführen ([Text](paket-30.md#text-für-pr-59)), Issues für Paket 28 bis 30 und R2-8 anlegen.
3. #59 mergen, Live-App prüfen.
4. Issues mit Kommentar schliessen, danach #52, #37, #44 und #45.
5. Zahlen in README 4.2.4 anpassen.

**Wichtig:** Nach dem Merge keinen PR mehr bauen lassen. Ein neuer Vorschau-Build lädt die Beispieldatenbank neu.
