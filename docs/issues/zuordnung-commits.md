# Zuordnung der Commits ohne Issue (nachträglich)

> **Nachträglich erstellt am 30.12.2026** von Claude Code aus der Git-Historie, den Prüfberichten und dem [KI-Logbuch](../ki-einsatz.md). Es entstehen daraus keine Issues, und die Historie bleibt unverändert.
> Die Tabelle zeigt, **zu welchem Auftrag** ein Commit gehört. Sie behauptet nicht, dass es damals ein Issue gab.

**Warum es sie braucht:** Ab dem 19.12.2026 entstanden viele Pakete ohne Issue. Ihre Commits tragen «issue pending». Der Agent arbeitete mit schriftlichen Paketaufträgen, und die Nummern wurden nie nachgetragen.

**So ist zugeordnet:**

- **direkt:** Paket oder Teilpaket steht im Commit-Text.
- **abgeleitet:** Datum, Reihenfolge und Prüfbericht oder Logbuch passen zu diesem Paket.

| Datum      | Paket oder Auftrag                                    | Commits (erster bis letzter) | Zuordnung  | Beleg                                                                                   |
| ---------- | ----------------------------------------------------- | ---------------------------- | ---------- | --------------------------------------------------------------------------------------- |
| 19.12.2026 | Anpfiff-Vorschau (Pakete 06 und 07), Teile P1 bis P7  | `0b61c56` bis `d83cf62`      | abgeleitet | [KI-Logbuch](../ki-einsatz.md), [Bericht](../anpfiff-bericht.md)                        |
| 20.12.2026 | Rückmeldung des Trainers: Saisonstart, Punkteregel    | `b581638` bis `5ddb5a7`      | abgeleitet | [KI-Logbuch](../ki-einsatz.md)                                                          |
| 20.12.2026 | Paket 08 Anpfiff-Fertigstellung                       | `490bf6d` bis `ab0d22b`      | abgeleitet | [Prüfungen](../browserpruefungen-anpfiff.md)                                            |
| 20.12.2026 | Paket 08.5 Codex-Review umsetzen                      | `cfe1d05` bis `7618293`      | direkt     | [Prüfbericht 08.5](../testbericht-paket-08-5.md)                                        |
| 21.12.2026 | Pakete 10 bis 12 ARDOR XI, Teile A0 bis A7            | `8bc2650` bis `1ebb6ba`      | direkt     | [Entwürfe](ardor-xi.md), [Prüfbericht](../testbericht-ardor-xi.md)                      |
| 21.12.2026 | Pakete 13 bis 15 Profil, Erwachen, Kabine             | `443f790` bis `cdc3500`      | abgeleitet | [Prüfbericht 13 bis 15](../testbericht-ardor-xi-13-15.md)                               |
| 21.12.2026 | Paket 16 Trainerbereich, davor Korrekturen nach Codex | `138d634` bis `2479f58`      | abgeleitet | [Prüfbericht 16](../testbericht-ardor-xi-16.md)                                         |
| 21.12.2026 | Pakete 18 und 19 Figuren, Endkontrolle                | `ff06e33`, `d57069f`         | direkt     | [Prüfbericht 18](../testbericht-ardor-xi-18.md), [19](../testbericht-ardor-xi-19.md)    |
| 22.12.2026 | Paket 21 eigene Demo und Einführung                   | `9972699` bis `9b93de2`      | direkt     | [Prüfbericht 21](../testbericht-ardor-xi-21.md)                                         |
| 22.12.2026 | Paket 22 Startseite und Typentest                     | `cf3df7c` bis `49ce3b8`      | direkt     | [Prüfbericht 22](../testbericht-ardor-xi-22.md)                                         |
| 22.12.2026 | Paket 23 Spielwelt, Übungen, Trainerbereich           | `239104d` bis `c41e89c`      | direkt     | [Prüfbericht 23](../testbericht-ardor-xi-23.md)                                         |
| 23./24.12. | Folgetest auswerten                                   | `a8f8139` bis `eba3f36`      | abgeleitet | [Testplan, Abschnitt 12](../usability-test.md#12-folgetest-ardor-xi-dezember-2026)      |
| 25.12.2026 | Entwurf Redesign, später Issues #53 bis #56           | `0cce9ed`, `9804a8a`         | abgeleitet | [Entwurf](redesign-laser-cyan.md)                                                       |
| 26.12.2026 | Paket 24 Figuren und Qualität, später Issue #57       | `455cd96` bis `4072596`      | abgeleitet | [Entwurf](paket-24.md), [Prüfbericht 24](../testbericht-ardor-xi-24.md)                 |
| 26./27.12. | Paket 25 Rangliste und Abnahme, später Issue #58      | `0faf3a8` bis `e073cc1`      | direkt     | [Entwurf](paket-25.md), [Prüfbericht 25](../testbericht-ardor-xi-25.md)                 |
| 27.12.2026 | Befund F-B1 aus dem Folgetest (kurzes Willkommen)     | `c4ff193`                    | direkt     | [Issue Map](../usability/issue-map.md)                                                  |
| 29.12.2026 | Paket 29 Final Design                                 | `1ea154d` bis `8b73021`      | abgeleitet | [Entwurf](paket-29.md), [Prüfbericht 29](../testbericht-ardor-xi-29.md)                 |
| 29.12.2026 | Korrekturen nach der CI, Nachweise, Schlusskontrolle  | `379d2fd` bis `fbf1f2f`      | abgeleitet | [KI-Logbuch](../ki-einsatz.md), [Übungsabgleich](../uebungsabgleich.md)                 |
| 30.12.2026 | Paket 30 Abschlussaudit (R2-3, R2-6, R2-10)           | `d2f740f` bis `a880f5d`      | abgeleitet | [Entwurf](paket-30.md), [Prüfbericht 30](../testbericht-paket-30.md)                    |
| 30.12.2026 | Paket 31 und 31C Abschlusstest, Schlussprüfung        | `fdac110` und jünger         | abgeleitet | [Nachträge im Prüfbericht 30](../testbericht-paket-30.md#6-nachtrag-paket-31c-30122026) |

Commits mit Issue-Nummer, die zeitlich dazwischen liegen, gehören zu ihrem Issue und nicht in diese Tabelle. Selbst nachsehen:

```bash
git log --reverse --oneline --grep "issue pending"
```

**Grenze:** Das ist eine Rekonstruktion aus Datum, Reihenfolge und Text. Ein Issue pro Paket hätte denselben Zusammenhang schon während der Arbeit gezeigt.
