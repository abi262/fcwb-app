# Abgabe-Checkliste (finale Abgabe 10.01.2027)

> Erstellt am 08.12.2026 nach «PT Projekt – Anforderungen und Bewertung» (Aufgabenstellung, Rahmen, Abgabe,
> Bewertungsraster). Massgeblich bleiben Moodle und die Kleinklasse. Status: ✅ erfüllt · ⚠️ teilweise / prüfen ·
> 🔲 offen. Nachweise verweisen auf das [README](../README.md).

## Aktueller Stand (26.12.2026, Paket 24)

Bewertung je Kriterium: [Nachweismatrix](nachweismatrix.md#stand-paket-24-26122026). Prüfung der App: [Abnahme und
Handyprüfung](abnahme-paket-24.md). Alle weiteren Abschnitte sind **historisch**, ausser «Abgabe» und «Video-Drehbuch».

**Nur ich kann das erledigen, in dieser Reihenfolge:**

- [ ] Vorschau ansehen, Paket 24 und 25 abnehmen und den Push freigeben
- [ ] PR #52 mergen, danach Issue und PR aus den Entwürfen [24](issues/paket-24.md) und [25](issues/paket-25.md) anlegen
- [ ] Rangliste mit Menschen nachprüfen ([Plan](usability-test.md#13-nachprüfung-der-rangliste-plan-26122026)) und [Fragen 75 bis 77](offene-fragen.md) entscheiden
- [ ] App auf dem eigenen Handy prüfen
- [ ] Entscheiden, welche Version ich abgebe, und sie veröffentlichen
- [ ] Video aufnehmen, möglich ab Mittwoch 06.01.2027
- [ ] Felder «Was ich selbst geprüft habe» im [KI-Logbuch](ki-einsatz.md) und Reflexion 6.3 im README ergänzen
- [ ] Vier Fragen am Ende der [Nachweismatrix](nachweismatrix.md#fragen-an-mich-nur-ich-kann-sie-beantworten) beantworten
- [ ] Nutzungsrechte der KI-Bilder bestätigen ([Frage 70](offene-fragen.md))
- [ ] Weg für den Trainer-Code mit den Dozierenden klären (README, Testzugänge)
- [ ] Trainer fragen: Übungstexte und Zeichnungen fachlich in Ordnung?
- [ ] ZIP erstellen, prüfen und bis 10.01.2027 abgeben

**ZIP prüfen (nach dem letzten Commit):**

- [ ] `npm.cmd run zip-abgabe -- --ref main --ziel ../abgabe`
- [ ] README, `src/`, `docs/` und `package-lock.json` sind drin
- [ ] Keine `.env`, kein `node_modules`, keine Bilder aus `static/lokal`
- [ ] Commit-Nummer des ZIP stimmt mit dem Stand auf GitHub überein
- [ ] Repository-Link und Video sind ebenfalls hochgeladen

## Stand 22.12.2026, Paket 23 (historisch)

Der aktuelle Abgleich mit dem Bewertungsraster steht in der [Nachweismatrix](nachweismatrix.md). Die Abschnitte
darunter sind **historische Zwischenstände** und werden nicht mehr nachgeführt.

| Punkt                                                                       | Status | Wo / wer                                                                                            |
| --------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------- |
| Paket 18 lokal umgesetzt und geprüft                                        | ✅     | [Prüfbericht 18](testbericht-ardor-xi-18.md)                                                        |
| Lokaler Commit Paket 18                                                     | ✅     | `ff06e33`                                                                                           |
| Paket 19 (Endkontrolle) lokal umgesetzt und geprüft                         | ✅     | [Prüfbericht 19](testbericht-ardor-xi-19.md)                                                        |
| README 4.1.x und 4.2.x exakt nach Schema der Vorlage                        | ✅     | Paket 19, Skriptprüfung im [Prüfbericht 19](testbericht-ardor-xi-19.md)                             |
| Paket 21 (Feinschliff vor der Evaluation) lokal umgesetzt und geprüft       | ✅     | [Prüfbericht 21](testbericht-ardor-xi-21.md)                                                        |
| Paket 22 (Rückmeldungen, Startseite) lokal umgesetzt und geprüft            | ✅     | [Prüfbericht 22](testbericht-ardor-xi-22.md), nicht gepusht                                         |
| Startbild: Werkzeug, Datum und fiktive Figur bestätigt                      | ✅     | [KI-Logbuch](ki-einsatz.md)                                                                         |
| Startbild: Eingaben, Werkzeug und Varianten A–D dokumentiert                | ✅     | [KI-Logbuch](ki-einsatz.md), [Designentscheide 22](designentscheide-22.md)                          |
| Persönliche Begründung für Variante D bestätigt                             | ✅     | [Designentscheide 22](designentscheide-22.md#startbild-vier-varianten-und-auswahl)                  |
| Paket 23: Nachtest mit Spieler und Trainer, Feedbacktabelle ergänzen        | 🔲     | ich ([Designentscheide 23](designentscheide-23.md))                                                 |
| Paket 23: Nutzungsrechte der KI-Bilder vor dem Push bestätigen              | 🔲     | ich ([Offene Frage 70](offene-fragen.md))                                                           |
| Paket 23: Übungstexte und acht Zeichnungen fachlich prüfen                  | 🔲     | Trainer ([Offene Frage 68](offene-fragen.md))                                                       |
| Hüftheben: Haltung in den drei Zeichnungen prüfen                           | 🔲     | Trainer                                                                                             |
| Nachprüfung Paket 22 mit 2–3 Personen                                       | 🔲     | ich ([drei Fragen](designentscheide-22.md#kurze-nachprüfung-23-personen))                           |
| Trainer-Codes in Netlify gesetzt und neu gebaut (nur Deploy Previews)       | ✅     | 22.12.2026, `adf7ffd`, mit eigener Freigabe                                                         |
| Trainer- und Co-Trainer-Zugang technisch geprüft (lokal, Netlify-Bundle)    | ✅     | [Prüfbericht 21, 4a](testbericht-ardor-xi-21.md)                                                    |
| Anmeldung beider Rollen in der Vorschau geprüft                             | ✅     | automatisiert, [Testbericht 4a](testbericht-ardor-xi-21.md)                                         |
| Digitaler Fragebogen: Word-Import, Excel-Auswertung, WhatsApp-Text erstellt | ✅     | lokal im Paket-21-Ordner, nicht im Repository                                                       |
| Fragebogen in Microsoft Forms anlegen und Link prüfen                       | 🔲     | ich                                                                                                 |
| Trainer-Code: Weg zu den Dozierenden festlegen (README Testzugänge)         | 🔲     | ich                                                                                                 |
| Bildwerkzeug und Datum der Porträts und Ganzkörperfiguren bestätigen        | 🔲     | ich (README 6.1)                                                                                    |
| Push von Paket 21 nach `feat/ardor-xi` (Vorschau #52)                       | ✅     | `9972699`, mit eigener Freigabe                                                                     |
| Merge und Deployment der Live-App                                           | 🔲     | ich, nur nach eigener Freigabe                                                                      |
| Abgegebene Version festlegen (Live-Stand Runde 2 oder ARDOR XI)             | 🔲     | ich                                                                                                 |
| Folgetest mit Spielern durchführen und auswerten                            | 🔲     | ich; Vorlagen im Übergabepaket 18 und [Aufgabenblätter](aufgabenblatt-ardor-xi.md)                  |
| Persönliche Felder im KI-Logbuch, Reflexion 6.3                             | 🔲     | ich                                                                                                 |
| Inspiration «Life Reset» (Entwicklungsprozess, Station 2) selbst prüfen     | 🔲     | ich ([Fragen in der Nachweismatrix](nachweismatrix.md#fragen-an-mich-nur-ich-kann-sie-beantworten)) |
| Issues aus [Entwürfen](issues/paket-18.md) anlegen                          | 🔲     | ich                                                                                                 |
| Video (5–10 Min., selbst gesprochen, alle Workflows)                        | 🔲     | ich                                                                                                 |
| Finales ZIP aus dem abgegebenen Commit (`git archive`)                      | 🔲     | nach dem letzten Test                                                                               |

## Offene Punkte (Stand 08.12.2026, historisch)

| Punkt                                                                            | Wann                 | Wo                                                             |
| -------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------------------- |
| ✅ Lighthouse der Live-App nach 4.1.2/4.1.3 messen (08.12.)                      | erledigt             | README 4.1.3, [docs/lighthouse](lighthouse/README.md)          |
| ✅ Gesamt-Check der Live-App (alle Workflows, iPhone + Desktop, 08.12.)          | erledigt             | [gesamtcheck-2026-12.md](gesamtcheck-2026-12.md), README 3.4.3 |
| ✅ Tag `usability-v1` gesetzt (08.12.), «Getestete Version» im README ausgefüllt | erledigt             | README Projektübersicht                                        |
| 🔲 Usability-Test durchführen und auswerten (inkl. SUS, Kano)                    | 14.–20.12.2026       | README 3.5, [usability-test.md](usability-test.md)             |
| 🔲 Befunde als Issues, Verbesserungen umsetzen; Erweiterung nach Kano            | nach dem Test        | README 3.5, 4.2.3, Kap. 5                                      |
| 🔲 Resultat-Felder «Bezug zur Evaluation» in 4.1.1–4.1.3 und 4.2.3               | nach dem Test        | README Kap. 4                                                  |
| 🔲 Fotos der Skizzen (Crazy 8s, Voting) in `docs/artefakte/` verlinken           | vor der Abgabe       | README 3.2                                                     |
| ⚠️ KI-Deklaration aktualisieren (Stand 30.11.; seither Claude Code)              | vor der Abgabe       | README Kap. 6, [ki-einsatz.md](ki-einsatz.md)                  |
| 🔲 Felder «Was ich entschieden/geprüft habe» im KI-Logbuch ausfüllen             | laufend (durch mich) | [ki-einsatz.md](ki-einsatz.md)                                 |
| 🔲 Anhang: Testskript, Rohdaten/Auswertung verlinken                             | nach dem Test        | README Kap. 7                                                  |
| 🔲 Video aufnehmen (siehe Gliederung unten)                                      | nach dem Test        | Datei, Abgabe über Moodle                                      |
| 🔲 ZIP vom finalen Stand erstellen                                               | Abgabetag            | siehe Anleitung unten                                          |
| 🔲 Moodle-Vorlage für die Doku nochmals mit dem README abgleichen                | vor der Abgabe       | README (alle Kapitel)                                          |

## Stand nach Paket 08.5 (20.12.2026)

Einschätzung von Claude Code nach den Kriterien aus «PT Projekt – Anforderungen und Bewertung», **keine Note und keine
Bewertung durch Dozierende**. ✅ erfüllt · ⚠️ teilweise · 🔲 offen. Der Stand von Paket 08.5 ist nur lokal
(`feat/paket-08-5`, nicht gepusht).

| Kriterium (Punkte)                          | Status | Nachweis                                                                                                                         | Was fehlt                                                                     |
| ------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| A Kernfunktionalität & techn. Qualität (15) | ✅     | Workflows A–C, README 3.4.2; 207 Unit-Tests und E2E in zwei Browsern ([Testbericht 08.5](testbericht-paket-08-5.md))             | –                                                                             |
| A Nutzerzentrierung & Bedienbarkeit (15)    | ⚠️     | Mockup (README 3.3), Korrekturen nach Runde 1 (4.1.4), Befunde B1/T2 umgesetzt (4.1.13, 4.1.14), axe auf allen Seiten bei 360 px | Wirkung der Änderungen bei Spielern ungeprüft (Folgetest K1–K4)               |
| A Vorgehen (15)                             | ⚠️     | README Kap. 3, Entscheide E1–E6 in 4.1.14                                                                                        | Skizzen-Fotos (3.2) laut Liste oben                                           |
| A Evaluation (10)                           | ⚠️     | Runde 1 ausgewertet, Runde 2 mit T1 und E1 (README 3.5); technische Vorprüfung durch Codex                                       | Weitere Personen Runde 2, Folgetest K1–K4, Auswertung und Verbesserungen 🔲   |
| A Dokumentation & Video (5)                 | ⚠️     | Screenshots mit Beschreibung (3.4.1, 4.1.x), KI-Logbuch inkl. Paket 08.5                                                         | Video 🔲; persönliche Felder im KI-Logbuch und Reflexion 6.3 (nur durch mich) |
| B Hohe Qualität im Mindestumfang (10)       | ⚠️     | Tests, CI, Lighthouse, Kontrastmessung ([kontrast.log](tests-paket-08-5/kontrast.log))                                           | Nutzerergebnisse für die neue Vorschau                                        |
| B Produkt-/Funktions-Erweiterungen (15)     | ✅     | README 4.1.1–4.1.14 je mit Schema und Screenshots                                                                                | Schema-Check vor der Abgabe (siehe unten)                                     |
| B Zusätzliche Methoden/Artefakte (10)       | ⚠️     | User Stories (MoSCoW), Kano, Experten-Review E1, technische KI-Review                                                            | Kano-Ergebnis über alle Spieler 🔲                                            |
| B Projektorganisation (5)                   | ⚠️     | Issues, Branches, PRs mit CI und Deploy Preview (Kap. 5)                                                                         | Issue für Paket 08.5 fehlt noch (Commits «issue pending»)                     |
| Mindestanforderung: Online-App              | ✅     | Live-App; Deploy Preview #49 zeigt `ab0d22b` (ohne 08.5)                                                                         | 08.5 erst nach Freigabe pushen                                                |
| Mindestanforderung: KI transparent          | ⚠️     | README 6.1 (Codex ergänzt), [ki-einsatz.md](ki-einsatz.md)                                                                       | Bestätigung der Entwürfe und 🔲-Felder durch mich                             |

## Stand nach ARDOR XI (21.12.2026)

Einschätzung von Claude Code, **keine Note**. Der Stand ist nur lokal (`feat/ardor-xi`, nicht gepusht, nicht
deployt). Die Runde-2-Version bleibt unverändert (Tag `runde2-abgabe`, `main`).

| Punkt                                | Status | Nachweis / was fehlt                                                               |
| ------------------------------------ | ------ | ---------------------------------------------------------------------------------- |
| Pakete 10–12 umgesetzt               | ✅     | README 4.1.15, [Designentscheide](designentscheide-ardor-xi.md)                    |
| Tests                                | ✅     | [Testbericht ARDOR XI](testbericht-ardor-xi.md)                                    |
| Vorher/Nachher-Screenshots           | ✅     | `docs/screenshots/ardor-xi/` (ohne Personenbilder)                                 |
| Usability-Test mit Menschen          | 🔲     | [Aufgabenblatt ARDOR XI](aufgabenblatt-ardor-xi.md), inkl. Frage zu den Ranglisten |
| Trainer bestätigt OVR, Mission, Gold | 🔲     | [Offene Fragen 42](offene-fragen.md)                                               |
| Trainer-Code im Netlify-UI           | 🔲     | durch mich, vor einem Push ([Offene Fragen 43](offene-fragen.md))                  |
| Issues A0–A7                         | 🔲     | Entwürfe in [docs/issues/ardor-xi.md](issues/ardor-xi.md), Commits «issue pending» |
| KI-Logbuch: persönliche Felder       | 🔲     | nur durch mich                                                                     |
| Push, PR, Merge, Deployment          | 🔲     | erst nach meiner Freigabe                                                          |

## Stand nach ARDOR XI · Pakete 13–15 (21.12.2026)

Einschätzung von Claude Code, **keine Note**. Nur lokal auf `feat/ardor-xi-13-15` (ab `feat/ardor-xi`), nicht
gepusht, nicht gemergt, nicht deployt.

| Punkt                                                   | Status | Nachweis / was fehlt                                                              |
| ------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| Pakete 13–15 umgesetzt                                  | ✅     | README 4.1.16, [Designentscheide 13–15](designentscheide-13-15.md)                |
| Entwicklungsprozess dokumentiert                        | ✅     | [Entwicklungsprozess](entwicklungsprozess.md); Reflexionsfelder 🔲 nur durch mich |
| Tests                                                   | ✅     | [Testbericht 13–15](testbericht-ardor-xi-13-15.md)                                |
| Vorher/Nachher-Screenshots                              | ✅     | `docs/screenshots/ardor-xi-13-15/` (Beispieldaten, nur gezeichnete Figuren)       |
| Lokale Bilder nicht im Repo und nicht im Build          | ✅     | `.gitignore`, `scripts/build-schutz.js` mit Test                                  |
| Usability-Test mit Menschen                             | 🔲     | [Aufgabenblatt 13–15](aufgabenblatt-ardor-xi-13-15.md)                            |
| Trainer bestätigt Gewichte, Kategorien, Captain-Vergabe | 🔲     | [Offene Fragen 47–49](offene-fragen.md)                                           |
| Bildrechte für spätere Veröffentlichung                 | 🔲     | [Offene Frage 53](offene-fragen.md)                                               |
| Issues für 13–15                                        | 🔲     | Commits «issue pending» ([Offene Frage 54](offene-fragen.md))                     |
| KI-Logbuch: persönliche Felder                          | 🔲     | nur durch mich                                                                    |
| Push, PR, Merge, Deployment                             | 🔲     | erst nach meiner Freigabe                                                         |

## Stand nach Codex-Review und Paket 16 (21.12.2026)

Einschätzung von Claude Code, **keine Note**. Nur lokal auf `feat/ardor-xi-16-quality` (ab `cdc3500`), nicht
gepusht, nicht gemergt, nicht deployt.

| Punkt                                                  | Status | Nachweis / was fehlt                                          |
| ------------------------------------------------------ | ------ | ------------------------------------------------------------- |
| Codex-Befunde P1–P8 behoben                            | ✅     | [Testbericht 16](testbericht-ardor-xi-16.md), Abschnitt 1     |
| Paket 16 P1 umgesetzt (B1–B7)                          | ✅     | README 4.1.17, [Designentscheide 16](designentscheide-16.md)  |
| Paket 16 P2 (B8, B9, Planungsfelder)                   | 🔲     | [Offene Frage 61](offene-fragen.md)                           |
| Tests inkl. paralleler Anfragen                        | ✅     | [Testbericht 16](testbericht-ardor-xi-16.md)                  |
| Screenshots als JPEG                                   | ✅     | `docs/screenshots/ardor-xi-16/` (Beispieldaten)               |
| Wappen und Trikotbilder lokal, Build geprüft           | ✅     | `npm run build`, `npm run pruefe:repo`                        |
| Schriftliche Freigabe Wappen, Rechte Trikotbilder      | 🔲     | [Offene Fragen 56, 57](offene-fragen.md)                      |
| `CO_TRAINER_CODE` in Netlify                           | 🔲     | nur durch mich ([Offene Frage 58](offene-fragen.md))          |
| Trainertest mit Menschen                               | 🔲     | [Aufgabenblatt Trainertest](aufgabenblatt-ardor-xi-16.md)     |
| Issues für Paket 16                                    | 🔲     | Commits «issue pending» ([Offene Frage 62](offene-fragen.md)) |
| KI-Logbuch und Entwicklungsprozess: persönliche Felder | 🔲     | nur durch mich                                                |
| Push, PR, Merge, Deployment                            | 🔲     | erst nach meiner Freigabe                                     |

## Paket 17 · Lokaler Stand

- [x] [Gestaltung und Bildherkunft](designentscheide-17.md) sowie [technische Prüfungen](testbericht-ardor-xi-17.md) dokumentiert.
- [ ] Persönliche Bewertung im KI-Log und Reflexion ergänzen. Bildnutzung für die Abgabe prüfen.
- [x] Vollständige E2E-Prüfung vor dem Push (321 bestanden, 11 übersprungen, Exit 0).
- [ ] Veröffentlichung prüfen, Vorschau auf echtem Handy und Folgetest mit Versionsangabe.

## Abgabe

| Bestandteil               | Anforderung                                                                             | Status | Nachweis / Hinweis                                                            |
| ------------------------- | --------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- |
| GitHub-Repository (URL)   | Sourcecode und Projektdokumentation (.md, Moodle-Vorlage), Zugang für alle Dozierenden  | ✅     | [github.com/abi262/fcwb-app](https://github.com/abi262/fcwb-app) (öffentlich) |
| ZIP-Datei des Repositorys | wie oben                                                                                | 🔲     | Anleitung unten                                                               |
| Video (Datei)             | Kommentierter Walkthrough, Funktionalität **vollständig**; nicht über Vorgehen und Code | 🔲     | Gliederung unten                                                              |
| Video: Dauer              | ca. 5 Min., max. 10 Min.                                                                | 🔲     | Ziel 6–7 Min.                                                                 |
| Video: Sprache            | Hochdeutsch, Schweizerdeutsch oder Englisch, **selbst gesprochen** (keine KI-Audiospur) | 🔲     | Ich muss nicht zu sehen sein                                                  |
| Frist                     | gemäss Moodle                                                                           | 🔲     | 10.01.2027                                                                    |

**ZIP erstellen** (vom finalen Stand auf `main`, ohne `node_modules`, `.env` und Build-Ordner):

```powershell
git archive --format=zip --output=fcwb-app.zip main
```

`git archive` nimmt nur versionierte Dateien, deshalb fehlen `.env` und `node_modules` automatisch. Alternative:
auf GitHub «Code → Download ZIP». ZIP danach öffnen und prüfen, dass `README.md`, `src/` und `docs/` enthalten
sind und keine `.env`.

## Rahmen & Tools

| Vorgabe                             | Status | Nachweis                                                           |
| ----------------------------------- | ------ | ------------------------------------------------------------------ |
| Einzelarbeit                        | ✅     | README Projektübersicht                                            |
| SvelteKit 3 (JavaScript)            | ✅     | `package.json`, README 3.4.2                                       |
| Visual Studio Code                  | ✅     | README 6.1 / 5 (Commits in VS Code)                                |
| Git & GitHub, Zugang für Dozierende | ✅     | öffentliches Repository                                            |
| KI-Einsatz vollständig dokumentiert | ⚠️     | README Kap. 6 (Stand 30.11.), KI-Logbuch laufend; 🔲-Felder        |
| Online zugänglich                   | ✅     | [fcwb-rueckrunde.netlify.app](https://fcwb-rueckrunde.netlify.app) |

## Methodik-Phasen

| Phase             | Anforderung                                                        | Status | Nachweis                |
| ----------------- | ------------------------------------------------------------------ | ------ | ----------------------- |
| Understand/Define | Problem- und Zielraum, Bedürfnisse, Ausgangslage und Ziele         | ✅     | README Kap. 1, 3.1      |
| Sketch            | Varianten skizzieren, Unterschiede dokumentieren                   | ⚠️     | README 3.2 (Fotos 🔲)   |
| Decide            | Variante und Kriterien, Workflows, Referenz-Mockup                 | ✅     | README 3.3, Figma-Links |
| Prototype         | Kernfunktionalität gemäss Übungsumfang                             | ✅     | README 3.4, Live-App    |
| Validate          | Mit Nutzenden prüfen, Beobachtungen und Kennzahlen, Verbesserungen | 🔲     | README 3.5 (Plan steht) |

## Mindestanforderungen (Voraussetzung zum Bestehen)

| Anforderung                                                    | Status | Nachweis                                                 |
| -------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| Mindestumfang gemäss Übungen erfüllt und dokumentiert          | ✅     | README 2, 3.4; Workflows A–C; E2E-Tests                  |
| Online zugängliche App                                         | ✅     | Live-App                                                 |
| Repository mit Code und Doku vollständig, für Dozierende offen | ✅     | GitHub (öffentlich)                                      |
| Evaluation mit Auswertung gemäss Übungen                       | 🔲     | SW14; README 3.5                                         |
| Rechtliche Rahmenbedingungen (u. a. Urheberrecht)              | ✅     | README Kap. 7 (Quellen, Lizenzen, Wappen mit Zustimmung) |
| KI-Einsatz verantwortungsvoll und transparent                  | ⚠️     | README Kap. 6 aktualisieren; KI-Logbuch                  |

## Bewertungsraster A – Mindestumfang (60 P.)

| Kriterium (Punkte)                        | Worauf geachtet wird                                                               | Status | Nachweis                                                     |
| ----------------------------------------- | ---------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------ |
| Kernfunktionalität & techn. Qualität (15) | Mindestumfang, Daten erfassen/bearbeiten, nachvollziehbare Code-Struktur           | ✅     | README 3.4.2, `src/lib/db.js`, Workflows A–C                 |
| Nutzerzentrierung & Bedienbarkeit (15)    | Klare Workflows, Konsistenz, hilfreiches Feedback; Mockup erstellt und verwendet   | ✅     | README 3.3, 3.4.1 (Abweichungen), Meldungen mit «Rückgängig» |
| Vorgehen (15)                             | Phasenbasiert, Qualität der Artefakte, begründete Entscheide                       | ⚠️     | README Kap. 3 (Skizzen-Fotos 🔲)                             |
| Evaluation (10)                           | Planung, Durchführung, Auswertung; Evidenz; Verbesserungen                         | 🔲     | Planung ✅ (usability-test.md); Durchführung SW14            |
| Dokumentation & Video (5)                 | Vollständig, Screenshots mit Beschreibung, Video zeigt alle Workflows, KI-Vorgehen | ⚠️     | Screenshots in 3.4.1/4.1; Video 🔲; Kap. 6 aktualisieren     |

## Bewertungsraster B – Erweiterungen (40 P.)

| Kriterium (Punkte)                    | Status | Nachweis                                                                                         |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------ |
| Hohe Qualität im Mindestumfang (10)   | ⚠️     | Unit- und E2E-Tests, CI, Lighthouse, A11y (README 3.4.3, 4.2.1, 4.2.2); Auswertung nach dem Test |
| Produkt-/Funktions-Erweiterungen (15) | ✅     | README 4.1.1 Motivation, 4.1.2 Trainingspläne, 4.1.3 Gestaltung (je nach Schema mit Screenshots) |
| Zusätzliche Methoden/Artefakte (10)   | ⚠️     | README 4.2.3 User Stories (MoSCoW) und Kano; Benchmark 3.1; Kano-Ergebnis nach dem Test 🔲       |
| Projektorganisation (5)               | ✅     | README Kap. 5: Issues pro Arbeitspaket, Feature-Branches, PRs mit CI und Deploy Preview          |

**Schema-Check Kap. 4:** Jede Erweiterung hat die Felder in dieser Reihenfolge: Beschreibung & Nutzen · Abgrenzung
zum Mindestumfang · Umsetzung · Nachweise · Bezug zur Evaluation. Nachweis wenn möglich als erläuterter
Screenshot, bei Code mit Codestellen. Vor der Abgabe für 4.1.1–4.2.3 nochmals prüfen: 🔲

## Video-Drehbuch (Stand 26.12.2026)

Vorgabe: etwa 5 Minuten, höchstens 10, selbst gesprochen, nur Funktionen. Kein Code und kein Vorgehen. Die Sätze sind Vorschläge.
Vorher die Testdaten frisch laden und den Trainer-Code **nicht** im Bild eintippen.

| Zeit      | Zeigen                                                                                                      | Sagen (Vorschlag)                                                                        |
| --------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 0:00–0:25 | «Wer bist du?», Spieler wählen                                                                              | «Die App hilft uns Spielern der 2. Mannschaft, in der Winterpause selbst zu trainieren.» |
| 0:25–0:50 | «Heute»: nächste Einheit, Woche, Teamziel                                                                   | «Ich sehe sofort, was heute ansteht und warum.»                                          |
| 0:50–1:35 | **Workflow A:** Einheit öffnen, Schritte, «Erledigt», «Rückgängig», nochmals «Erledigt»                     | «Ein Fehler lässt sich sofort korrigieren.»                                              |
| 1:35–2:00 | **Workflow B:** andere Einheit, «Auslassen», neutrale Meldung                                               | «Auslassen ist in Ordnung. Es gibt keinen Tadel und keinen Punkt.»                       |
| 2:00–2:25 | «Andere Aktivität» eintragen                                                                                | «Ein Spiel mit Kollegen zählt auch.»                                                     |
| 2:25–3:00 | Profil › Ganzkörper, Kabine, Trikotstufen                                                                   | «Mit Saisonpunkten schalte ich Trikots frei. Sie ändern nur das Aussehen.»               |
| 3:00–3:25 | Training › Saisonreise, Team › Taktik und Spielplan                                                         | «Hier sehe ich den Weg bis zum Saisonstart und meine Rolle.»                             |
| 3:25–4:30 | **Workflow C:** Trainer, neue Einheit leer absenden, Fehler, speichern, bearbeiten, löschen mit Bestätigung | «Der Trainer plant die Einheiten. Fehler stehen direkt am Feld.»                         |
| 4:30–4:50 | Trainer › Aufstellung                                                                                       | «Auch die Aufstellung entsteht hier.»                                                    |
| 4:50–5:00 | «Heute»                                                                                                     | «Das ist ARDOR XI.»                                                                      |

Wird es zu lang, zuerst die Aufstellung und die Saisonreise weglassen. Die
«Rangliste der Woche» lohnt sich im Video, weil sie aus der Evaluation entstand. **Dabei sagen, dass die Spieler erfunden sind.**
