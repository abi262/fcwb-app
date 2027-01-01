# Abgabe-Checkliste (finale Abgabe 10.01.2027)

> Erstellt am 08.12.2026 nach «PT Projekt – Anforderungen und Bewertung» (Aufgabenstellung, Rahmen, Abgabe,
> Bewertungsraster). Massgeblich bleiben Moodle und die Kleinklasse. Status: ✅ erfüllt · ⚠️ teilweise / prüfen ·
> 🔲 offen. Nachweise verweisen auf das [README](../README.md).

## Aktueller Stand (01.01.2027, Paket 32)

Bewertung je Kriterium: [Nachweismatrix](nachweismatrix.md#bewertungsmatrix-29122026). **Das ist die einzige gültige Aufgabenliste.** Alle weiteren Abschnitte sind **historisch**, ausser
«Veröffentlichung», «Abgabe» und «Video-Drehbuch». Die Abgabeversion ist seit dem 01.01.2027 mit [PR #59](https://github.com/abi262/fcwb-app/pull/59) auf `main` und [live](https://fcwb-rueckrunde.netlify.app).

**Nur ich kann das erledigen, in dieser Reihenfolge:**

| Nr. | Aufgabe                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Pflicht?  | Betrifft                  | Bis                         |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------- | --------------------------- |
| 1   | ✅ Paket 30 angesehen und Push auf PR #59 freigegeben (30.12.2026). Vorschau auf dem Handy ansehen                                                                                                                                                                                                                                                                                                                                                                                                                         | empfohlen | Qualität, Bedienbarkeit   | 31.12.                      |
| 2   | ✅ Abschlusstest mit einem Spieler und einem Trainer durchgeführt ([Ergebnisse](usability/abschlusstest-30.md#ergebnisse)). Weitere Personen sind freiwillig                                                                                                                                                                                                                                                                                                                                                               | nein      | Evaluation, Bedienbarkeit | 06.01.                      |
| 3   | ✅ [Selbsttest mit VoiceOver](usability/screenreader-test.md#ergebnis) auf dem eigenen iPhone, fünf von fünf Aufgaben bestanden                                                                                                                                                                                                                                                                                                                                                                                            | empfohlen | Bedienbarkeit             | 06.01.                      |
| 4   | ✅ Ergebnisse des Abschlusstests eingetragen (mündlich, aus der Erinnerung, am 30.12.2026 je Aufgabe berichtigt, Einverständnis liegt vor). Fehlendes ist als [nicht erhoben](usability/abschlusstest-30.md#was-nicht-erhoben-wurde) ausgewiesen                                                                                                                                                                                                                                                                           | nein      | Evaluation, Datenschutz   | 02.01.                      |
| 5   | ✅ Issue #43 ohne Vornamen, Titel und Beschreibung von PR #59 nachgeführt (01.01.2027). Der Bearbeitungsverlauf von #43 zeigt die alte Fassung noch. Offen: Issues und alte PRs nach dem Merge schliessen ([Bereinigungsplan](issues/bereinigungsplan.md))                                                                                                                                                                                                                                                                 | empfohlen | Datenschutz, Organisation | 07.01.                      |
| 6   | ✅ [Veröffentlicht](#veröffentlichung-der-abgabeversion) am 01.01.2027, beide Trainer-Anmeldungen und die Workflows A bis C funktionieren live, Lighthouse gemessen ([Messung 10](lighthouse/README.md#messung-10--veröffentlichte-app-01012027)). Das Netlify-Abzeichen verdeckte auf dem Handy «Team» und «Profil», korrigiert in PR #62 ([Frage 86](offene-fragen.md)). Nach dem Merge prüfe ich es auf dem Handy nach. Empfohlen bleibt, die Form von `DB_URI` anzusehen ([Bewertung](sicherheit-datenbanktreiber.md)) | **ja**    | Mindestanforderung        | 07.01.                      |
| 7   | Trainer-Code und Co-Trainer-Code nur in die Texteingabe der Moodle-Abgabe schreiben, nie ins Repository                                                                                                                                                                                                                                                                                                                                                                                                                    | **ja**    | Kernfunktion              | 08.01.                      |
| 8   | ✅ Video fertig (01.01.2027): 5:00 Minuten, selbst gesprochen, alle drei Workflows ([Prüfung](#geprüftes-video))                                                                                                                                                                                                                                                                                                                                                                                                           | **ja**    | Dokumentation und Video   | 08.01.                      |
| 9   | ZIP auf GitHub herunterladen, prüfen und mit Video, URL und Code auf Moodle abgeben ([Vorgaben](#abgabe))                                                                                                                                                                                                                                                                                                                                                                                                                  | **ja**    | Abgabe                    | 09.01., Frist 10.01., 23:59 |
| 10  | ✅ README ohne offene Angaben. Offen: fünf Zeilen im [Entscheidungsregister](entscheide.md) und Einzelpunkte im [KI-Logbuch](ki-einsatz.md) bestätigen oder streichen                                                                                                                                                                                                                                                                                                                                                      | empfohlen | Vorgehen, KI-Deklaration  | 08.01.                      |
| 11  | Bestätigen, dass im Nachtest alle die Vorschau #59 benutzten, und Testtage des Folgetests nachsehen (Zeiten in Forms). WhatsApp-Chat des Trainers vom 15.11. privat sichern (vorhanden, Frage 80)                                                                                                                                                                                                                                                                                                                          | empfohlen | Evaluation, Vorgehen      | 08.01.                      |
| 12  | [Namen in der alten Live-Datenbank](#namen-in-der-alten-live-datenbank-prüfen) `fcwbDB` prüfen                                                                                                                                                                                                                                                                                                                                                                                                                             | empfohlen | Datenschutz               | 07.01.                      |

**Nicht mehr in dieser Datei:** Was nach dem letzten Commit passiert (Merge, Handyprüfung, ZIP, Hochladen), trage ich hier nicht mehr ein. Sonst wäre das ZIP wieder veraltet.

**Nicht nachholbar, als Grenze dokumentiert:** SUS von N2, Zeiten und Hinweise pro Aufgabe im Nachtest, Issues zum richtigen Zeitpunkt für die Pakete 07 bis 23. Im Abschlusstest: Protokoll, Einzelzeiten, SUS und die [offenen Punkte je Aufgabe](usability/abschlusstest-30.md#aufgaben).

## Veröffentlichung der Abgabeversion

**Erledigt am 01.01.2027:** Die Live-App zeigt `9b4322d` mit der Datenbank `fcwbDB_demo` ([Prüfbericht](testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027)). Der folgende Text beschreibt die Vorbereitung.

**Warum die Live-App bis dahin alt war:** Sie zeigte den Commit `d04f4d3` vom 20.12.2026. Netlify baut sie aus `main`, und die neuen Pakete lagen nur in den PRs #52 und #59.

**Warum ein Merge allein nicht genügt:**

| Hindernis                                                                                   | Folge nach einem blossen Merge                                                          | Codestelle                                              |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Die Live-App benutzt `fcwbDB`. Eigene Demos sind dort gesperrt                              | «Meine Reise starten» fehlt, auch die Beispielprofile lassen sich nicht als Demo öffnen | `demoErlaubt()` in [demo.js](../src/lib/server/demo.js) |
| In `fcwbDB` fehlt der Beispielkader. Das Seed-Skript lehnt diese Datenbank ab               | Nur wenige Spieler, leere Rangliste und Aufstellung                                     | [seed.js](../scripts/seed.js)                           |
| Der Trainer-Code ist nur für Vorschauen eingerichtet (in Netlify nachgesehen am 27.12.2026) | Trainer-Bereich bleibt geschlossen, Workflow C ist nicht prüfbar                        | [rolle.js](../src/lib/server/rolle.js)                  |

**Entschieden am 30.12.2026 (ich): Weg A, eigene Datenbank `fcwbDB_demo`.** Die Einrichtung liegt in [`netlify.toml`](../netlify.toml) und wirkt erst mit dem Merge. Die alte Datenbank `fcwbDB` bleibt unberührt. Weg B steht
nur noch zum Vergleich da.

|          | A: eigene Beispieldatenbank `fcwbDB_demo` (gewählt)                                                             | B: Datenbank der Vorschau `fcwbDB_preview`                                         |
| -------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Trennung | Produktion, Vorschau und Tests haben je eine eigene Datenbank                                                   | Produktion und Vorschau teilen sich eine                                           |
| Risiko   | Kleine Codeänderung: Der erste Produktions-Build füllt die leere Datenbank einmal, spätere Builds ändern nichts | **Jeder Vorschau-Build löscht die Daten der Live-App**, auch während der Bewertung |
| Aufwand  | eingebaut, vor dem Merge auf PR #59 prüfen                                                                      | keine Codeänderung                                                                 |
| Geprüft  | Regeln mit Unit-Tests. Der erste Lauf auf Netlify ist **nicht** geprüft                                         | Datenbank läuft seit dem 22.12. in der Vorschau                                    |

Nur `DB_NAME` zu ändern genügt für A nicht: Eine leere Datenbank zeigt die Startseite, der Trainer-Bereich meldet aber einen Fehler (lokal geprüft am 30.12.2026).

1. [x] Weg A gewählt und eingebaut (30.12.2026). CI auf PR #59 bestanden (`a880f5d`).
2. [x] Netlify, Projekt `fcwb-rueckrunde`: Guthaben angesehen, zuletzt 299 Credits (meine Angabe, 31.12.2026). Das bezahlte Abo ist nicht mehr aktiv. Direkt vor dem Merge nochmals ansehen: Es muss für den Produktions-Build und die Zeit bis nach der Bewertung reichen.
3. [x] **Environment variables**, Kontext **Production**: `TRAINER_CODE` und `CO_TRAINER_CODE` gesetzt (meine Angabe, 30.12.2026). Ob die Anmeldung damit klappt, zeigt erst der Test nach dem Produktions-Build. Vorgabe: je mindestens 8 Zeichen, verschieden. `DB_NAME` steht in `netlify.toml`,
       darum in Netlify **kein** anderes `DB_NAME` für Production setzen.
4. [x] Berechtigungen des Datenbankkontos in MongoDB Atlas geprüft (meine Angabe, 31.12.2026). Den Beweis liefert erst der Produktions-Build, der `fcwbDB_demo` füllt.
5. [x] Den heutigen Production-Deploy notieren (Commit `d04f4d3`), das ist der Rückweg.
6. [x] (01.01.2027, `9b4322d`) PR #59 mergen, ohne Squash und ohne Rebase. Erst nach Schritt 3, weil `DB_NAME` beim Build fest eingesetzt wird.
7. [x] **Stand 01.01.2027:** Datenbank gefüllt, Workflow A bis C, Rangliste, Sperre und beide Anmeldungen geprüft. Im Build-Protokoll nachsehen: `Beispieldaten in "fcwbDB_demo" gespeichert`. Fehlt die Zeile oder bricht der Build ab, bleibt die alte Version online. Dann live prüfen, in einem privaten Fenster auf dem Handy: Startseite mit «Meine Reise starten» · Beispielprofil öffnen · Workflow A mit «Rückgängig» · Workflow B · `/team/rangliste` mit Namen ·
       `/trainer` ohne Code gesperrt · mit Code offen · Workflow C: erfassen, ändern, löschen · Seite neu laden, Stand bleibt.
8. [ ] Alte PRs #37, #44 und #45 schliessen (#52 ist mit #59 übernommen). Bei Weg B **danach keinen PR mehr bauen**.
9. [x] README anpassen (Versionen, Testzugänge). Reine Doku-Änderungen lösen keinen Netlify-Build aus.
10. [ ] Kurz vor der Bewertung als Trainer «Testdaten zurücksetzen»: Die Beispieldaten altern, die Rangliste der Woche ist sonst leer.

**Mögliche gegenseitige Beeinflussung, solange Personen testen oder bewerten:**

| Was                                                              | Getrennt pro Person?        | Folge                                                       |
| ---------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------- |
| Beispielprofil und eigene Demo: Status, Trikot, eigene Einheiten | ja, eigene Kopie für 7 Tage | keine Beeinflussung                                         |
| «Gemeinsame Beispielspieler»                                     | nein                        | nicht für Tests verwenden                                   |
| Trainer: Einheiten, Aufgebot, Aufstellung, Teamziel              | nein                        | nur eine Person gleichzeitig als Trainer                    |
| «Testdaten zurücksetzen»                                         | nein                        | wirkt auf alle gemeinsamen Daten, laufende Demos bleiben    |
| Neuer Vorschau-Build eines PRs                                   | nein                        | lädt `fcwbDB_preview` neu, also auch die Live-App bei Weg B |

**Rückweg:** In Netlify unter «Deploys» den vorherigen Production-Deploy wieder veröffentlichen.
**Am 27.12.2026 nur lesend geprüft:** In Production ist nur `DB_URI` gesetzt. `DB_NAME`, `TRAINER_CODE` und `CO_TRAINER_CODE` fehlen dort. **Nachtrag 30.12.2026:** Beide Trainer-Codes habe ich seither eingerichtet. Es wurden
keine Werte angezeigt und nichts geändert. **Nicht geprüft:** ob `DB_URI` in Production auf `fcwbDB_preview` zugreifen darf.
**Verworfen:** `fcwbDB` neu füllen (überschreibt Daten und bräuchte eine Lockerung der Seed-Sperre) und nur die Vorschau abgeben (die Live-Adresse und
`main` blieben veraltet).

### Namen in der alten Live-Datenbank prüfen

Vorbereitet am 30.12.2026, **nicht ausgeführt**. [`namen-pruefung.js`](../scripts/namen-pruefung.js) liest nur und zeigt nur Zahlen, keine Namen, Texte oder Kennungen. Ich starte es selbst im Projektordner mit der `.env`:

```powershell
node --env-file=.env scripts/namen-pruefung.js --nur-lesen
```

1. [ ] «davon andere Namen» ist 0: Die Profile enthalten nur bekannte Beispielnamen. Ist die Zahl grösser, in MongoDB Atlas unter `fcwbDB` → `spieler` selbst nachsehen. Es kann auch ein harmloser Beispielname sein.
2. [ ] Freiwillig auch die Texte prüfen: echte Namen in eine Datei **ausserhalb** des Projektordners schreiben, eine Zeile pro Name, und `--namen=C:/privat/namen.txt` anhängen. Die Datei danach löschen.
3. [ ] Nur das Ergebnis eintragen, zum Beispiel «0 andere Namen», nie die Namen.

Nach dem Merge benutzt die App `fcwbDB` nicht mehr. Ob ich die alte Datenbank dann lösche, entscheide ich nach der Bewertung.

**ZIP prüfen (nach dem letzten Commit):**

- [ ] Auf GitHub den Branch `main` wählen, dann **Code → Download ZIP**. Die Datei nicht selbst packen und nicht verändern
- [ ] ZIP in einen leeren Ordner entpacken. Darin liegt ein Ordner `fcwb-app-main`, `README.md` steht direkt in diesem Ordner
- [x] Dateigrösse: Moodle erlaubt höchstens 1 GB pro Datei und fünf Anhänge (von mir bestätigt, 01.01.2027). Abgegeben werden zwei Dateien: das ZIP (Probe rund 52 MB) und das Video (26 MB)
- [ ] README, `src/`, `docs/` und `package-lock.json` sind drin
- [ ] Keine `.env`, kein `node_modules`, keine Bilder aus `static/lokal`
- [ ] Letzter Commit auf GitHub notiert, danach nichts mehr auf `main` geändert
- [ ] Links und Bilder im README in einem privaten Browserfenster auf GitHub angesehen

<details>
<summary><b>Historische Zwischenstände vom 08. bis 22.12.2026</b> (nicht mehr gültig)</summary>

## Stand 22.12.2026, Paket 23 (historisch)

Der aktuelle Abgleich mit dem Bewertungsraster steht in der [Nachweismatrix](nachweismatrix.md). Die Abschnitte
darunter sind **historische Zwischenstände** und werden nicht mehr nachgeführt.

| Punkt                                                                       | Status                                            | Wo / wer                                                                                            |
| --------------------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Paket 18 lokal umgesetzt und geprüft                                        | ✅                                                | [Prüfbericht 18](testbericht-ardor-xi-18.md)                                                        |
| Lokaler Commit Paket 18                                                     | ✅                                                | `ff06e33`                                                                                           |
| Paket 19 (Endkontrolle) lokal umgesetzt und geprüft                         | ✅                                                | [Prüfbericht 19](testbericht-ardor-xi-19.md)                                                        |
| README 4.1.x und 4.2.x exakt nach Schema der Vorlage                        | ✅                                                | Paket 19, Skriptprüfung im [Prüfbericht 19](testbericht-ardor-xi-19.md)                             |
| Paket 21 (Feinschliff vor der Evaluation) lokal umgesetzt und geprüft       | ✅                                                | [Prüfbericht 21](testbericht-ardor-xi-21.md)                                                        |
| Paket 22 (Rückmeldungen, Startseite) lokal umgesetzt und geprüft            | ✅                                                | [Prüfbericht 22](testbericht-ardor-xi-22.md), nicht gepusht                                         |
| Startbild: Werkzeug, Datum und fiktive Figur bestätigt                      | ✅                                                | [KI-Logbuch](ki-einsatz.md)                                                                         |
| Startbild: Eingaben, Werkzeug und Varianten A–D dokumentiert                | ✅                                                | [KI-Logbuch](ki-einsatz.md), [Designentscheide 22](designentscheide-22.md)                          |
| Persönliche Begründung für Variante D bestätigt                             | ✅                                                | [Designentscheide 22](designentscheide-22.md#startbild-vier-varianten-und-auswahl)                  |
| Paket 23: Nachtest mit Spieler und Trainer, Feedbacktabelle ergänzen        | 🔲                                                | ich ([Nachtest: Plan und Druckvorlage](usability/nachtest.md))                                      |
| Paket 23: Nutzungsrechte der KI-Bilder vor dem Push bestätigen              | ✅                                                | ich ([Offene Frage 70](offene-fragen.md))                                                           |
| Paket 23: Übungstexte und acht Zeichnungen fachlich prüfen                  | 🔲                                                | Trainer ([Offene Frage 68](offene-fragen.md))                                                       |
| Hüftheben: Haltung in den drei Zeichnungen prüfen                           | 🔲                                                | Trainer                                                                                             |
| Nachprüfung Paket 22 mit 2–3 Personen                                       | 🔲                                                | ich ([drei Fragen](designentscheide-22.md#kurze-nachprüfung-23-personen))                           |
| Trainer-Codes in Netlify gesetzt und neu gebaut (nur Deploy Previews)       | ✅                                                | 22.12.2026, `adf7ffd`, mit eigener Freigabe                                                         |
| Trainer- und Co-Trainer-Zugang technisch geprüft (lokal, Netlify-Bundle)    | ✅                                                | [Prüfbericht 21, 4a](testbericht-ardor-xi-21.md)                                                    |
| Anmeldung beider Rollen in der Vorschau geprüft                             | ✅                                                | automatisiert, [Testbericht 4a](testbericht-ardor-xi-21.md)                                         |
| Digitaler Fragebogen: Word-Import, Excel-Auswertung, WhatsApp-Text erstellt | ✅                                                | lokal im Paket-21-Ordner, nicht im Repository                                                       |
| Fragebogen in Microsoft Forms anlegen und Link prüfen                       | 🔲                                                | ich                                                                                                 |
| Trainer-Code: Weg zu den Dozierenden festlegen (README Testzugänge)         | 🔲                                                | ich                                                                                                 |
| Bildwerkzeug und Datum der Porträts und Ganzkörperfiguren bestätigen        | ✅ ChatGPT (29.12.2026), Datum nicht festgehalten | ich (README 6.1)                                                                                    |
| Push von Paket 21 nach `feat/ardor-xi` (Vorschau #52)                       | ✅                                                | `9972699`, mit eigener Freigabe                                                                     |
| Merge und Deployment der Live-App                                           | 🔲                                                | ich, nur nach eigener Freigabe                                                                      |
| Abgegebene Version festlegen (Live-Stand Runde 2 oder ARDOR XI)             | 🔲                                                | ich                                                                                                 |
| Folgetest mit Spielern durchführen und auswerten                            | 🔲                                                | ich; Vorlagen im Übergabepaket 18 und [Aufgabenblätter](aufgabenblatt-ardor-xi.md)                  |
| Persönliche Felder im KI-Logbuch, Reflexion 6.3                             | 🔲                                                | ich                                                                                                 |
| Inspiration «Life Reset» (Entwicklungsprozess, Station 2) selbst prüfen     | 🔲                                                | ich ([Fragen in der Nachweismatrix](nachweismatrix.md#fragen-an-mich-nur-ich-kann-sie-beantworten)) |
| Issues aus [Entwürfen](issues/paket-18.md) anlegen                          | 🔲                                                | ich                                                                                                 |
| Video (5–10 Min., selbst gesprochen, alle Workflows)                        | 🔲                                                | ich                                                                                                 |
| Finales ZIP aus dem abgegebenen Commit (`git archive`)                      | 🔲                                                | nach dem letzten Test                                                                               |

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
| Bildrechte für spätere Veröffentlichung                 | ✅     | [Offene Frage 53](offene-fragen.md)                                               |
| Issues für 13–15                                        | 🔲     | Commits «issue pending» ([Offene Frage 54](offene-fragen.md))                     |
| KI-Logbuch: persönliche Felder                          | 🔲     | nur durch mich                                                                    |
| Push, PR, Merge, Deployment                             | 🔲     | erst nach meiner Freigabe                                                         |

## Stand nach Codex-Review und Paket 16 (21.12.2026)

Einschätzung von Claude Code, **keine Note**. Nur lokal auf `feat/ardor-xi-16-quality` (ab `cdc3500`), nicht
gepusht, nicht gemergt, nicht deployt.

| Punkt                                                  | Status | Nachweis / was fehlt                                                                   |
| ------------------------------------------------------ | ------ | -------------------------------------------------------------------------------------- |
| Codex-Befunde P1–P8 behoben                            | ✅     | [Testbericht 16](testbericht-ardor-xi-16.md), Abschnitt 1                              |
| Paket 16 P1 umgesetzt (B1–B7)                          | ✅     | README 4.1.17, [Designentscheide 16](designentscheide-16.md)                           |
| Paket 16 P2 (B8, B9, Planungsfelder)                   | 🔲     | [Offene Frage 61](offene-fragen.md)                                                    |
| Tests inkl. paralleler Anfragen                        | ✅     | [Testbericht 16](testbericht-ardor-xi-16.md)                                           |
| Screenshots als JPEG                                   | ✅     | `docs/screenshots/ardor-xi-16/` (Beispieldaten)                                        |
| Wappen und Trikotbilder lokal, Build geprüft           | ✅     | `npm run build`, `npm run pruefe:repo`                                                 |
| Schriftliche Freigabe Wappen, Rechte Trikotbilder      | 🔲     | [Offene Fragen 56, 57](offene-fragen.md)                                               |
| `CO_TRAINER_CODE` in Netlify                           | ⚠️     | eingerichtet (30.12.2026), nach dem Build prüfen ([Offene Frage 58](offene-fragen.md)) |
| Trainertest mit Menschen                               | 🔲     | [Aufgabenblatt Trainertest](aufgabenblatt-ardor-xi-16.md)                              |
| Issues für Paket 16                                    | 🔲     | Commits «issue pending» ([Offene Frage 62](offene-fragen.md))                          |
| KI-Logbuch und Entwicklungsprozess: persönliche Felder | 🔲     | nur durch mich                                                                         |
| Push, PR, Merge, Deployment                            | 🔲     | erst nach meiner Freigabe                                                              |

## Paket 17 · Lokaler Stand

- [x] [Gestaltung und Bildherkunft](designentscheide-17.md) sowie [technische Prüfungen](testbericht-ardor-xi-17.md) dokumentiert.
- [ ] Persönliche Bewertung im KI-Log und Reflexion ergänzen. Bildnutzung für die Abgabe prüfen.
- [x] Vollständige E2E-Prüfung vor dem Push (321 bestanden, 11 übersprungen, Exit 0).
- [ ] Veröffentlichung prüfen, Vorschau auf echtem Handy und Folgetest mit Versionsangabe.

</details>

## Abgabe

| Bestandteil               | Anforderung                                                                             | Status | Nachweis / Hinweis                                                            |
| ------------------------- | --------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- |
| GitHub-Repository (URL)   | Sourcecode und Projektdokumentation (.md, Moodle-Vorlage), Zugang für alle Dozierenden  | ✅     | [github.com/abi262/fcwb-app](https://github.com/abi262/fcwb-app) (öffentlich) |
| ZIP-Datei des Repositorys | auf GitHub über Code → Download ZIP                                                     | 🔲     | Anleitung unten                                                               |
| Video (Datei)             | Kommentierter Walkthrough, Funktionalität **vollständig**; nicht über Vorgehen und Code | ✅     | [Prüfung](#geprüftes-video)                                                   |
| Video: Dauer              | ca. 5 Min., max. 10 Min.                                                                | ✅     | 5:00 Min.                                                                     |
| Video: Sprache            | Hochdeutsch, Schweizerdeutsch oder Englisch, **selbst gesprochen** (keine KI-Audiospur) | ✅     | Hochdeutsch, von mir gesprochen                                               |
| Frist                     | gemäss Moodle                                                                           | ✅     | Sonntag, 10.01.2027, 23:59 Uhr                                                |

**Vorgaben aus Moodle** (von mir nachgesehen und bestätigt am 30.12.2026):

- [ ] **Datei 1:** Repository als ZIP, heruntergeladen über GitHub → Code → Download ZIP ([Prüfliste](#namen-in-der-alten-live-datenbank-prüfen) unter «ZIP prüfen»)
- [ ] **Datei 2:** Video mit der Präsentation des Prototyps (`ARDOR-XI-Abgabe-5min.mp4`, liegt bereit)
- [ ] **Texteingabe:** URL des Repositorys und die Testzugänge, die nicht im README stehen (Trainer-Code, Co-Trainer-Code). Die Codes stehen nur dort
- [x] Offizielle Dokumentationsvorlage verwendet, Kapitelstruktur unverändert (per Skript mit der Vorlage verglichen)
- [x] `README.md` liegt im obersten Ordner des Repositorys
- [x] Repository öffentlich. Falls ich es je auf privat stelle: Zugang für `mmeisterhans` und `bkuehnis` einrichten
- [ ] Nach dem Hochladen beide Dateien auf Moodle nochmals herunterladen und öffnen

Das eigene Skript `npm.cmd run zip-abgabe` ist nur noch eine Probe vor dem Merge. Abgegeben wird die Datei von GitHub.

<details>
<summary><b>Erster Abgleich mit den Anforderungen vom 08.12.2026</b> (historisch)</summary>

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

</details>

## Geprüftes Video

Geprüft am 01.01.2027 durch Claude Code: 5:00 Minuten, 1080 × 1920, H.264 und AAC, ganz ohne Fehler abspielbar. Inhalt anhand von Standbildern verglichen, den Ton nur gemessen. Gefilmt ist die lokale App mit Beispieldaten. Ihr Code ist gleich wie in der Abgabeversion, nur die Korrektur für das Netlify-Abzeichen (drei Dateien mit CSS) fehlt darin.

| Zeit      | Zu sehen                                                                                   |
| --------- | ------------------------------------------------------------------------------------------ |
| 0:00–0:37 | Startseite, Einführung mit Position und Spielertyp                                         |
| 0:37–1:10 | «Heute» mit 1 von 3 Einheiten, Training mit Timer und Pause                                |
| 1:10–1:36 | **Workflow A:** erledigen, rückgängig machen, nochmals erledigen                           |
| 1:36–1:53 | **Workflow B:** auslassen, Wochenstand bleibt bei 2 von 3                                  |
| 1:53–2:12 | wieder öffnen, andere Aktivität eintragen                                                  |
| 2:12–3:09 | Wochenquiz, Rückblick, Übungsbibliothek, Team, Rangliste, Spielerkarte, Kabine             |
| 3:09–3:32 | Trainer: Plan zuweisen, Teamwoche als Entwurf und Vorschau                                 |
| 3:32–4:20 | **Workflow C:** leeres Formular mit sechs Fehlern, erfassen, ändern, mit Rückfrage löschen |
| 4:20–5:00 | Aufstellung, Spielbericht mit berechneten Minuten, Schluss auf «Heute»                     |

## Video-Drehbuch (Stand 30.12.2026)

> Vorlage für die Planung. Das fertige Video hat einen eigenen Ablauf, siehe [Geprüftes Video](#geprüftes-video).

Vorgabe: etwa 5 Minuten, höchstens 10, selbst gesprochen, nur Funktionen. Kein Code und kein Vorgehen. Die Sätze sind Vorschläge.
Die wichtigsten Beschriftungen sind am 30.12.2026 im Code von Paket 30 nachgesehen. Vor der Aufnahme einmal selbst durchspielen: Gefilmt wird eine gekürzte Fassung von rund 5:15 Minuten mit denselben Workflows. Ihre Klickwege liefen am 31.12.2026 auf dem Stand `62e1764` automatisch durch (iPhone-Ansicht, lokale Testdatenbank). Am 01.01.2027 verglichen: Der Code der veröffentlichten App (`9b4322d`) ist derselbe, die Klickwege gelten also weiter.

**Vorbereitung:** Am einfachsten von Montag bis Freitag, am Wochenende heisst die Karte «Nachholen». Beispieldaten frisch. Schon vorher als Trainer anmelden,
den Code **nie** im Bild eintippen. Als Trainer ein Aufgebot für das nächste Spiel speichern, sonst ist die Aufstellung leer. Fenster in Handybreite oder iPhone-Aufnahme, Mitteilungen aus. Ablauf einmal proben.

| Zeit        | Zeigen (Beschriftung wie in der App)                                                                                                                                         | Sagen (Vorschlag)                                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 0:00–0:25   | Startseite, «App direkt ausprobieren», «Flügel mit laufender Woche», Willkommen mit «Verstanden» schliessen                                                                  | «ARDOR XI hilft uns Spielern der 2. Mannschaft, in der Winterpause selbst zu trainieren. Alle Spieler sind erfunden.» |
| 0:25–0:50   | «Heute»: nächste Einheit mit «Training starten», nächste Belohnung, Woche mit 1 von 3 erledigt, Teamziel                                                                     | «Ich sehe sofort, was als Nächstes ansteht.»                                                                          |
| 0:50–1:30   | **Workflow A:** «Einheit ansehen, verkürzen oder auslassen», Schritte, «Erledigt» (2 von 3), «Rückgängig» (1 von 3), nochmals «Erledigt»                                     | «Ein Fehler lässt sich sofort korrigieren.»                                                                           |
| 1:30–1:55   | **Workflow B:** letzte offene Einheit, zuerst den Knopf «Andere Aktivität» zeigen, dann «Heute auslassen» oder «Auslassen», neutrale Meldung                                 | «Auslassen ist in Ordnung. Es zählt nicht als erledigt, aber es gibt keinen Tadel.»                                   |
| 1:55–2:25   | Dieselbe Einheit «Wieder als offen markieren», dann «Andere Aktivität» eintragen und speichern                                                                               | «Habe ich stattdessen mit Kollegen gespielt, trage ich das ein. Es ersetzt die geplante Einheit und zählt.»           |
| 2:25–2:55   | Team, «Rangliste der Woche», Regel und «Teilnahme verwalten» zeigen, «In der Rangliste mitmachen», danach «Nicht mehr mitmachen»                                             | «Die Rangliste ist freiwillig und am Anfang aus. Sie zählt nur Einheiten aus dem Wochenplan.»                         |
| 2:55–3:25   | Profil mit Ganzkörperfigur, Kabine mit Trikotstufen                                                                                                                          | «Mit Saisonpunkten schalte ich Trikots frei. Sie ändern nur das Aussehen.»                                            |
| 3:25–3:45   | Training › Saisonreise, Team › Spielplan                                                                                                                                     | «Hier sehe ich den Weg bis zum Saisonstart.»                                                                          |
| 3:45–4:45   | **Workflow C:** Trainer › Planung, «+ Neue Einheit erfassen», leer speichern (sechs Fehler), ausfüllen, «Einheit speichern», bearbeiten, löschen mit «Ja, endgültig löschen» | «Der Trainer plant die Einheiten. Fehler stehen direkt am Feld, gelöscht wird erst nach einer Bestätigung.»           |
| 4:45–5:10   | Trainer › Spieltag › Aufstellung: Position antippen, vorgeschlagene Person wählen. Danach Spielbericht                                                                       | «Auch Aufstellung und Spielbericht entstehen hier.»                                                                   |
| Zusatz 25 s | Profil «Neuer Spieler» über «Meine Reise starten»: Position, Training, Spielertyp                                                                                            | «Wer neu beginnt, richtet sich in wenigen Schritten ein.»                                                             |
| Zusatz 25 s | «Heute» › Wochenabschluss: Wochenquiz beantworten, Wochenrückblick zeigen                                                                                                    | «Am Ende der Woche schaue ich kurz zurück.»                                                                           |
| Zusatz 30 s | Trainer › Live und Organisation › Einsätze: nur ansehen                                                                                                                      | «Am Spieltag erfasst der Trainer Ereignisse und verteilt die Einsätze.»                                               |
| 5:10–5:20   | «Heute»                                                                                                                                                                      | «Das ist ARDOR XI.»                                                                                                   |

**Darauf achten:**

- Nach dem Auslassen steht auf der Seite nur «Wieder als offen markieren». «Andere Aktivität» erscheint erst danach wieder.
- **Nicht sagen**, eine andere Aktivität erhöhe die Rangliste nicht: Ersetzt sie eine geplante Einheit, zählt sie. Nicht gezählt werden nur Trainings,
  die man unter Training › «Heute eintragen» selbst erstellt.
- Ein Profil unter «App direkt ausprobieren» startet eine eigene Demo. Was der Trainer erfasst, betrifft den gemeinsamen Beispielspieler und erscheint **nicht** in
  dieser Demo. Darum nicht sagen «der Spieler sieht das jetzt», und die neue Einheit nur im Trainer-Bereich zeigen.
- Die drei Zusätze machen das Video vollständiger, sind aber keine Hauptwege. Mit ihnen dauert es rund 6:40 Minuten.
- Wird es zu lang, zuerst die Zusätze, dann Saisonreise, Spielplan und Aufstellung kürzen. Alle drei Workflows bleiben.
