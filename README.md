# Projektdokumentation - FCWB Rückrunde: individuelle Vorbereitung für die 2. Mannschaft

> **Stand 01.01.2027 (Paket 32):**
>
> - **Abgabeversion:** ARDOR XI mit den Kapiteln 4.1.1 bis 4.1.28, mit [PR #59](https://github.com/abi262/fcwb-app/pull/59) am 01.01.2027 in `main` übernommen.
> - **Veröffentlicht:** [fcwb-rueckrunde.netlify.app](https://fcwb-rueckrunde.netlify.app) zeigt diese Version seit dem 01.01.2027 (Commit `9b4322d`). Danach kam nur eine Darstellungskorrektur für das Handy dazu ([PR #62](https://github.com/abi262/fcwb-app/pull/62)), sonst Dokumentation.
>   Was live geprüft ist, steht im [Prüfbericht](docs/testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027).
> - Datierte Angaben weiter unten («Stand …») beschreiben den damaligen Zustand. Evaluationen gelten für die jeweils genannte Version.
>
> **Schnellzugang für die Bewertung:** [Das Wichtigste in 2 Minuten](#das-wichtigste-in-2-minuten) · [Bewertungsnavigation](#bewertungsnavigation)

[![CI](https://github.com/abi262/fcwb-app/actions/workflows/ci.yml/badge.svg)](https://github.com/abi262/fcwb-app/actions/workflows/ci.yml)

## Das Wichtigste in 2 Minuten

**Problem:** In der Winterpause trainiert die 2. Mannschaft des FCWB ohne gemeinsamen Plan. Aus meiner Erfahrung und den Befragungen fehlen Struktur, Überblick und ein gemeinsames Ziel.

**Lösung:** Die Web-App ARDOR XI zeigt jedem Spieler auf dem Handy, was heute ansteht. Der Trainer plant die Einheiten und bereitet den Spieltag vor.

**Drei Workflows:** Einheit erledigen und korrigieren (A) · Einheit ohne Tadel auslassen (B) · Einheit planen, ändern und löschen als Trainer (C). [Details](#2-lösungsidee)

**So wurde aus Rückmeldungen die App:**

| Beobachtet                                                       | Geändert                                                                                                                                                                                                                                       | Danach                                                                                                                                                                                                                             |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trainer-Bereich schwer zu finden (Runde 1)                       | Link im Kopf ([4.1.4](#414-korrekturen-nach-runde-1))                                                                                                                                                                                          | T1 tippte zuerst auf den neuen Link (n = 1)                                                                                                                                                                                        |
| Eintrag für ein Turnier nicht gefunden (Runde 2)                 | sichtbarer Knopf «Andere Aktivität» ([4.1.13](#4113-anpfiff-fertigstellung-paket-08-20122026))                                                                                                                                                 | 3 von 3 beobachteten Personen lösten die Aufgabe, eine mit Hinweis                                                                                                                                                                 |
| Rangliste als einziges klares Begeisterungsmerkmal (Kano, n = 5) | freiwillige Rangliste der Woche ([4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026))                                                                                                                                 | Nachtest: 3 von 3 finden sie gut, N1 fühlt sich ohne Fortschritt aber «nicht so gut». Wer was sieht, war N3 unklar und Z1 erst mit Erklärung verständlich (offen). Sie bleibt freiwillig                                           |
| Zweck und Einstieg unklar (Folgetest, F1 und F5)                 | Die Einführung vom 22.12. genügte nicht, darum seit 27.12. ein kurzes Willkommen beim Beispielprofil ([4.1.20](#4120-ardor-xi--paket-21--eigene-demo-einführung-und-feinschliff-22122026))                                                     | [Nachtest](docs/usability/nachtest.md#ergebnisse-29122026): alle drei Spieler erfüllten die Aufgabe (nachträglich bestätigt). Zwei kannten die App schon, darum kein Beleg für die Wirkung                                         |
| Unklar, «was für was ist» (Nachtest, N3)                         | Oberfläche vereinfacht ([4.1.26](#4126-ardor-xi--paket-28--einfachere-oberfläche-und-orientierung-29122026)), danach pro Bildschirm eine klare Hauptaktion ([4.1.27](#4127-ardor-xi--paket-29--final-design-und-klare-hauptaktionen-29122026)) | [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse): Z1 sah die App zum ersten Mal und nennt sie übersichtlich und verständlich, brauchte bei der Sichtbarkeit in der Rangliste aber eine Erklärung (n = 1, kein Beleg) |

**Zahlen:** SUS im Folgetest Ø 78 (n = 5, nur eine Tendenz), im Nachtest Ø 81.25 (n = 2) · Nachtest: 21 von 21 Aufgaben erfüllt, nachträglich bestätigt · 537 Unit-Tests · E2E-Tests auf iPhone- und Desktop-Browser mit automatischer Prüfung der Barrierefreiheit · Selbsttest mit VoiceOver: fünf von fünf Aufgaben bestanden.

**Grenzen:** kleine Stichproben, Prototyp ohne Passwörter, darum nur Beispieldaten. Der Nachtest vom 29.12.2026 umfasst drei Spieler und einen Trainer, ohne Zeiten und Einzelprotokoll. Die Pakete 28 bis 30 haben erst zwei Testpersonen mit Aufgaben geprüft, ein Spieler und ein Trainer ([Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse)), mündlich und ohne schriftliches Protokoll, Zeiten oder SUS. Was andere von ihm sehen, verstand der Spieler dort erst mit einer Erklärung.

**Eigenleistung und KI:** Acht Entscheide mit Alternative, Grund und KI-Anteil: [Von der Information zum Entscheid](#von-der-information-zum-entscheid). Alles Weitere steht in [Kapitel 6](#6-ki-deklaration).

### Bewertungsnavigation

| Kriterium                                | Zuerst ansehen                                                                         | Vertiefung                                                                                                                                                                                                               |
| ---------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kernfunktionalität und Technik (15)      | [Workflows A–C](#2-lösungsidee)                                                        | [Umsetzung und Datenmodell](#342-umsetzung-technik) · [`db.js`](src/lib/db.js)                                                                                                                                           |
| Nutzerzentrierung und Bedienbarkeit (15) | [aktuelle Screenshots](#341-entwurf-design)                                            | [Mockup](#33-decide) · [Mockup und App im Vergleich](docs/vergleich-mockup-app.md)                                                                                                                                       |
| Vorgehen (15)                            | [Kapitel 3](#3-vorgehen--artefakte)                                                    | [Acht Entscheide im Detail](#von-der-information-zum-entscheid) · [Entscheidungsregister](docs/entscheide.md) · [Befragung aus Übung 9](docs/usability/befragung-uebung9.md) · [Übungsabgleich](docs/uebungsabgleich.md) |
| Evaluation (10)                          | [Kapitel 3.5](#35-validate)                                                            | [Befundketten vom Problem zum Nachtest](docs/usability/befundketten.md) · [Issue Map](docs/usability/issue-map.md)                                                                                                       |
| Dokumentation und Video (5)              | diese Seite, Video auf Moodle                                                          | [KI-Deklaration](#6-ki-deklaration) · [KI-Logbuch](docs/ki-einsatz.md)                                                                                                                                                   |
| Hohe Qualität im Mindestumfang (10)      | [Qualitätssicherung](#343-setup-tests-und-qualitätssicherung)                          | [Prüfbericht 30](docs/testbericht-paket-30.md) · [Messungen](docs/lighthouse/README.md)                                                                                                                                  |
| Produkt- und Funktionserweiterungen (15) | [Wegweiser in Kapitel 4](#4-erweiterungen-optional)                                    | [4.1.1](#411-motivation-und-eigene-aktivitäten) bis 4.1.28                                                                                                                                                               |
| Zusätzliche Methoden (10)                | [User Stories und Kano](#423-zusätzliche-methoden-user-stories-moscow-und-kano-modell) | [Expertenreview](#425-expertenreview-e1-expert-walkthrough) · [KI-Agenten-Workflow](#426-angepasster-ki-agenten-workflow) · [KI-Expertenprüfung](#427-ki-gestützte-expertenprüfung-mit-walkthroughs-und-heuristiken)     |
| Projektorganisation (5)                  | [Kapitel 4.2.4](#424-projektorganisation-mit-issues-pull-requests-und-ci)              | [Kapitel 5](#5-projektorganisation-optional)                                                                                                                                                                             |

Rechte und Datenschutz: [Rechte und Quellen](docs/rechte-und-quellen.md). Alle Nachweise mit Grenzen: [Nachweismatrix](docs/nachweismatrix.md).

## Projektübersicht & Zugänge

| Angabe                       | Inhalt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Projekttitel                 | FCWB Rückrunde – individuelle Vorbereitung für die 2. Mannschaft                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Verfasser/in                 | Abilasan Somasuntharam, W.BA.WIN.25HS.VZBISb                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| GitHub-Repository            | [github.com/abi262/fcwb-app](https://github.com/abi262/fcwb-app)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Aktuelle App                 | [fcwb-rueckrunde.netlify.app](https://fcwb-rueckrunde.netlify.app)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Getestete Version            | siehe [Tabelle darunter](#getestete-versionen)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Testzugänge                  | **Spieler:** ohne Login. Auf der Startseite «App direkt ausprobieren» → «Flügel mit laufender Woche» oder «Meine Reise starten». **Trainer:** «Trainer-Bereich» auf der Startseite, Anmeldung mit Trainer-Code. Der Code steht bewusst nicht im Repository. Die Dozierenden erhalten ihn vertraulich über die Texteingabe der Moodle-Abgabe. Alle Spieler sind erfunden. **Vom Trainer zum Spieler:** Eine selbst erfasste Einheit erscheint beim Spieler, der im Formular steht. Das ist immer der erste Beispielspieler, wählen lässt er sich dort nicht. Sichtbar ist sie auf der Startseite unter «Gemeinsame Beispielspieler» bei diesem Namen, nicht in einer eigenen Demo aus «App direkt ausprobieren». |
| Figma / Referenz-Mockup      | [Figma-Prototyp](https://www.figma.com/proto/2nRMwmekWi2jD5dUrX6hM3/FCWB-R%C3%BCckrunde-Mockup?node-id=1-534&p=f&t=X9GgEnbdMC72f4wJ-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A534) · [Figma-Datei](https://www.figma.com/design/2nRMwmekWi2jD5dUrX6hM3/FCWB-R%C3%BCckrunde-Mockup?node-id=0-1&p=f&t=Vpk89NGfY1JOnD9j-0)                                                                                                                                                                                                                                                                                                                                               |
| Weitere Artefakte [Optional] | Agenten-Anweisungen: [AGENTS.md](AGENTS.md) · KI-Logbuch: [docs/ki-einsatz.md](docs/ki-einsatz.md) · Usability-Testplan: [docs/usability-test.md](docs/usability-test.md) · User Stories: [docs/user-stories.md](docs/user-stories.md) · Abgabe-Checkliste: [docs/abgabe-checkliste.md](docs/abgabe-checkliste.md) · Lighthouse/A11y: [docs/lighthouse](docs/lighthouse/README.md) · CI: [GitHub Actions](https://github.com/abi262/fcwb-app/actions)                                                                                                                                                                                                                                                           |

### Getestete Versionen

| Test                            | Datum          | Version                                                                                                                                                                                                      | Besonderheit                                                                                                                                                     |
| ------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Runde 1                         | 16.12.2026     | Tag [`usability-v1`](https://github.com/abi262/fcwb-app/releases/tag/usability-v1), Commit [`5a19263`](https://github.com/abi262/fcwb-app/tree/usability-v1) vom 08.12.2026                                  | –                                                                                                                                                                |
| Runde 2, T1                     | 17.12.2026     | Tag [`usability-v2`](https://github.com/abi262/fcwb-app/releases/tag/usability-v2), Commit [`3627633`](https://github.com/abi262/fcwb-app/tree/usability-v2) vom 16.12.2026, damals auf der Live-App deployt | Testdaten waren **nicht** zurückgesetzt. Änderungen seit Runde 1: [Kap. 4.1.4](#414-korrekturen-nach-runde-1)                                                    |
| Runde 2, ab der nächsten Person | bis 20.12.2026 | Tag [`usability-v2.1`](https://github.com/abi262/fcwb-app/releases/tag/usability-v2.1), Commit [`0f74d59`](https://github.com/abi262/fcwb-app/tree/usability-v2.1) vom 18.12.2026                            | wie `usability-v2`, dazu «Testdaten zurücksetzen» im Trainer-Bereich                                                                                             |
| Folgetest ARDOR XI              | 23./24.12.2026 | Commit [`c41e89c`](https://github.com/abi262/fcwb-app/tree/c41e89c), separat deployt als [Vorschau #52](https://deploy-preview-52--fcwb-rueckrunde.netlify.app/)                                             | gepusht am 23.12. um 23:37 Uhr. Wer schon vorher am 23.12. testete, sah `adf7ffd`. Tag je Person nicht notiert                                                   |
| Nachtest                        | 29.12.2026     | Vorschau #59 vor Paket 28                                                                                                                                                                                    | Commit `2a0eea1`, abgeleitet: gepusht am 28.12. um 14:14 Uhr, nächster Push am 29.12. um 15:24 Uhr, Einträge von 11:26 bis 11:45 Uhr. Nicht im Protokoll notiert |
| Abschlusstest                   | 30.12.2026     | Vorschau #59 mit Paket 30, Commit `a880f5d`                                                                                                                                                                  | Testtag bestätigt. Commit aus der Push-Zeit abgeleitet (30.12., 15:46 Uhr), kein exakter Nachweis des Builds                                                     |

## Inhaltsverzeichnis

[Das Wichtigste in 2 Minuten](#das-wichtigste-in-2-minuten) · [Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
   1. [Understand & Define](#31-understand--define)
   2. [Sketch](#32-sketch)
   3. [Decide](#33-decide)
   4. [Prototype](#34-prototype)
   5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional): [Software](#41-software-erweiterungen) · [Tests und CI](#421-automatisierte-unit-tests-vitest) · [User Stories und Kano](#423-zusätzliche-methoden-user-stories-moscow-und-kano-modell) · [Projektorganisation](#424-projektorganisation-mit-issues-pull-requests-und-ci) · [Expertenreview](#425-expertenreview-e1-expert-walkthrough) · [KI-Agenten-Workflow](#426-angepasster-ki-agenten-workflow) · [KI-Expertenprüfung](#427-ki-gestützte-expertenprüfung-mit-walkthroughs-und-heuristiken)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

**Lesewege**

| Zeit                   | Weg                                                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2 Minuten              | [Das Wichtigste](#das-wichtigste-in-2-minuten)                                                                                                                                           |
| 15 Minuten             | dazu [Lösungsidee](#2-lösungsidee), [aktuelle Screenshots](#341-entwurf-design), [Evaluation in Kürze](#35-validate) und der [Wegweiser zu den Erweiterungen](#4-erweiterungen-optional) |
| 20 Minuten             | [Kurze Prüfreihenfolge](docs/pruefreihenfolge.md): App ausprobieren und Belege ansehen                                                                                                   |
| gezielt nach Kriterium | [Nachweismatrix](docs/nachweismatrix.md) und [Abgleich mit den Übungsaufträgen](docs/uebungsabgleich.md)                                                                                 |

Lange Verläufe und frühere Testläufe sind eingeklappt. Ein Klick auf das Dreieck öffnet sie.

## 1. Ausgangslage

- **Persönlicher Antrieb:** Ich spiele selbst beim FCWB. Vor jeder Winterpause nehmen wir uns als Mannschaft vor, die Zeit ohne Teamtraining sinnvoll zu nutzen. Oft geraten diese Vorsätze in Vergessenheit, und manche Mitspieler wissen nicht, welche Übungen sie allein machen können. Auch die Vorbereitung durch die Trainer habe ich teilweise als wenig strukturiert erlebt. Darum wollte ich eine App, die individuelle Vorbereitung, Organisation der Mannschaft, Motivation und Kommunikation verbindet.
- **Meine Priorität:** Am wichtigsten war mir eine effizientere Planung für Trainer und Mannschaft: strukturierte Vorbereitung, einfachere Trainingsplanung, Organisation von Spielen und Aufstellungen, einfachere Kommunikation, sichtbarer Fortschritt und eine Bedienung, die verschiedene Spielertypen verstehen. Im Mittelpunkt steht der Nutzen für den Amateurfussball.
- **Problem:** In der Winterpause trainiert jeder Spieler der 2. Mannschaft des FCWB (4. Liga) für sich. Die beiden befragten Spieler beschreiben unterschiedliche Ausgangslagen (Übung 9): Einer vermisst ein gemeinsames Ziel und einen klaren Plan. Der andere trainiert gerne selbstständig und greift auf vertraute Übungen wie Joggen, Intervalle und Stabilisation zurück. Der Trainer hat das Wissen, aber keinen passenden Kanal: Pläne per WhatsApp würden aus seiner Sicht nicht eingehalten, und er sieht nicht, wer etwas gemacht hat (Angabe aus meiner damaligen Zusammenfassung, der Chat liegt mir privat vor).
- **Gestaltungsfrage:** Wie kann die App Orientierung geben und gleichzeitig selbstständiges Training ermöglichen? [Weg von der Befragung zur Umsetzung](docs/usability/befragung-uebung9.md#von-der-quelle-zum-nachweis)
- **Ziele:**
  - Jeder Spieler sieht auf einen Blick seinen persönlichen Fokus und die wenigen Einheiten der Woche.
  - Jede Einheit ist konkret und kurz beschrieben (Dauer, Ort, Material, Ziel, 3 Schritte), damit sie ohne Vorwissen machbar ist.
  - Spieler können Einheiten als erledigt markieren oder bewusst auslassen und Fehler einfach korrigieren.
  - Der Trainer kann mit wenig Aufwand (Ziel: 5–10 Min. pro Spieler) Einheiten erfassen und sieht den Status.
- **Primäre Zielgruppe:** Spieler der 2. Mannschaft des FCWB, vor allem ambitionierte Spieler, die sich vor allem abends und auf dem Smartphone vorbereiten.
- **Weitere Stakeholder [Optional]:** Trainer der 2. Mannschaft (erstellt die Inhalte, möchte Fortschritt sehen), Spielerrat (erfahrene Spieler, wünscht ein gemeinsames Ziel).

## 2. Lösungsidee

- **Kernfunktionalität:**
  - **Workflow A – Einheit erledigen und korrigieren:** Wochenübersicht → nächste Einheit («Heute») antippen → Einheit lesen und ausserhalb der App durchführen → «Erledigt» (früher «Als erledigt markieren») → zurück zur Wochenübersicht mit aktualisiertem Wochenstand und Meldung mit «Rückgängig». Später lässt sich der Status in der Detailansicht über «Wieder als offen markieren» korrigieren.
  - **Workflow B – Einheit auslassen:** Wochenübersicht → Einheit antippen → «Heute auslassen» (ohne Pflichtbegründung) → Status «Ausgelassen», Wochenstand bleibt gleich, Meldung mit «Rückgängig». Korrektur analog zu A.
  - **Workflow C – Einheit erfassen/bearbeiten (Trainer):** Trainer-Bereich → «Neue Einheit erfassen» bzw. «Bearbeiten» → Formular mit Validierung → zurück zur Liste mit Erfolgsmeldung. **Grenze:** Einzeln erfasste Einheiten gelten immer für den ersten Beispielspieler. Pro Spieler plant der Trainer über die Trainingspläne ([4.1.2](#412-trainingspläne-nach-profil-und-position)).
- **Annahmen [Optional]:**
  - Spieler finden die heutige Einheit ohne Erklärung und können den Status ohne Hilfe ändern und korrigieren.
  - Ein persönlicher Wochenstand motiviert ohne Ranglisten. (Ursprünglich auch «ohne Punkte»; nach Wünschen der Spieler ergänzt um XP und Level für echte Trainingszeit, siehe Kap. 4.1.1.) _Nachtrag 24.12.2026: Für die Rangliste nicht bestätigt. Die Testpersonen in der Umfrage und in den Tests, die ich geführt habe, würden sich über eine Rangliste freuen (Kano im Folgetest: Begeisterung, 3 von 5; Kap. 3.5 und 4.2.3)._
  - Wenige, konkret beschriebene Einheiten pro Woche werden eher gemacht als ein umfangreicher Plan.
  - Für einen Prototyp mit Beispieldaten genügt eine **Spielerauswahl ohne Passwort** («Wer bist du?», gespeichert in einem Cookie auf dem Gerät). Ein echtes Login wäre für den Einsatz im Verein nötig, ist aber für die Evaluation nicht entscheidend (Kap. 4.1.2).
  - Ein Plan, der zum Profil passt (Position, Trainingsort, Niveau), wird eher durchgezogen als allgemeine Übungen; der Trainer behält das letzte Wort (Kap. 4.1.2).
- **Abgrenzung [Optional]:** Kein persönliches Login für Spieler (Auswahl ohne Passwort, nur Beispieldaten; der Trainer-Bereich ist seit 4.1.15 mit einem Code geschützt), keine Erinnerung per WhatsApp, kein Nachweis per Pulsband, keine Ranglisten und keine Strafen (_Nachtrag 24.12.2026: Ranglisten gibt es seit ARDOR XI mit Beispieldaten; nach dem Folgetest sind sie die gewählte Erweiterung, Kap. 4.2.3. 26.12.2026: freiwillig umgesetzt, Kap. 4.1.25_). Mehrere Wochen gibt es nur über die Trainingspläne (Kap. 4.1.2); von Hand erfasste Einheiten gelten weiterhin für die aktuelle Woche.

## 3. Vorgehen & Artefakte

> **Überblick:** Die Entwicklung vom Trainingstagebuch über die Wochenübersicht bis zu «Heute» in ARDOR XI, inklusive
> der Inspiration durch die App «Life Reset» und den angepassten Regeln für Teamwochen und Erholung, steht mit
> Kennzeichnung der Quelle im [Entwicklungsprozess](docs/entwicklungsprozess.md#1-die-stationen). Vergleich:
> [ursprüngliche Wochenübersicht](docs/screenshots/1-wochenuebersicht.webp) ·
> [«Heute» in der Abgabeversion](docs/screenshots/paket-31/app-heute.webp) ·
> [alle Vorher-Nachher-Bilder](docs/vergleich-mockup-app.md).

<a id="von-der-information-zum-entscheid"></a>

**Von der Information zum Entscheid.** Acht Beispiele, bei denen eine Rückmeldung, die eigene Erfahrung oder die eigene Durchsicht das Produkt verändert hat. Der Code stammt in allen Zeilen von der KI. Alle weiteren Entscheide: [Register](docs/entscheide.md).

| Was ich erfahren habe                                                                                                                                                                  | Alternative                                                                                 | Mein Entscheid und Grund                                                                                                                                                                                       | Anteil der KI                                                                     | Umsetzung                                                                                                                                                                                    | Ergebnis und Grenze                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rangliste im Kano für 3 von 5 ein Begeisterungsmerkmal (Folgetest)                                                                                                                     | keine Rangliste, das war mein erster Entscheid                                              | **Rangliste ja, aber freiwillig und am Anfang aus.** Vergleiche können Druck machen, darum entscheidet jeder selbst                                                                                            | Regeln vorgeschlagen, umgesetzt                                                   | [4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026)                                                                                                                 | Nachtest: 3 von 3 finden sie gut, N1 mit Vorbehalt. Wer was sieht, verstand Z1 erst mit Erklärung                                                                                                        |
| N3 weiss nicht, «was für was ist» (Nachtest, allgemein, nicht zu den Knöpfen), dazu meine eigene Nutzung                                                                               | zwei gleich starke Knöpfe auf «Heute» (Paket 28), weil T2 «Andere Aktivität» früher übersah | **Eine Hauptaktion: «Training starten».** Orientierung ging vor, das Risiko für den zweiten Knopf ist [benannt](docs/designentscheide-29.md#bewusste-abweichungen-und-risiken)                                 | mit ChatGPT gesichtet, von Claude Code umgesetzt                                  | [4.1.27](#4127-ardor-xi--paket-29--final-design-und-klare-hauptaktionen-29122026)                                                                                                            | Z1 erledigte die Einheit selbstständig und trug auch eine andere Aktivität ein (Erinnerung). Ob er dabei zögerte, ist offen                                                                              |
| Typentest zu lang (T4, T7)                                                                                                                                                             | 5 bis 6 oder 12 Fragen                                                                      | **9 Fragen als Vorschlag, 12 bleiben wählbar,** weil den Spielern die Fragen zu viel waren und die Zuteilung ausgewogen bleiben musste                                                                         | Kurzfassung vorgeschlagen, umgesetzt und über alle Antwortkombinationen gerechnet | [4.1.21](#4121-ardor-xi--paket-22--startseite-kürzerer-typentest-und-übung-in-bildern-22122026)                                                                                              | Verteilung rechnerisch geprüft. Ob 9 Fragen passen, ist mit Menschen nicht geprüft                                                                                                                       |
| Der Typentest nannte am Schluss zwei Typen. Das fiel mir bei der eigenen Durchsicht mit ChatGPT auf. Dazu passte die allgemeine Rückmeldung von N3: «muss noch wissen was für was ist» | Haupt- und Nebentyp zeigen, so war es bis Paket 28                                          | **Nur ein sichtbarer Spielertyp.** Ein klares Ergebnis kann man sich merken. Der Nebentyp färbt nur noch die Aura                                                                                              | mit ChatGPT gesichtet, von Claude Code umgesetzt                                  | [4.1.27](#4127-ardor-xi--paket-29--final-design-und-klare-hauptaktionen-29122026), [V8](docs/designentscheide-29.md#v8-erwachen-ein-sichtbarer-spielertyp)                                   | Z1 war der Begriff zuerst nicht ganz klar, nach dem Lesen der Erklärung schon. Einen einzelnen Testbefund zum Nebentyp gab es nicht                                                                      |
| Eigene Erfahrung als Co-Trainer: Nachfragen nach Zusagen, kurzfristige Ausfälle. Auf Helferaufrufe im Mannschaftschat antworten zu wenige                                              | feste Zuteilung der Helfer, automatische Erinnerungen                                       | **Aufgebot, Aufstellung und Helfer an einem Ort, Helfer direkt anfragen statt zuteilen.** Im Chat fühlt sich niemand angesprochen, freiwillig soll es trotzdem bleiben. Erinnerungen bereitet die App nur vor  | Prototyp und Vorschläge, umgesetzt                                                | [4.1.17](#4117-ardor-xi-codex-review-und-trainerbereich-paket-16-21122026-branch-featardor-xi-16-quality), [4.1.22](#4122-ardor-xi--paket-23--trainerbereich-spielwelt-und-übungen-22122026) | Der Trainer der 2. Mannschaft plante, änderte und stellte auf (Nachtest und Abschlusstest). Die Helferanfrage hat noch niemand getestet. Bei einfachen Infos spart ihm die App gegenüber dem Chat nichts |
| Übungen zeigen statt beschreiben, vor allem für unerfahrene Trainer (TR2, später auch TR-Z1)                                                                                           | eingebettete oder eigene Videos                                                             | **Zeichnung und Text** (22.12.). Die drei vorhandenen Clips haben ungeklärte Bildrechte. Nach dem Abschlusstest (30.12.) kamen Videos in den Ausblick, weil ich vor der Abgabe keine neue Funktion mehr wollte | Zeichnungen und Texte erstellt                                                    | [4.1.7](#417-übungsbibliothek-mit-optionalen-videos-paket-06-erweitert-mit-paket-29), [4.1.22](#4122-ardor-xi--paket-23--trainerbereich-spielwelt-und-übungen-22122026)                      | TR-Z1 wünschte sich später Videos. Ob er die Zeichnungen gesehen hatte, ist nicht festgehalten. Fachlich hat sie noch kein Trainer geprüft                                                               |
| Mehr Anime-Stil auf der ersten Seite (T7)                                                                                                                                              | Varianten A bis C                                                                           | **Variante D,** weil direkter Blick und Körperhaltung für mich den Ehrgeiz eines Spielers am besten zeigen                                                                                                     | vier Bilder nach meinen Eingaben (ChatGPT)                                        | [Vergleich A bis D](docs/designentscheide-22.md#startbild-vier-varianten-und-auswahl)                                                                                                        | Z1 gefiel der Anime-Stil der App (n = 1). Die Wirkung dieses Bildes ist nicht geprüft                                                                                                                    |
| eigene Durchsicht der Trikotentwürfe                                                                                                                                                   | mehrere Fassungen der höchsten Stufe mit viel Gold                                          | **Diamantweiss.** Frühere Fassungen wirkten schwächer als S und SS, die goldenen auf mich überladen                                                                                                            | Entwürfe mit ChatGPT, Einbau mit Claude Code                                      | [Verlauf der Entwürfe](docs/designentscheide-23.md#2-trikots-vom-entwurf-zur-auswahl)                                                                                                        | Geschmacksentscheid, kein Testbefund                                                                                                                                                                     |

### 3.1 Understand & Define

- **Personas:** Timo (Spieler), Reto (Trainer) und Sandro (Führungsspieler) mit Umfeld, Zielen und Frustpunkten: [Proto-Personas aus Übung 9](docs/personas.md), pseudonymisiert.
- **Zielgruppenverständnis:** Ausgehend von drei Problemräumen (individuelle Vorbereitung im Amateurfussball, Trainervertretung, Wochenplanung neben Studium) habe ich Problemraum A gewählt, weil ich selbst in der 2. Mannschaft spiele und Mitspieler sowie Trainer befragen kann (Übung 8). Daraus entstanden drei Proto-Personas: Timo (Spieler), Reto (Trainer) und Sandro (Führungsspieler/Spielerrat). **Die drei Namen sind frei gewählte Pseudonyme.** Die Personas beruhen auf echten Vereinsmitgliedern, darum habe ich die ursprünglichen Vornamen am 29.12.2026 in Texten, Beispieldaten und älteren Bildern ersetzt. Die Personas habe ich mit kurzen Befragungen von drei Personen überprüft, hauptsächlich über WhatsApp-Sprachnachrichten (Übung 9). Bestehende Lösungen (Gespräch und Notiz, Coaching-Plattformen wie CoachNow, Reflexions-Apps) habe ich verglichen; eine Marktlücke behaupte ich nicht.

  **Benchmark bestehender Apps** (Recherche in App Stores und auf Herstellerseiten, Stand 29.11.2026; Quellen in Kap. 7):

  | App                                | Was sie bietet                                                                                                     | Was wir übernehmen                                                                    | Grenze für die 2. Mannschaft                               |
  | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
  | B42                                | Über 470 Workouts, individueller Plan, Performance-Tests, Comeback-Programme nach Verletzungen                     | Konkrete, fussballspezifische Einheiten; Idee «Ersatz bei Verletzung»                 | Plan und Comeback nur im Premium-Abo; kein eigener Trainer |
  | Trainsolo                          | Persönliche Pläne mit Fokus auf Schwächen; Trainer teilen Einheiten für ausserhalb des Teamtrainings (Saisonpause) | Ein Fokus pro Spieler; Trainer gibt Einheiten für die Pause vor                       | Abo, englisch, US-Markt                                    |
  | drillstars                         | Trainer erstellen und teilen Team- und Einzelworkouts                                                              | Trainer weist Einheiten zu                                                            | Volle Trainingsplattform, für unseren Zweck zu umfangreich |
  | coachbetter / playbetter (CH)      | Trainingseinheiten und Inhalte direkt im persönlichen Spielerprofil                                                | Inhalte im persönlichen Profil statt im Gruppenchat                                   | Fokus auf Trainingsplanung des Trainers; kostenpflichtig   |
  | foomla                             | Trainingsvorschläge nach Position und Niveau                                                                       | Idee «Inhalte nach Position»                                                          | Generierte Vorschläge statt Hinweis vom eigenen Trainer    |
  | Footy Training                     | Video-Challenges, Spieler-Ratings, Leaderboards                                                                    | Bewusst nicht: Rankings widersprechen dem Wunsch, dass jeder Stammspieler werden kann | Vergleich statt persönlicher Entwicklung                   |
  | SpielerPlus (beim FCWB im Einsatz) | Zu-/Absagen in Echtzeit, Statistik zur Trainingsbeteiligung                                                        | Ergänzen statt ersetzen                                                               | Keine individuellen Schwerpunkte                           |
  | Kitman Labs (Profi)                | Spieler-App für Wellness-Meldungen, Coach-App mit Spielerstatus                                                    | Zwei Sichten: Spieler meldet, Trainer sieht Status                                    | Profi-System mit Staff, für Amateure zu schwer             |

  **Positionierung:** Personalisierte Pläne, Trainer-Zuweisung und Comeback-Programme gibt es bereits, meist im Abo und mit grossem Funktionsumfang. Unsere App ist bewusst einfacher: ein Fokus, max. 3 Einheiten pro Woche, Hinweis vom eigenen Trainer, kein Ranking (_seit 26.12.2026 freiwillig, Kap. 4.1.25_), Auslassen ohne Rechtfertigung, 5–10 Min. Aufwand pro Spieler für den Trainer. Eine Marktlücke behaupte ich nicht.

- **«Wie könnten wir …?»-Fragen (Übung 8, Abgabe vom 10.11.2026, wörtlich):**
  1. Wie könnten wir Spielern helfen, aus eigenen Beobachtungen und Rückmeldungen des Trainers einen persönlichen Schwerpunkt für die Rückrunde zu wählen?
  2. Wie könnten wir Spielern und Trainer helfen, ihre Erwartungen an einen persönlichen Schwerpunkt zu klären, ohne dass daraus ein öffentlicher Vergleich wird?
  3. Wie könnten wir Spielern helfen, einen selbst gewählten Schwerpunkt im Mannschafts- oder Einzeltraining wieder aufzugreifen und anhand einer konkreten Situation zu reflektieren?

  _Spuren in der App (Zuordnung nachträglich am 29.12.2026):_ zu 1 der persönliche Fokus mit Tipp des Trainers ([Mockup](#33-decide)), zu 2 die freiwillige Rangliste statt eines öffentlichen Vergleichs ([4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026)), zu 3 der Wochenrückblick ([4.1.8](#418-saisonpunkte-wochenquiz-und-rückblick-paket-07)). Ob die App diese Fragen über längere Zeit beantwortet, ist nicht geprüft.

- **Wesentliche Erkenntnisse** aus der Befragung in Übung 9, sinngemäss ([anonymisierte Auswertung](docs/usability/befragung-uebung9.md)):

  | Perspektive                        | Bedürfnis                                                                                                                                                         | Folge für die App                                                |
  | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
  | **Führungsspieler** (B1)           | gemeinsames Ziel, früher Plan, etwas zum Abhaken; zweifelt, ob alle mitmachen                                                                                     | Teamziel, Wochenstand, zuerst ambitionierte Spieler              |
  | **Regulärer Spieler** (B2)         | trainiert abends und gern allein mit bekannten Übungen; beim Joggen kaum Tipps nötig                                                                              | Einheiten mit Ablauf und Ziel, allein machbar, Hilfen freiwillig |
  | **Trainer** der 2. Mannschaft (B3) | wenig Aufwand (5–10 Min. pro Spieler), Übungen nach Position, sehen, ob geübt wurde. _WhatsApp-Antwort vom 15.11., belegt durch meine Zusammenfassung in Übung 9_ | Planvorlagen, Status je Spieler                                  |
  - **Annahme korrigiert:** Dass Spieler nicht wissen, was sie trainieren sollen, bestätigte sich nur teilweise. Einem fehlt der gemeinsame Rahmen, der andere kommt allein zurecht.
  - **Folge für den Entwurf:** ein gemeinsamer Wochenrahmen, in dem jeder verschieben, ersetzen oder auslassen kann.
  - Fairness (jeder soll Stammspieler werden können) steht in meiner Zusammenfassung, nicht in der Auswertung der Originale. Sie prägte den ersten Entscheid gegen Ranglisten.
  - Vor dem 22. November gab es zudem ein informelles Gespräch mit dem Trainer über die Projektidee (meine Angabe, 29.12.2026, ohne Notizen). Es war keine Befragung und fliesst in keine Auswertung ein.
  - Die Sprachnachricht vom 15.11. stammt vom regulären Spieler (B2), nicht vom Trainer.
  - Zwei spätere Sprachnachrichten desselben Trainers zum Prototyp (22.11. und 08.12.2026) gehören nicht zur Bedarfserhebung und stehen in Kapitel 3.5.

### 3.2 Sketch

- **Variantenüberblick:** Mit der Methode Crazy 8s habe ich acht Varianten der Startseite skizziert, u. a. Fortschrittsbalken mit Leitsatz (1), Team-Ziel mit Checkliste der Übungen (2), Countdown mit Übung des Tages (3), Motivations-Startbildschirm (5), persönlicher Tipp des Trainers (7) und Wochenplan (8).
- **Skizzen:** (Vornamen nachträglich überdeckt.) Beim Dot-Voting (Mitstudierende per WhatsApp, je 3 Punkte) erhielt Idee 2 fünf von sechs Punkten («guter Überblick, gut für den Fokus»), Idee 8 einen Punkt. Die einfachste Variante mit wenig Informationen gewann, nicht die mit den meisten Funktionen. Idee 2 wurde als Happy Path über vier Screens ausgearbeitet (Startseite → Übungsdetail → Erfolgsmeldung → aktualisierte Startseite). Fotos aus der Abgabe Übung 9, unverändert ausgeschnitten:

  | Crazy 8s: Ideen 1–4                                                                                                                | Crazy 8s: Ideen 5–8                                                                                                               |
  | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/artefakte/crazy8s-ideen-1-4.png" width="300" alt="Handskizzen der Ideen 1 bis 4 mit Dot-Voting-Punkten bei Idee 2"> | <img src="docs/artefakte/crazy8s-ideen-5-8.png" width="300" alt="Handskizzen der Ideen 5 bis 8, Idee 8 mit einem Punkt">          |
  | Idee 2 «Ziel: Aufstieg» mit Checkliste der Übungen erhielt beim Dot-Voting die meisten Punkte.                                     | Idee 7 (Tipp des Trainers) und 8 (Wochenplan) flossen später in die gewählte Variante ein.                                        |
  | **Idee 2, Screens 1–2**                                                                                                            | **Idee 2, Screens 3–4**                                                                                                           |
  | <img src="docs/artefakte/idee2-screens-1-2.png" width="300" alt="Happy Path Idee 2: Startseite und Übungsdetail mit Schritten">    | <img src="docs/artefakte/idee2-screens-3-4.png" width="300" alt="Happy Path Idee 2: Erfolgsmeldung und aktualisierte Startseite"> |
  | Startseite mit Ziel und Übungen → Übungsdetail mit 3 Schritten und «erledigt».                                                     | Erfolgsmeldung (damals mit Punkten und Team-Prozent) → Startseite mit abgehakter Übung.                                           |

### 3.3 Decide

- **Gewählte Variante & Begründung:** Idee 2, ergänzt um den persönlichen Tipp des Trainers aus Idee 7 und die Wochensicht aus Idee 8. Kriterien: Ergebnis des Dot-Votings, Lösung des wichtigsten Problems aus den Befragungen (Struktur und konkrete Übungen), geringer Aufwand für Spieler und Trainer. Bewusst geändert gegenüber Übung 9: keine Punkte und kein Team-Fortschritt in Prozent, weil ein Häkchen nicht als Leistung oder Beitrag zum Aufstieg gelesen werden soll. Stattdessen ein persönlicher Wochenstand; das Teamziel bleibt als Kontextzeile.

  **Revidiert am 06.12.2026 – doch Punkte, aber anders:** Ein Mitspieler meinte, ein Punktesystem könnte für die Motivation gut sein, damit wir dranbleiben (Details: Kap. 4.1.1). Ich habe den Entscheid deshalb überprüft (Recherche: [docs/motivation-recherche.md](docs/motivation-recherche.md)) und ein Level-System ergänzt, das die ursprüngliche Sorge ernst nimmt: XP gibt es nur für echte Trainingszeit (nicht fürs Abhaken an sich), nur den eigenen Fortschritt (keine Rangliste, kein Team-Prozent), nie Abzüge oder Verlust-Warnungen, und «Ausgelassen» bleibt neutral. Begründung: Fortschritt stärkt Kompetenz und Autonomie (Selbstbestimmungstheorie), während Belohnungen fürs blosse Mitmachen, Ranglisten und Verlustangst die Motivation untergraben können. Details: Kap. 4.1.1.

- **End-to-End-Ablauf:** User Journey Map (SOLL) aus Übung 9: Erinnerung → App öffnen und sehen, was heute ansteht → Übung machen → abhaken und Fortschritt sehen. Die Workflows A und B sind in Kapitel 2 beschrieben und im Flowchart aus Übung 10 dargestellt.

  ![User Journey Map (SOLL) aus Übung 9: Erinnerung, App öffnen, Übung machen, Abhaken](docs/artefakte/journey-map.png)

  _User Journey Map (SOLL) aus Übung 9. Punkte und Trophäen aus Schritt 4 fehlten im Mockup bewusst (siehe «Gewählte Variante»). In der App kamen Punkte später dazu, als Belohnung ohne Abzug (Kap. 4.1.1 und 4.1.8)._

  ![Flowchart der Workflows A (erledigen und korrigieren) und B (auslassen) aus Übung 10](docs/artefakte/flowchart.png)

  _Flowchart der Workflows A und B aus Übung 10. Gestrichelte Kästen liegen ausserhalb der App._

  Workflow C (Trainer) gehörte nicht zum Mockup. Dieses Diagramm habe ich mit KI am 29.12.2026 ergänzt, es zeigt die umgesetzte App:

  ```mermaid
  flowchart LR
    A["Trainer-Bereich"] --> B{"Code gültig?"}
    B -- nein --> A
    B -- ja --> C["Liste aller Einheiten"]
    C -- "Neue Einheit erfassen" --> D["Formular"]
    C -- "Bearbeiten" --> D
    D --> E{"Eingaben gültig?"}
    E -- "nein, Fehler beim Feld" --> D
    E -- ja --> F["Liste mit Erfolgsmeldung"]
    D -- "Löschen" --> G{"Bestätigen?"}
    G -- nein --> D
    G -- ja --> F
  ```

- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das klickbare Mockup (Figma, von mir selbst und ohne KI gestaltet, wie es die Übung verlangte; die spätere Weiterentwicklung mit KI steht getrennt in [Kap. 3.4.1](#341-entwurf-design)) umfasst 6 Screens: Woche/Einheit jeweils im Zustand offen, erledigt und ausgelassen. Es wurde in drei Kurztests mit zwei Personen überarbeitet: Aktionen stehen direkt unter dem Inhalt statt am unteren Rand (Runde 1); ausgelassene Einheiten sind antippbar und lassen sich wieder auf «offen» setzen (Runde 2).

  | Screen im Mockup (Übung 10) | Inhalt                                                                                 | Zweck                               |
  | --------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------- |
  | 1 Woche, offen              | Fokus, Wochenstand «1 von 3», drei Einheiten, die heutige gelb hervorgehoben, Teamziel | sofort sehen, was heute ansteht     |
  | 2 Einheit, offen            | Dauer, Ort, Material, Ziel, drei Schritte, Hinweis des Trainers, zwei Aktionen         | Einheit verstehen und Status setzen |
  | 3 Woche, erledigt           | «2 von 3», Meldung mit «Rückgängig»                                                    | Rückmeldung nach dem Markieren      |
  | 4 Einheit, erledigt         | Statuszeile, «Wieder als offen markieren»                                              | Fehler später korrigieren           |
  | 5 Woche, ausgelassen        | Stand bleibt «1 von 3», Meldung mit «Rückgängig»                                       | auslassen ohne Begründung           |
  | 6 Einheit, ausgelassen      | Statuszeile, «Wieder als offen markieren»                                              | nach Kurztest Runde 2 ergänzt       |

  Originalbilder aus Figma, nur am Rand zugeschnitten:

  | 1 Woche, offen                                                                                                         | 2 Einheit, offen                                                                                                         | 3 Woche, erledigt                                                                                                            |
  | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/screenshots/mockup/1-woche-offen.webp" width="200" alt="Figma-Mockup, Screen 1 Woche, offen">           | <img src="docs/screenshots/mockup/2-einheit-offen.webp" width="200" alt="Figma-Mockup, Screen 2 Einheit, offen">         | <img src="docs/screenshots/mockup/3-woche-erledigt.webp" width="200" alt="Figma-Mockup, Screen 3 Woche, erledigt">           |
  | **4 Einheit, erledigt**                                                                                                | **5 Woche, ausgelassen**                                                                                                 | **6 Einheit, ausgelassen**                                                                                                   |
  | <img src="docs/screenshots/mockup/4-einheit-erledigt.webp" width="200" alt="Figma-Mockup, Screen 4 Einheit, erledigt"> | <img src="docs/screenshots/mockup/5-woche-ausgelassen.webp" width="200" alt="Figma-Mockup, Screen 5 Woche, ausgelassen"> | <img src="docs/screenshots/mockup/6-einheit-ausgelassen.webp" width="200" alt="Figma-Mockup, Screen 6 Einheit, ausgelassen"> |

  Was davon geblieben ist und was sich warum geändert hat, zeigt der [Vergleich Mockup, erste Fassung und heutige App](docs/vergleich-mockup-app.md).

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)

- **Informationsarchitektur:**

  | Seite (Mindestumfang und erste Erweiterungen) | Route                                 | Erreichbar über                                            |
  | --------------------------------------------- | ------------------------------------- | ---------------------------------------------------------- |
  | Wochenübersicht (Start)                       | `/`                                   | Einstieg, «← Zur Wochenübersicht»                          |
  | Detail einer Einheit                          | `/einheiten/[id]`                     | Antippen einer Einheitskarte                               |
  | Trainer-Bereich (Liste)                       | `/trainer`                            | Link «Trainer-Bereich» im Kopf von `/` und `/wer-bist-du`  |
  | Einheit erfassen                              | `/trainer/neu`                        | Button «+ Neue Einheit erfassen»                           |
  | Einheit bearbeiten                            | `/trainer/[id]/bearbeiten`            | Link «Bearbeiten» in der Liste                             |
  | Einheit löschen (Bestätigung)                 | `/trainer/[id]/bearbeiten?loeschen=1` | Button «Einheit löschen …» unten auf der Bearbeiten-Seite  |
  | Andere Aktivität (4.1.1)                      | `/einheiten/[id]/ersatz`              | Link «Andere Aktivität» auf dem Detail                     |
  | Mein Fortschritt (4.1.1)                      | `/fortschritt`                        | Link «Mein Fortschritt und Abzeichen» in der Level-Karte   |
  | Wer bist du? (4.1.2)                          | `/wer-bist-du`                        | Automatisch ohne Auswahl; Link «Nicht …? Spieler wechseln» |
  | Mein Profil (4.1.2)                           | `/profil`                             | Automatisch beim ersten Start; Link «Mein Profil»          |
  | Spieler und Plan (4.1.2)                      | `/trainer/spieler/[id]`               | Spielerliste im Trainer-Bereich                            |
  | Woche anpassen (4.1.2)                        | `/trainer/spieler/[id]/woche/[nr]`    | Link «Woche n anpassen» in der Wochenliste des Plans       |

  Mit ARDOR XI (ab 4.1.15) kamen dazu:

  | Seite                                                             | Route                                                                                                               | Erreichbar über               |
  | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
  | Training und Saisonreise                                          | `/training`, `/training/saisonreise`                                                                                | Navigation unten «Training»   |
  | Team, Spielplan, Rangliste                                        | `/team`, `/team/spielplan`, `/team/rangliste`                                                                       | Navigation unten «Team»       |
  | Profil, Ziele, Entwicklung                                        | `/profil` und Unterseiten                                                                                           | Navigation unten «Profil»     |
  | Kabine, Typentest «Erwachen»                                      | `/kabine`, `/erwachen`                                                                                              | Profil, Einladung auf «Heute» |
  | Quiz und Wochenrückblick                                          | `/woche/…`                                                                                                          | Links auf «Heute»             |
  | Eigene Demo, Einführung, Hilfe                                    | `/demo`, `/einfuehrung`, `/hilfe`                                                                                   | Startseite, Profil            |
  | Trainer: Anmeldung                                                | `/trainer/anmelden`                                                                                                 | «Trainer-Bereich»             |
  | Trainer: Teamwoche, Aufgebot, Aufstellung, Live, Einsätze, Videos | `/trainer/woche`, `/trainer/team`, `/trainer/aufstellung`, `/trainer/live`, `/trainer/einsaetze`, `/trainer/videos` | Navigation im Trainer-Bereich |

  **Navigation:** Bis Runde 2 gab es bewusst keine Tab-Leiste, weil die Spielersicht nur zwei Ebenen hatte. Seit 4.1.12 steht die Navigation unten (Heute, Training, Team, Profil). Im Folgetest waren die Reiter unten ein Leistungsmerkmal (Kano, n = 5).

- **User Interface Design, aktueller Stand (31.12.2026):** 390 px breit, Beispieldaten aus der Test-Datenbank. Ein Handy wurde simuliert, kein echtes Gerät. «Heute» ist vom 31.12.2026, Einheit, Meldung und Formular vom 30.12.2026, die übrigen vom 29.12.2026.

  | Heute                                                                                                                                                                                               | Einheit                                                                                                                      | Meldung nach «Erledigt»                                                                                                                   |
  | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/screenshots/paket-31/app-heute.webp" width="220" alt="Heute: nächste Einheit mit der Hauptaktion Training starten, darunter Andere Aktivität erfassen und der Hinweis des Trainers"> | <img src="docs/screenshots/paket-30/app-einheit.webp" width="220" alt="Einheit mit Ziel, Schritten und drei Aktionen">       | <img src="docs/screenshots/paket-30/app-meldung.webp" width="220" alt="Meldung oben mit Rückgängig">                                      |
  | Eine Hauptaktion: die nächste Einheit starten. Dauer, Ort und Material stehen darüber.                                                                                                              | Erledigt, andere Aktivität oder auslassen: drei gleich grosse Aktionen.                                                      | Die Meldung steht oben, «Rückgängig» korrigiert sofort.                                                                                   |
  | **Team**                                                                                                                                                                                            | **Profil**                                                                                                                   | **Kabine**                                                                                                                                |
  | <img src="docs/screenshots/ardor-xi-29/app-team.webp" width="220" alt="Team mit Mannschaftsbild, nächstem Spiel und Wappen des FCWB">                                                               | <img src="docs/screenshots/ardor-xi-29/app-profil.webp" width="220" alt="Profil mit Spielerkarte und Trikotsammlung">        | <img src="docs/screenshots/ardor-xi-29/app-kabine.webp" width="220" alt="Kabine mit grosser Figur und nächstem Rang">                     |
  | Nächstes Spiel, danach Rückmeldung fürs Teamtraining.                                                                                                                                               | Karte, Trikots und Bereiche in drei Gruppen.                                                                                 | Trikotstufen mit Saisonpunkten und nächstem Ziel.                                                                                         |
  | **Trainer: Übersicht**                                                                                                                                                                              | **Trainer: Einheit erfassen**                                                                                                | **Trainer: Aufstellung**                                                                                                                  |
  | <img src="docs/screenshots/ardor-xi-29/app-trainer.webp" width="220" alt="Trainer-Übersicht mit Begrüssung und nächstem Spiel">                                                                     | <img src="docs/screenshots/paket-30/app-formular.webp" width="220" alt="Formular mit Fehlermeldungen direkt an den Feldern"> | <img src="docs/screenshots/ardor-xi-29/app-aufstellung.webp" width="220" alt="Aufstellung mit Spielfeld, Figuren und offenen Positionen"> |
  | Nächstes Spiel und was noch zu tun ist.                                                                                                                                                             | Der Server prüft, die Meldung steht am Feld.                                                                                 | Position antippen, Spieler wählen oder tauschen.                                                                                          |

- **Erste Fassung (Stand nach den Korrekturen aus Runde 1, 16.12.2026; der Link «Trainer-Bereich» im Kopf fehlte in Runde 1 noch):** Screenshots im iPhone-Format (390 × 844), automatisch erzeugt mit Playwright aus der Test-Datenbank (`tests/e2e/screenshots.spec.js`, fester Wochentag Mittwoch).

  <details>
  <summary><b>Bilder der ersten Fassung</b></summary>

  | Wochenübersicht                                                                                                                                           | Detail (offen)                                                                                                             | Meldung mit «Rückgängig»                                                                                                                    |
  | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/screenshots/1-wochenuebersicht.webp" width="220" alt="Wochenübersicht mit Fokus, Wochenstand 1 von 3 und gelb markierter Einheit «Heute»"> | <img src="docs/screenshots/2-detail-offen.webp" width="220" alt="Detailseite einer offenen Einheit mit Aktionen unten">    | <img src="docs/screenshots/3-meldung-rueckgaengig.webp" width="220" alt="Wochenübersicht nach «erledigt»: 2 von 3, Meldung mit Rückgängig"> |
  | Gelb = nächste offene Einheit; «Heute» nur am geplanten Tag, sonst «Nächste · Freitag».                                                                   | Ziel, 3 Schritte, Hinweis; Aktionen bleiben am unteren Rand sichtbar.                                                      | Wochenstand steigt, die nächste Einheit rückt nach, Fehler lassen sich sofort korrigieren.                                                  |
  | **Detail (ausgelassen)**                                                                                                                                  | **Trainer-Bereich**                                                                                                        | **Formular mit Fehlern**                                                                                                                    |
  | <img src="docs/screenshots/4-detail-ausgelassen.webp" width="220" alt="Ausgelassene Einheit, neutral grau, mit «Wieder als offen markieren»">             | <img src="docs/screenshots/5-trainer-bereich.webp" width="220" alt="Liste aller Einheiten mit Status und Bearbeiten-Link"> | <img src="docs/screenshots/6-formular-fehler.webp" width="220" alt="Leeres Formular mit Fehlermeldungen an den Feldern">                    |
  | Neutral grau, kein Lob – «ausgelassen» zählt nicht als erledigt.                                                                                          | Status aller Einheiten, Erfassen und Bearbeiten.                                                                           | Serverseitige Prüfung, Meldung pro Feld, Fokus springt aufs erste Fehlerfeld.                                                               |

  Fehlerseite (404/503): [docs/screenshots/7-fehlerseite.webp](docs/screenshots/7-fehlerseite.webp).

  </details>

- **Designentscheidungen:**
  - **Heute gültig, in Kürze:** eine Hauptaktion pro Bildschirm · Status immer mit Text und Farbe · nur ausdrückliche Aktionen ändern den Status · «Ausgelassen» bleibt neutral, ohne Lob und Tadel · Meldungen stehen oben, mit «Rückgängig» · Eingaben prüft der Server, Fehler stehen am Feld. Gründe und Daten: [Entscheidungsregister](docs/entscheide.md).

  <details>
  <summary><b>Alle Designentscheidungen und Abweichungen vom Mockup, nach Datum</b></summary>

  - **Übernommen aus dem Mockup:** mobile first und einspaltig, grosse Buttons (mind. 48 px), FCWB-Blau `#2F74C0` für Header und Hauptaktion, Gelb für die heutige Einheit, Grün für «erledigt»; Status immer mit Text und Farbe; Aktionen und Meldung direkt unter dem Inhalt; nur die ausdrücklichen Aktionen ändern den Status.
  - **Gestaltung verfeinert (06.12., Variante «Trikot», Kap. 4.1.3):** Seiten, Inhalte, Texte und Workflows bleiben wie im Mockup. Neu sind:
    - ein Header mit Trikot-Streifen und dem FCWB-Wappen (mit Zustimmung des Vereins);
    - Karten mit runderen Ecken und Schatten;
    - ein Status-Icon und eine Farbleiste pro Einheit, zusätzlich zum Status-Text;
    - der Wochenstand als grosse Zahl in derselben Karte wie der Fokus;
    - eine kleine Animation beim Erledigen.

    Auf der Wochenübersicht steht die Level-Karte jetzt **unter** den Einheiten, damit die nächste Einheit auf dem Handy beim Öffnen sichtbar ist. Der Pokal nach dem Erledigen steht dafür in der obersten Karte.

  - **Hervorhebung der nächsten Einheit:** Gelb markiert ist die nächste offene Einheit ab heute. Sie trägt die Beschriftung «Heute» nur, wenn sie wirklich für den heutigen Wochentag geplant ist, sonst «Nächste · Mittwoch». Ist der geplante Tag schon vorbei, steht «Nachholen · Montag». Der Button heisst entsprechend «Heute auslassen» oder «Auslassen». Der Wochentag wird in der Zeitzone Europe/Zurich berechnet, weil der Netlify-Server in UTC läuft. (Korrigiert nach einem Review am 30.11.: In der ersten Version hiess die nächste offene Einheit immer «Heute», auch wenn sie für einen anderen Tag geplant war – das hätte in der Usability-Evaluation verwirrt.)
  - **Neu gegenüber dem Mockup – Trainer-Bereich:** Die Anforderung «Daten erfassen und bearbeiten» und der wichtigste Wunsch des Trainers (sehen, wer was gemacht hat; Einheiten zuweisen) führten zu einer einfachen Trainer-Seite. Sie war anfangs bewusst schlicht und nicht geschützt (Prototyp). _Seit 21.12.2026 verlangt der Trainer-Bereich einen Code (Kap. 4.1.15)._
  - **Fehlermeldungen:** Das Formular prüft alle Eingaben auf dem Server und zeigt pro Feld eine verständliche Meldung; die Eingaben bleiben erhalten. Ist die Datenbank nicht erreichbar oder die Seite unbekannt, erscheint eine deutsche Fehlerseite mit Weg zurück (auch statt der SvelteKit-Standardtexte «Not Found»/«Internal Error»).
  - **Rückmeldungen ehrlich halten:** Eine Meldung aus der Adresse (z. B. nach «Zurück» oder Neuladen) erscheint nur, wenn sie zum aktuellen Status passt. «Ausgelassen» erscheint als neutrale graue Info ohne ✓, und «Stark!» gibt es nur, wenn wirklich alle Einheiten erledigt sind – passend zum Entscheid aus Übung 10, kein Druck und keine Belohnung fürs blosse Abhaken.
  - **Löschen mit Bestätigungsschritt:** Falsch erfasste Einheiten kann der Trainer löschen. Weil das nicht rückgängig zu machen ist, kommt zuerst eine Bestätigungsseite («… wirklich löschen?»), ohne Pop-up und ohne JavaScript. Die Meldung «… wurde gelöscht» erscheint nur nach einer echten Löschung: Die Lösch-Aktion setzt dafür ein Cookie mit 60 Sekunden Laufzeit, das die Trainer-Seite einmal liest und entfernt. Eine von Hand eingetippte Adresse zeigt deshalb keine falsche Meldung (Befund aus meinem Selbsttest vom 30.11.).
  - **Testdaten zurücksetzen (nur Prototyp, ab `usability-v2.1`):** Bei der ersten Testperson von Runde 2 waren die Daten nicht zurückgesetzt, weil `npm run seed` einen Laptop mit Internet braucht (Befund aus Test T1 und Experten-Review E1, Issue [#32](https://github.com/abi262/fcwb-app/issues/32)). Ganz unten im Trainer-Bereich gibt es deshalb den Button «Testdaten zurücksetzen …». Nach einem Bestätigungsschritt wie beim Löschen stellt der Server denselben Stand her wie `npm run seed`, für alle Spieler. Die getesteten Abläufe ändern sich dadurch nicht. Risiko damals: Ohne Login konnte jede Person die Daten zurücksetzen oder Einheiten löschen. _Seit 4.1.15 braucht es dafür den Trainer-Code._ Für einen Prototyp mit Beispieldaten ist das vertretbar; in einer echten App gehört die Funktion weg oder hinter ein Login.
  - **Aktionen auf kleinen Handys erreichbar:** Im Selbsttest lag «Als erledigt markieren» auf einem kleinen Bildschirm unterhalb des sichtbaren Bereichs. Die Aktionsleiste auf der Detailseite bleibt deshalb beim Scrollen am unteren Rand sichtbar, und die zwei Buttons stehen nebeneinander. Am Ende der Seite steht sie wie im Mockup direkt unter dem Inhalt. Unten bleibt zudem 64 px frei, weil Netlify im Gratis-Plan allen Besuchenden ein fixes «Powered by Netlify»-Badge unten rechts zeigt, das sich nur mit einem bezahlten Plan ausblenden lässt; so verdeckt es keine Buttons und Links. _Ergänzt am 01.01.2027: Auch die Navigation unten lässt auf dem Handy diesen Platz, solange das Badge da ist ([L-1](docs/testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027))._
  - **Prüfung der Eingaben auf dem Server:** Das Formular hat bewusst `novalidate`: Statt der Browser-Hinweise (je nach Browser unterschiedlich, teils englisch) prüft der Server alle Felder und zeigt einheitliche deutsche Meldungen am Feld. Pflichtfelder sind mit \* markiert, auch die Schritte (mind. 1).
  - **Sichtbarer Fokus:** Fokusring dunkelblau (Kontrast 6.3:1), im blauen Header weiss – für die Bedienung mit Tastatur.
  - **Abweichungen für die Trainingspläne (4.1.2), nicht im Mockup:** Vor der Wochenübersicht stehen beim ersten Öffnen die Seiten «Wer bist du?» und «Mein Profil». Die Fokus-Karte zeigt bei einem Plan zusätzlich «Trainingsplan: Woche 4 von 10 · Aufbau». Unten auf der Wochenübersicht stehen neu «Mein Profil» und «Spieler wechseln». Plan-Übungen tragen auf der Detailseite einen Gesundheitshinweis und die Quelle («Basierend auf …»). Farben, Karten, Status und Aktionen bleiben wie im Mockup.
  - **Abweichungen für die Kabine (4.1.5, nicht im Mockup):** Zwei neue Seiten /kabine und /kabine/trikots mit dunklen Sammelkarten für die Trikots. Während Runde 2 waren sie nicht verlinkt, heute führt das Profil dorthin. Im blauen Kopf aller Seiten steht neu das vollständige Vereinswappen als PNG (static/fcwb/vereinswappen.png) statt des bisherigen JPG; das Original static/fcwb-logo.jpg bleibt im Repository.
  - **Abweichungen für Paket 16 (Trainerbereich, 21.12.2026, Kap. 4.1.17):**
    - Wappen und Trikotfotos waren ab hier nur noch lokal; öffentlich zeigte der Kopf ein neutrales SVG-Abzeichen «FCWB». _Seit 29.12.2026 ist das Wappen mit Erlaubnis des Präsidenten wieder öffentlich ([Rechte](docs/rechte-und-quellen.md))._ Die Trikots sind gezeichnete Figuren.
    - Der Trainer-Bereich hat eine eigene Navigation: Übersicht | Planung | Aufstellung | Live.
    - Das Dashboard steht oben auf `/trainer`. Kader und Einheiten folgen darunter unter derselben Adresse; der Plan sah dafür `/trainer/kader` vor.
    - Statt des Rollenumschalters im Prototyp gibt es eine Anmeldung mit zwei Codes.
    - Statt simulierter Antworten gibt es echte Formulare.
    - Erinnerungen werden nur vorbereitet, nicht verschickt.
    - Druckansicht und Exporte aus dem Prototyp sind nicht umgesetzt.

  - **Abweichungen für Paket 29 (Finales Design, 29.12.2026, Kap. 4.1.27):**
    - Statt zwei gleich starker Knöpfe hat «Heute» eine Hauptaktion. «Andere Aktivität erfassen» steht gleich breit direkt darunter. Das Risiko ist [festgehalten](docs/designentscheide-29.md#bewusste-abweichungen-und-risiken).
    - Die nächste Einheit ist nicht mehr gelb, sondern in Cyan hervorgehoben (seit dem Redesign, Kap. 4.1.23). «Heute» steht weiterhin nur am geplanten Tag.
    - Der Fokus des Trainers hat keine eigene Karte mehr: Der Titel steht in der Spielerkarte. In der Aufgabenkarte steht seit dem 31.12.2026 der Hinweis zur gezeigten Einheit, der persönliche Tipp nur, wenn sie keinen hat (Befund KE-2, [4.2.7](#427-ki-gestützte-expertenprüfung-mit-walkthroughs-und-heuristiken)). Das Teamziel bleibt unten auf «Heute».

  </details>

- **Inspiration und eigene Gestaltung:** Anstoss waren der Fussball-Anime Blue Lock, eine weitere App, die ich gesehen hatte ([Entwicklungsprozess, Station 2](docs/entwicklungsprozess.md#1-die-stationen)), und meine ältere Idee eines persönlichen Entwicklungs-Dashboards. Anime und spielerischer Fortschritt würden mich selbst motivieren, und mehrere Spieler aus meinem Umfeld mögen Anime ebenfalls. Darin sah ich eine Chance für Motivation und Bindung an die App. Ob das für die ganze Mannschaft gilt, ist nicht geprüft.
- **Mockups, zwei Phasen:**
  - _Phase 1, Übung 10:_ Das klickbare Figma-Mockup habe ich selbst und ohne KI gestaltet, wie es die Übung verlangte.
  - _Phase 2, danach:_ Die späteren Entwürfe entstanden aus meinen eigenen Vorstellungen, Rückmeldungen der Nutzer und mit Unterstützung von KI, vor allem ChatGPT.

  Welche Idee von mir kam, was die KI vorschlug und was ich angepasst habe, zeigt die [Übersicht der Gestaltungsentscheide](docs/designentscheide-28.md#persönliche-gestaltungsentscheide-im-ganzen-projekt).

#### 3.4.2. Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes), JavaScript; MongoDB Atlas mit dem offiziellen Treiber `mongodb`; `@sveltejs/adapter-netlify` für das Deployment. Kein UI-Framework, eigenes CSS mit CSS-Variablen.
- **Tooling:** Visual Studio Code, Node.js (lokal 26 LTS, auf Netlify und in CI 22), Git & GitHub (Issues, Pull Requests, GitHub Actions), MongoDB Atlas, Netlify (inkl. Deploy Previews). Qualität: ESLint, Prettier, svelte-check; Tests: Vitest (Unit), Playwright + axe-core (E2E, Barrierefreiheit); Lighthouse. Den Einsatz von KI beschreibe ich im Kapitel [KI-Deklaration](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Zuerst habe ich mit dem KI-Agenten einen Plan erstellt (Routen, Komponenten, Datenmodell, Arbeitspakete) und freigegeben. Danach wurden Grundgerüst und Datenbankanbindung, dann Workflow A/B, dann das Trainer-Formular mit Validierung umgesetzt; UI-Feinschliff zum Schluss. Der Agent hat den Code geschrieben; ich habe gestartet, getestet und deployt. Nach einem Review (30.11.) habe ich die Verbesserungen in 10 kleinen Arbeitspaketen umgesetzt und jedes Paket selbst in VS Code committet (siehe Kap. 5). Details zur Arbeitsteilung mit der KI: Kapitel 6.
- **Struktur & Komponenten:**
  - Routen: siehe Tabelle in 3.4.1. Datenladen in `+page.server.js` (`load`), Änderungen durch Nutzende ausschliesslich über **Form Actions** (wie in Übung 6). Die Einheiten der Woche legt der Server beim ersten Öffnen aus dem Trainingsplan an. Nach einer Aktion folgt `redirect(303)` mit der Meldung in der URL (`/?meldung=erledigt&id=…`).
  - Komponenten in [`src/lib/components`](src/lib/components): im Mindestumfang `AppHeader`, `EinheitKarte`, `StatusBadge`, `Meldung` (inkl. «Rückgängig»), `EinheitFormular` (für Erfassen und Bearbeiten). Heute sind es über 50, zum Beispiel `NaechsteAufgabe` und `Wochenstreifen` auf «Heute»; die übrigen stehen bei der jeweiligen Erweiterung in Kapitel 4.
  - Löschen: Action `loeschen` in [`trainer/[id]/bearbeiten/+page.server.js`](src/routes/trainer/%5Bid%5D/bearbeiten/+page.server.js) prüft serverseitig, ob die Einheit existiert, und ruft `db.deleteEinheit(id)` auf.
  - Hilfsmodule: [`status.js`](src/lib/status.js) (Status, Wochentage, Beschriftung «Heute»/«Nächste»), [`validation.js`](src/lib/validation.js) (Validierung), [`meldungen.js`](src/lib/meldungen.js) (Texte der Meldungen), [`formular.js`](src/lib/formular.js) (Button beim Speichern sperren), [`server/heute.js`](src/lib/server/heute.js) (heutiger Wochentag in Europe/Zurich).
  - Kein globaler State/Stores nötig: Die Daten kommen bei jedem Seitenaufruf frisch vom Server.
- **Daten & Schnittstellen:** MongoDB, live mit der Datenbank `fcwbDB_demo` ([Übersicht der Datenbanken](#342-umsetzung-technik)), alle Zugriffe gebündelt in [`src/lib/db.js`](src/lib/db.js).

  | Collection     | Inhalt                                                                                                                                                                                                                                                                                                  |
  | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `spieler`      | Name und persönlicher Fokus (Titel, Tipp des Trainers), frühere Wochen (`verlauf`), Pause-Woche; seit 4.1.2 mehrere Spieler mit `profil` (Position, Orte, Niveau, Fokus) und `plan` (Vorlage, Startmontag, Anpassungen, Zusatz-Übungen)                                                                 |
  | `team`         | Teamziel, Name des Trainers                                                                                                                                                                                                                                                                             |
  | `einheiten`    | Titel, Wochentag, Reihenfolge, Dauer, Ort, Material, Ziel, Schritte (1–3), Hinweis, Status (`offen`/`erledigt`/`ausgelassen`/`ersetzt`), optional `ersatz` und `feedback`; seit 4.1.2 `spielerId` und bei Plan-Einheiten `woche` (ISO-Woche), `herkunft: 'plan'`, `slot`, `uebungId`, `phase`, `quelle` |
  | `uebungen`     | Die 25 Übungen für die Trainingspläne (4.1.2), auch in der Übungsbibliothek gezeigt (4.1.7), mit Kategorie, Positionen, Orten, Mindestniveau, Dauer, Schritten und Quelle; geladen aus [`data/uebungen.json`](data/uebungen.json)                                                                       |
  | `planvorlagen` | 4.1.2: zwei 10-Wochen-Vorlagen mit Phasen und Slots, dazu zwei Saisonvorlagen über 12 Wochen (Mo/Mi/Fr + Kategorie); geladen aus [`data/planvorlagen.json`](data/planvorlagen.json)                                                                                                                     |

  Mit den Erweiterungen kamen dazu: `spieltage`, `rueckmeldungen`, `ankuendigungen` (Termine und Antworten) · `aufstellungen`, `live_spiele`, `spielberichte` (Spieltag) · `einsaetze`, `einsatz_sperren` (Helferdienste) · `abstimmung_teilnahmen`, `abstimmung_zettel`, `anerkennungen` (Team). Teilnahme und Stimmzettel sind getrennt gespeichert. Das Diagramm unten zeigt den Kern.

  Beispieldaten erzeugt das Skript [`scripts/seed.js`](scripts/seed.js) (`npm run seed`); es setzte die Datenbank bis Runde 2 vor einem Test zurück. Heute läuft es nur noch gegen die lokale Testdatenbank (siehe Kap. 3.4.3). Der Connection-String steht lokal in `.env` (nicht im Repo) und auf Netlify als Umgebungsvariable `DB_URI`.

  **Getrennte Datenbanken** (Variable `DB_NAME`, wird beim Build fest eingebaut):

  | Datenbank        | Verwendet von                                           | Inhalt                                                                             |
  | ---------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
  | `fcwbDB`         | Standard ohne `DB_NAME`                                 | frühere Live-Daten bis 01.01.2027, Beispieldaten eines älteren Stands              |
  | `fcwbDB_test`    | E2E-Tests (lokale MongoDB, in CI ein MongoDB-Container) | vor jedem Test neu mit Beispieldaten                                               |
  | `fcwbDB_preview` | Netlify Deploy Previews                                 | bei jedem Preview-Build neu mit Beispieldaten                                      |
  | `fcwbDB_demo`    | Live-App seit dem 01.01.2027                            | erster Produktions-Build füllt sie mit Beispieldaten, spätere Builds ändern nichts |

  ```mermaid
  erDiagram
    SPIELER { string name  object fokus "titel, tipp"  array verlauf "fruehere Wochen"  bool pauseDieseWoche  object profil "position, orte, niveau, fokus"  object plan "vorlageId, start, anpassungen, extras" }
    TEAM { string teamziel  string trainer }
    EINHEIT { ObjectId spielerId  string woche "2026-W49, nur Plan"  string herkunft "plan"  string slot "Mo-0"  string uebungId  string titel  string wochentag "Mo..So"  int reihenfolge  int dauer  string ort  string material  string ziel  array schritte "1-3"  string hinweis  string status "offen | erledigt | ausgelassen | ersetzt"  object ersatz "art, dauer, notiz"  object feedback "bewertung, kommentar" }
    UEBUNG { string id  string name  string kategorie  array positionen  array orte  string niveau  int dauer  array schritte  object quelle "text, url" }
    PLANVORLAGE { string id  string name  array fokus  int wochen "10"  array phasen "name, von, bis, maxNiveau, umfang, slots" }
    SPIELER ||--o{ EINHEIT : "hat"
    PLANVORLAGE ||--o{ SPIELER : "plan.vorlageId"
    UEBUNG ||--o{ EINHEIT : "uebungId (Plan-Einheit)"
  ```

- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut die App bei jedem Push auf `main` automatisch (Einstellungen in [`netlify.toml`](netlify.toml) und [`vite.config.js`](vite.config.js)). Für jeden Pull Request entsteht eine **Deploy Preview** mit eigener Datenbank; reine Doku-Änderungen lösen keinen Build aus (spart Netlify-Credits).
- **Besondere Entscheidungen:**
  - Kein persönliches Login für Spieler: Fokus auf die Workflows. Der Trainer-Bereich verlangt seit 4.1.15 einen Code. Seit 4.1.2 gibt es mehrere Beispielspieler mit Auswahl ohne Passwort (Cookie `fcwb_spieler`).
  - Meldung mit «Rückgängig» ohne zusätzliches JavaScript: Die Meldung ist ein kleines Formular, das die Action `rueckgaengig` aufruft. Das funktioniert robust auf jedem Handy.
  - Validierung nur auf dem Server (Formular mit `novalidate`), damit alle Fehlermeldungen einheitlich auf Deutsch und am richtigen Feld erscheinen.
  - **Unit-Tests mit Vitest:** anfangs 25, heute 537 Tests für die reine Logik in `src/lib` (Wochentag in Europe/Zurich inkl. Mitternacht UTC und Sommerzeit, nächste offene Einheit, Formularvalidierung mit Grenzwerten, Meldungen). Start mit `npm run test` Siehe Kap. 4.2.1.
  - **Fortschritt über den Montag hinweg (30.12.2026):** Frühere Wochen leitet [`wochenwechsel.js`](src/lib/wochenwechsel.js) beim Lesen aus den gespeicherten Einheiten ab. Nichts wird kopiert oder umgeschrieben, darum kann eine Woche auch nicht doppelt zählen, wenn jemand etwas ändert, ersetzt oder rückgängig macht. Vorher zählten XP und Saisonpunkte aus dem Wochenplan nach dem Montag nicht mehr. Eine leere Woche unterbricht die Serie weiterhin. **Grenze:** Die Saisonwoche eines Profils zählt seinen eigenen Verlauf, nicht den Kalender. Das Beispielprofil steht darum in Woche 5, obwohl die Rückrunde noch nicht begonnen hat.
  - **Gleiche Termine für Spieler und Trainer (30.12.2026):** Nächstes Teamtraining und nächstes Spiel richten sich in beiden Ansichten nach dem echten Datum in der Schweiz und dem Spielplan ([`tageslage.js`](src/lib/tageslage.js), [`spielplan.js`](src/lib/spielplan.js)). Vorher rechnete die Spieleransicht mit der Woche des Profils und nannte Termine im Februar, während der Trainer den 19.01.2027 sah.
  - Vereinfachung im Mindestumfang: Die Status von Hand erfasster Einheiten werden nicht automatisch wöchentlich zurückgesetzt. Seit dem Folgetest arbeitet jede Testperson in einer eigenen Demo mit frischen Beispieldaten (Kap. 4.1.20).
  - Ladezustand ohne fetch: Beim Seitenwechsel erscheint oben ein Ladebalken (anfangs gelb, seit dem Redesign türkis); beim Speichern wird der Button gesperrt und zeigt «Wird gespeichert …» (verhindert doppeltes Absenden bei schlechtem Empfang).

#### 3.4.3. Setup, Tests und Qualitätssicherung

**Lokal einrichten** (Node.js ≥ 22, Git und eine MongoDB auf dem eigenen Computer):

```powershell
git clone https://github.com/abi262/fcwb-app.git
cd fcwb-app
npm install
```

Danach zwei Dateien mit gleichem Inhalt anlegen, `.env` (für die App) und `.env.test` (für Beispieldaten und Browsertests). Den Port an die eigene MongoDB anpassen:

```ini
DB_URI=mongodb://127.0.0.1:27017
DB_NAME=fcwbDB_test
TRAINER_CODE=<eigener Code, mindestens 8 Zeichen>
```

```powershell
npm run seed    # Beispieldaten laden
npm run dev     # http://localhost:5173
```

`npm run seed` schreibt aus Sicherheitsgründen nur in eine lokale MongoDB mit dem Namen `fcwbDB_test` und setzt sie zurück. Ohne Beispieldaten bleibt die App leer, ohne `TRAINER_CODE` bleibt der Trainer-Bereich gesperrt.

**Prüfen und testen:**

| Befehl                | Was es prüft                                                                                                                                                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`        | Formatierung (Prettier) und Code-Regeln (ESLint)                                                                                                                                                                                                           |
| `npm run format`      | formatiert alle Dateien automatisch                                                                                                                                                                                                                        |
| `npm run check`       | svelte-check: Typen und Svelte-Warnungen (muss 0 Fehler, 0 Warnungen zeigen)                                                                                                                                                                               |
| `npm run test`        | 537 Unit-Tests (Vitest, Stand 31.12.2026) für die Logik in `src/lib` und die Skripte                                                                                                                                                                       |
| `npm run auswertung`  | rechnet die Tabellen für den Usability-Test aus `docs/usability/resultate.json` (keine Prüfung, nur Auswertung)                                                                                                                                            |
| `npm run test:e2e`    | 576 End-to-End-Läufe (Playwright, Stand 01.01.2027) auf **iPhone 13** (WebKit) und Desktop-Chrome gegen den Produktions-Build, davon 17 ohne Prüfzweck in diesem Browser (vor allem Bildskripte); einmalig vorher `npx playwright install chromium webkit` |
| `npm run test:e2e:ui` | dieselben Tests mit grafischer Oberfläche (gut zum Vorführen)                                                                                                                                                                                              |

**Lokale Test-Datenbank (seit Paket 08.5, 20.12.2026):** Die E2E-Tests laufen lokal gegen eine eigene MongoDB auf
`127.0.0.1` statt gegen `fcwbDB_test` auf dem Atlas-Cluster der Live-Datenbank. Die Datei `.env.test` (nicht im
Repository) setzt `DB_URI=mongodb://127.0.0.1:<Port>` und `DB_NAME=fcwbDB_test`. [playwright.config.js](playwright.config.js) lädt nur diese Datei, nie `.env`, und bricht vor dem ersten Test ab,
wenn es nicht genau diese Datenbank auf dem eigenen Computer ist. So gibt es keinen stillen Rückgriff auf Atlas. Build, Server und Tests verwenden dieselbe Konfiguration.

**E2E-Tests und Live-Daten:** Die E2E-Tests nutzen immer die Datenbank `fcwbDB_test` und setzen sie vor **jedem** Test auf die Beispieldaten zurück ([`tests/e2e/fixtures.js`](tests/e2e/fixtures.js)). Die Fixture wählt zudem per Cookie den ersten Beispielspieler aus, damit die älteren Tests ohne «Wer bist du?» starten. Als Sicherung heisst der Spieler dort «Testspieler»: Zeigt die App «Hallo Flügel Test» (Live-Daten; bis ARDOR XI «Hallo Abilasan»), bricht der Test vor dem ersten Klick ab. Der Wochentag ist im Test auf Mittwoch fixiert (`FCWB_HEUTE=Mi`), damit «Heute» und «Nächste · Freitag» an jedem Tag gleich geprüft werden.

<details>
<summary><b>Was die einzelnen Testdateien abdecken</b></summary>

| Test-Datei                                                         | Abgedeckt                                                                                                                                              |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`erledigt.spec.js`](tests/e2e/erledigt.spec.js)                   | Workflow A: öffnen → «Erledigt» → Wochenstand 1 → 2 → «Rückgängig»; später «Wieder als offen markieren»                                                |
| [`auslassen.spec.js`](tests/e2e/auslassen.spec.js)                 | Workflow B: «Heute auslassen» → «Ausgelassen», Stand bleibt → wieder öffnen; «Auslassen» an anderen Tagen                                              |
| [`trainer.spec.js`](tests/e2e/trainer.spec.js)                     | Workflow C: leeres Formular → Fehlermeldungen + Fokus; Eingaben bleiben erhalten; erfassen; bearbeiten; löschen mit Bestätigung                        |
| [`navigation.spec.js`](tests/e2e/navigation.spec.js)               | Zurück-Link, «Heute»-Label, 404-Seite, ungültige ID, gelöschte Einheit, Trainer-Link ohne Scrollen (auch 320 px), axe-Barrierefreiheit auf 4 Seiten    |
| [`netlify-abzeichen.spec.js`](tests/e2e/netlify-abzeichen.spec.js) | L-1: nachgebildetes Netlify-Abzeichen verdeckt bei 320 bis 767 px weder die Navigation noch die Knöpfe einer Einheit                                   |
| [`belohnung.spec.js`](tests/e2e/belohnung.spec.js)                 | 4.1.1: XP und Levelaufstieg, Rückgängig, Auslassen ohne Abzug, Abzeichen, Pause-Woche, axe auf `/fortschritt`                                          |
| [`ersatz.spec.js`](tests/e2e/ersatz.spec.js)                       | 4.1.1: andere Aktivität eintragen, Obergrenze 90 XP, Rückgängig, Validierung und Fokus, Trainer sieht sie, axe                                         |
| [`feedback.spec.js`](tests/e2e/feedback.spec.js)                   | 4.1.1: Feedback mit Validierung, Link aus der Meldung, Trainer sieht es, «wieder offen» entfernt es                                                    |
| [`profil.spec.js`](tests/e2e/profil.spec.js)                       | 4.1.2: «Wer bist du?» → Profil mit Fehlern und Fokus → eigene Woche; Spieler wechseln; «Frage 1 von 4»; saubere Adresse; kein seitliches Scrollen; axe |
| [`testdaten.spec.js`](tests/e2e/testdaten.spec.js)                 | Prototyp: «Testdaten zurücksetzen» nur nach Bestätigung, Abbrechen ändert nichts, Meldung nur nach echter Aktion, axe                                  |
| [`trainingsplan.spec.js`](tests/e2e/trainingsplan.spec.js)         | 4.1.2: Plan zuweisen → Übung tauschen → Spieler erledigt sie (+15 XP); ohne Gym-Abo keine Gym-Übung; Plan entfernen mit Bestätigung; axe               |

</details>

**Eingaben vor dem Start der Seite (behoben am 26.12.2026):** `trainer16-helfer.spec.js` und `trainer16-aufstellung.spec.js` fielen in WebKit gelegentlich aus. Die Ursache lag in der App: Wer tippte, bevor das JavaScript geladen war, verlor die Eingabe, auf langsamen Handys auch im Alltag. [`frueheEingaben.js`](src/lib/frueheEingaben.js) stellt solche Eingaben jetzt wieder her. [`fruehe-eingabe.spec.js`](tests/e2e/fruehe-eingabe.spec.js) ist auf dem alten Stand rot und auf dem neuen grün. Zahlen im [Prüfbericht 24](docs/testbericht-ardor-xi-24.md).

**Continuous Integration:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) läuft bei jedem Push und Pull Request: `npm ci` → lint → check → Unit-Tests → Build → E2E-Tests. Die E2E-Tests laufen dort gegen eine leere MongoDB in einem Container, deshalb braucht die CI **kein Secret** und Atlas bleibt unberührt. Bei Fehlern lädt die CI den Playwright-Bericht als Artefakt hoch. Die Tabelle oben zeigt die Tests der Workflows und der ersten Erweiterungen; die übrigen Dateien in [`tests/e2e`](tests/e2e) sind bei ihrer Erweiterung in Kap. 4 verlinkt.

**Lighthouse (mobil, Live-App 04.12.):** vor den Verbesserungen Performance 94, Accessibility 95, Best Practices 100, SEO 90; nach dem Merge (Kontrast und Meta-Beschreibung korrigiert) in allen vier Kategorien 100. Details und manuelle Prüfung der Barrierefreiheit (Labels, Kontrast, Fokus, Touch-Grössen): [docs/lighthouse](docs/lighthouse/README.md). Nach 4.1.2 und 4.1.3 (08.12.): Einstieg und Formular weiterhin 100 in allen Kategorien, Wochenübersicht siehe Kap. 4.1.3. **Neu am 27.12.2026, ARDOR XI, lokaler Build:** Auf acht Seiten Accessibility und SEO je 100, Best Practices 96 bis 100, Performance 50 bis 100. Die tiefen Werte und ihre wahrscheinliche Ursache stehen offen in [Messung 4](docs/lighthouse/README.md#messung-4--ardor-xi-lokaler-build-27122026). **Am 30.12.2026 (Paket 30), lokal:** gleiche Werte bei Accessibility und SEO, Performance 65 bis 83 ([Messung 9](docs/lighthouse/README.md#messung-9--paket-30-lokaler-build-30122026)). **Zuletzt am 01.01.2027 auf der veröffentlichten App:** sieben öffentliche Seiten, Accessibility und SEO 100, Best Practices 96 bis 100. Performance 63 bis 80 mit Standardwerten auf einem langsamen Messcomputer, 72 bis 97 ohne zusätzliche Bremse. Bedingungen und Grenzen: [Messung 10](docs/lighthouse/README.md#messung-10--veröffentlichte-app-01012027).

**Bedienung mit Screenreader (Selbsttest mit VoiceOver):** Nach den automatischen Prüfungen habe ich die Vorschau von PR #59 selbst mit VoiceOver bedient, auf einem iPhone 14 Pro mit iOS 27.2.1, insgesamt rund 15 Minuten. Alle fünf Aufgaben sind bestanden:

| Aufgabe                             | Ergebnis                                                       |
| ----------------------------------- | -------------------------------------------------------------- |
| «Heute»                             | Trainingseinheit und beide Knöpfe verständlich vorgelesen      |
| Einheit erledigen                   | Erfolgsmeldung automatisch vorgelesen, «Rückgängig» erreichbar |
| «Andere Aktivität» leer absenden    | Fehler automatisch vorgelesen                                  |
| Rangliste                           | Hinweis, dass ich nicht teilnehme, vorgelesen                  |
| Trainer-Anmeldung mit falschem Code | Eingabefeld und Fehlermeldung korrekt vorgelesen               |

**Grenze:** Das ist ein manueller Selbsttest des Entwicklers mit einem Gerät, kein Nutzertest. Ich kenne die App, darum fallen mir Hürden weniger auf als neuen Personen. Android mit TalkBack, die Kabine und weitere Seiten gehörten nicht zum Test. Eine vollständige Konformität mit WCAG ist damit nicht belegt. [Protokoll](docs/usability/screenreader-test.md#ergebnis)

**Gesamt-Check vor dem Usability-Test (08.12.2026):** Alle Workflows auf der Live-App mit iPhone-Grösse, 320 px und Desktop durchgespielt, Live-Datenbank vorher und nachher geseedet. Ergebnis: kein Fehler, der den Test gefährdet, vier geringe Befunde (einer behoben). Protokoll: [docs/gesamtcheck-2026-12.md](docs/gesamtcheck-2026-12.md).

### 3.5 Validate

**Zusammenfassung:** Getestet habe ich in zwei Runden, einem Folgetest, einem Nachtest und einem Abschlusstest. Die beobachteten Personen lösten die Aufgaben meist ohne Hilfe (Runde 1: 12 von 14, Folgetest: 9 von 12). Am häufigsten fehlte die Orientierung: wofür die App ist, wo man beginnt und wo der Trainer-Bereich liegt. Darum habe ich die Oberfläche vereinfacht, statt sie weiter auszubauen. Alle Runden sind klein und teils nicht vollständig protokolliert, sie geben Hinweise und belegen keine Wirkung auf das Training.

| Test                  | Personen                         | Ergebnis                                                                                                                                                           | Wichtigste Folge                                                                        |
| --------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Runde 1, 16.12.       | 2 Mitstudierende                 | 14 von 14 gelöst, 12 ohne Hilfe                                                                                                                                    | Trainer-Bereich sichtbar gemacht (4.1.4)                                                |
| Runde 2, 17.–20.12.   | T1 beobachtet, T2 Selbstauskunft | T1: 6 von 7 ohne Hilfe (S1, S2 und S11 nicht wie geplant, Testdaten nicht zurückgesetzt). SUS 77.5 und 82.5                                                        | Meldungen und «Andere Aktivität» (4.1.13, 4.1.23)                                       |
| Folgetest, 23./24.12. | 5 Spieler, 3 davon beobachtet    | 12 von 12 gelöst, 9 ohne Hilfe. SUS Ø 78                                                                                                                           | freiwillige Rangliste (4.1.25)                                                          |
| Nachtest, 29.12.      | 3 Spieler, 1 Trainer             | 21 von 21 erfüllt, nachträglich bestätigt, ohne Zeiten                                                                                                             | einfachere Oberfläche (4.1.26, 4.1.27)                                                  |
| Abschlusstest, 30.12. | 1 Spieler, 1 Trainer             | mündlich, aus der Erinnerung: Trainer 4 Aufgaben ohne Hilfe. Spieler: erledigen und auslassen selbstständig, Sichtbarkeit nur mit Erklärung, Teile offen. Kein SUS | Sichtbarkeit in der Rangliste bleibt offen (Z-B2), Übungsvideos als spätere Erweiterung |

**Kürzel:** P = Mitstudierende (Runde 1), T und E1 = Runde 2, Experten-Review und schriftliche Rückmeldungen, F = Folgetest, N = Nachtest, Z = Abschlusstest, TR = Trainer. Mit «-B» oder als R1-/R2-Nummer sind es Befunde, zum Beispiel Z-B2. K1 bis K4 heissen die Aufgaben im Folgetest, bei der KI-Browserprüfung aber vier Korrekturen.

**Abgleich mit der Übung «Usability Evaluation» (SW14):** Verlangt sind mindestens zwei Testpersonen, die getestete Version, Ziele, Vorgehen, Stichprobe, Aufgaben, Beobachtungen mit Belegen und begründete Verbesserungen. Das ist erfüllt, die Kennzahlen stammen aus Runde 1 (Erfolg, Hilfe, bei P2 auch Zeit), Runde 2 und dem Folgetest (Erfolg, Hilfe, SUS). Erfolgsquote und Zeit nennt die Übung als Beispiele, SUS nennt sie nicht. Der Nachtest und der Abschlusstest sind zusätzliche Runden, vor allem qualitativ. Dass dort Zeiten und im Abschlusstest der SUS fehlen, begrenzt diese beiden Runden, nicht die ganze Evaluation. [Punkt für Punkt](docs/uebungsabgleich.md#übung-usability-evaluation-im-einzelnen)

Alle Befunde nach Person und Arbeitsschritt mit Priorität: [Issue Map](docs/usability/issue-map.md) (nachträglich am 29.12.2026 erstellt). R2-3, R2-6 und R2-10 sind seit Paket 30 umgesetzt. Ob sie bei Menschen wirken, ist noch nicht belegt. Offen bleiben R2-15 und teilweise R2-8. Was Spieler und Trainer zu Übersicht, Spielertyp, Motivation, Planung und Übungsvideos sagten, steht nach [Themen geordnet](docs/usability/befundketten.md#fünf-themen-über-alle-quellen).

Unterlagen: [Testplan, Protokolle und Auswertung](docs/usability-test.md) · [Moderationsleitfaden](docs/usability/moderationsleitfaden.md) · [Einverständniserklärung](docs/usability/einverstaendnis.md) · [Checkliste Testtag](docs/usability/checkliste-testtag.md) · Unterlagen pro Person für Runde 2 als PDF: [Spieler](docs/usability/aufgabenblatt-runde2.pdf), [Trainer](docs/usability/aufgabenblatt-runde2-trainer.pdf).

<details>
<summary><b>Alle Testrunden und zusätzlichen Methoden im Einzelnen</b> (Ablauf, Einschränkungen, Expertenreview, informelle Rückmeldungen, KI-Browserprüfung)</summary>

Die Usability-Evaluation hat zwei Runden, einen Folgetest, einen Nachtest und einen Abschlusstest. Dazu kommen ein Experten-Review und informelle Rückmeldungen, die getrennt ausgewiesen sind:

- **Runde 1 (durchgeführt, 16.12.2026, `usability-v1`):** Peer-Test mit zwei Mitstudierenden in der Vorlesung SW14.
- **Dazwischen:** Die drei Befunde aus Runde 1 sind korrigiert (Kap. 4.1.4).
- **Runde 2 (17.–20.12.2026, `usability-v2`, ab der zweiten Person `usability-v2.1`):** geplant mit Spielern der 2. Mannschaft und dem Trainer, also mit der Zielgruppe. **Stand 21.12.2026:** Protokolliert ist eine Person (T1, mit Einschränkungen). T2 testete selbstständig zu Hause, ohne Live-Beobachtung und ohne ausgefülltes Protokoll; vorhanden sind der SUS-Bogen (82.5) und schriftliche Kommentare ([Nachweis T2](docs/usability/auswertung-T2.md)). T2 übersah den Einstieg für eine andere Aktivität (Ersatz). Daraus entstand ein sichtbarer Knopf «Andere Aktivität» (Kap. 4.1.13); im Folgetest lösten ihn 3 von 3 beobachteten Personen (Aufgabe K2, eine mit Hinweis). Weitere Personen nahmen an Runde 2 nicht teil.
- **Folgetest ARDOR XI (Dezember 2026, Netlify-Vorschau PR #52):** Fünf Spieler, F1–F5. Drei testeten zusammen mit mir (F3–F5, beobachtet), zwei allein (F1, F2, nur Selbstauskunft). Alle füllten denselben Fragebogen aus (Aufgaben, SUS, Kano, offene Fragen). Beobachtet bei F3–F5: Alle 12 Aufgaben gelöst, 9 davon ohne Hilfe (75 %); je ein Hinweis bei K2, K3 und K4. **SUS Ø 78** (Spannweite 65–100, «Good»), mit Moderation Ø 85.8, allein Ø 66.3. Zwei Spieler wünschen sich eine kurze Erklärung, wofür die App ist und wo man beginnt. **Einschränkungen:** fünf Personen, nur iPhone, keine Zeiten und Zitate notiert, Einverständnis nur im Fragebogen und per WhatsApp; F4 und F5 füllten den Fragebogen sehr schnell und mit gleichförmigen Antworten aus. Details: [docs/usability-test.md, Abschnitt 12](docs/usability-test.md#12-folgetest-ardor-xi-dezember-2026). Aufgabenblätter: [ARDOR XI](docs/aufgabenblatt-ardor-xi.md), [13–15](docs/aufgabenblatt-ardor-xi-13-15.md), [Trainer 16](docs/aufgabenblatt-ardor-xi-16.md); die Trainer-Aufgaben sind nicht getestet. Tests am 23./24.12.2026 mit `c41e89c`. **Folgerungen:** Beim ersten Start soll eine kurze Einführung erklären, wofür die App ist und wo man beginnt (Befund F-B1). Als Erweiterung wähle ich die Rangliste, das einzige klare Begeisterungsmerkmal im Kano (3 von 5). Rohdaten: [folgetest-ardor-xi-antworten.csv](docs/usability/rohdaten/folgetest-ardor-xi-antworten.csv).
- **Nachtest (29.12.2026, Netlify-Vorschau PR #59):** Drei Spieler (N1 bis N3) und erstmals ein Trainer mit eigenen Aufgaben (TR-N1). Der Test mit N3 fand telefonisch statt. Zwei der drei Spieler hatten schon früher getestet, eine Person war neu. **TR-N1 ist dieselbe Person wie B3**, der Trainer der 2. Mannschaft. Alle vier sind mit der anonymen Verwendung einverstanden. [Ergebnisse, Belege und Vergleich](docs/usability/nachtest.md#ergebnisse-29122026)
- **Abschlusstest (30.12.2026, Netlify-Vorschau PR #59 mit Paket 30):** Ein Spieler (Z1), der die App noch nie gesehen hatte, und der Trainer der 2. Mannschaft (TR-Z1, telefonisch begleitet). **Mündliche, aufgabenbasierte Usability-Evaluation mit qualitativer Nachbefragung:** Ich ging die Aufgaben anhand der vorbereiteten Testbögen mündlich durch, beide benutzten die App auf dem iPhone, je ungefähr zehn Minuten (geschätzt). Meine weiterführende Vision erklärte ich erst nach den Aufgaben. **Die Angaben sind nachträglich zusammengefasste Ergebnisse des Testleiters.** Ausgefüllte Testbögen, Einzelzeiten und SUS-Antworten gibt es nicht. Beide sind mit der anonymen Verwendung einverstanden. [Ergebnisse, Vergleich und Grenzen](docs/usability/abschlusstest-30.md#ergebnisse)
- **Informelle Erprobung ausserhalb der Zielgruppe:** Eine weitere Person ohne Fussballerfahrung probierte die Vorschau #59 aus, laut meiner Angabe selbstständig, und bewertete sie positiv. Es gab keinen festen Aufgabenablauf. Sie zählt darum weder zum Abschlusstest noch in eine Kennzahl.
- **Zwei Rückmeldungen des Trainers der 2. Mannschaft zum Prototyp (B3, Sprachnachrichten, sinngemäss):** Am **22.11.2026** hatte er nach dem Durchklicken weniger Seiten einen guten Eindruck und fragte nach der Weiterentwicklung und nach Benachrichtigungen. Am **08.12.2026** empfand er die Bedienung als intuitiv und wünschte sich, beim Einstieg **zwei Positionen oder zwei Trainingsschwerpunkte** zu wählen. Teilweise abgedeckt: Schwerpunkt «Gemischt», freie Wahl beim freiwilligen Training, Rolle in der Abwehr. **Zurückgestellt:** zwei Positionen oder zwei Schwerpunkte im Profil, weil Übungsauswahl und Planvorschlag mit je einem Wert rechnen und vor der Abgabe keine neuen Funktionen dazukommen. Eine Person, keine Aufgaben, kein SUS, darum kein Usability-Test. [Details und Nachweise](docs/usability/befragung-uebung9.md#teil-2-rückmeldungen-des-trainers-zum-prototyp-b3)
- **Schriftliche Rückmeldungen zu ARDOR XI (Dezember 2026):** Fünf kurze Texte, drei von aktiven Spielern (T4, T5, T7), einer von einer Person ausserhalb der Zielgruppe (T3) und einer vom Trainer der 1. Mannschaft (TR2). Gelobt wurden die Gestaltung und die Übersicht auf «Heute». Gewünscht wurden weniger Fragen im Typentest (T4, T7), mehr Anime-Stil auf der ersten Seite (T7), klarere Wege (T3, T7) und Übungen in Bildern, vor allem für unerfahrene Trainer (TR2). Es sind Selbstauskünfte ohne beobachtete Aufgaben, darum ohne SUS und Erfolgsquote. Dazu kam das Interesse eines weiteren Spielers (T8) an der Trainerplanung; das ist kein Test. Daraus entstanden Paket 22 und 23 (Kap. 4.1.21 und 4.1.22, Tabelle «Vom Befund zur offenen Nachprüfung» in den [Designentscheiden 22](docs/designentscheide-22.md)). Datum, Gerät und Version sind für diese Texte nicht vollständig festgehalten, das Einverständnis nur für das Trainerfeedback. Sie zählen darum nur als Hinweise. Der Folgetest vom 23./24.12. steht im Punkt darüber. TR2 ist eine andere Person als B3.
- **Informelle Rückmeldung eines weiteren Spielers (Dezember 2026):** Ein Stürmer probierte die damals aktuelle App aus. Er war allgemein begeistert, fand die entdeckten Funktionen «sehr cool» (sinngemäss) und bat mich, ihm die App bei Gelegenheit genauer zu erklären. Kein Test: keine Aufgaben, kein SUS, kein Kano. **[Hypothese]** Der Wunsch nach einer Erklärung kann darauf hinweisen, dass sich die App noch nicht ganz von selbst erschliesst; das passt zu F-B1. Die Person hat an keinem der Tests teilgenommen. Sie möchte die App persönlich kennenlernen und nutzen. Als Interesse festgehalten, nicht als Test gezählt.
- **Zusätzliche Methode – Experten-Review E1 (17.12.2026):** Expert Walkthrough aller Aufgaben S1–S12 durch eine Person mit Informatik-Hintergrund (dieselbe Person wie T1). 34 Befunde: 5 hoch, 16 mittel, 7 niedrig, 6 gut gelöst. Zählt nicht als Usability-Test und nicht in SUS oder Erfolgsquote. Zusammenfassung: [docs/usability-test.md, Abschnitt 11](docs/usability-test.md#11-experten-review-e1-17122026). Mit Zustimmung von E1: [anonymisierte Abschrift aller 34 Befunde](docs/usability/experten-review-E1.md).
- **Zusätzliche Methode – KI-gestützte Browserprüfung (28.12.2026, Vorschau #59):** Claude Code spielte die Aufgaben im Browser durch und kommentierte sie aus fünf angenommenen Rollen. **Keine Testpersonen, kein Usability-Test:** Die simulierten Antworten und SUS-Markierungen sind nicht übernommen und zählen in keiner Kennzahl. Von fünf Beobachtungen sind nach einer Nachmessung vier bestätigt und eine teilweise. Beispiel: Beim ersten Öffnen verdeckt der Willkommenstext auf kleinen Handys die Knöpfe der ersten Einheit. Vier Korrekturen (K1 bis K4) sind seit dem 29.12.2026 umgesetzt. [Methode, Befunde und Korrekturplan](docs/usability/ki-browserpruefung-preview59.md)
- **Zusätzliche Methode – KI-gestützte Expertenprüfung (30.12.2026, lokaler Stand):** Claude Code ging die App in sechs angenommenen Perspektiven durch, mit Cognitive Walkthroughs und den zehn Heuristiken von Nielsen. **Keine Testpersonen:** Die neun Befunde (KE-1 bis KE-9) sind Vermutungen der KI, die sich im Browser und im Code nachvollziehen lassen. Sie zählen in keiner Kennzahl. Der wichtigste: Wer nur «Draussen» trainiert, bekommt für eine fehlende Übung den falschen Grund genannt. Dieser und zwei weitere Befunde (KE-1, KE-2, KE-4) sind seit dem 31.12.2026 korrigiert. [Methode und Befunde](docs/usability/ki-expertenpruefung-30.md), [Einordnung als Methode](#427-ki-gestützte-expertenprüfung-mit-walkthroughs-und-heuristiken)

</details>

- **Getestete Version:** Runde 1 mit `usability-v1`, Runde 2 mit `usability-v2`, Folgetest auf `c41e89c`, Nachtest auf der Vorschau #59 (`2a0eea1`, aus Push- und Eintragszeiten abgeleitet), Abschlusstest auf der Vorschau #59 mit Paket 30 (`a880f5d`); Links und Commits siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** Verstehen die Spieler die App ohne Erklärung? Im Einzelnen: die nächste Einheit finden (S1), erledigen und korrigieren (S2–S3), bewusst auslassen (S4), eine andere Aktivität eintragen (S8), die App beim ersten Start einrichten (S11); in der Trainer-Rolle eine Einheit erfassen (S7) und einen Plan zuweisen und anpassen (S12). Dazu die Gebrauchstauglichkeit insgesamt (SUS) und welche Funktion als Nächstes den grössten Nutzen bringt (Kano, Kap. 4.2.3). Geprüft werden damit auch die Annahmen aus Kap. 2.
- **Vorgehen:** Runde 1, T1 und der Folgetest mit F3 bis F5 liefen moderiert mit Aufgaben ohne Knopfnamen. T2, F1 und F2 testeten allein. Der Nachtest ist ohne Zeiten und Hinweise dokumentiert, der Abschlusstest lief mündlich ohne ausgefüllte Bögen. SUS gab es ab Runde 2, ausser im Abschlusstest.

  <details>
  <summary><b>Vorgehen je Runde</b></summary>

  - _Runde 1:_ Moderiert, vor Ort, mit lautem Denken, ca. 12 Min. pro Person. Aufgaben schriftlich auf einem Blatt, ohne Button-Namen. Die Testpersonen füllten Protokoll (geschafft, Hilfe, Zeit, Zitat) und Feedback Grid selbst aus. Ohne SUS und Kano.
  - _Runde 2 (Plan):_ Moderierter Test mit lautem Denken, einzeln, 25–30 Min. pro Person, auf dem eigenen Handy der Testperson mit der Live-App (Kurzversion ohne Bonus-Aufgabe und ohne Kano, wenn weniger Zeit). Szenarien ohne Button-Namen (Learning aus Übung 10). Pro Szenario: Weg, Erfolg ja/teilweise/nein, Hilfe, Fehler/Umwege, Zeit, Zitate. Danach Nachbefragung, SUS (deutsche Fassung) und Kano-Fragebogen. Vor jeder Person `npm run seed` und Spielerauswahl zurücksetzen. Anonymisiert als T1–T5, schriftliches Einverständnis.
  - _Folgetest (Dezember 2026):_ vier kurze Aufgaben, danach SUS und Kano. Drei Personen beobachtet, zwei füllten allein aus ([Abschnitt 12](docs/usability-test.md#12-folgetest-ardor-xi-dezember-2026)).
  - _Nachtest (29.12.2026):_ sechs Spieler- und drei Traineraufgaben, danach Fragen und SUS. Zeiten und Hinweise wurden nicht notiert ([Protokoll](docs/usability/nachtest.md#ergebnisse-29122026)).
  - _Abschlusstest (30.12.2026):_ sechs Spieler- und vier Traineraufgaben mit Auswertungsregeln, die schon in der Vorschau-Version `a880f5d` standen, danach eine qualitative Nachbefragung. Abweichend vom Plan: mündlich ohne ausgefüllte Bögen, kein SUS, Trainertest am Telefon ([Plan und Regeln](docs/usability/abschlusstest-30.md)).

  </details>

- **Stichprobe:** 2 Mitstudierende (P1, P2), 2 Personen in Runde 2 (T1, T2), 5 Spieler im Folgetest (F1 bis F5), 3 Spieler und 1 Trainer im Nachtest (N1 bis N3, TR-N1), 1 Spieler und 1 Trainer im Abschlusstest (Z1, TR-Z1). Die Codes zählen Teilnahmen, nicht verschiedene Personen: Zwei Spieler des Nachtests hatten schon früher getestet. Nach meiner Angabe (30.12.2026) stammten die Testpersonen überwiegend aus der 2. Mannschaft, dazu kam ein Spieler der 1. Mannschaft. Welcher Code zu diesem Spieler gehört, ist nicht festgehalten. Zugeordnet ist: T2, TR-N1 und TR-Z1 gehören zur 2. Mannschaft. TR-N1, TR-Z1 und B3 stehen alle für den Trainer der 2. Mannschaft und zählen als eine Person. Der Trainer der 1. Mannschaft (TR2) gab zusätzlich eine schriftliche Rückmeldung, er machte keinen Aufgabentest.

  <details>
  <summary><b>Stichprobe und Einschränkungen je Runde</b></summary>

  - _Runde 1:_ Zwei Mitstudierende (P1, P2), die den Prototyp vorher nicht kannten. Gerät nicht notiert. **Einschränkung:** Mitstudierende statt Zielgruppe, nur zwei Personen, Angaben selbst ausgefüllt. Die Resultate sind deshalb Hinweise auf Probleme, kein Beleg, dass die App für die Spieler funktioniert.
  - _Runde 2 (Stand 18.12.):_ T1, Informatiker, spielt Flügel/Sturm, **nicht** aus der 2. Mannschaft; Chrome auf dem Handy; 17.12.2026 in St. Gallen. **Einschränkungen:** Die Testdaten waren nicht zurückgesetzt (S1, S2 und S11 deshalb nicht wie geplant), T1 hat auch das Experten-Review geschrieben, keine Zeiten notiert. T2, Aussenverteidigung, aus der 2. Mannschaft (Zielgruppe), **unmoderiert** zu Hause. **Einschränkungen:** Protokoll leer (Erfolg, Hilfe und Zeit nicht erfasst); Version, Gerät, Datum und Reset der Testdaten nicht bestätigt; Kano nur halb ausgefüllt. Weitere Personen gab es in Runde 2 nicht; danach folgte der Folgetest mit F1–F5.
  - _Folgetest:_ F1–F5. SUS von allen fünf, Aufgaben von F3–F5 beobachtet.
  - _Nachtest:_ N1–N3 als Spieler, zwei davon mit früherer Testerfahrung, und TR-N1, der Trainer der 2. Mannschaft. **Einschränkung:** klein, teils bekannt mit der App, N3 telefonisch.
  - _Abschlusstest:_ Z1, Spieler, erster Kontakt mit der App. TR-Z1, der Trainer der 2. Mannschaft. **Einschränkung:** je eine Person pro Rolle, also zwei Einzelfälle. Der Trainer hatte schon im Nachtest Aufgaben gelöst (TR-N1), ein Lerneffekt ist darum wahrscheinlich.

  </details>

- **Aufgaben/Szenarien:**
  - _Runde 1:_ S1, S2, S3, S4, S8, S11 und als Bonus S12; Wortlaut des Aufgabenblatts in [docs/usability-test.md, Abschnitt 9.1](docs/usability-test.md#91-stichprobe-und-ablauf).
  - _Runde 2:_ Spieler dieselben Aufgaben wie in Runde 1 (S1, S2, S3, S4, S8, S11, Bonus S12), damit sich die Runden vergleichen lassen; Trainer S12 und S7. S11 beginnt neu als echter erster Start in einem neuen privaten Fenster. Nicht gestellt werden S5, S6, S9 und S10. Was ich gezielt beobachte: [docs/usability-test.md, Abschnitt 10](docs/usability-test.md#10-runde-2--wirken-die-korrekturen).
  - _Folgetest:_ K1 bis K4 (Einheit öffnen, Turnier eintragen, rückgängig machen, nächstes Trikot).
  - _Nachtest:_ Spieler A1 bis A6 (Zweck, K1 bis K4 im gleichen Wortlaut, Rangliste), Trainer B2 bis B4 (planen, ändern und löschen, aufstellen).
  - _Abschlusstest:_ Spieler C1 bis C6 (Zweck, erledigen, auslassen und korrigieren, andere Aktivität, Sichtbarkeit, Trainingsort), Trainer D1 bis D4 (Übersicht, planen, ändern und löschen, aufstellen). [Wortlaut](docs/usability/abschlusstest-30.md#aufgaben-für-spieler-vorlesen-nichts-erklären).

  <details>
  <summary><b>Testaufgaben im Wortlaut</b></summary>

  | Runde 1 und 2 | Aufgabe                                                                                                                                                                                             |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | S1            | «Du hast heute Abend zehn Minuten Zeit. Finde heraus, was für dich vorgesehen ist.»                                                                                                                 |
  | S2            | «Du hast die Übung gemacht. Halte das in der App fest.»                                                                                                                                             |
  | S3            | «Hoppla – du hast dich vertippt, das war gar nicht die richtige Übung. Korrigiere das.»                                                                                                             |
  | S4            | «Bei der nächsten Übung merkst du: Heute hast du keine Zeit dafür. Was machst du?»                                                                                                                  |
  | S8            | «Am Freitag warst du statt der geplanten Übung zwei Stunden an einem Turnier. Halte das fest.»                                                                                                      |
  | S11           | «Jetzt bist du ein anderer Spieler: Du spielst im Sturm, hast kein Gym-Abo und trainierst draussen. Du öffnest die App zum ersten Mal. Richte sie für dich ein.»                                    |
  | S12           | «Falls noch Zeit bleibt: Du bist jetzt der Trainer. Gib dem Verteidiger einen passenden Trainingsplan. Er sagt dir, dass er die Übung am Montag nicht machen kann – ersetze sie durch eine andere.» |

  | Nachtest  | Aufgabe                                                                                                               |
  | --------- | --------------------------------------------------------------------------------------------------------------------- |
  | A1        | «Schau dir die Seite kurz an, ohne etwas anzutippen. Wofür ist die App und womit würdest du beginnen?»                |
  | A2 (= K1) | «Du möchtest heute selbstständig trainieren. Finde heraus, was als Nächstes ansteht, und öffne die passende Einheit.» |
  | A3 (= K2) | «Statt dieser Einheit hast du 35 Minuten an einem privaten Fussballturnier teilgenommen. Halte das fest.»             |
  | A4 (= K3) | «Du hast dich beim Eintragen geirrt. Stelle den Zustand vor dem Turniereintrag wieder her.»                           |
  | A5 (= K4) | «Du möchtest das nächste Trikot bekommen. Finde heraus, was dir dafür noch fehlt.»                                    |
  | A6        | «Finde heraus, wer diese Woche im Team am meisten geschafft hat, und was die anderen gerade von dir sehen.»           |
  | B2        | «Plane für Montag 15 Minuten Passspiel auf dem Platz.»                                                                |
  | B3        | «Es sollen doch 20 Minuten sein. Danach fällt die Einheit ganz weg.»                                                  |
  | B4        | «Stelle für das nächste Spiel einen Stürmer auf.»                                                                     |

  | Abschlusstest | Aufgabe                                                                                                                                                                                                                    |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | C1            | «Ein Mitspieler schickt dir diese Seite. Schau sie kurz an, ohne etwas anzutippen. Wozu ist sie da, und was würdest du zuerst tun?»                                                                                        |
  | C2            | «Du hast jetzt etwas Zeit und möchtest dich fit halten. Finde heraus, was für dich vorgesehen ist, mach es in Gedanken und halte fest, dass du fertig bist.»                                                               |
  | C3            | «Du merkst: Für die nächste Einheit hast du diese Woche keine Zeit. Was machst du?» Danach: «Jetzt hast du doch Zeit gefunden. Bring das wieder in Ordnung.»                                                               |
  | C4            | «Diese Einheit hast du dann doch nicht gemacht. Stattdessen hast du mit Arbeitskollegen in der Halle mehrere kurze Spiele gegen andere Gruppen gespielt, zusammen 40 Minuten. Dein Trainer soll das sehen. Halte es fest.» |
  | C5            | «Du fragst dich, was die anderen im Team diese Woche von dir sehen. Finde es heraus.»                                                                                                                                      |
  | C6            | «Ab jetzt kannst du nur noch zu Hause trainieren. Sorge dafür, dass die App das weiss.» Danach: «Woran merkst du, ob es geklappt hat?»                                                                                     |
  | D1            | «Schau dir die Übersicht an. Was musst du als Nächstes erledigen?»                                                                                                                                                         |
  | D2            | «Plane für Montag 15 Minuten Passspiel auf dem Platz.»                                                                                                                                                                     |
  | D3            | «Es sollen doch 20 Minuten sein. Danach fällt die Einheit ganz weg.»                                                                                                                                                       |
  | D4            | «Stelle für das nächste Spiel einen Stürmer auf.»                                                                                                                                                                          |

  Runde 1 stellte S1 bis S12 nach dem Aufgabenblatt. Abweichungen für Runde 2 und die Aufgabe S7 stehen im [Testplan](docs/usability-test.md#10-runde-2--wirken-die-korrekturen).

  </details>

- **Kennzahlen & Beobachtungen:**
  - _Runde 1 (n = 2, 14 Durchgänge):_
    - Alle 14 Durchgänge gelöst, 12 davon ohne Hilfe (86 %). Hilfe brauchte P1 bei S11 (App einrichten) und S12 (Trainer-Bereich).
    - Zeit: P2 je 1 Min. pro Aufgabe, bei S8 (Turnier statt Übung) 1.5 Min. P1 hat keine Zeiten notiert (mündlich geschätzt ca. 2 Min. pro Aufgabe).
    - P1 zu S12: «musste zuerst schauen, wie ich auf die Trainersicht komme». P2 würde «Stattdessen etwas anderes gemacht» kürzer formulieren.
    - Positiv: beide finden die App übersichtlich; P2 zu S2: «sehr einfach und wenige Klicks»; P1 gefällt das Level-System.
  - _Runde 2, T1 (n = 1, 7 Durchgänge):_
    - 6 von 7 ohne Hilfe gelöst; S11 «teilweise», weil «Stürmer Test» schon eingerichtet war. S1 zählt nur mit Vorbehalt: Alle Einheiten waren schon erledigt, die Aufgabe war so nicht wie geplant prüfbar. Keine Zeiten.
    - S12: T1 tippte zuerst auf «Trainer-Bereich» im Kopf (Korrektur R1-1). S8: Erwartung hinter «Andere Aktivität» stimmte.
    - Gestört: Bestätigungen unter der Liste und teils vom Netlify-Badge verdeckt; nach dem Turnier fragt die App «Wie war die Übung?»; keine Rückmeldung nach dem Speichern des Profils; im Trainingsplan lassen sich Einheiten nicht direkt ersetzen.
  - _Runde 2, T2 (unmoderiert, Selbstauskunft, sinngemäss):_ zählt weder als Erfolg noch als Misserfolg.
    - S8: wusste nicht, wo sich das Turnier eintragen lässt. S11: Die Frage nach der Position wirkte beim Testprofil doppelt.
    - S1–S3: Spielerwahl und Zahl der Übungen teilweise unklar; das Erledigen gefiel; unklar, was «Rückgängig» alles umfasst.
  - _SUS:_ Runde 2: T1 77.5, T2 82.5, Mittelwert **80.0 (n = 2)**. Folgetest: Ø **78.0 (n = 5)**, Spannweite 65–100. Nachtest: N1 75, N3 87.5, Ø **81.25 (n = 2)**, N2 ohne Bogen. Der höhere Schnitt belegt keine Verbesserung. Die Mittelwerte aller drei Runden liegen über dem Vergleichswert 68 (Sauro 2011), zwei Einzelwerte im Folgetest knapp darunter (F1 67.5, F2 65; Standardabweichung 14.1). Nächstliegendes Adjektiv nach Bangor et al. (2009) beim Folgetest: «Good». Für die beiden Runden mit nur zwei Bögen nenne ich keines. Die Runden werden **nicht** zusammengerechnet, weil Version und Ablauf verschieden waren. E1 stammt von derselben Person wie T1 und zählt nicht als weitere Antwort. So wenige Personen zeigen nur eine Tendenz.
  - _Kano (T1):_ Begeisterung (A): Level-System, Feedback, Taktik-Tipps, Wochenrückblick, Rangliste, Bonus-Training selbst auswählen; Basis (M): Pläne nach Position, andere Aktivität; indifferent (I): Reiter unten. T2 beantwortete nur die funktionalen Fragen, deshalb keine Kategorie. Folgetest mit fünf Personen: [Kap. 4.2.3](#423-zusätzliche-methoden-user-stories-moscow-und-kano-modell).
- **Nachweise:**
  - _Runde 1:_ [Protokoll P1](docs/usability/rohdaten/peer-P1-protokoll.png) · [Protokoll P2](docs/usability/rohdaten/peer-P2-protokoll.png) · [Auswertung und Feedback Grid](docs/usability-test.md#9-runde-1--peer-test-16122026) · [Daten als JSON](docs/usability/resultate-runde1.json). Anonymisiert als P1/P2.
  - _Runde 2:_ [Protokoll, Feedback Grid, SUS und Kano von T1](docs/usability-test.md#104-durchführung-runde-2) · [Daten als JSON](docs/usability/resultate.json) · [Experten-Review E1](docs/usability-test.md#11-experten-review-e1-17122026) · [Nachweis T2](docs/usability/auswertung-T2.md) (anonymisiert, das unterschriebene Original liegt nicht im Repository).
  - _Nachtest:_ [Ergebnisse, Belege und Vergleich](docs/usability/nachtest.md#ergebnisse-29122026) · [Antworten als CSV](docs/usability/rohdaten/nachtest-antworten.csv). Die Originale liegen nicht im Repository.
  - _Folgetest:_ [Auswertung F1–F5](docs/usability-test.md#12-folgetest-ardor-xi-dezember-2026) · [Antworten als CSV](docs/usability/rohdaten/folgetest-ardor-xi-antworten.csv).
  - _Abschlusstest:_ [Angaben je Aufgabe mit Grenzen](docs/usability/abschlusstest-30.md#aufgaben) · [Angaben als CSV](docs/usability/rohdaten/abschlusstest-30-antworten.csv). Es ist ein Gedächtnisprotokoll, ausgefüllte Bögen gibt es nicht.
- **Zusammenfassung der Resultate:** Erledigen, auslassen und korrigieren gelang P1, P2 und T1 ohne Hilfe, laut Testleiter auch Z1. Eine andere Aktivität fand T2 in Runde 2 nicht, im Folgetest gelang sie nach der Änderung allen drei beobachteten Personen, einmal mit Hinweis. Die Rangliste gefiel im Nachtest allen drei Spielern, kann ohne Fortschritt aber belasten. Offen bleibt, ob Spieler ohne Erklärung verstehen, wer sie dort sieht (Z-B2).

  <details>
  <summary><b>Resultate je Runde</b></summary>

  - _Runde 1:_ Die Hauptabläufe «erledigen und korrigieren» und «auslassen» (S1–S4) lösten beide Testpersonen ohne Hilfe. Schwierigkeiten gab es bei P1 mit der Orientierung: Trainer-Bereich finden (S12) und App einrichten (S11). P2 fand die Formulierung «Stattdessen etwas anderes gemacht» zu lang. Ob das auch für die Zielgruppe gilt, liess Runde 1 offen.
  - _Runde 2:_ Das Erledigen kam bei beiden Personen gut an. T2 fand den Eintrag für ein Turnier (S8) nicht, und E1 nennt denselben Link schwer auffindbar. Mit zwei Personen, davon eine unmoderiert, sind das Hinweise, keine Belege.
  - _Nachtest (N1 bis N3, TR-N1):_ 18 von 18 Spieleraufgaben und 3 von 3 Traineraufgaben erfüllt, zusammen 21 von 21, nachträglich von mir bestätigt, ohne Einzelprotokoll und Zeiten. Die Rangliste motiviert N2 und N3. N1 findet sie «cool», fühlt sich ohne Fortschritt aber «nicht so gut». N3 will besser verstehen, «was für was ist». Der Trainer findet die App gut, sieht bei einfachen Infos aber keinen Vorteil gegenüber dem Chat, und alle müssten sie nutzen. Das sind Hinweise von vier Personen.
  - _Abschlusstest (Z1, TR-Z1), laut Testleiter:_ Z1 erledigte eine Einheit (C2), liess eine andere aus und machte das rückgängig (C3), beides selbstständig. Was andere von ihm sehen (C5), verstand er **erst mit einer Erklärung** (Z-B2). Zu C1, C4 und C6 sind nur Teile überliefert. Er empfand die App als übersichtlich, verständlich und gelungen, ihm gefielen der Anime-Stil und der Blick auf die nächsten Spiele, und er würde sie regelmässig nutzen. Die Bedeutung des Haupttyps war zuerst nicht ganz klar, nach dem Lesen der Erklärung verstand er sie selbst (Z-B1). Der Trainer erkannte den nächsten Schritt, plante, änderte und löschte eine Einheit und stellte einen Stürmer auf, laut Testleiter ohne Hilfe. Er fand die Übersicht verständlich, zieht die App persönlich SpielerPlus vor (kein systematischer Vergleich) und wünscht sich später Übungsvideos für unerfahrene Trainer. _Berichtigt am 30.12.2026: Eine frühere Fassung sagte, beide hätten alle Aufgaben ohne Hilfe gelöst. Das stimmt für Z1 nicht._ In früheren Runden fehlte P1, F1, F5 und N3 die Orientierung. Z1 nannte den Aufbau übersichtlich, unklar waren ein Begriff und die Sichtbarkeit in der Rangliste. Das passt zur Vereinfachung aus Paket 28 und 29. Es ist aber eine andere Person mit anderen Aufgaben und darum **kein Nachweis** ihrer Wirkung.
  - _Folgetest:_ F3–F5 lösten unter Beobachtung alle 12 Aufgaben, 9 davon ohne Hilfe. Auch das Turnier (K2) gelang allen drei, einmal mit Hinweis. F1 und F5 war anfangs unklar, wofür die App ist und wo man beginnt.

  </details>

- **Abgeleitete Verbesserungen:**
  - _Runde 2, Schweregrade (nachträglich von mir bestätigt, 29.12.2026):_ **3 (hoch):** Meldungen unter der Liste (R2-2), ersetzte Einheit zeigt die alte Übung (R2-5), Einrichten nicht auffindbar (R2-7), falscher Spielername im Trainer-Kopf (R2-9), Turnier-Eintrag nicht gefunden (R2-12). R2-1 (Testdaten nicht zurückgesetzt) hat ebenfalls eine 3, betrifft aber den Testaufbau, nicht die App. Alle 16 Werte mit Begründung: [Abschnitt 10.4](docs/usability-test.md#104-durchführung-runde-2).
  - _Runde 1, Vorschläge nach Priorität (Schweregrad 0–4 nach der SW14-Übung, vom KI-Agenten vorgeschlagen, von mir bestätigt):_
    1. Trainer-Bereich sichtbarer machen, z. B. mit einer Tab-Leiste unten (Schwere 3). Grund: P1 brauchte Hilfe und nennt es als einzigen unklaren Punkt.
    2. Orientierung beim ersten Einrichten verbessern (Schwere 2). Grund: P1 brauchte Hilfe; die genaue Stelle ist noch unklar.
    3. «Stattdessen etwas anderes gemacht?» kürzer formulieren (Schwere 2). Grund: Hinweis von P2 und die längste Zeit.
    4. Ideen ohne Schweregrad: Trainingstage pro Plan frei wählen (P1), eigenen Spieler anlegen (P2).
  - _Umgesetzt vor Runde 2_ (Details in [Kap. 4.1.4](#414-korrekturen-nach-runde-1), Befundliste in [docs/usability-test.md, Abschnitt 9.5](docs/usability-test.md#95-befunde-runde-1)):

    | Befund                                    | Issue                                               | Umsetzung                                              | Wirkt es? (Runde 2)                                                               |
    | ----------------------------------------- | --------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------- |
    | R1-1 Trainer-Bereich schwer zu finden (3) | [#26](https://github.com/abi262/fcwb-app/issues/26) | Link «Trainer-Bereich» oben im Header statt ganz unten | Bei T1 ja: zuerst auf den Link im Kopf getippt (n = 1)                            |
    | R1-2 Orientierung beim Einrichten (2)     | [#27](https://github.com/abi262/fcwb-app/issues/27) | Einleitung sagt, was folgt; «Frage 1 von 4»            | Nur teilweise beurteilbar: Testdaten bei T1 nicht zurückgesetzt                   |
    | R1-3 Formulierung zu lang (2)             | [#28](https://github.com/abi262/fcwb-app/issues/28) | «Andere Aktivität», überall gleich                     | T1: Erwartung stimmte; T2 fand den Eintrag nicht. Danach grösserer Knopf (4.1.13) |

    Stand 16.12.2026 (die Navigation unten folgte am 20.12., Kap. 4.1.12): Eine Tab-Leiste habe ich noch nicht umgesetzt: Sie ist eine grössere Änderung an der Navigation, und der Link löst den Befund mit wenig Aufwand. Auch die Ideen unter 4 bleiben bis nach Runde 2 offen ([docs/offene-fragen.md](docs/offene-fragen.md)).

  - _Runde 2 und Folgetest, Befund und Stand am 29.12.2026_ (Schwere F-B1 bis F-B4: mein Entscheid, [Abschnitt 12.5](docs/usability-test.md#125-offene-antworten-und-befunde)):

    | Befund                                                                                  | Änderung                                                                                                                                             | Stand                                                                                                                                                                                                                                                                                                                                                                                                                                               |
    | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | Turnier eintragen nicht gefunden (T2, E1)                                               | «Andere Aktivität» als gleichwertiger Knopf (4.1.13, 4.1.23)                                                                                         | Folgetest K2 auf `c41e89c`: 3 von 3 gelöst, einer mit Hinweis. Die gleichwertige Gestaltung aus 4.1.23 lag dem Nachtest zugrunde: A3 von drei Spielern erfüllt, nachträglich bestätigt, Hinweise nicht notiert. Seit Paket 29 ist der Knopf wieder schwächer. Im [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse) trug Z1 die 40-minütige Ersatzaktivität ein (C4). Welche Auswahl er nahm und ob er zögerte, ist nicht festgehalten. |
    | Meldung unter der Liste (T1, E1)                                                        | Meldung oben und beim Scrollen sichtbar (4.1.23)                                                                                                     | Automatisiert geprüft, nicht mit Menschen                                                                                                                                                                                                                                                                                                                                                                                                           |
    | F-B1 Zweck und Einstieg unklar (F1, F5), gering                                         | Die Einführung in der eigenen Demo (4.1.20) war im Folgetest schon da und genügte nicht. Neu seit 27.12.2026: kurzes Willkommen beim Beispielprofil. | Nachtest: Aufgabe A1 von 3 von 3 erfüllt (nachträglich bestätigt). N3 fehlt die Zuordnung der Funktionen, darum Paket 28 (4.1.26)                                                                                                                                                                                                                                                                                                                   |
    | F-B2 bis F-B4 (nächstes Trikot, Turnier und Rückgängig mit Hinweis, Benachrichtigungen) | keine geplant                                                                                                                                        | offen gelassen                                                                                                                                                                                                                                                                                                                                                                                                                                      |
    | Gewählte Erweiterung nach Kano: Rangliste                                               | Freiwillige Rangliste der Woche, zählt geschaffte Einheiten aus dem Wochenplan (4.1.25)                                                              | Umgesetzt. [Nachtest](docs/usability/nachtest.md#erkenntnisse): 3 von 3 positiv, N1 mit Vorbehalt                                                                                                                                                                                                                                                                                                                                                   |

  - _Beispiel einer vollständigen Kette:_ **Befund** T2 findet den Eintrag für ein Turnier nicht (S8, Runde 2), E1 nennt denselben Link schwer auffindbar. **Massnahme** Knopf «Andere Aktivität» auf der ersten Ansicht (Kap. 4.1.13). **Evidenz** [`naechste-aufgabe.spec.js`](tests/e2e/naechste-aufgabe.spec.js). **Nachtest** Folgetest K2 auf `c41e89c`: 3 von 3 beobachteten Personen lösen die Aufgabe, eine mit Hinweis. Es waren andere Personen als in Runde 2, darum ist es kein direkter Vorher-Nachher-Vergleich. Zehn solche Ketten mit ihren Grenzen: [Befundketten](docs/usability/befundketten.md).
  - _Einfluss positiver Rückmeldungen:_ Lob für Level, Gamification und den Anime-Stil hat meine weitere Gestaltung beeinflusst. Es zeigt Gefallen, nicht eine Wirkung auf das Training.
  - _Nachtest vom 29.12.2026, Folgen:_ Die Rangliste ist weiterhin freiwillig und zeigt den eigenen Status jetzt zuoberst. Der Trainerbereich ersetzt den Chat nicht. Dazu vier Korrekturen aus der KI-Browserprüfung, erst **nach** dem Nachtest umgesetzt ([K1 bis K4](docs/usability/ki-browserpruefung-preview59.md#korrekturplan)): kürzerer Einstieg, eigener Status in der Rangliste, direkter Weg zum Aufgebot, Name im Trainerformular. Aus der Aussage von N3 und meiner eigenen Nutzung entstand danach die Vereinfachung der Oberfläche (Kap. 4.1.26).
  - _Abschlusstest, Folgen:_ Z-B1 ist geringfügig, die vorhandene Erklärung genügte. Darum bleibt sie für die Abgabe unverändert. Z-B2 bleibt offen (Schwere 2, klein): Z1 fragte nach, erst dann erklärte ich es. Es hinderte ihn nicht am Benutzen, der Text soll aber später verständlicher werden. Vorschlag für eine Nachprüfung: Erkennt ein Spieler ohne Erklärung, ob er in der Rangliste erscheint? Übungsvideos sind eine zukünftige Erweiterung ([Ausblick](#7-anhang-optional)). Alle Befunde: [Tabelle](docs/usability/abschlusstest-30.md#befunde).
  - _Nicht einzeln mit Menschen belegt:_ die Korrekturen K1 bis K4 aus der KI-Browserprüfung, die Korrekturen R2-3, R2-6 und R2-10, die Trainer-Übersicht, die Wirkung von Farben und Figuren, Spielbericht und Rollen sowie die Wirkung auf das Training über längere Zeit.

<details>
<summary><b>Übersicht aller Befunde bis Paket 19</b> (Stand 21.12.2026, historisch)</summary>

- _Übersicht aller Befunde bis Paket 19 (Stand 21.12.2026):_ Quelle in Klammern. «Automatisiert» heisst: ein Test
  prüft, dass die Änderung vorhanden ist und funktioniert, nicht, dass Menschen sie verstehen.

  | Befund (Quelle)                                                                                                                                                               | Änderung                                                                                         | Beleg                                                                                                  | Stand der Nachprüfung                                                                    |
  | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
  | R1-1 Trainer-Bereich schwer zu finden (P1, Runde 1)                                                                                                                           | Link im Kopf (4.1.4), später Navigation unten (4.1.12) und Trainer-Code (4.1.15)                 | [#26](https://github.com/abi262/fcwb-app/issues/26), [design.spec.js](tests/e2e/design.spec.js)        | T1 fand den Link im Kopf (n = 1). Die heutige Navigation ist mit Menschen nicht geprüft. |
  | R1-2 Orientierung beim Einrichten (P1, Runde 1)                                                                                                                               | Einleitung und «Frage 1 von 4» (4.1.4)                                                           | [#27](https://github.com/abi262/fcwb-app/issues/27)                                                    | Bei T1 nur teilweise beurteilbar, weil die Testdaten nicht zurückgesetzt waren.          |
  | R1-3 Formulierung zu lang (P2, Runde 1)                                                                                                                                       | «Andere Aktivität», überall gleich (4.1.4)                                                       | [#28](https://github.com/abi262/fcwb-app/issues/28)                                                    | T1: Erwartung hinter «Andere Aktivität» stimmte (n = 1).                                 |
  | Einstieg für eigene Aktivität übersehen (T2, Runde 2, ohne Protokoll)                                                                                                         | Knopf «Andere Aktivität» auf der ersten Ansicht (4.1.13)                                         | [naechste-aufgabe.spec.js](tests/e2e/naechste-aufgabe.spec.js)                                         | Automatisiert. Mit Menschen nicht erneut geprüft.                                        |
  | B1 Navigation verdeckt Aktionen bei 360 × 640 (Codex, technisch)                                                                                                              | Layout der Startkarte (4.1.14)                                                                   | [startansicht.spec.js](tests/e2e/startansicht.spec.js)                                                 | Automatisiert in 6 Grössen.                                                              |
  | B2 Serie verlangt zwei Einheiten (Codex, technisch)                                                                                                                           | Serienregel als Vorschlag (4.1.14)                                                               | [serienregel.test.js](src/lib/serienregel.test.js)                                                     | Automatisiert. Bestätigung durch den Trainer offen.                                      |
  | Profilbogen verlängert die Profilseite deutlich (Sichtung der Screens von Paket 18; Lösung als KI-Vorschlag, im Plan von mir freigegeben, keine bestätigte Nutzeranforderung) | Fragebogen eingeklappt hinter «Trainingsprofil bearbeiten»; offen bei Fehlern und per Direktlink | [profil.spec.js](tests/e2e/profil.spec.js), [Screenshot](docs/screenshots/ardor-xi-19/06-profil.webp)  | Automatisiert inkl. Tastatur und axe. Mit Menschen nicht geprüft.                        |
  | Hauptaktion im Trainer-Dashboard nicht beim nächsten Termin (KI-Durchsicht gegen den Prototyp `Trainer.html` von Paket 16; keine bestätigte Nutzeranforderung)                | Knopf «Aufgebot festlegen» bzw. «Rückmeldungen verwalten» direkt auf der Terminkarte             | [Screenshot](docs/screenshots/ardor-xi-19/08-trainer.webp), [design.spec.js](tests/e2e/design.spec.js) | Automatisiert (axe, 360 px). Trainertest nicht durchgeführt.                             |

</details>

<details>
<summary><b>Technische Vorprüfung der Anpfiff-Vorschau</b> (Codex, 20.12.2026, kein Test mit Menschen)</summary>

Am 20.12.2026 prüfte Codex (KI) den Stand `ab0d22b` lokal mit Beispieldaten. Die vier Kernaufgaben K1–K4 liessen sich
automatisiert ausführen. Ein privates Turnier mit 35 Minuten erschien als Ersatz in der Wochenübersicht. Nach der
Korrektur war die Einheit wieder offen. Bei 100 Saisonpunkten zeigte die Kabine 40 fehlende Punkte bis zum nächsten
Rang. Ob Spieler den Eintrag selbstständig wiederfinden, bleibt im Folgetest zu prüfen.

Bei 360 × 640 Pixeln verdeckte die feste Navigation beim ersten Laden die Mitte beider Aktionsflächen. Der bestehende
Test prüfte auf dieser Seite den Zustand nach dem Scrollen ans Ende. Eine zusätzliche Prüfung der ersten Ansicht
schliesst diese Lücke ([startansicht.spec.js](tests/e2e/startansicht.spec.js)). Eine separate Prüfung der Wochenserie
zeigte zudem, dass bei zwei geplanten Einheiten eine erledigte Pflicht allein nicht genügte. Die Änderung der Serie
betrifft die Motivation und lässt die Saisonpunkte unverändert. Umsetzung in Kap. 4.1.14.

**Projektfeedback und offene Prüfung:** In meinem Auftrag zu Paket 08.5 habe ich festgehalten, dass ich das Dreieck mit
der Wiedergabe eines Videos verband und die gelb-braune Hervorhebung als unpassend empfand. Die gewählte Gestaltungsrichtung kombiniert einen blauen Kristall mit einer
dunklen Karte. Im Folgetest soll beobachtet werden, welche Aktion die Spieler dort erwarten. Dies ist eine
Gestaltungshypothese: Für die Vorschau liegen aus dieser Prüfung keine Ergebnisse mit Menschen vor. Die Bewertung von
Codex (82/100) ist eine subjektive KI-Einschätzung und steht nur im [Anhang](#7-anhang-optional).

</details>

## 4. Erweiterungen [Optional]

Umgesetzt vor der Usability-Evaluation (damit sie mitgetestet wird): 4.1.1 Motivation und eigene Aktivitäten, 4.1.2 Trainingspläne nach Profil und Position (Phase 1), 4.1.3 Gestaltung «Trikot». Zwischen Runde 1 und Runde 2: 4.1.4 Korrekturen nach Runde 1. Nach Runde 1 entstanden 4.1.5 bis 4.1.25, bis 4.1.14 parallel zu Runde 2 (bis 20.12.2026), ab 4.1.15 danach, zuletzt die freiwillige Rangliste als Folge des Kano-Ergebnisses. 4.1.26 und 4.1.27 sind die Folge des Nachtests, 4.1.28 schliesst offene Befunde aus Runde 2. Der Wochenrückblick ist in 4.1.8 umgesetzt. Offen bleiben weitere Planvorlagen.

**Wegweiser: die wichtigsten Erweiterungen**

| Erweiterung                                         | Nutzen                                              | Kapitel                                               | Bezug zur Evaluation                                                                                                                |
| --------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Level, Feedback, andere Aktivität                   | Dranbleiben ohne Strafe, Rückmeldung an den Trainer | [4.1.1](#411-motivation-und-eigene-aktivitäten)       | in Runde 1, Runde 2 und Folgetest geprüft                                                                                           |
| Trainingspläne nach Profil und Position             | passende Einheiten über 10 Wochen                   | [4.1.2](#412-trainingspläne-nach-profil-und-position) | Einrichten in Runde 1 und 2 geprüft                                                                                                 |
| Korrekturen nach Runde 1                            | Trainer-Bereich, Einrichten, Formulierung           | [4.1.4](#414-korrekturen-nach-runde-1)                | Folge aus Runde 1                                                                                                                   |
| Trainer-Bereich mit Rollen, Aufstellung, Live-Modus | Entlastung des Trainers                             | 4.1.15, 4.1.17, 4.1.22                                | Nachtest: planen, ändern und aufstellen von einem Trainer erfüllt                                                                   |
| Spielerkarte, Typentest, Kabine                     | Identifikation und sichtbarer Fortschritt           | 4.1.16, 4.1.18 bis 4.1.21                             | Rückmeldungen und Folgetest                                                                                                         |
| Sichtbare Meldungen, gleichwertige Aktionen         | Fehler sofort erkennen und korrigieren              | 4.1.23                                                | Folge aus E1, T1 und T2                                                                                                             |
| Freiwillige Rangliste                               | gemeinsam dranbleiben                               | 4.1.25                                                | Folge aus dem Kano im Folgetest                                                                                                     |
| Verständlichere Rückmeldungen, Absicherung          | Auswahl, Profil und Nachholen klarer                | 4.1.28                                                | Folge aus R2-3, R2-6 und R2-10. Im Abschlusstest eingetragen und umgestellt, das Verständnis der Texte ist nicht belegt             |
| Einfachere Oberfläche, klare Hauptaktion            | schneller sehen, was zu tun ist                     | 4.1.26, 4.1.27                                        | Folge aus dem Nachtest. Abschlusstest: Z1 nennt die App übersichtlich, die Sichtbarkeit verstand er erst mit Erklärung (Einzelfall) |

Dazu kommen sieben Erweiterungen ausserhalb der App: Unit-Tests, E2E-Tests mit CI, User Stories und Kano, Projektorganisation, Expertenreview, KI-Agenten-Workflow und KI-gestützte Expertenprüfung ([4.2](#42-weitere-erweiterungen)).

<details>
<summary><b>Alle 28 Software-Erweiterungen nach Datum</b></summary>

- [4.1.1](#411-motivation-und-eigene-aktivitäten) Motivation und eigene Aktivitäten
- [4.1.2](#412-trainingspläne-nach-profil-und-position) Trainingspläne nach Profil und Position
- [4.1.3](#413-gestaltung-trikot-design-tokens-und-sportlicherer-auftritt) Gestaltung «Trikot» (Design-Tokens und sportlicherer Auftritt)
- [4.1.4](#414-korrekturen-nach-runde-1) Korrekturen nach Runde 1
- [4.1.5](#415-kabine-und-trikot-show-paket-06) Kabine und Trikot-Show (Paket 06)
- [4.1.6](#416-ofv-spielplan-2027-paket-06) OFV-Spielplan 2027 (Paket 06)
- [4.1.7](#417-übungsbibliothek-mit-optionalen-videos-paket-06-erweitert-mit-paket-29) Übungsbibliothek mit optionalen Videos (Paket 06, erweitert mit Paket 29)
- [4.1.8](#418-saisonpunkte-wochenquiz-und-rückblick-paket-07) Saisonpunkte, Wochenquiz und Rückblick (Paket 07)
- [4.1.9](#419-teamwoche-trainer-plant-prüft-und-gibt-frei) Teamwoche: Trainer plant, prüft und gibt frei
- [4.1.10](#4110-trainings-timer-und-tatsächliche-dauer) Trainings-Timer und tatsächliche Dauer
- [4.1.11](#4111-spielerkarte-spieler-scan-teil-2-freiwillig) Spielerkarte (Spieler-Scan Teil 2, freiwillig)
- [4.1.12](#4112-dunkles-fcwb-design-navigation-mehr-und-video-freigaben) Dunkles FCWB-Design, Navigation «Mehr» und Video-Freigaben
- [4.1.13](#4113-anpfiff-fertigstellung-paket-08-20122026) Anpfiff-Fertigstellung (Paket 08, 20.12.2026)
- [4.1.14](#4114-startansicht-kristall-und-wochenserie-paket-085-20122026) Startansicht, Kristall und Wochenserie (Paket 08.5, 20.12.2026)
- [4.1.15](#4115-ardor-xi-heute-training-und-team-pakete-1012-21122026-branch-featardor-xi) ARDOR XI: Heute, Training und Team (Pakete 10–12, 21.12.2026)
- [4.1.16](#4116-ardor-xi-profil-erwachen-und-kabine-pakete-1315-21122026-branch-featardor-xi-13-15) ARDOR XI: Profil, Erwachen und Kabine (Pakete 13–15, 21.12.2026)
- [4.1.17](#4117-ardor-xi-codex-review-und-trainerbereich-paket-16-21122026-branch-featardor-xi-16-quality) ARDOR XI: Codex-Review und Trainerbereich (Paket 16, 21.12.2026)
- [4.1.18](#4118-ardor-xi--paket-17--visuelle-überarbeitung) Paket 17 · Visuelle Überarbeitung
- [4.1.19](#4119-ardor-xi--paket-18--ganzkörper-illustration-21122026) Paket 18 · Ganzkörper-Illustration (21.12.2026)
- [4.1.20](#4120-ardor-xi--paket-21--eigene-demo-einführung-und-feinschliff-22122026) Paket 21 · Eigene Demo, Einführung und Feinschliff (22.12.2026)
- [4.1.21](#4121-ardor-xi--paket-22--startseite-kürzerer-typentest-und-übung-in-bildern-22122026) Paket 22 · Startseite, kürzerer Typentest und Übung in Bildern (22.12.2026)
- [4.1.22](#4122-ardor-xi--paket-23--trainerbereich-spielwelt-und-übungen-22122026) Paket 23 · Trainerbereich, Spielwelt und Übungen (22.12.2026)
- [4.1.23](#4123-redesign-laser-cyan-sichtbare-meldungen-und-gleichwertige-aktionen-25122026) Redesign «Laser-Cyan»: sichtbare Meldungen und gleichwertige Aktionen (25.12.2026)
- [4.1.24](#4124-ardor-xi--paket-24--vollständige-figur-und-qualitätskontrolle-26122026) Paket 24 · Vollständige Figur und Qualitätskontrolle (26.12.2026)
- [4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026) Paket 25 · Freiwillige Rangliste der Woche (26.12.2026)
- [4.1.26](#4126-ardor-xi--paket-28--einfachere-oberfläche-und-orientierung-29122026) Paket 28 · Einfachere Oberfläche und Orientierung (29.12.2026)
- [4.1.27](#4127-ardor-xi--paket-29--final-design-und-klare-hauptaktionen-29122026) Paket 29 · Final Design und klare Hauptaktionen (29.12.2026)
- [4.1.28](#4128-ardor-xi--paket-30--verständlichere-rückmeldungen-und-absicherung-30122026) Paket 30 · Verständlichere Rückmeldungen und Absicherung (30.12.2026)

</details>

### 4.1 Software-Erweiterungen

#### 4.1.1 Motivation und eigene Aktivitäten

- **Beschreibung & Nutzen:** Drei zusammenhängende Funktionen, die Spieler länger dranbleiben lassen und dem Trainer mehr Rückmeldung geben:
  1. **Level-System:** XP für echte Trainingszeit (1 Minute = 1 XP, max. 90 pro Aktivität), sechs Level von «Anpfiff» bis «Rückrunden-ready» mit Fortschrittsbalken, sechs Abzeichen (z. B. «Woche komplett», «Eigene Initiative»), eine **Wochen-Serie** (mind. 2 Einheiten pro Woche) mit **Pause-Woche** bei Verletzung oder Krankheit. Nach jeder erledigten oder ersetzten Einheit erscheint oben auf der Wochenübersicht ein Pokal mit dem Bonus («+15 XP für dein Training»), bei einem Levelaufstieg «Wow, du bist aufgestiegen!» und neu erreichte Abzeichen (seit 4.1.3 in der obersten Karte, vorher oben in der Level-Karte). Die Level-Karte zeigt die Gesamt-XP, die XP dieser Woche und wie viele XP bis zum nächsten Level fehlen.
  2. **Feedback zur Übung:** Nach dem Erledigen optional «zu leicht / passend / zu schwer» plus Kommentar. Der Trainer sieht es pro Einheit im Trainer-Bereich (sein Wunsch aus Übung 9: sehen, wer was gemacht hat).
  3. **Eigene Aktivität statt der geplanten Übung:** Match, privates Turnier, Gym, andere Übung oder Freitext, mit Dauer und Notiz. Die Einheit erhält den Status **«Ersetzt»**, zählt im Wochenstand wie «erledigt» und gibt XP nach Dauer; der Trainer sieht die Aktivität.

  Auslöser (je eine Rückmeldung pro Teil, keine systematische Befragung):
  - **Level-System:** Ein Mitspieler meinte, ein Punktesystem könnte für die Motivation gut sein, damit wir dranbleiben. Apps wie Statos und LifeUp sind mir auf Instagram in den Vorschlägen aufgefallen; ich habe sie danach als Benchmark angeschaut.
  - **Feedback zur Übung:** Am 04.12.2026 erhielt ich die Rückmeldung, dass ein Kommentar des Spielers zur Übung gut wäre.
  - **Eigene Aktivität:** eigene Überlegung; ich mache selbst oft etwas allein, um mich fit zu halten (z. B. Wandern), und das soll auch zählen.

  Damit revidiere ich den Entscheid aus Übung 9 (keine Punkte, Kap. 3.3) bewusst und begründet.

  **Psychologische Begründung und Grenzen** (Recherche mit Quellen: [docs/motivation-recherche.md](docs/motivation-recherche.md)):
  - Fortschritt und Abzeichen stärken nach der Selbstbestimmungstheorie das Kompetenz- und Autonomieerleben; eine Meta-Analyse zeigt einen kleinen bis mittleren Effekt von Gamification auf Bewegung (g = 0.42).
  - Belohnungen fürs blosse Mitmachen können die freiwillige Motivation senken (Overjustification-Effekt). Deshalb gibt es XP nur für Trainingszeit, nicht fürs Öffnen oder Abhaken an sich, und die Meldungen informieren («+15 XP») statt zu fordern.
  - **Bewusst nicht umgesetzt:** Strafen und Punktabzug, Schuld- oder Drohmeldungen, Verlust-Warnungen («deine Serie ist in Gefahr»), Tages-Streaks und **Ranglisten**. Verlustangst und sozialer Vergleich wirken als Dark Patterns und demotivieren tiefer Platzierte; das widerspricht dem Fairness-Motiv der Mannschaft («jeder soll die Chance haben, Stammspieler zu werden»). Level-Namen spielen deshalb auch nicht auf die Aufstellung an. _Nachtrag 24.12.2026: Bei den Ranglisten habe ich den Entscheid geändert. Die Testpersonen in der Umfrage und in den Tests, die ich geführt habe, würden sich über eine Rangliste freuen (Kano im Folgetest: Begeisterung, 3 von 5, Kap. 4.2.3). Das Risiko für tiefer Platzierte bleibt; deshalb gilt die Regel aus ARDOR XI: Vergleiche mit echten Daten nur mit freiwilliger Teilnahme, bis dahin nur Beispieldaten (Kap. 4.1.15). 26.12.2026: so umgesetzt in Kap. 4.1.25._
  - «Ausgelassen» bleibt neutral: 0 XP, kein Abzug, kein Lob (Regel aus Übung 10).

- **Abgrenzung zum Mindestumfang:** Der Mindestumfang (Workflows A–C) bleibt unverändert nutzbar. Neu sind ein Status («Ersetzt»), zwei Seiten (`/einheiten/[id]/ersatz`, `/fortschritt`), zwei Formulare mit eigener Validierung und eine Berechnungslogik. Mehrere Spieler und ein Plan pro Kalenderwoche kamen mit 4.1.2 dazu. Frühere Wochen für den Fortschritt waren zuerst nur Beispieldaten im Spieler-Dokument (`verlauf`). Seit dem 30.12.2026 leitet die App sie zusätzlich aus den gespeicherten Einheiten ab ([Kap. 3.4.2](#342-umsetzung-technik)).

- **Umsetzung:**
  - **Logik als reine Funktionen** in [`src/lib/belohnung.js`](src/lib/belohnung.js): `xpFuerEinheit`, `levelAus`, `wochenSerie`, `abzeichen`, `levelAufstieg`, `belohnungFuer`. Alles wird bei jedem Aufruf aus den Daten berechnet (kein Ereignis-Log), deshalb bleibt «Rückgängig» automatisch konsistent. Aufstieg und neue Abzeichen erscheinen nur, wenn genau diese Einheit sie ausgelöst hat (Stand mit vs. ohne diese Einheit). So bleibt sie auch nach dem Neuladen ehrlich (Regel «Meldung nur, wenn sie zum Stand passt»).
  - **Daten:** Einheiten erhalten optional `ersatz { art, dauer, notiz }` und `feedback { bewertung, kommentar, am }`; der Spieler `verlauf` (frühere Wochen) und `pauseDieseWoche`. Zugriffe in [`src/lib/db.js`](src/lib/db.js) (`setzeErsatz`, `setzeFeedback`, `setzePause`); «Wieder offen» entfernt Ersatz und Feedback.
  - **Validierung** auf dem Server: `pruefeErsatz` und `pruefeFeedback` in [`src/lib/validation.js`](src/lib/validation.js), Fehler pro Feld, Fokus aufs erste Fehlerfeld, Eingaben bleiben erhalten.
  - **Routen:**
    - [`einheiten/[id]/ersatz`](src/routes/einheiten/%5Bid%5D/ersatz/+page.server.js) mit Action `ersetzen`;
    - [`einheiten/[id]`](src/routes/einheiten/%5Bid%5D/+page.server.js) mit Action `feedback`;
    - [`fortschritt`](src/routes/fortschritt/+page.server.js) mit Action `pause`;
    - Trainer-Liste mit Ersatz und Feedback.
  - **Komponenten:** `LevelKarte` (Fortschrittsbalken mit `role="progressbar"`), `Belohnung` (Pokal mit Bonus und Aufstieg in der obersten Karte, damit er ohne Scrollen sichtbar ist; Animation nur ohne «Bewegung reduzieren»; seit 4.1.3 eigene Komponente), `ErsatzFormular`, `FeedbackFormular`; `Meldung` mit Folgelink «Feedback geben».
  - **Seed:** 235 XP und eine Serie von 2 Wochen. So löst das Erledigen der Mittwochs-Einheit in der Evaluation und im E2E-Test einen Levelaufstieg aus.

- **Nachweise:**
  - Tests: 55 Unit-Tests (davon 21 in [`belohnung.test.js`](src/lib/belohnung.test.js)) und 12 neue E2E-Tests in [`belohnung.spec.js`](tests/e2e/belohnung.spec.js), [`ersatz.spec.js`](tests/e2e/ersatz.spec.js) und [`feedback.spec.js`](tests/e2e/feedback.spec.js), inklusive axe-Prüfung der neuen Seiten.
  - Screenshots (iPhone, automatisch erzeugt):

  | Levelaufstieg                                                                                                                          | Mein Fortschritt                                                                                                                | Eigene Aktivität                                                                                                                   |
  | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/screenshots/8-levelaufstieg.webp" width="220" alt="Wochenübersicht nach dem Erledigen: Meldung mit +15 XP und Level 3"> | <img src="docs/screenshots/9-fortschritt.webp" width="220" alt="Fortschrittsseite mit Level, Serie, Pause-Woche und Abzeichen"> | <img src="docs/screenshots/10-eigene-aktivitaet.webp" width="220" alt="Formular für eine eigene Aktivität mit Gym und 60 Minuten"> |
  | **Feedback zur Übung**                                                                                                                 | **Trainer-Bereich**                                                                                                             |                                                                                                                                    |
  | <img src="docs/screenshots/11-feedback.webp" width="220" alt="Erledigte Einheit mit gesendetem Feedback «Zu schwer»">                  | <img src="docs/screenshots/12-trainer-rueckmeldungen.webp" width="220" alt="Trainer-Liste mit Ersatz-Aktivität und Feedback">   |                                                                                                                                    |

- **Bezug zur Evaluation:** Nein, vor der Evaluation umgesetzt. Im Usability-Test (SW14) prüft Szenario S8 ([docs/usability-test.md](docs/usability-test.md)), ob die Spieler eine andere Aktivität ohne Hilfe eintragen; S9 und S10 (Feedback, Level und Pause-Woche) wurden in Runde 1 nicht gestellt und sind auch für Runde 2 nicht geplant. In der Nachbefragung frage ich zusätzlich, ob das Level-System motiviert oder unter Druck setzt. **Resultat:** S8 lösten P1 und P2 in Runde 1 und T1 in Runde 2. T2 fand den Eintrag nicht, darum wurde der Knopf grösser (4.1.13); im Folgetest lösten K2 alle drei beobachteten Personen, eine mit Hinweis. P1 gefiel das Level-System. Im Kano des Folgetests (n = 5) sind Level-System und andere Aktivität Leistungsmerkmale, Feedback ist indifferent ([Abschnitt 12.4](docs/usability-test.md#124-kano)). S9 und S10 wurden nicht gestellt, eine langfristige Wirkung ist nicht geprüft.

#### 4.1.2 Trainingspläne nach Profil und Position

- **Beschreibung & Nutzen:** Bisher plante der Trainer jede Einheit einzeln, und die App kannte nur einen Spieler. Neu gilt:
  1. **Spielerauswahl und Profil:** Beim ersten Öffnen wählt man seinen Namen («Wer bist du?», ohne Passwort) und füllt ein kurzes Profil aus: Position, Trainingsorte (Mehrfachauswahl: Gym-Abo, Zuhause, Draussen), Niveau und Fokus.
  2. **Übungsbibliothek:** 25 Übungen in vier Kategorien (Antritt, Ausdauer, Kraft/Rumpf, Verletzungsprävention). Jede hat Positionen, Orte, ein Mindestniveau, Dauer, drei Schritte in eigenen Worten und eine Quelle («Basierend auf …»).
  3. **Planvorlagen über 10 Wochen:** «Gemischt» und «Antritt und Schnelligkeit», je 3 Einheiten pro Woche (Mo/Mi/Fr) in vier Phasen: Grundlage (W1–3), Aufbau (W4–6), Spezifisch (W7–9), Entlastung (W10, ca. 60 % der Dauer).
  4. **Automatische Auswahl:** Die App wählt pro Woche passende Übungen nach Ort (keine Gym-Übung ohne Gym-Abo), Niveau und Position. Positionsspezifische Übungen kommen zuerst (z. B. Torwart-Übungen für den Torwart). Die Auswahl wechselt von Woche zu Woche, ohne Zufall.
  5. **Trainer behält das letzte Wort:** Er weist pro Spieler eine Vorlage zu (die zum Fokus passende ist vorgeschlagen), sieht alle 10 Wochen und kann in jeder Woche eine Übung ersetzen oder an einem freien Tag ergänzen, mit Suche und Filter in der Bibliothek.
  6. **Gesundheitshinweis** auf dem Profil und bei jeder Plan-Übung: «Allgemeine Empfehlungen, kein Ersatz für Trainer, Physio oder Arzt. Bei Schmerzen oder Verletzung pausieren.»

  Auslöser: Wunsch des Trainers aus Übung 9 nach Übungen nach Position und nach wenig Aufwand (5–10 Min. pro Spieler), Benchmark (foomla: Vorschläge nach Position und Niveau, Kap. 3.1) und die Annahme, dass nicht jeder Spieler ein Gym-Abo hat. Recherche mit Quellen und Regeln für die Bibliothek: [docs/trainingsplaene-recherche.md](docs/trainingsplaene-recherche.md) (u. a. FIFA 11+, Nordic Hamstring, Copenhagen Adduction, Intervalltraining, Taper).

- **Abgrenzung zum Mindestumfang:** Die Workflows A–C bleiben unverändert. Plan-Einheiten sind normale Einheiten (gleiche Status, XP und Feedback wie in 4.1.1), sie werden nur automatisch erzeugt. Neu sind mehrere Spieler, zwei Spieler-Seiten (`/wer-bist-du`, `/profil`), zwei Trainer-Seiten (`/trainer/spieler/[id]`, `/trainer/spieler/[id]/woche/[nr]`), zwei Collections und eine Planungslogik. Die von Hand erfassten Einheiten (Workflow C) gelten wie bisher für die aktuelle Woche des ersten Spielers. Kein Login: Jeder kann einen Beispielspieler wählen. Der Trainer-Bereich war damals offen und ist seit 4.1.15 mit einem Code geschützt.

- **Umsetzung:**
  - **Planungslogik als reine Funktionen** in [`src/lib/planung.js`](src/lib/planung.js):
    - `passtZumProfil` und `passendeUebungen` filtern nach Ort, Niveau und Position und sortieren spezifische Übungen nach vorne;
    - `phaseFuerWoche` und `planWoche` erzeugen die Übungen einer Woche aus Vorlage, Profil, Anpassungen und Zusatz-Übungen;
    - das Niveau ist pro Phase begrenzt (Grundlage leichter); passt nichts, gibt es Ausweichregeln (Profil-Niveau, dann ohne Position), sonst bleibt der Slot leer und der Trainer sieht einen Hinweis;
    - in der Entlastungswoche wird die Dauer gekürzt (auf 5 Min. gerundet, mind. 10 Min.);
    - `isoWoche`, `montagVon`, `planWochenNr` rechnen mit dem heutigen Datum in Europe/Zurich; `vorlageVorschlagen` schlägt die Vorlage zum Fokus vor.
  - **Einheiten beim Lesen erzeugen:** Öffnet ein Spieler mit Plan die Wochenübersicht, legt [`src/lib/server/spieler.js`](src/lib/server/spieler.js) (`planDieserWoche`) die Einheiten der aktuellen Woche an, falls sie fehlen. Dazu dient `erzeugePlanEinheiten` in [`src/lib/db.js`](src/lib/db.js): ein Upsert pro Spieler, Woche und Slot, deshalb entstehen keine Doppel. Die Vorschau der 10 Wochen im Trainer-Bereich wird nur berechnet, nicht gespeichert.
  - **Spielerauswahl:** Default-Action (seit Befund G1, vorher `waehlen`) in [`wer-bist-du/+page.server.js`](src/routes/wer-bist-du/+page.server.js) setzt das Cookie `fcwb_spieler`. `gewaehlterSpieler()` in `server/spieler.js` leitet ohne Auswahl zu «Wer bist du?» und ohne Profil zu `/profil` weiter.
  - **Validierung** auf dem Server in [`src/lib/validation.js`](src/lib/validation.js):
    - `pruefeProfil` (alle Gruppen Pflicht, mind. ein Ort);
    - `pruefePlanZuweisung` (Vorlage existiert, Start diese oder nächste Woche);
    - `pruefeUebungWahl` (gültiger Slot oder freier Tag, Übung existiert).
    - Wie bisher: Fehler pro Gruppe, Fokus aufs erste Fehlerfeld, Eingaben bleiben.
  - **Routen:**
    - [`profil`](src/routes/profil/+page.server.js) mit Default-Action (seit Befund G1, vorher `speichern`);
    - [`trainer/spieler/[id]`](src/routes/trainer/spieler/%5Bid%5D/+page.server.js) mit Actions `planZuweisen` und `planEntfernen` (erst nach Bestätigung `?entfernen=1`);
    - [`trainer/spieler/[id]/woche/[nr]`](src/routes/trainer/spieler/%5Bid%5D/woche/%5Bnr%5D/+page.server.js) mit Suche als GET-Formular und Action `uebernehmen`.
    - Eine getauschte Übung ersetzt in der laufenden Woche nur offene Einheiten; erledigte bleiben, wie sie sind.
  - **Komponenten:** `ProfilFormular` (Radio- und Checkbox-Gruppen mit `role="radiogroup"`/`group` und `aria-invalid`), `Gesundheitshinweis` (mit Quelle), `TrainerEinheit`; `FokusKarte` zeigt die Planwoche.
  - **Daten und Seed:** [`data/uebungen.json`](data/uebungen.json) und [`data/planvorlagen.json`](data/planvorlagen.json) liegen versioniert im Repo; [`scripts/seed-data.js`](scripts/seed-data.js) lädt sie und legt vier Beispielspieler an:
    - «Flügel Test» (Flügel, Gym und Zuhause, mit den bisherigen Einheiten; bis ARDOR XI «Abilasan», seither ein neutraler Beispielname im öffentlichen Repository);
    - «Torwart Test» (Plan läuft seit 3 Wochen → Woche 4, Aufbau);
    - «Stürmer Test» (ohne Profil, zeigt den ersten Start);
    - «Verteidiger Test» (Profil mit Gym, noch ohne Plan).
  - **Rückwärtskompatibel:** Einheiten ohne `spielerId` (Live-Datenbank vor dem Update) gehören dem ersten Spieler; Spieler ohne Profil sehen beim nächsten Öffnen das Profil-Formular.

- **Nachweise:**
  - Tests: 78 Unit-Tests (davon 17 in [`planung.test.js`](src/lib/planung.test.js), dazu neue Fälle in [`validation.test.js`](src/lib/validation.test.js)) und 7 neue E2E-Tests in [`profil.spec.js`](tests/e2e/profil.spec.js) und [`trainingsplan.spec.js`](tests/e2e/trainingsplan.spec.js), inklusive axe-Prüfung der neuen Seiten. Geprüft wird u. a.: keine Gym-Übung ohne Gym-Abo, Torwart-Übungen nur beim Torwart, Entlastungswoche kürzer, keine doppelte Übung in einer Woche, «Woche n von 10» über den Jahreswechsel.
  - Screenshots (iPhone, automatisch erzeugt mit `tests/e2e/screenshots.spec.js`):

  | Wer bist du?                                                                                                                                                         | Profil beim ersten Start                                                                                                                      | Plan zuweisen                                                                                                                                                |
  | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | <img src="docs/screenshots/13-wer-bist-du.webp" width="220" alt="Liste der Beispielspieler als Buttons mit Hinweis «Prototyp»">                                      | <img src="docs/screenshots/14-profil.webp" width="220" alt="Profil-Formular mit Position, Orten, Niveau, Fokus und Gesundheitshinweis">       | <img src="docs/screenshots/15-plan-zuweisen.webp" width="220" alt="Trainer-Seite eines Spielers mit Profil und Auswahl der Planvorlage">                     |
  | Auswahl ohne Passwort; gilt nur auf diesem Gerät.                                                                                                                    | Ein Bildschirm, vier Gruppen; Orte als Mehrfachauswahl.                                                                                       | Die Vorlage zum Fokus ist vorgeschlagen; Start diese oder nächste Woche.                                                                                     |
  | **Trainingsplan mit 10 Wochen**                                                                                                                                      | **Übung tauschen**                                                                                                                            | **Woche des Spielers**                                                                                                                                       |
  | <img src="docs/screenshots/16-trainingsplan-wochen.webp" width="220" alt="Plan «Antritt und Schnelligkeit»: Woche 1 von 10 mit drei Übungen und Liste aller Wochen"> | <img src="docs/screenshots/17-uebung-tauschen.webp" width="220" alt="Woche anpassen: Suche «Nordic», Montag ersetzen durch Nordic Hamstring"> | <img src="docs/screenshots/18-spieler-woche-mit-plan.webp" width="220" alt="Wochenübersicht des Torwarts: Woche 4 von 10, Aufbau, drei Übungen für Zuhause"> |
  | Erfolgsmeldung, aktuelle Woche, alle Wochen mit Phase und Datum.                                                                                                     | Suche in der Bibliothek; Ziel und Übung als Auswahl.                                                                                          | Torwart ohne Gym-Abo: nur Übungen für Zuhause, darunter eine Torwart-Übung.                                                                                  |
  | **Übung mit Quelle**                                                                                                                                                 |                                                                                                                                               |                                                                                                                                                              |
  | <img src="docs/screenshots/19-uebung-mit-quelle.png" width="220" alt="Detail einer Plan-Übung mit «Basierend auf» und Gesundheitshinweis">                           |                                                                                                                                               |                                                                                                                                                              |
  | «Basierend auf …» mit Link und Gesundheitshinweis.                                                                                                                   |                                                                                                                                               |                                                                                                                                                              |

- **Bezug zur Evaluation:** Nein, vor der Evaluation umgesetzt. Im Usability-Test (SW14) prüfen zwei neue Szenarien ([docs/usability-test.md](docs/usability-test.md)), ob ein Spieler die App ohne Hilfe für sich einrichtet (S11) und ob jemand in der Trainer-Rolle einem Spieler einen passenden Plan gibt und eine Übung ersetzt (S12). Nach dem Test füllen alle Testpersonen den SUS-Fragebogen aus. **Resultat:** Runde 1: S11 und S12 lösten beide, P1 mit Hilfe. Runde 2: T1 löste S12 ohne Hilfe, S11 nur teilweise, weil das Testprofil schon eingerichtet war. Im Kano des Folgetests sind Pläne nach Position ein Leistungsmerkmal (n = 5, wenig stabil). Mit einem Trainer wurde S12 nicht getestet. SUS siehe Kap. 3.5.

#### 4.1.3 Gestaltung «Trikot» (Design-Tokens und sportlicherer Auftritt)

- **Beschreibung & Nutzen:** Die App soll hochwertiger und sportlicher wirken, wie eine moderne Fussball- oder Fitness-App, ohne die Struktur des Referenz-Mockups aufzugeben. Der KI-Agent hat drei Varianten der Wochenübersicht als Entwurf erstellt («Stadion» mit Fortschrittsring im Header, «Matchday» hell mit Wochentag-Kacheln, «Trikot»). Ich habe seine Empfehlung «Trikot» im Dialog übernommen, ohne die Varianten selbst zu vergleichen. Umgesetzt:
  - **Header** mit Trikot-Streifen und dem FCWB-Wappen (mit Zustimmung des Vereins);
  - **eine Karte für Fokus und Wochenstand**, die leicht in den Header ragt; der Wochenstand als grosse Zahl («1 von 3») mit Balken;
  - **Einheiten** mit Farbleiste und Status-Icon (✓ erledigt, ▶ nächste, ○ offen, ↻ ausgelassen), immer zusammen mit dem Status-Text;
  - **Level-Karte** mit gelbem Level-Abzeichen, auf der Wochenübersicht **unter** den Einheiten;
  - **Rückmeldung beim Erledigen:** Pokal und Bonus erscheinen in der obersten Karte, der Haken der eben erledigten Einheit «ploppt» kurz auf;
  - **sanfte Übergänge** bei Karten und Buttons; bei «Bewegung reduzieren» gibt es keine Animationen.

  **Nutzen fürs Handy:** Vorher begann die gelb markierte nächste Einheit 723 px unter dem oberen Rand. Der sichtbare Bereich des iPhone 13 ist 664 px hoch, man musste also scrollen. Jetzt beginnt sie bei 485 px und ist beim Öffnen sichtbar (gemessen auf den Screenshots unten).

- **Abgrenzung zum Mindestumfang:** Keine neue Funktion. Seiten, Reihenfolge der Seiten, Texte, Workflows A–C und Status-Regeln bleiben gleich. Geändert haben sich nur die Gestaltung und auf der Wochenübersicht die Position der Level-Karte und des Pokals.

- **Umsetzung:**
  - **Design-Tokens** in [`src/app.css`](src/app.css):
    - Farben (neu `--blau-tief`, `--rand-leicht`);
    - Abstände `--abstand-1…5`, Radien `--radius-klein/…/gross/rund`, Schatten `--schatten`/`--schatten-hoch`;
    - Schriftgrössen `--schrift-*`, Dauer der Bewegungen `--dauer-kurz/mittel`.
    - Eine globale Regel schaltet bei `prefers-reduced-motion: reduce` alle Animationen und Übergänge ab.
  - [`AppHeader.svelte`](src/lib/components/AppHeader.svelte): Streifen als CSS-Verlauf, Wappen `static/fcwb-logo.jpg` (160 × 160 px, 11 KB), Option `ueberlappend` für die Wochenübersicht.
    - Die Streifen sind dunkel, damit die weisse Schrift überall mindestens den Kontrast des FCWB-Blaus erreicht (4.66:1). Helle Streifen hätten ihn auf etwa 4.2:1 gesenkt.
  - Wochenübersicht ([`+page.svelte`](src/routes/+page.svelte)):
    - `FokusKarte` nimmt den `Wochenstand` und die neue Komponente [`Belohnung.svelte`](src/lib/components/Belohnung.svelte) als Inhalt auf (Svelte-Snippet `children`);
    - `LevelKarte` steht nach der Liste.
  - [`EinheitKarte.svelte`](src/lib/components/EinheitKarte.svelte): Status-Icons als inline-SVG (keine neue Abhängigkeit), Farbleiste per `::before`, Animation `frisch` für die eben erledigte Einheit.
  - Die übrigen Seiten übernehmen den neuen Look automatisch über die Tokens und die gemeinsamen Klassen `.karte` und `.btn`.

- **Nachweise:**
  - Alle Tests grün: lint, check, 78 Unit-Tests, 33 E2E-Tests × iPhone/Desktop inkl. axe.
  - In [`belohnung.spec.js`](tests/e2e/belohnung.spec.js) prüfen die Tests den Pokal jetzt im neuen Bereich «Belohnung» statt in der Level-Karte. Texte und Werte sind unverändert.
  - Vorher/Nachher (iPhone, automatisch erzeugt):

  | Vorher                                                                                                                                                  | Nachher                                                                                                                                                    |
  | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/screenshots/vorher/1-wochenuebersicht.png" width="220" alt="Alte Wochenübersicht: Fokus, Wochenstand und Level-Karte vor den Einheiten"> | <img src="docs/screenshots/1-wochenuebersicht.webp" width="220" alt="Neue Wochenübersicht: Header mit Wappen, Fokus- und Standkarte, Einheiten mit Icons"> |
  | Die nächste Einheit liegt unterhalb des sichtbaren Bereichs.                                                                                            | Die nächste Einheit ist beim Öffnen sichtbar; Level-Karte darunter.                                                                                        |
  | <img src="docs/screenshots/vorher/8-levelaufstieg.png" width="220" alt="Alter Levelaufstieg: Pokal oben in der Level-Karte">                            | <img src="docs/screenshots/8-levelaufstieg.webp" width="220" alt="Neuer Levelaufstieg: Pokal in der obersten Karte, Haken bei der erledigten Einheit">     |
  | Pokal in der Level-Karte über den Einheiten.                                                                                                            | Pokal direkt unter dem Wochenstand.                                                                                                                        |
  - Lighthouse mobil auf der Live-App (08.12.2026, nach dem Merge, [Messung 3](docs/lighthouse/README.md#messung-3--live-app-nach-412-und-413-08122026)): Einstieg «Wer bist du?» und Trainer-Formular in allen vier Kategorien 100. Wochenübersicht: Accessibility, Best Practices und SEO 100; Performance schwankt zwischen 82 und 100 (vier Läufe). Grund ist der von Netlify eingeblendete Badge und der Kaltstart, nicht die neue Gestaltung (LCP 1.0 s, kein Layout-Shift durch die Karten). Das Ziel ≥ 95 erreicht die Wochenübersicht in zwei von vier Läufen.

- **Bezug zur Evaluation:** Nein, vor der Evaluation umgesetzt. Im Usability-Test (SW14) beobachte ich bei S1, ob die Testpersonen die nächste Einheit sofort finden, ohne zu scrollen. In der Nachbefragung frage ich, ob die App «wie eine Fussball-App» wirkt und ob die Icons verständlich sind. **Resultat:** S1 lösten in Runde 1 beide ohne Hilfe. T1 startete mit nicht zurückgesetzten Testdaten, S1 lief bei ihm deshalb nicht wie geplant. Ob die App «wie eine Fussball-App» wirkt und ob die Icons verständlich sind, ist nicht eigens ausgewertet. Die Gestaltung «Trikot» ist seit dem Redesign ersetzt (4.1.23).

#### 4.1.4 Korrekturen nach Runde 1

- **Beschreibung & Nutzen:** Im Peer-Test vom 16.12.2026 (Kap. 3.5) lösten beide Testpersonen alle Aufgaben, aber P1 brauchte zweimal Hilfe und P2 störte eine Formulierung. Diese drei Befunde habe ich vor Runde 2 korrigieren lassen, dazu zwei kleine Punkte aus dem [Gesamt-Check](docs/gesamtcheck-2026-12.md). So testen die Spieler und der Trainer die bessere Version, und Runde 2 zeigt, ob die Korrekturen helfen.

  | Befund                                            | Vorher (`usability-v1`)                             | Nachher (`usability-v2`)                                                                            |
  | ------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
  | R1-1 Trainer-Bereich schwer zu finden (Schwere 3) | Link «Zum Trainer-Bereich» ganz unten auf der Seite | «Trainer-Bereich» oben im Header der Wochenübersicht und von «Wer bist du?», ohne Scrollen sichtbar |
  | R1-2 Orientierung beim Einrichten (Schwere 2)     | Kein Hinweis, was nach der Auswahl folgt            | Beide Seiten sagen, was als Nächstes kommt; über jeder Frage steht «Frage 1 von 4» usw.             |
  | R1-3 Formulierung zu lang (Schwere 2)             | «Stattdessen etwas anderes gemacht?»                | «Andere Aktivität», gleich auf Link, Seite, Meldung, Abzeichen und beim Trainer                     |
  | G1 Adresse nach dem Einrichten                    | `/?/waehlen` bzw. `/?/speichern`                    | saubere Adresse `/`                                                                                 |
  | G3 Spieler ohne Plan                              | «0 von 0 Einheiten erledigt»                        | «Diese Woche ist noch nichts geplant.»                                                              |

- **Abgrenzung zum Mindestumfang:** Keine neue Funktion. Seiten, Workflows A–C, Daten und Status-Regeln bleiben gleich.

- **Umsetzung:**
  - [`AppHeader.svelte`](src/lib/components/AppHeader.svelte): optionaler Link neben dem Titel (44 px hoch, weisser Rand und Fokusring). Reicht der Platz nicht, rutscht er unter den Titel. Der alte Link unten ist entfernt, damit es nur einen Weg gibt.
  - [`ProfilFormular.svelte`](src/lib/components/ProfilFormular.svelte): Nummer pro Frage. Alles bleibt auf einer Seite; ein Ablauf mit mehreren Seiten wäre keine kleine Korrektur.
  - Beim Prüfen der Screenshots gefunden und behoben: Die Profilseite war breiter als das Handy (429 statt 390 px), weil «Verletzungsprävention» nicht in eine halbe Zeile passt. Fragen mit langen Antworten sind jetzt einspaltig. Dieser Fehler war schon in `usability-v1`; ob er zum Befund R1-2 beigetragen hat, ist nicht bekannt.
  - G1: Auswahl und Profil nutzen Default-Actions ohne Query. G3: eigener Leerzustand im [`Wochenstand.svelte`](src/lib/components/Wochenstand.svelte).

- **Nachweise:**
  - Issues: [#26](https://github.com/abi262/fcwb-app/issues/26) (R1-1), [#27](https://github.com/abi262/fcwb-app/issues/27) (R1-2), [#28](https://github.com/abi262/fcwb-app/issues/28) (R1-3), [#29](https://github.com/abi262/fcwb-app/issues/29) (G1/G3), [#30](https://github.com/abi262/fcwb-app/issues/30) (Runde 2 vorbereiten) · Pull Request: [#31](https://github.com/abi262/fcwb-app/pull/31)
  - Tests (16.12.2026, lokal): lint, check, 95 Unit-Tests und 36 E2E-Tests × iPhone/Desktop inkl. axe. Neu geprüft: Trainer-Link ohne Scrollen sichtbar, auch auf 320 × 568 px ([`navigation.spec.js`](tests/e2e/navigation.spec.js)); Einleitung, Fragen-Nummern, saubere Adresse und kein seitliches Scrollen ([`profil.spec.js`](tests/e2e/profil.spec.js)).
  - Vorher/Nachher (iPhone, automatisch erzeugt):

  |                 | Runde 1 (`usability-v1`)                                                                                                             | Runde 2 (`usability-v2`)                                                                                                          |
  | --------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
  | Wochenübersicht | <img src="docs/screenshots/runde1/1-wochenuebersicht.webp" width="220" alt="Wochenübersicht in Runde 1 ohne Trainer-Link im Header"> | <img src="docs/screenshots/1-wochenuebersicht.webp" width="220" alt="Wochenübersicht mit Link Trainer-Bereich oben rechts">       |
  | Wer bist du?    | <img src="docs/screenshots/runde1/13-wer-bist-du.webp" width="220" alt="Spielerauswahl in Runde 1 mit Trainer-Link ganz unten">      | <img src="docs/screenshots/13-wer-bist-du.webp" width="220" alt="Spielerauswahl mit neuer Einleitung und Trainer-Link im Header"> |
  | Mein Profil     | <img src="docs/screenshots/runde1/14-profil.webp" width="220" alt="Profil in Runde 1, breiter als das Handy">                        | <img src="docs/screenshots/14-profil.webp" width="220" alt="Profil mit Frage 1 von 4 und einspaltigen Antworten">                 |
  | Detail          | <img src="docs/screenshots/runde1/2-detail-offen.webp" width="220" alt="Detailseite in Runde 1 mit dem langen Link">                 | <img src="docs/screenshots/2-detail-offen.webp" width="220" alt="Detailseite mit dem Link Andere Aktivität">                      |

- **Bezug zur Evaluation:** **Ja.** R1-1, R1-2 und R1-3 stammen aus Runde 1 ([docs/usability-test.md, Abschnitt 9.5](docs/usability-test.md#95-befunde-runde-1)). Ob sie wirken, prüfe ich in Runde 2 mit denselben Aufgaben S8, S11 und S12 ([Abschnitt 10](docs/usability-test.md#10-runde-2--wirken-die-korrekturen)). **Resultat Runde 2:** T1 tippte für den Trainer-Bereich zuerst auf den neuen Link im Kopf, und seine Erwartung hinter «Andere Aktivität» stimmte (n = 1). Das Einrichten liess sich nur teilweise beurteilen, weil die Testdaten nicht zurückgesetzt waren. T2 fand den Eintrag für das Turnier nicht; daraus entstand 4.1.13.

#### 4.1.5 Kabine und Trikot-Show (Paket 06)

- **Beschreibung & Nutzen:** Ich zeige den Saisonfortschritt über acht Trikots, von E «Heimblau» bis SSS «Götterkrone». Die Trikot-Show zeigt alle Motive, auch gesperrte, und vergleicht jede Stufe mit der vorigen. So wird der nächste Schritt sichtbar. In der Kabine lege ich ein freigeschaltetes Trikot an.
- **Abgrenzung zum Mindestumfang:** Eigene Seiten, von den getesteten Seiten aus nicht verlinkt (Aufruf über /kabine). Workflows A–C, XP, Level und Abzeichen (4.1.1) bleiben unverändert. Ansehen und Anlegen ändern keine Punkte und keinen Trainingseintrag.
- **Umsetzung:**
  - Grundlage ist mein separater Entwurf 04/06 (Browser-Demo «Anpfiff», mit Codex erstellt). Übernommen habe ich die acht sponsorfreien Trikotbilder, die schwarzen Torwart-Varianten für E und D, Rahmen, Abzeichen und das Manifest mit Namen, Farben, Texten und Punktegrenzen ([static/fcwb/manifest.json](static/fcwb/manifest.json)). Die Rang-IDs E–SSS bleiben stabil.
  - [src/lib/kabine.js](src/lib/kabine.js): reine Funktionen für Saisonpunkte, Rang, nächsten Rang, zulässiges Trikot und Torwart-Motiv. Saisonpunkte sind getrennt von den XP: 20 Punkte pro Woche mit mindestens einem Training oder einer Pause-Woche, höchstens 480. Mehr Einheiten in derselben Woche geben keine zusätzlichen Punkte.
  - **Nachtrag (Anpfiff-Vorschau, 4.1.8):** Die Saisonpunkte folgen jetzt Paket 07: 20 für einen erfassten Wochenstatus, 10 für das Wochenquiz, 10 für den Rückblick, höchstens 40 pro Woche und 480 pro Saison. Damit ist SSS erreichbar. Die Grenzen sind Designvorschläge aus dem Entwurf und noch nicht mit dem Trainer abgestimmt.
  - [/kabine](src/routes/kabine/+page.svelte): angelegtes Trikot, Punkte und Rest bis zur nächsten Stufe, alle acht Karten mit «Anlegen» oder «Gesperrt · ab … Punkten». Die Form-Action prüft auf dem Server, ob die Stufe freigeschaltet ist. Sinken die Punkte nach einer Korrektur, zeigt die Kabine automatisch die höchste erlaubte Stufe. Kommt nach dem Anlegen eine höhere Stufe dazu, erscheint sie als «Neu freigeschaltet» mit «Jetzt anlegen».
  - [/kabine/trikots](src/routes/kabine/trikots/+page.svelte): startet mit SSS, alle acht Stufen direkt wählbar, ab D Vergleich mit der vorigen Stufe, bei E und D die Torwart-Variante, Rückweg zur Kabine. Ohne Spieler und ohne Datenbank.
  - Gestaltung: quadratische, unbeschnittene Bilder, sanfter Lichtreflex, der bei «Bewegung reduzieren» abgeschaltet ist, Text und Farbe für jeden Zustand. Keine Töne.
- **Nachweise:** Unit-Tests [src/lib/kabine.test.js](src/lib/kabine.test.js) (14 Tests, u. a. jede Stufe genau an ihrer Grenze und 10 Punkte darunter gesperrt) und E2E-Tests [tests/e2e/kabine.spec.js](tests/e2e/kabine.spec.js) (6 Tests × iPhone und Desktop: Anlegen, gefälschtes Formular für SSS abgelehnt, Trikot-Show, alle Bilder geladen, kein Überlauf bei 360 px, Torwart-Variante). Lokaler Lauf vom 19.12.2026: alle bestanden.
  - **Wappen (Stand 20.12.2026):** Laut meiner Auskunft hat der Präsident des FC Weinfelden-Bürglen der Verwendung des Wappens in der App zugestimmt. Ein schriftlicher Nachweis liegt nicht im Repository. Die KI-generierten Trikot- und Figurenbilder sind davon getrennt und brauchen einen eigenen Entscheid. **Seit Paket 16 (21.12.2026, Kap. 4.1.17):** Ob die mündliche Zustimmung auch die öffentliche Verwendung im Repository und auf Netlify abdeckt, ist nicht bestätigt. Deshalb liegen Wappen und Trikotbilder nur noch lokal (`static/lokal/fcwb/`); öffentliche Builds zeigen ein neutrales SVG-Abzeichen «FCWB» und gezeichnete Trikots. **Seit Paket 23 (22.12.2026, Kap. 4.1.22):** Die Trikots sind ohne Vereinswappen und mit ARDOR-XI-Emblem auch öffentlich, das Wappen bleibt lokal. Die Git-Historie enthält die früheren Dateien weiterhin. **Seit 27.12.2026:** Der Präsident des FC Weinfelden-Bürglen hat mir die Nutzung des Vereinswappens per Chat erlaubt (meine Angabe, 27.12.2026). Der Chat bleibt privat und liegt nicht im Repository. Sie gilt auch für die öffentliche App (meine Angabe, 29.12.2026). **Seit Paket 29 (Kap. 4.1.27)** zeigt die App das Wappen darum wieder bei Team und Spielerkarte.
  - **Stand bei Paket 06 (19.12.2026):** Rechte an den Trikotbildern und am Wappen waren offen. Quiz und Rückblick, Figurenwahl, Spieler-Scan, Siegel, Timer und Trainerfreigabe waren nicht umgesetzt. **Nachtrag 30.12.2026:** Die Rechte sind geklärt ([Rechteverzeichnis](docs/rechte-und-quellen.md)). Quiz, Rückblick, Timer und Trainerfreigabe folgten mit 4.1.8 bis 4.1.12.
  - Screenshots: Kabine (iPhone).

  <p>
    <img src="docs/screenshots/anpfiff/06-kabine.webp" alt="Kabine mit Saisonpunkten und Trikots" width="220">
  </p>

- **Bezug zur Evaluation:** Nein. Die Kabine entstand während Runde 2 auf einem eigenen Branch und wurde damals mit niemandem getestet. _Nachtrag:_ Im Folgetest fanden 3 von 3 beobachteten Personen heraus, was zum nächsten Trikot fehlt, 2 davon ohne Hilfe ([Aufgabe K4](docs/usability-test.md#12-folgetest-ardor-xi-dezember-2026)). Nicht geprüft ist, ob der Rang zu unnötigen Zusatzeinheiten verleitet.

#### 4.1.6 OFV-Spielplan 2027 (Paket 06)

- **Beschreibung & Nutzen:** Die Spieler sehen auf einer Seite die offiziellen Termine der Rückrunde von FC Weinfelden-Bürglen 2a (4. Liga, Gruppe 7), das nächste Spiel, die aktuelle Trainingswoche und unseren Tabellenstand nach der Vorrunde.
- **Abgrenzung zum Mindestumfang:** Eigene Seite [/team/spielplan](src/routes/team/spielplan/+page.svelte), bei Paket 06 noch nicht verlinkt, heute über «Team» erreichbar. Ohne Datenbank. Der Spielplan ändert keine Einheiten: Anpassungen am Training rund um ein Spiel gibt der Trainer frei, das steht auch auf der Seite.
- **Umsetzung:** [src/lib/spielplan.js](src/lib/spielplan.js) enthält die zehn Termine aus dem OFV-Teamspielplan (Stand Paket 06, OFV-Spielnummern als feste IDs) und reine Funktionen. Die Trainingswoche wird aus dem echten Datum in Zürcher Zeit berechnet, gezählt ab dem Saisonstart Montag, 18.01.2027 (Entscheid des Trainers vom 20.12.2026; erstes Training am Dienstag, 19.01., dann Dienstag und Donnerstag je 90 Minuten): Das Trainingsspiel am Sonntag, 21.02., liegt in Woche 5, das erste Meisterschaftsspiel am 03.04. in Woche 11, das Spiel vom 10.04. in Woche 12. Die Teamwochen beim Trainer zeigen diese Spiele an; Woche 11 und 12 sind als Spielwochen markiert. Die OFV-Daten selbst sind unverändert. Die beiden Sonntagsspiele (21.02. und 02.05.) sind markiert. Die Tabelle zeigt nur unsere Zeile als «OFV-Stand nach 9 Spielen» (Rang 5, 12 Punkte, 3-3-3, 15:18) mit Links auf Spielplan und Rangliste im OFV-Matchcenter.
- **Nachweise:** Unit-Tests [src/lib/spielplan.test.js](src/lib/spielplan.test.js) (Wochentage, Woche 5, 11 und 12, anderer Start, nächstes Spiel, Sonntagsspiele, Spiele pro Teamwoche) und E2E-Test [tests/e2e/spielplan.spec.js](tests/e2e/spielplan.spec.js) bei 360 px. Lokaler Lauf vom 20.12.2026: bestanden. Codestellen: `SPIELE` (Z. 37), `spielWoche()` (Z. 134) und `naechstesSpiel()` (Z. 146) in [spielplan.js](src/lib/spielplan.js#L134-L149).

  <img src="docs/screenshots/ardor-xi-26/01-spielplan.webp" width="220" alt="Spielplan: Stand der Saison, nächstes Spiel hervorgehoben und Termine mit Spielwoche">

  _Oben steht, wo wir in der Saison stehen und welches Spiel als Nächstes kommt. Darunter folgen die Termine mit Trainingswoche (Stand 27.12.2026)._

  - **Offen:** Die Einheiten der Spielwochen 11 und 12 prüft der Trainer noch. Thema und Einheiten von Woche 1 sind nicht entschieden. Spielverschiebungen muss ich im Matchcenter prüfen und von Hand nachtragen.

- **Bezug zur Evaluation:** Nein, noch nicht getestet.

#### 4.1.7 Übungsbibliothek mit optionalen Videos (Paket 06, erweitert mit Paket 29)

- **Beschreibung & Nutzen:** Alle 25 Übungen der Trainingspläne mit Ziel, Material, Dauer und Schritten, filterbar nach Art und Ort (seit Paket 29). Dazu drei einfache Kurzübungen für zu Hause (Wandliegestütz, Aufstehen vom Stuhl, Hüftbrücke, Paket 06), die Hüftbrücke mit drei Zeichnungen. So kann ein Spieler eine Übung nachschlagen, auch ausserhalb seines Plans. Videos sind vorbereitet, in der Abgabeversion steht «Video folgt.».
- **Abgrenzung zum Mindestumfang:** Eigene Seite [/uebungen](src/routes/uebungen/+page.svelte), erreichbar unter «Training» und «Mehr». Der Mindestumfang zeigt nur die Einheiten der eigenen Woche. Die 25 Übungen kommen aus [data/uebungen.json](data/uebungen.json), die drei Kurzübungen aus einer eigenen Datei. Bei Paket 06 gab es nur die Kurzübungen, und die Seite war noch nicht verlinkt.
- **Umsetzung:** Die Liste mit festen IDs stammt unverändert aus Paket 06 ([data/uebungsvideos.json](data/uebungsvideos.json)). Text ist der Standard und bleibt immer sichtbar. Ein Video erscheint nur, wenn der Clip fachlich freigegeben ist ("freigabe": "freigegeben") **und** die Datei unter static/videos/uebungen/ liegt; die Seite prüft das auf dem Server. Dann zeigt sie das Video stumm, ohne Autoplay, mit der normalen Steuerung des Browsers ([src/lib/uebungsvideos.js](src/lib/uebungsvideos.js)).
- **Nachweise:** Unit-Tests [src/lib/uebungsvideos.test.js](src/lib/uebungsvideos.test.js) (Entwurf nie sichtbar, fehlende Datei, Poster nur wenn vorhanden) und E2E-Test [tests/e2e/uebungen.spec.js](tests/e2e/uebungen.spec.js). Die drei Clips mit Vorschaubild liegen nur lokal und sind nicht im Repository (Entscheid E3, Stand 19.12.2026). Seit der Anpfiff-Vorschau gibt der Trainer jeden Clip einzeln frei (4.1.12).
  - **Freigabe (20.12.2026):** Laut Trainergespräch beurteilt Reto alle drei Clips als gut. Sie sind deshalb in [data/uebungsvideos.json](data/uebungsvideos.json) als fachlich freigegeben für die Vorschau eingetragen, je mit Vorschaubild (.webp). Fehlt die Datei, bleibt die Textanleitung mit «Video folgt.» sichtbar. Der Trainer kann jede Freigabe auf /trainer/videos zurückziehen.
  - **Offen:** Ob die Videodateien ins Repository kommen (heute lokal, Entscheid E3) und damit auch in einer Netlify-Vorschau erscheinen.

  | Liste mit Filter                                                                                                                                      | Übung mit Anleitung                                                                                                              | Kurzübung in Bildern                                                                                                                                     |
  | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | <img src="docs/screenshots/paket-31/uebungen-liste.webp" width="220" alt="Übungsbibliothek mit den Filtern Art und Ort und der Liste der 25 Übungen"> | <img src="docs/screenshots/paket-31/uebungen-anleitung.webp" width="220" alt="Geöffnete Übung mit Ziel, Material und Schritten"> | <img src="docs/screenshots/paket-31/uebungen-hueftbruecke.webp" width="220" alt="Kurzübung Hüftbrücke mit drei Zeichnungen und dem Hinweis Video folgt"> |
  | Ein GET-Formular filtert auf dem Server. Der Text sagt, wie viele Übungen passen.                                                                     | Die Details öffnen sich auf derselben Seite, die Schritte sind dieselben wie im Plan.                                            | Text und Zeichnung ersetzen das Video, bis eine freigegebene Datei vorhanden ist.                                                                        |

- **Bezug zur Evaluation:** Nein. Keine Testrunde enthielt eine Aufgabe zur Übungsbibliothek. Zwei Rückmeldungen nennen den Bedarf: TR2 wünschte Übungen in Bildern, TR-Z1 im [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse) Übungsvideos, beide mit Blick auf unerfahrene Trainer.

> **Anpfiff-Vorschau (4.1.8–4.1.12):** Die folgenden Kapitel bauen die App nach den Entwurfspaketen 06 und 07 zur «Anpfiff»-App aus. Sie entstanden auf dem Branch `feat/anpfiff-vorschau` und sind heute Teil der App. Die getestete Version von Runde 2 (Tag `usability-v2.1`) bleibt unverändert. Alle Screenshots zeigen die Vorschau mit Beispieldaten aus der Testdatenbank («Testspieler»), keine echten Personen. Welche Prüfung woher stammt, steht getrennt:
>
> - **Automatisierte Tests** (Vitest, Playwright, Gesamtlauf vom 19.12.2026: 166 Unit-Tests und 132 E2E-Tests bestanden, 8 übersprungen: die beiden Screenshot-Skripte, die nur mit `SCREENSHOTS=1` laufen);
> - **eigene Browserprüfungen** des KI-Assistenten ([docs/browserpruefungen-anpfiff.md](docs/browserpruefungen-anpfiff.md));
> - **Usability-Ergebnisse:** bei Entstehung dieser Kapitel (19.12.2026) keine. Spätere Fassungen der App wurden im Folgetest, im Nachtest und im Abschlusstest benutzt ([Kap. 3.5](#35-validate)). Was davon ein einzelnes Kapitel betrifft, steht dort unter «Bezug zur Evaluation».
>
> Widersprüche und offene Entscheide (Trainingsstart, Freigaben, Bildrechte, Sichtbarkeit der Spielerdaten) stehen priorisiert im [Bericht](docs/anpfiff-bericht.md).

<p>
  <img src="docs/screenshots/anpfiff/01-woche.webp" alt="Wochenübersicht der Anpfiff-Vorschau bei 360 px" width="220">
  <img src="docs/screenshots/anpfiff/05-wochenquiz.webp" alt="Wochenquiz mit Erklärung nach einer falschen Antwort" width="220">
  <img src="docs/screenshots/anpfiff/06-kabine.webp" alt="Kabine mit Saisonpunkten und Trikots" width="220">
</p>

#### 4.1.8 Saisonpunkte, Wochenquiz und Rückblick (Paket 07)

- **Beschreibung & Nutzen:** Unter den Einheiten der Woche stehen ein kurzes Wochenquiz und ein Rückblick. Zusammen mit dem Wochenstatus ergeben sie die Saisonpunkte für die Kabine (4.1.5). Lernen und Nachdenken zählen neben dem Training.
- **Abgrenzung zum Mindestumfang:** Geht über die Workflows A–C hinaus: ein Punktesystem über die ganze Saison mit Quiz und Rückblick. Workflow A und B ändern sich nur darin, dass «erledigt» Punkte gibt und «ausgelassen» keine.
- **Umsetzung:**
  - Regeln (Paket 07, geändert nach Retos Entscheid vom 20.12.2026):
    - 20 Statuspunkte, höchstens einmal pro Woche, wenn eine Einheit erledigt oder durch eine andere Aktivität ersetzt ist oder die Woche eine Pause-Woche ist. «Offen» zählt nicht.
    - «Ausgelassen» gibt 0 Statuspunkte und zieht nie Punkte ab. Ist in derselben Woche eine andere Einheit erledigt, bleiben deren 20 Punkte. Die Meldung bleibt neutral: kein Lob, keine Animation, kein Tadel. Im Wochenabschluss steht «Ausgelassen · keine Statuspunkte».
    - 10 Punkte für das abgeschickte Quiz, 10 für den gespeicherten Rückblick, je unabhängig vom Training. Höchstens 40 pro Woche und 480 pro Saison (12 Wochen). Die Ranggrenzen bleiben.
    - Keine rückwirkende Neuberechnung: Die Punkte werden laufend aus den Einträgen berechnet. Der gespeicherte Verlauf der Beispieldaten enthält keine ausgelassenen Wochen, und die getestete App von Runde 2 hat keine Kabine. Bestehende Konten verlieren also keine Punkte.
    - Eine falsche Quizantwort kostet keine Punkte. Die App zeigt dann die Erklärung zur richtigen Antwort.
  - [src/lib/kabine.js](src/lib/kabine.js) und [src/lib/wochenaufgaben.js](src/lib/wochenaufgaben.js) sind reine Funktionen, die Fragen kommen aus den Daten von Paket 07.
  - Die Seiten [/woche/quiz](src/routes/woche/quiz/+page.svelte) und [/woche/rueckblick](src/routes/woche/rueckblick/+page.svelte) prüfen die Eingaben auf dem Server.
  - Die Speicherung ist idempotent: Ein doppelter Klick oder ein zweites Absenden ändert die erste Antwort nicht und gibt keine Doppelpunkte.
  - Vorschlag, nicht umgesetzt: Ein freiwilliger Selbsttest alle zwei Wochen, ohne Saisonpunkte für Testresultate. Er bleibt ein Vorschlag, bis Reto eine Übung ausgewählt hat.
- **Nachweise:** Unit-Tests [src/lib/kabine.test.js](src/lib/kabine.test.js) und [src/lib/wochenaufgaben.test.js](src/lib/wochenaufgaben.test.js). E2E-Tests [tests/e2e/wochenabschluss.spec.js](tests/e2e/wochenabschluss.spec.js) prüfen Quiz, Rückblick, «Ausgelassen» (0 Punkte), «erledigt und andere Einheit ausgelassen» und doppeltes Absenden. Die Fälle «nur ausgelassen», «ausgelassen mit Quiz und Rückblick» und «Pause» rechnen die Unit-Tests nach.
  - Screenshots: Wochenquiz (iPhone).

  <p>
    <img src="docs/screenshots/anpfiff/05-wochenquiz.webp" alt="Wochenquiz mit Erklärung nach einer falschen Antwort" width="220">
  </p>

- **Bezug zur Evaluation:** Teilweise. In der Kano-Befragung von T1 (n = 1, Kap. 3.5) stehen Wochenrückblick und Level-System unter «Begeisterung»; die Regeln selbst folgen dem Trainerentscheid vom 20.12.2026. Mit Spielern noch nicht geprüft.

#### 4.1.9 Teamwoche: Trainer plant, prüft und gibt frei

- **Beschreibung & Nutzen:** Reto legt für jede der 12 Wochen einen Schwerpunkt im 4-3-3 fest, mit Training am Dienstag und Donnerstag. Er sieht vor der Freigabe eine Vorschau, genau so wie die Spieler. Die Spieler sehen nur die freigegebene Fassung, nie einen Entwurf.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang (Workflow C) kennt nur einzelne Einheiten. Neu ist ein Wochenschwerpunkt für das ganze Team mit Entwurf, Vorschau und Freigabe.
- **Umsetzung:**
  - Vorlage für 12 Wochen in [data/teamwochen.json](data/teamwochen.json), Prüfung und Status (Vorlage, Entwurf, geändert, freigegeben) in [src/lib/teamwoche.js](src/lib/teamwoche.js).
  - Trainer-Seiten [/trainer/woche](src/routes/trainer/woche/+page.svelte), Bearbeiten und Vorschau.
  - Die Freigabe ist ein einziger atomarer Datenbank-Schritt. Ändert der Trainer danach den Entwurf, bleibt die freigegebene Fassung sichtbar, bis er neu freigibt.
  - Ohne Freigabe steht auf der Startseite: «Reto hat den Schwerpunkt noch nicht freigegeben.»
  - Stand 20.12.2026: Saisonstart 18.01.2027 ist entschieden (4.1.6). Reto möchte den Wochenfokus und den Fortschritt der Spieler sehen. Welche Fortschrittswerte er sieht, wird vor dem Teampilot geklärt. Private Notizen und Rückblicke bleiben privat.
  - Offen: Ob die Paket-08-Vorschläge für die Wochen 1, 5, 11 und 12 so gelten (vorläufige Entwürfe des Co-Trainers, siehe 4.1.13), welche Fortschrittswerte Reto im Teampilot sieht und ob die App echt mit der Mannschaft eingesetzt wird (je ein eigener Entscheid).
- **Nachweise:** Unit-Tests [src/lib/teamwoche.test.js](src/lib/teamwoche.test.js). E2E-Test [tests/e2e/teamwoche.spec.js](tests/e2e/teamwoche.spec.js) mit getrennter Spieler-Sitzung: Ein Entwurf ist unsichtbar, erst nach der Freigabe sieht ihn der Spieler. Screenshot unten links: Vorschau vor der Freigabe.
- **Bezug zur Evaluation:** Nein. Grundlage sind Wünsche und Entscheide des Trainers. Die Teamwoche selbst kam auch im Nachtest nicht als Aufgabe vor.

<p>
  <img src="docs/screenshots/anpfiff/10-trainer-teamwoche-vorschau.webp" alt="Vorschau der Teamwoche für den Trainer vor der Freigabe" width="220">
  <img src="docs/screenshots/anpfiff/03-timer-pause.webp" alt="Trainings-Timer in der Pause" width="220">
  <img src="docs/screenshots/anpfiff/04-andere-aktivitaet.webp" alt="Formular Andere Aktivität eintragen" width="220">
</p>

#### 4.1.10 Trainings-Timer und tatsächliche Dauer

- **Beschreibung & Nutzen:** Auf der Einheit startet «Mit Timer trainieren» eine Zeitmessung mit Pause und Fortsetzen. Wer früher aufhört, trägt die tatsächlich trainierten Minuten ein. Die XP richten sich dann nach der echten Dauer.
- **Abgrenzung zum Mindestumfang:** Im Mindestumfang wird eine Einheit nur als erledigt markiert. Neu sind eine Zeitmessung mit Schritten und das Eintragen der tatsächlichen Minuten.
- **Umsetzung:**
  - Seite [/einheiten/[id]/training](src/routes/einheiten/%5Bid%5D/training/+page.svelte). Das Öffnen der Seite und der Timer ändern nichts, erst «Eintragen» setzt den Status.
  - Die Minuten (1–240) prüft der Server ([src/lib/validation.js](src/lib/validation.js)). Gespeichert wird nur, wenn die Einheit noch offen ist. Ein zweites Absenden trägt nichts doppelt ein.
  - «Andere Aktivität eintragen» ist bei 360 px neben dem Timer als gut sichtbarer Knopf angeordnet. Diese Änderung kommt aus Runde 2: T2 fand den Einstieg für ein privates Turnier nicht.
  - Erledigt mit Paket 08: In der Wochenübersicht stand beim ersetzten Tag nur «Ersetzt», nicht die Art der Aktivität (siehe B1). Jetzt steht dort «Ersetzt · Privates Turnier · 35 Min.» (4.1.13). Der Timer führt zusätzlich Schritt für Schritt durch die Einheit.
- **Nachweise:** Unit-Tests [src/lib/timer.test.js](src/lib/timer.test.js), E2E-Tests [tests/e2e/training.spec.js](tests/e2e/training.spec.js) und [tests/e2e/ersatz.spec.js](tests/e2e/ersatz.spec.js), eigene Browserprüfung B1. Screenshots in 4.1.9 (Timer in der Pause, Formular «Andere Aktivität»).
  - Screenshots: Timer mit Pause und Schritten (iPhone).

  <p>
    <img src="docs/screenshots/anpfiff/03-timer-pause.webp" alt="Trainings-Timer in der Pause" width="220">
    <img src="docs/screenshots/anpfiff/19-timer-schritte.webp" alt="Timer mit Schritt 2 von 3" width="220">
  </p>

- **Bezug zur Evaluation:** Teilweise. Der Timer selbst nein. Die Anordnung von «Andere Aktivität» kommt aus Runde 2: T2 fand den Einstieg für ein privates Turnier nicht (Kap. 3.5); im Folgetest lösten 3 von 3 beobachteten Personen die passende Aufgabe K2, eine mit Hinweis.

#### 4.1.11 Spielerkarte (Spieler-Scan Teil 2, freiwillig)

- **Beschreibung & Nutzen:** Nach dem Profil (Position, Ziel, Niveau, Ort) kann der Spieler freiwillig eine Spielerkarte ergänzen. Sie umfasst Zeitbudget, Spielertyp aus vier kurzen Fragen (oder selbst gewählt), eine Figur und ein freiwilliges Siegel. Die Figur ist frei wählbar und hängt nicht von der Position ab. Die Karte erfasst keine biometrischen Daten.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang braucht nur das Profil für den Trainingsplan. Die Spielerkarte ist eine freiwillige Ergänzung ohne Einfluss auf die Workflows A–C.
- **Umsetzung:**
  - Reine Logik in [src/lib/spielerkarte.js](src/lib/spielerkarte.js), Seite [/profil/karte](src/routes/profil/karte/+page.svelte).
  - Zwei Knöpfe: «Besiegeln und speichern» oder «Ohne Siegel speichern».
  - Die Figuren erscheinen als Monogramm, weil die Bildrechte der Avatare aus Paket 06 damals offen waren (seit 29.12.2026 geklärt, [Rechteverzeichnis](docs/rechte-und-quellen.md)).
  - Rechte an den Figurenbildern: siehe [Rechteverzeichnis](docs/rechte-und-quellen.md). Im dunklen Modus von Chromium erscheint das Auswahlfeld «Typ selbst wählen» grau statt dunkelblau, ein reiner Schönheitsfehler.
- **Nachweise:** Unit-Tests [src/lib/spielerkarte.test.js](src/lib/spielerkarte.test.js), E2E-Tests [tests/e2e/spielerkarte.spec.js](tests/e2e/spielerkarte.spec.js). Screenshot unten links: Spielerkarte.
- **Bezug zur Evaluation:** Nein.

<p>
  <img src="docs/screenshots/anpfiff/07-spielerkarte.webp" alt="Spielerkarte mit Zeit, Typ, Figur und Siegel" width="220">
  <img src="docs/screenshots/anpfiff/08-mehr.webp" alt="Seite Mehr mit Kabine, Spielplan, Übungen und Bewegungsschalter" width="220">
  <img src="docs/screenshots/anpfiff/11-trainer-videos.webp" alt="Trainer gibt Übungsvideos einzeln frei" width="220">
</p>

#### 4.1.12 Dunkles FCWB-Design, Navigation «Mehr» und Video-Freigaben

- **Beschreibung & Nutzen:** Die ganze App erscheint im dunkelblauen FCWB-Stil, mobil ab 360 px. Die Hauptnavigation «Woche · Verlauf · Profil · Mehr» steht am Handy fest am unteren Rand, wie im klickbaren Prototyp, am Desktop oben. Unter «Mehr» liegen Kabine, Spielplan, Übungen und der Trainer-Bereich. Dort lassen sich auch alle Bewegungen ausschalten. Töne gibt es keine.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt eine bedienbare Oberfläche, aber kein eigenes Farbsystem, keine feste Navigation und keine Freigabe von Videos durch den Trainer.
- **Umsetzung:**
  - Farbrollen statt Einzelfarben in [src/app.css](src/app.css). So wechselte das ganze Design an einer Stelle.
  - [HauptNavigation.svelte](src/lib/components/HauptNavigation.svelte) mit `aria-current`.
  - Der Bewegungsschalter auf [/mehr](src/routes/mehr/+page.svelte) setzt ein Cookie ohne Personendaten.
  - **Navigation unten (20.12.2026):** Unter 768 px ist die Leiste fest unten, mit sichtbaren Beschriftungen und gelb markiertem aktivem Reiter. Inhalt und die Aktionsleiste der Einheit («Als erledigt markieren», «Auslassen», «Andere Aktivität eintragen») enden darüber; unter der Leiste bleibt Platz für den iPhone-Home-Indikator (`viewport-fit=cover`, `safe-area-inset-bottom`). Früher stand sie oben, weil ein Netlify-Hinweis unten hätte überdecken können. Geprüft am 20.12.2026: Die Vorschau-Seite enthält für Besucher ohne Netlify-Login keinen Netlify-Hinweis; eingeloggte Teammitglieder sehen unten eine Netlify-Leiste. Am Handy der Testperson ist das noch zu prüfen.
  - **Videos:** Der Trainer gibt jeden Clip auf [/trainer/videos](src/routes/trainer/videos/+page.svelte) einzeln frei oder zieht die Freigabe zurück. Ein Video erscheint nur nach der Freigabe **und** wenn die Datei vorhanden ist. Der Text bleibt immer sichtbar, bei fehlender Datei steht «Video folgt.».
  - Offen: Bildrechte der Clips vor einer Veröffentlichung (fachlich freigegeben sind sie, 4.1.7). Die Videodateien sind nicht im Repository und erscheinen deshalb nicht in einer Netlify-Vorschau.
- **Nachweise:** E2E-Test [tests/e2e/design.spec.js](tests/e2e/design.spec.js) besucht alle Seiten bei 360 px: keine axe-Fehler (WCAG 2 A/AA inkl. Kontrast), kein Querscroll, richtiger Menüpunkt aktiv; ein zweiter Test prüft bei 360 px, dass die Leiste unten liegt und weder die drei Aktionen (oben und am Seitenende) noch den Timer oder das Seitenende überdeckt. Dazu [tests/e2e/uebungen.spec.js](tests/e2e/uebungen.spec.js) und die eigene Browserprüfung B2. Screenshots: Wochenübersicht am Desktop (unten), Seite «Mehr» und Video-Freigabe (in 4.1.11).
- **Bezug zur Evaluation:** Teilweise. Die Navigation unten setzt Vorschlag 1 aus Runde 1 um (Tab-Leiste, Befund R1-1, Kap. 3.5); ob sie wirkt, ist nicht erneut geprüft. Farbsystem und Video-Freigabe: Nein.

<p>
  <img src="docs/screenshots/anpfiff/12-woche-desktop.webp" alt="Wochenübersicht am Desktop" width="560">
</p>

#### 4.1.13 Anpfiff-Fertigstellung (Paket 08, 20.12.2026)

- **Beschreibung & Nutzen:** Die App übernimmt die sinnvollen Teile des klickbaren Prototyps `Anpfiff.html` und die Entscheide des Trainers vom 20.12.2026. Der Spieler sieht auf dem ersten Bildschirm, was diese Woche ansteht und wann er es macht. Der Trainer plant die Teamwochen mit Vorschlägen und sieht den Fortschritt der letzten 4 Wochen.
- **Abgrenzung zum Mindestumfang:** Geht über A–C hinaus: Saisonpläne über 12 Wochen, Terminwahl, Team-Seite, Trainingstagebuch und Fortschritt pro Spieler für den Trainer.
- **Umsetzung:**
  - **Gestaltung:** Nachtblau mit Verläufen, kursive Titel und Navigation unten mit Icons wie im Prototyp ([src/app.css](src/app.css), [HauptNavigation.svelte](src/lib/components/HauptNavigation.svelte)). Die Bewegung bleibt abschaltbar.
  - **Saisonpläne über 12 Wochen** ([data/planvorlagen.json](data/planvorlagen.json), [src/lib/planung.js](src/lib/planung.js)):
    - In normalen Wochen gibt es eine Pflichteinheit, eine zweite ist freiwillig. In den Spielwochen 5, 11 und 12 ist Erholung der Standard, mit nur einer kurzen freiwilligen Einheit. Woche 6 richtet sich nach der Einsatzzeit.
    - Die Übungswahl berücksichtigt Positionsideen ([data/positionsideen.json](data/positionsideen.json)), Zeit pro Einheit aus der Spielerkarte, Ort und Niveau.
    - Passt nichts, sieht der Spieler eine klare Wahl mit Rückweg.
    - Alte 10-Wochen-Pläne behalten ihre Übungen. Neue Vorlagen ergänzt die App lesend, ohne die Datenbank zu ändern.
  - **Teamwochen:** Die Wochen 1, 5, 11 und 12 kommen aus Paket 08 ([data/teamwochen.json](data/teamwochen.json)), die frühere Fassung liegt in [data/teamwochen-paket06.json](data/teamwochen-paket06.json).
    - Der Trainer kann jeden Vorschlag in seinen Entwurf übernehmen. Eine Übernahme ist nie eine Freigabe, die Spieler sehen weiter nur die freigegebene Fassung.
    - Die Übersicht zeigt die Wochenart und Warnungen (fordernde Woche mit Spiel oder direkt nach einem Meisterschaftsspiel). Die App ändert dabei nie selbst etwas.
  - **Spieleransicht:**
    - Die Karte «Nächste Aufgabe» ([NaechsteAufgabe.svelte](src/lib/components/NaechsteAufgabe.svelte)) zeigt Position, Minuten, Ort, Begründung und Material. Mit «Wann passt es dir?» lässt sich die Einheit auf heute oder einen späteren Tag verschieben, mit Hinweis bei Teamtrainingstagen. Dazu kommt «X von Y Punkten bis Rang».
    - In der Übersicht steht «Ersetzt · Privates Turnier · 35 Min.».
    - Freigegebene Clips öffnen direkt in der Einheit.
    - Das Feedback heisst «Leicht / Passend / Zu schwer».
  - **Team-Seite** [/team](src/routes/team/+page.svelte): 4-3-3 mit hervorgehobener eigener Position, ein allgemeiner Rollenhinweis (als Entwurf markiert), der freigegebene Schwerpunkt und die Spiele der Woche. Erreichbar über «Mehr» und die Teamwoche auf «Woche».
  - **Training:** Der Timer führt Schritt für Schritt mit Richtwert pro Schritt. Im Verlauf steht ein Trainingstagebuch mit Minuten pro Woche 1–12 und den Einträgen der Woche mit Feedback ([src/lib/tagebuch.js](src/lib/tagebuch.js)).
  - **Trainer:**
    - Pro Spieler sieht er Status, Anzahl Einheiten und Minuten der letzten 4 Wochen.
    - Rückblicke, private Ziele und der Pakt werden nicht an die Trainerseiten geschickt. Feedback und Kommentar zu einer Einheit sieht der Trainer gewollt (Kap. 4.1.1).
    - **Berichtigt am 30.12.2026:** Die Planseite eines einzelnen Spielers (`/trainer/spieler/[id]`) schickte bis dahin den ganzen Datensatz an den Browser des Trainers, auch private Ziele und Rückblicke. Angezeigt wurden sie nicht. Jetzt kommen nur ID, Name und Trainingsprofil an, geprüft in [team-datenschutz.spec.js](tests/e2e/team-datenschutz.spec.js).
  - **Profil und Kabine:** Eine Spielerkarte mit Trikot, Rang und Punkten bis zum nächsten Rang steht oben im Profil. Die Kabine zeigt die Zeile «160 von 200 Punkten bis …» und weiterhin alle 8 Trikots als Vorschau.
  - **Bewusst nicht übernommen** (Abweichungen vom Prototyp): Serien und Schilde, Tabelle und Duelle, Boss-Challenge, Radar mit 8 Attributen, Essen und Schlaf, Teamvergleich der Meter. Der Selbstvergleich bleibt ein inaktiver Vorschlag.
  - **Offen:** Ob die Co-Trainer-Vorschläge so gelten; ob die Serie weiterhin 2 Einheiten pro Woche verlangen soll (passt nicht mehr zu einer Pflichteinheit, Saisonpunkte nicht betroffen); die Zuordnung der Clips zu den Übungen (aus den Übungsschritten abgeleitet, der Trainer sollte sie bestätigen); ein Widerspruch im Benchmark (dort geben Pause und «Ausgelassen» gleich viele Punkte, laut Entscheid vom 20.12. gibt «Ausgelassen» 0 Punkte; die App folgt dem Entscheid).
- **Nachweise:**
  - Unit-Tests [planung.test.js](src/lib/planung.test.js), [teamwoche.test.js](src/lib/teamwoche.test.js), [tagebuch.test.js](src/lib/tagebuch.test.js) und [spielplan.test.js](src/lib/spielplan.test.js) (inkl. Zeitumstellung 28.03.2027).
  - E2E-Tests [naechste-aufgabe.spec.js](tests/e2e/naechste-aufgabe.spec.js), [team.spec.js](tests/e2e/team.spec.js), [teamwoche.spec.js](tests/e2e/teamwoche.spec.js), [trainingsplan.spec.js](tests/e2e/trainingsplan.spec.js) und [design.spec.js](tests/e2e/design.spec.js) (alle Seiten bei 360 px mit axe).
  - Die Testläufe sind im KI-Log festgehalten ([docs/ki-einsatz.md](docs/ki-einsatz.md)).
  - Screenshots unten (nächste Aufgabe, Ersetzt-Zeile, Timer, Team, Tagebuch, Trainer-Vorschläge).
- **Bezug zur Evaluation:** Ja, für den Knopf «Andere Aktivität». Befund aus Runde 2 (T2): T2 übersah den Einstieg, um ein privates Turnier einzutragen.
  - **Vorher:** Ein kurzer Textlink auf der Einheit, und in der Wochenübersicht nur «Ersetzt».
  - **Änderung:** Ein Knopf «Andere Aktivität» schon auf dem ersten Bildschirm (Karte «Nächste Aufgabe») und auf der Einheit. Die Übersicht zeigt «Ersetzt · Privates Turnier · 35 Min.».
  - **Neuer Nachweis:** E2E-Test «tournament as own activity …» in [naechste-aufgabe.spec.js](tests/e2e/naechste-aufgabe.spec.js) und Bild 20 unten.
  - **Nachprüfung:** Im Folgetest lösten 3 von 3 beobachteten Personen die Aufgabe K2, eine mit Hinweis (Kap. 3.5). Die übrigen Teile übernehmen den Prototyp `Anpfiff.html` und Trainerentscheide, nicht Testbefunde.

<p>
  <img src="docs/screenshots/anpfiff/13-naechste-aufgabe.webp" alt="Erster Bildschirm mit der nächsten Aufgabe und der Terminwahl" width="220">
  <img src="docs/screenshots/anpfiff/20-ersetzt-turnier.webp" alt="Wochenübersicht mit Ersetzt, Privates Turnier, 35 Minuten" width="220">
  <img src="docs/screenshots/anpfiff/19-timer-schritte.webp" alt="Timer mit Schritt 2 von 3" width="220">
</p>
<p>
  <img src="docs/screenshots/anpfiff/14-team.webp" alt="Team-Seite mit 4-3-3 und eigener Position" width="220">
  <img src="docs/screenshots/anpfiff/15-verlauf-tagebuch.webp" alt="Trainingstagebuch mit Minuten pro Woche" width="220">
  <img src="docs/screenshots/anpfiff/17-trainer-vorschlaege.webp" alt="Trainer wählt einen Vorschlag für Woche 1" width="220">
</p>

#### 4.1.14 Startansicht, Kristall und Wochenserie (Paket 08.5, 20.12.2026)

- **Beschreibung & Nutzen:** Die erste Ansicht zeigt beide Aktionen der Startkarte auch bei 360 × 640, der Kristall
  ersetzt das Play-Dreieck, und die Wochenserie passt zur freiwilligen zweiten Einheit. Ausgangslage und Quelle: Eine
  technische Review durch Codex (KI) auf `ab0d22b` fand zwei Befunde: **B1** – bei
  360 × 640 und 375 × 667 Pixeln verdeckte die Navigation unten beim ersten Laden beide Aktionen der Karte «Nächste
  Aufgabe»; **B2** – die Wochenserie verlangte zwei Einheiten, obwohl die zweite Einheit seit Paket 08 freiwillig ist.
  Dazu kam mein Gestaltungsfeedback: Das Play-Dreieck wirkte wie «Video abspielen», die gelb-braune Karte passte nicht
  zum blauen Auftritt. B1 und B2 sind technische Befunde, keine Testpersonen. Bericht und Belege:
  [docs/tests-paket-08-5/codex-review-08](docs/tests-paket-08-5/codex-review-08/Review.md).
- **Abgrenzung zum Mindestumfang:** Überarbeitet die Erweiterungen Startkarte (4.1.13) und Serie (4.1.1); die
  Workflows A–C bleiben unverändert.
- **Umsetzung:** Entscheide (E1–E6, von mir): lokale Testdatenbank statt Atlas (E1); Serienregel umsetzen und in der Vorschau
  aktivieren, als Vorschlag für den Trainer (E2); vorerst keine Spielerfigur, aber Platz dafür (E3); K1 eindeutiger
  formulieren (E4); KI-Log als Entwurf (E5); kein Push, Merge oder Deployment vor der gemeinsamen Prüfung (E6).
  Änderungen (IDs P085-01 bis P085-11, Details im [Testbericht](docs/testbericht-paket-08-5.md#2-befunde-und-änderungen)):
  - **Startkarte** ([NaechsteAufgabe.svelte](src/lib/components/NaechsteAufgabe.svelte)): Kopf «Woche 5 · Flügel»,
    Titel, «15 Min. · Zuhause», direkt danach «Einheit ansehen» und «Andere Aktivität». Der Termin steht als Zeile
    «Termin: Mittwoch (heute)» mit «Termin ändern»; die Auswahl klappt erst bei Bedarf auf (bei vergangenem Tag offen,
    mit Erklärung). Darunter Warum, Material und ein Fortschrittsbalken bis zum nächsten Rang.
  - **Kopf** ([AppHeader.svelte](src/lib/components/AppHeader.svelte)): «Trainer-Bereich» als kompakte Pille neben der
    Begrüssung; lange Titel werden an Silbengrenzen getrennt.
  - **Kristall statt Play** ([Kristall.svelte](src/lib/components/Kristall.svelte),
    [EinheitKarte.svelte](src/lib/components/EinheitKarte.svelte)): dekoratives SVG (`aria-hidden`), leuchtet beim
    Laden einmal kurz auf (nicht bei reduzierter Bewegung); Karte in Nachtblau mit eisblauer Kante; eigener Pfeil
    rechts; Tastaturfokus weiss und vom Hervorheben unterscheidbar.
  - **Farben einheitlich** ([app.css](src/app.css)): Gelb nur noch für echte Warnungen (z. B. Teamtraining am gewählten
    Tag), Gold nur für erreichte Abzeichen und neue Trikots. Level-Karte, Ladebalken, Hinweise, Spielplan und
    Trainer-Vorschläge auf Blau umgestellt. Hover-Effekte nur auf Geräten mit Maus.
  - **Grosse Schrift und Tastatur** (gefunden mit dem neuen Zusatztest): Bei 200 % Text liefen fünf Zeilen seitlich aus
    dem Bild (Seite 605 statt 360 px breit); jetzt brechen sie um. Beim Tabben scrollt der Browser das fokussierte
    Element über die feste Navigation statt dahinter.
  - **Serienregel (Vorschlag)** ([belohnung.js](src/lib/belohnung.js), Schalter `SERIENREGEL_VORSCHLAG`): Bei
    Saisonplänen mit freiwilliger Einheit zählt eine Woche, wenn die **Pflichteinheit** erledigt oder ersetzt ist. Die
    freiwillige Einheit bleibt freiwillig und ersetzt die Pflicht nicht. Pause schützt die Serie, eine laufende Woche
    beendet sie nicht, Spielwochen ohne Pflicht zählen neutral. Alte Wochen ohne Kennzeichen behalten die Regel «mind.
    2 Einheiten». Saisonpunkte unverändert.
- **Nachweise:** Vorher / Nachher (Screenshots unten):

  | Ansicht           | Vorher                                                                                 | Nachher                                                                       |
  | ----------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
  | Start 360 × 640   | [Aktionen unter der Navigation](docs/screenshots/paket-08-5/vorher-start-360x640.webp) | [beide Aktionen frei](docs/screenshots/paket-08-5/nachher-start-360x640.webp) |
  | Start 375 × 667   | [Unterkante verdeckt](docs/screenshots/paket-08-5/vorher-start-375x667.webp)           | [frei](docs/screenshots/paket-08-5/nachher-start-375x667.webp)                |
  | Wochenliste       | gelbe Karte mit Play-Dreieck (Bild 13 in 4.1.13)                                       | [Kristall, blaue Karte](docs/screenshots/paket-08-5/nachher-wochenliste.webp) |
  | Serie (Unit-Test) | Pflicht erledigt + freiwillig offen: zählt nicht                                       | zählt (Vorschlag)                                                             |

  Durchgeführte Tests: Vorher-Test der ersten Ansicht 8 bestanden / 4 fehlgeschlagen; nachher siehe
  [Testbericht, Abschnitt 3](docs/testbericht-paket-08-5.md#3-testläufe). Neue Tests:
  [startansicht.spec.js](tests/e2e/startansicht.spec.js) (6 Grössen, Vorlage von Codex, Assertions unverändert),
  [startansicht-zusatz.spec.js](tests/e2e/startansicht-zusatz.spec.js) (320 px, 200 % Text, Tastatur, überfällige
  Einheit), [serienregel.test.js](src/lib/serienregel.test.js), [punkte-grenzen.test.js](src/lib/punkte-grenzen.test.js).

- **Bezug zur Evaluation:** Nein. B1 und B2 stammen aus einer technischen KI-Review, nicht aus einem Test mit Menschen
  (Kap. 3.5, «Technische Vorprüfung»); der Kristall geht auf mein Gestaltungsfeedback zurück. Restfragen: Bestätigt der
  Trainer die Serienregel? Verstehen die Spieler den Kristall (Frage erst nach K1–K4)?
  Finden sie «Termin ändern»? Das zeigt erst der Folgetest mit Menschen.

<p>
  <img src="docs/screenshots/paket-08-5/nachher-start-360x640.webp" alt="Erster Bildschirm bei 360 × 640: Karte mit Kristall, Einheit ansehen und Andere Aktivität über der Navigation" width="220">
  <img src="docs/screenshots/paket-08-5/nachher-termin-offen.webp" alt="Aufgeklappte Terminwahl «Wann passt es dir?»" width="220">
  <img src="docs/screenshots/paket-08-5/nachher-wochenliste.webp" alt="Wochenliste mit hervorgehobener Einheit, Kristall und Pfeil" width="220">
</p>

#### 4.1.15 ARDOR XI: Heute, Training und Team (Pakete 10–12, 21.12.2026, Branch `feat/ardor-xi`)

- **Beschreibung & Nutzen:** Heute, Training und Team im ARDOR-XI-Auftritt: genau eine Hauptaufgabe pro Tag, eine
  Saisonreise über 12 Etappen und ein Teambereich mit Spieltag, Aufgebot und Statistik. Ausgangslage und Quelle: Drei
  Gestaltungsentwürfe als Offline-Demos: Paket 10 «Heute», Paket 11 «Saisonreise»,
  Paket 12 «Team». Übernommen wurden Aufbau, Farbwelt (Nachtblau, elektrisches Blau, Kristalle) und Abläufe, nicht die
  Demo-Regeln. Details, Abweichungen und die Kennzeichnung «Entscheid / KI-Vorschlag / Trainer offen» stehen in den
  [Designentscheiden](docs/designentscheide-ardor-xi.md). Stand in Git: PR #52, vollständig in PR #59 enthalten.
- **Abgrenzung zum Mindestumfang:** Geht über A–C hinaus: Rollen mit Trainer-Code, Saisonreise, Generator,
  Teamfunktionen (Aufgebot, Rückmeldungen, Statistik, Ranglisten). Die Workflows A–C laufen weiterhin über «Heute» und
  die Einheit.
- **Umsetzung:** Entscheide (von mir, 21.12.2026): Trainer-Code statt offener Trainer-Bereich; alle Bilder nur lokal; OVR als
  markierte Simulation; echte Spielstatistik, zusätzliche Ranglisten nur mit fiktiven Spielern und später mit
  freiwilliger Teilnahme (_am 27.12.2026 aus der Statistik entfernt, die freiwillige Rangliste der Woche bleibt, 4.1.25_); OVR-Formel, Zusatzmission und Gold-Regel vorerst als Vorschlag; neutrale Beispielnamen im
  öffentlichen Repository; echte private Spielerdaten erst mit persönlichen Zugängen. Änderungen:
  - **Navigation** ([HauptNavigation.svelte](src/lib/components/HauptNavigation.svelte)): Heute, Training, Team, Profil.
    Verlauf, Kabine und Einstellungen über Profil, Übungen über Training, Spielplan über Team.
  - **Rollen** ([rolle.js](src/lib/server/rolle.js), [hooks.server.js](src/hooks.server.js)): `/trainer/**` nur mit
    Trainer-Code und signiertem Cookie (HMAC, 12 Stunden). Formulare ohne gültige Sitzung erhalten 403.
  - **Heute** ([+page.svelte](src/routes/+page.svelte)): Spielerkarte mit OVR (Vorschlag), Rang, Level/XP und privatem
    Ziel; genau eine Hauptaufgabe je Tageslage ([tageslage.js](src/lib/tageslage.js)); Wochenstreifen ohne «0 von 0»;
    freiwillige Zusatzmission ohne Punkte; Abschluss mit «Überspringen».
  - **Training** ([training](src/routes/training/+page.svelte)): Wochenkalender, Saisonreise mit 12 Etappen ab
    18.01.2027 (offen erst mit Freigabe des Trainers), freies Training mit Minuten, Kurzversion, Generator mit
    Erholungsregel vor Spieltagen, Challenges als Text, Duelle deaktiviert.
  - **Team** ([team](src/routes/team/+page.svelte), [trainer/team](src/routes/trainer/team/+page.svelte)): Unterreiter
    Übersicht, Spieltag, Kader, Statistik, Trophäen. Aufgebot, Rückmeldungen (Grund nur für Trainer),
    Terminänderung mit neuer Bestätigung, Ankündigungen mit Reaktionen und Umfrage, veröffentlichte Aufstellung,
    Statistik nur aus bestätigten Spielberichten, Spieler des Spiels (Demo),
    Anerkennungen, Team-OVR (Simulation).
  - **Unverändert:** Punkteregeln (20/10/10, 40 pro Woche, 480 pro Saison), XP-Regel, 6 Level, bestehende Daten.
  - **Weiterentwicklung gegenüber Paket 09:** Ranglisten und neue Navigation, siehe
    [Designentscheide, Abschnitt 7](docs/designentscheide-ardor-xi.md#7-weiterentwicklung-gegenüber-paket-09).
- **Nachweise:** Tests und Vorher/Nachher im [Testbericht ARDOR XI](docs/testbericht-ardor-xi.md), Screenshots in
  [docs/screenshots/ardor-xi](docs/screenshots/ardor-xi) und unten (Heute 320 px, Training, Team › Spieltag).
- **Bezug zur Evaluation:** Nein. Grundlage sind eigene Gestaltungsentwürfe. Beim Bau war nichts davon getestet, später nutzten Personen diese Ansichten im Folgetest und im Nachtest (Kap. 3.5). Restfragen von damals:
  Bestätigt der Trainer OVR-Formel, Zusatzmission und Gold-Regel? Motivieren die Ranglisten oder
  setzen sie unter Druck? Zur Rangliste gibt es seither erste Antworten ([4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026)), die anderen Fragen sind offen
  ([Aufgabenblatt ARDOR XI](docs/aufgabenblatt-ardor-xi.md)).

<p>
  <img src="docs/screenshots/ardor-xi/nachher/heute-320.webp" alt="Heute bei 320 px: Spielerkarte mit OVR (Vorschlag), Rang, Level und Ziel, darunter die Hauptaufgabe mit Einheit ansehen und Andere Aktivität" width="200">
  <img src="docs/screenshots/ardor-xi/nachher/training-360.webp" alt="Training: Saisonreise, Wochenkalender und Generator «Training zusammenstellen»" width="200">
  <img src="docs/screenshots/ardor-xi/nachher/team-spieltag-360.webp" alt="Team, Unterreiter Spieltag: Spielkarte mit Countdown, Aufgebot und Aufstellung" width="200">
</p>

#### 4.1.16 ARDOR XI: Profil, Erwachen und Kabine (Pakete 13–15, 21.12.2026, Branch `feat/ardor-xi-13-15`)

- **Beschreibung & Nutzen:** Eine persönliche Spielerkarte, ein freiwilliger Typentest («Erwachen») und eine Kabine
  mit Trikotstufen geben dem Training eine Geschichte und ein sichtbares Ziel. Ausgangslage und Quelle: Drei
  Offline-Entwürfe: Paket 13 «Profil/Spielerkarte», Paket 14 «Das Erwachen»,
  Paket 15 «Kabine». Übernommen wurden Aufbau, Farbwelt und Abläufe; die Demo-Logik ist durch serverseitige Logik
  ersetzt. Details: [Designentscheide 13–15](docs/designentscheide-13-15.md), Werdegang vom Trainingstagebuch bis
  ARDOR XI: [Entwicklungsprozess](docs/entwicklungsprozess.md). Stand in Git: PR #52, vollständig in PR #59 enthalten.
- **Abgrenzung zum Mindestumfang:** Vollständig optional; die Workflows A–C funktionieren ohne Erwachen, Karte und
  Kabine.
- **Umsetzung:** Entscheide (von mir, 21.12.2026): OVR aus Paket 09 bleibt angezeigt, Paket 13 ist das «Entwicklungsprofil
  (Simulation)»; Testauswertung ausgeglichen, bei Gleichstand wählt die Person selbst; der alte Spielertyp heisst
  «Trainingsstil»; personalisierte Bilder bleiben lokal; nur Beispieldaten. Änderungen:
  - **Profil** ([profil](src/routes/profil/+page.svelte)): Spielerkarte (Karte, Ganzkörper, Teamansicht) mit Figur,
    Charaktertitel, Rang, OVR (Simulation), Fähigkeit, Leitspruch; Bereiche Entwicklung (sechs Attribute,
    Netzdiagramm, Vergleiche nur mit Daten), Meine Ziele (privat, Vorschlag nur nach Zustimmung), Privatsphäre &
    Effekte (Spitzname, Leitspruch, Sichtbarkeit mit Vorschau), Karte als Bild (PNG im Browser, ohne Upload).
  - **Erwachen** ([erwachen](src/routes/erwachen/+page.svelte)): Geschichte, 12 Fragen mit Energiebalken, 10 Typen
    mit Haupt- und Nebentyp, Figur (zugeteilt, frei änderbar), Pakt (3 s halten, Tastatur oder Klick, überspringbar),
    Enthüllung mit optionalem Klang, erste freiwillige Mission. «Später» und Fortsetzen jederzeit.
  - **Kabine** ([kabine](src/routes/kabine/+page.svelte)): Raum mit Figur, Siegel und Kristallen; acht Trikotstufen
    von Ursprung bis Apotheosis (Grenzen unverändert), gesperrte als Silhouette mit Bedingung; Auren aller 10 Typen;
    Effekte Aus/Dezent/Episch; Sammlung mit Sondereditionen als Vorschau und geheimer Phönix-Form;
    Freischaltung in sechs Schritten (überspringbar); Teilen eines Aufstiegs nur per eigenem Klick.
  - **Verbindungen:** Figur, Trikot, Aura und Charaktertitel auf «Heute»; Ziel-Hinweis ohne Zusatzeinheit; Kader
    zeigt nur Freigegebenes; Schnittstelle für Paket 16 ([trainerAktionen.js](src/lib/server/trainerAktionen.js)).
  - **Bilder:** Öffentlich nur gezeichnete SVG-Figuren. `npm run build` entfernt lokale Bilder aus jedem Build
    ([build-schutz.js](scripts/build-schutz.js)).
  - **Unverändert:** Punkteregeln (20/10/10, 40 pro Woche, 480 pro Saison), Ranggrenzen, XP-Regel, Navigation
    Heute | Training | Team | Profil, Torwart-Trikots E und D, bestehende Daten.
- **Nachweise:** [Testbericht 13–15](docs/testbericht-ardor-xi-13-15.md) mit Screenshots; aktuelle Ansichten von
  Profil und Kabine in [docs/screenshots/ardor-xi-19](docs/screenshots/ardor-xi-19).
  - Screenshots: Enthüllung am Ende des Erwachens (360 px): Figur, Spielertyp «Donnerstimme», Nebentyp und Leitsatz, danach «Erste Mission» oder «Kräfte entdecken»; der Effekt lässt sich überspringen.

  <p>
    <img src="docs/screenshots/ardor-xi-13-15/nachher/erwachen-enthuellung-360.jpg" alt="Erwachen: Enthüllung des Spielertyps mit Figur und zwei Knöpfen" width="220">
  </p>

- **Bezug zur Evaluation:** Nein. **Kein Usability-Ergebnis** zu diesen Paketen; vorbereitet:
  [Aufgabenblatt 13–15](docs/aufgabenblatt-ardor-xi-13-15.md). Restfragen: Gewichte TW/IV/ST, Attributquellen, Captain-Vergabe, OVR beim Saisonwechsel
  ([offene Fragen 47–54](docs/offene-fragen.md)).

#### 4.1.17 ARDOR XI: Codex-Review und Trainerbereich (Paket 16, 21.12.2026, Branch `feat/ardor-xi-16-quality`)

- **Beschreibung & Nutzen:** Ein Trainerbereich für den Alltag eines Amateurteams (Termin, Aufgaben, Aufgebot,
  Helfereinsätze, Taktiktafel, Live-Modus) und die Korrektur von acht Review-Befunden. Ausgangslage: Codex hat den Stand
  `cdc3500` geprüft und acht Befunde gemeldet (P1–P8). Danach folgte Paket 16
  nach dem Offline-Prototyp `Trainer.html`, ausgehend von meiner Erfahrung als Co-Trainer: Nachfragen nach Zusagen,
  unbesetzte Helfereinsätze, untergehende Zusagen, kurzfristige Ausfälle, wechselnde Positionen. Details:
  [Designentscheide 16](docs/designentscheide-16.md), [Entwicklungsprozess 3a](docs/entwicklungsprozess.md).
  Stand in Git: PR #52, vollständig in PR #59 enthalten.
- **Abgrenzung zum Mindestumfang:** Workflow C (Einheiten verwalten) bleibt; neu sind Rollen für zwei Trainer,
  Dashboard, Helfereinsätze, Taktiktafel und Live-Modus.
- **Umsetzung:** Codex-Befunde, umgesetzt:
  - Teamdaten minimiert: Der Kader sendet nur freigegebene Felder; alle neun Sichtbarkeitsfelder sind wirksam.
  - Ehrliche Texte statt «nur du siehst es».
  - E2E-Tests und `npm run seed` laufen nur auf der lokalen `fcwbDB_test`.
  - Der Freischaltungsdialog ist ein natives modales `<dialog>`.
  - Der Build-Schutz greift schon vor dem Kopieren und prüft danach Hashes und eingebettete Bilder; dazu kommt
    neu `npm run pruefe:repo`.
  - Beispieldaten werden nur über `db.js` geschrieben.
  - Kein `$effect` mehr.
  - **Paket 16:**
  - Trainer und Co-Trainer haben je einen eigenen Code und dieselben Rechte, aber eine gemeinsame Trainerstimme.
  - Dashboard mit nächstem Termin, Aufgaben, Beteiligung und Mannschaftsziel.
  - Erinnerungen werden vorbereitet und markiert, ohne Versand.
  - Helfereinsätze haben atomare Zusagen und eine Prüfung auf Überschneidungen.
  - Taktiktafel mit vier Formationen und Ersatzvorschlägen nach Stammposition.
  - Live-Modus mit Serveruhr, Ereignissen und Spielbericht, der erst nach der Bestätigung zählt.
  - Alle Trainerobjekte haben Versionen: Eine gleichzeitige Änderung gibt 409, und die Eingaben bleiben.
  - **Nicht umgesetzt (P2/P3):** zusätzliche Planungsfelder, eigene Formation, gezieltes Feedback, Exporte, echte
    Benachrichtigungen ([offene Fragen 56–62](docs/offene-fragen.md)).
  - **Neue Umgebungsvariable:** `CO_TRAINER_CODE` (optional; ohne sie gibt es nur den Trainer). In Netlify setzt sie
    nur die Projektleitung.
- **Nachweise:** Codestellen: Rollen und Sitzung in [`rolle.js`](src/lib/server/rolle.js#L41-L92) (`codeStimmt`, `trainerToken`, `tokenRolle`), Sperre aller Trainerseiten in [`hooks.server.js`](src/hooks.server.js), Aufgaben und Überschneidungen in [`trainerbereich.js`](src/lib/trainerbereich.js#L328-L376) (`ueberschneidung`, `konflikteFuer`), Formationen und Ersatzvorschläge in [`aufstellung.js`](src/lib/aufstellung.js#L136-L178) (`ersatzVorschlaege`), Seiten [`aufstellung`](src/routes/trainer/aufstellung/+page.server.js), [`einsaetze`](src/routes/trainer/einsaetze/+page.server.js) und [`live`](src/routes/trainer/live/+page.server.js). Tests: [`trainer16-rollen`](tests/e2e/trainer16-rollen.spec.js), [`trainer16-helfer`](tests/e2e/trainer16-helfer.spec.js), [`trainer16-aufstellung`](tests/e2e/trainer16-aufstellung.spec.js), [`trainer16-live`](tests/e2e/trainer16-live.spec.js). [Testbericht Paket 16](docs/testbericht-ardor-xi-16.md); Screenshots des Trainerbereichs (Übersicht,
  Planung, Aufstellung, Einsätze, Live) in [docs/screenshots/ardor-xi-19](docs/screenshots/ardor-xi-19). Die Codex-Note
  86/100 zum Stand vorher ist eine subjektive technische KI-Einschätzung.
  - Screenshots: Trainerbereich (360 px, nach Paket 19): links die Taktiktafel mit Spiel und Formation 4-3-3, die ohne Aufgebot auf «Zuerst Spieler aufbieten» verweist; rechts Einsätze und Helfer mit dem Formular für einen neuen Einsatz.

  <p>
    <img src="docs/screenshots/ardor-xi-19/10-trainer-aufstellung.webp" alt="Trainer: Aufstellung mit Spielauswahl und Formation, noch ohne Aufgebot" width="220">
    <img src="docs/screenshots/ardor-xi-19/11-trainer-einsaetze.webp" alt="Trainer: Einsätze und Helfer, noch keine Einsätze erfasst" width="220">
  </p>

- **Bezug zur Evaluation:** Nein. Grundlage sind eine technische KI-Review und meine Erfahrung als Co-Trainer.
  Damals ohne Trainertest ([Aufgabenblatt](docs/aufgabenblatt-ardor-xi-16.md)). _Nachtrag 29.12.2026:_ Ein Trainer (TR-N1) löste im [Nachtest](docs/usability/nachtest.md#ergebnisse-29122026) alle drei Trainer-Aufgaben (planen, ändern und löschen, aufstellen). Der Live-Modus kam nicht vor.

#### 4.1.18 ARDOR XI · Paket 17 · Visuelle Überarbeitung

- **Beschreibung & Nutzen:** **[PL]** In der veröffentlichten Vorschau von Paket 16 fehlten die Anime-Motive und das
  entworfene Logo. **[KI]** Die lokale Umsetzung trennt nun persönliche Referenzen von acht neuen fiktiven Porträts.
  Das Signet, die Karte der Saisonreise und die dynamischen Trikots funktionieren ohne persönliche Bilder.
- **Abgrenzung zum Mindestumfang:** Reine Gestaltung; die Workflows A–C sind unverändert.
- **Umsetzung:** Porträts als Bildbogen `static/ardor17/portraits.webp` (eingebunden in
  [`CharakterFigur.svelte`](src/lib/components/CharakterFigur.svelte)), Signet und Berge als SVG in `static/ardor17/`.
  Geändert wurden ausserdem [`AppHeader.svelte`](src/lib/components/AppHeader.svelte),
  [`MangaSzene.svelte`](src/lib/components/MangaSzene.svelte), [`ProfilKarte.svelte`](src/lib/components/ProfilKarte.svelte),
  [`Spielerkarte.svelte`](src/lib/components/Spielerkarte.svelte), [`Unterreiter.svelte`](src/lib/components/Unterreiter.svelte)
  (die fünf Teamreiter umbrechen auf kleinen Geräten), Kabine, Profil und die
  [Saisonreise](src/routes/training/saisonreise/+page.svelte).
- **Nachweise:** [Vorher und nachher mit acht Ansichten](docs/designentscheide-17.md) ·
  [Technische Prüfung und Grenzen](docs/testbericht-ardor-xi-17.md) · Tests
  [`paket17.spec.js`](tests/e2e/paket17.spec.js).
  - Screenshots: Nach der Überarbeitung (360 px): «Heute» mit Spielerkarte (OVR als Vorschlag, Rang, Level) und der Einheit des Tages; «Profil» mit Karte und dem freiwilligen Einstieg ins Erwachen.

  <p>
    <img src="docs/screenshots/ardor-xi-17/Heute.jpg" alt="Heute: Spielerkarte und Einheit «Stabilität für Richtungswechsel»" width="220">
    <img src="docs/screenshots/ardor-xi-17/Profil.jpg" alt="Profil: Spielerkarte mit OVR-Simulation und Karte «Dein Erwachen»" width="220">
  </p>

- **Bezug zur Evaluation:** Nein. Rückmeldung der Projektleitung zur Vorschau; noch keine Usability-Ergebnisse für
  diesen Stand.

#### 4.1.19 ARDOR XI · Paket 18 · Ganzkörper-Illustration (21.12.2026)

- **Beschreibung & Nutzen:** Die acht frei wählbaren Looks erscheinen in Profil › Ganzkörper und in der Enthüllung des
  Erwachens als Anime-Ganzkörperillustration. Ziel ist eine Charakterfigur, die stärker motiviert als die schlichte
  Vektorfigur. Die tatsächlich angelegte Ausstattung (Rangtrikot, Aura) bleibt im Kasten «Angelegte Ausstattung» mit
  Text sichtbar und führt zur Kabine.
- **Abgrenzung zum Mindestumfang:** Reine Gestaltung im optionalen Bereich ARDOR XI; Workflows A–C sind unverändert.
  Kabine, gesperrte Stufen, kleiner Wochenkopf und PNG-Export behalten die dynamische Vektorfigur. Torhüter sehen
  weiterhin die Vektorfigur, weil ihr Basistrikot schwarz ist.
- **Umsetzung:** Seit Paket 24 ersetzt, siehe 4.1.24. `AnimeGanz.svelte` schnitt die Kachel aus dem Bildbogen
  [`kader.webp`](scripts/figuren-quellen/kader.webp) und fiel bei einem Ladefehler auf `CharakterFigur` zurück;
  eingebunden in [`profil/+page.svelte`](src/routes/profil/+page.svelte) und
  [`erwachen/+page.svelte`](src/routes/erwachen/+page.svelte). Keine neue Abhängigkeit, keine neue Bilderzeugung.
- **Nachweise:** [Designentscheide 18 mit beschrifteten Screenshots aller acht Figuren, Ausfall, 320 px und Desktop](docs/designentscheide-18.md) ·
  [Prüfbericht](docs/testbericht-ardor-xi-18.md) · Tests [`paket18.spec.js`](tests/e2e/paket18.spec.js).

  ![Profil › Ganzkörper mit Illustration, Hinweis «Basistrikot» und Kasten «Angelegte Ausstattung»](docs/screenshots/ardor-xi-18/02-profil-ganzkoerper.webp)

- **Bezug zur Evaluation:** Nein. Wunsch der Projektleitung nach eigenem Durchklicken; noch mit niemandem getestet.
  Im Folgetest soll geprüft werden, ob Spieler Illustration und tatsächliche Ausrüstung unterscheiden.

#### 4.1.20 ARDOR XI · Paket 21 · Eigene Demo, Einführung und Feinschliff (22.12.2026)

- **Beschreibung & Nutzen:** Jede Testperson startet eine **eigene, getrennte Demo** ohne Konto und verändert keine
  fremden Einträge. Wer neu startet, wird in sechs überspringbaren Schritten durch Position, Training, Ziel, Erwachen,
  Figur und Spielerkarte geführt. Verteidiger können «Innen», «Aussen» oder «Flexibel» angeben. Nach dem Quiz zeigt die
  App die Gutschrift und den neuen Punktestand. Trikots erscheinen auf der eigenen Figur. Der Trainerbereich hat genau
  eine Navigation und zeigt das nächste Spiel, die aktuelle Woche und freie Helferplätze.
- **Abgrenzung zum Mindestumfang:** Workflows A–C, Punkteregeln, XP und Rangstufen sind unverändert. Eigene Demos gibt es
  nur in Test- und Vorschau-Datenbanken, nie in der Live-App. Teamfunktionen bleiben gemeinsam und sind in der Demo nur
  zum Ansehen. Die Abwehrrolle ändert keine Trainingsregeln.
- **Umsetzung:** Demo-Logik in [`demo.js`](src/lib/server/demo.js) mit Zufallsschlüssel im httpOnly-Cookie, Prüfsumme in
  der Datenbank, Ablauf nach 7 Tagen und Seite [`/demo`](src/routes/demo/+page.server.js); Einführung in
  [`einfuehrung.js`](src/lib/einfuehrung.js) und [`/einfuehrung`](src/routes/einfuehrung/+page.server.js); Rolle in
  [`planung.js`](src/lib/planung.js) und [`aufstellung.js`](src/lib/aufstellung.js); Gutschrift in
  [`kabine.js`](src/lib/kabine.js); [`TrainerNavigation.svelte`](src/lib/components/TrainerNavigation.svelte). Keine neue
  Abhängigkeit.
- **Nachweise:** [Designentscheide 21](docs/designentscheide-21.md) · [Prüfbericht mit Vorher-Nachher-Bildern](docs/testbericht-ardor-xi-21.md) ·
  [Anleitung Trainerzugang](docs/anleitung-trainerzugang.md) · Tests [`demo.spec.js`](tests/e2e/demo.spec.js),
  [`demo.test.js`](src/lib/server/demo.test.js), [`paket21.test.js`](src/lib/paket21.test.js).

  ![Einstieg mit eigener Demo: «Neu starten» oder ein Beispielprofil wählen](docs/screenshots/ardor-xi-21/nachher-einstieg-handy.webp)

  ![Quiz: Gutschrift mit altem und neuem Stand der Saisonpunkte](docs/screenshots/ardor-xi-21/nachher-quiz-fertig-handy.webp)

- **Bezug zur Evaluation:** Nein. Grundlage sind Eigenbeobachtungen der Projektleitung beim Durchklicken und eine
  technische Erkenntnis, keine Ergebnisse mit externen Testpersonen. Im Folgetest vom 23./24.12.2026 starteten F1–F5 mit dieser
  Version. Zwei Personen war anfangs trotzdem unklar, wofür die App ist und wo man beginnt (F-B1, Kap. 3.5).
  Als Folge zeigt «Heute» seit dem 27.12.2026 beim Beispielprofil ein kurzes Willkommen mit dem ersten Schritt und einem Link zu «Wo finde ich was?».
  Nach «Verstanden» erscheint es nicht mehr (`willkommenOffen` in [`einfuehrung.js`](src/lib/einfuehrung.js), Test in [`demo.spec.js`](tests/e2e/demo.spec.js)).

  ![Heute beim Beispielprofil: kurzes Willkommen mit «Verstanden», darunter die nächste Einheit](docs/screenshots/ardor-xi-26/03-willkommen.webp)

#### 4.1.21 ARDOR XI · Paket 22 · Startseite, kürzerer Typentest und Übung in Bildern (22.12.2026)

- **Beschreibung & Nutzen:** Die erste Seite zeigt gross die gewählte Anime-Figur und genau zwei Wege: «Eigene Demo
  starten» oder «Beispielprofil wählen». Beim Zurückkommen steht «Demo fortsetzen» zuerst. Der Spielertypen-Test lässt
  sich mit 9 oder 12 Fragen machen, zeigt den Fortschritt und lässt sich unterbrechen. «Hüftheben» ist in drei Bildern
  mit Text erklärt. «Wo finde ich was?» zeigt auf Wunsch alle Bereiche, und die zwei Wochenzahlen sind klar benannt.
- **Abgrenzung zum Mindestumfang:** Workflows A–C, Punkte, XP, Ränge und der Aufbau von «Heute» sind unverändert.
  Bestehende Spielertypen und laufende Tests bleiben gültig. Keine neue Abhängigkeit.
- **Umsetzung:** [`Startbild.svelte`](src/lib/components/Startbild.svelte) mit drei Bildebenen und CSS-Bewegung (endet
  nach höchstens 5 Sekunden, abschaltbar); Fragensatz `FRAGEN_KURZ` in [`charaktere.js`](src/lib/charaktere.js) und
  Wechsel in [`erwachen.js`](src/lib/erwachen.js); SVG-Zeichnungen in
  [`Hueftheben.svelte`](src/lib/components/Hueftheben.svelte); Seite [`/hilfe`](src/routes/hilfe/+page.svelte).
- **Nachweise:** [Designentscheide 22](docs/designentscheide-22.md) · [Prüfbericht mit Vorher-Nachher-Bildern](docs/testbericht-ardor-xi-22.md) ·
  Tests [`paket22.spec.js`](tests/e2e/paket22.spec.js), [`erwachen.spec.js`](tests/e2e/erwachen.spec.js),
  [`charaktere.test.js`](src/lib/charaktere.test.js).

  ![Startseite vorher, nachher und mit bestehender Demo](docs/screenshots/ardor-xi-22/01-startseite-vorher-nachher.webp)

  ![Typentest vorher mit zwölf Fragen, nachher mit Auswahl 9 oder 12 und Fortschritt](docs/screenshots/ardor-xi-22/04-erwachen-vorher-nachher.webp)

  ![Startbild: Varianten A bis D, D ist gewählt](docs/screenshots/ardor-xi-22/08-varianten-a-bis-d.webp)

- **Bezug zur Evaluation:** Ja. Auslöser sind fünf schriftliche Rückmeldungen (Kap. 3.5). T7 wünschte mehr Anime-Stil
  auf der ersten Seite; daraus entstanden die Varianten A–D und die Wahl von D. Die motivierende Wirkung ist beabsichtigt,
  aber noch nicht gezielt mit Personen geprüft (Grenze dieser Arbeit).

#### 4.1.22 ARDOR XI · Paket 23 · Trainerbereich, Spielwelt und Übungen (22.12.2026)

- **Beschreibung & Nutzen:** Der Trainer sieht auf einer Seite, was ansteht: nächstes Training und Spiel, Aufgebot,
  offene Antworten, freie Helferplätze, Aufstellung und unbestätigte Berichte. Alles Weitere liegt in fünf kurzen
  Bereichen. Spielminuten rechnet die App aus Startelf, Wechseln, Platzverweisen und Spielende. Für Ämtli kann er Spieler
  direkt anfragen. Spieler tippen in «Deine Woche» einen Tag an, reisen über eine Karte mit zwölf Etappen und sehen zu
  jeder Übung Aufbau, typische Fehler, eine leichtere und eine schwerere Variante. Illustrationen mit dem gewählten
  Trikot ersetzen die geometrischen Figuren.
- **Abgrenzung zum Mindestumfang:** Workflows A–C, Punkteregeln, XP, Ränge und Trainerfreigaben sind unverändert. Neu ist
  nur die Anzeige verdienter Saisonpunkte. Keine neue Abhängigkeit.
- **Umsetzung:** gemeinsame Minutenrechnung [`spielminuten.js`](src/lib/spielminuten.js) für Live-Modus und Bericht, mit
  Prüfung auf dem Server; Anfragen in [`/trainer/einsaetze`](src/routes/trainer/einsaetze/+page.svelte); Steuerzentrale
  `steuerzentrale()` in [`trainerbereich.js`](src/lib/trainerbereich.js); Tagesansicht in
  [`Wochenstreifen.svelte`](src/lib/components/Wochenstreifen.svelte); Karte in
  [`/training/saisonreise`](src/routes/training/saisonreise/+page.svelte); Übungsdetails in
  [`uebungsdetails.js`](src/lib/uebungsdetails.js); Trikots und PNG in [`kitBild.js`](src/lib/kitBild.js).
- **Nachweise:** [Designentscheide 23 mit Feedbacktabelle und Trikot-Iterationen](docs/designentscheide-23.md) ·
  [Prüfbericht 23](docs/testbericht-ardor-xi-23.md) · Tests
  [`paket23-spiel-aemtli.spec.js`](tests/e2e/paket23-spiel-aemtli.spec.js),
  [`paket23-bereiche.spec.js`](tests/e2e/paket23-bereiche.spec.js),
  [`spielminuten.test.js`](src/lib/spielminuten.test.js).

  ![Trainerbereich: Übersicht mit Coach, nächstem Spiel und Aufgaben](docs/screenshots/ardor-xi-23/11-trainer.webp)

  ![Saisonreise: Karte mit zwölf Etappen](docs/screenshots/ardor-xi-23/04-saisonreise.webp)

  ![Acht Trikots von E bis SSS](docs/screenshots/ardor-xi-23/08b-trikots-alle.webp)

- **Bezug zur Evaluation:** Teilweise. Auslöser sind TR2 (Übungen visuell erklären), T8 (Interesse an der
  Trainerplanung) und die eigene Durchsicht der Projektleitung. Der Folgetest lief zwar auf
  diesem Stand, prüfte aber keine Trainer-Aufgaben. _Nachtrag 29.12.2026:_ Der Nachtest mit einem Trainer (TR-N1) prüfte Planung und Aufstellung, nicht die Übungsbilder.

#### 4.1.23 Redesign «Laser-Cyan»: sichtbare Meldungen und gleichwertige Aktionen (25.12.2026)

- **Beschreibung & Nutzen:** Nach jeder Aktion steht die Meldung ganz oben und bleibt beim Scrollen sichtbar. «Andere
  Aktivität» ist gleich gross und gleich gefärbt wie «Erledigt». In der Übersicht steht die echte Aktivität als Titel, zum
  Beispiel «Privates Turnier, 35 Min.». Jeder Status hat Icon und Text.
- **Abgrenzung zum Mindestumfang:** Workflows A–C, Punkte, XP, Ränge und Freigaben sind unverändert. Keine neue Abhängigkeit.
- **Umsetzung:** vier Pakete auf eigenen, aufeinander aufbauenden Branches, zusammen in PR #59.
  - Meldungen ([#53](https://github.com/abi262/fcwb-app/issues/53)): Eigenschaft `oben` in [`Meldung.svelte`](src/lib/components/Meldung.svelte), vor dem Seitenkopf.
    «Rückgängig» funktioniert auch ohne JavaScript.
  - Aktionen ([#54](https://github.com/abi262/fcwb-app/issues/54)): drei gleich breite Knöpfe auf der [Einheit](src/routes/einheiten/[id]/+page.svelte).
  - Farben ([#55](https://github.com/abi262/fcwb-app/issues/55)): Farbrollen in [`app.css`](src/app.css), dunkle Schrift auf Cyan. Illustrationen behalten ihre Farben.
  - Titel ([#56](https://github.com/abi262/fcwb-app/issues/56)): [`EinheitKarte.svelte`](src/lib/components/EinheitKarte.svelte) und
    [`StatusBadge.svelte`](src/lib/components/StatusBadge.svelte).
- **Nachweise:** Messung vorher, bei 360 × 740 bis 1682 px ausserhalb des Bildschirms, dazu die Kontrasttabelle im
  [Entwurf](docs/entwurf/README.md). Tests [`meldungen.spec.js`](tests/e2e/meldungen.spec.js),
  [`ersatz.spec.js`](tests/e2e/ersatz.spec.js) und [`design.spec.js`](tests/e2e/design.spec.js). Links vorher, rechts nachher:

  ![Direkt nach «Andere Aktivität»: vorher ohne sichtbare Meldung, nachher Meldung oben](docs/screenshots/redesign/01-meldung-vorher-nachher.webp)

  ![Einheit: vorher «Andere Aktivität» als dritte Zeile, nachher drei gleich grosse Aktionen](docs/screenshots/redesign/02-aktionen-vorher-nachher.webp)

  ![Einheiten der Woche: vorher Titel der geplanten Einheit, nachher die echte Aktivität](docs/screenshots/redesign/03-titel-vorher-nachher.webp)

- **Bezug zur Evaluation:** Ja. Auslöser sind das Experten-Review E1 (#4, #8, #11, #20) sowie T2 und S8. Den Eintrag über
  «Andere Aktivität» erfüllten im Nachtest 3 von 3 Spielern (A3, nachträglich bestätigt). Meldungen und Titel sind nicht mit Personen geprüft.

#### 4.1.24 ARDOR XI · Paket 24 · Vollständige Figur und Qualitätskontrolle (26.12.2026)

- **Beschreibung & Nutzen:** Die Figur ist überall vollständig: Haare, Hals, Trikot am Körper, Hose und Schuhe. Vorher waren die
  Haare oben gerade abgeschnitten, und das Trikot lag wie aufgeklebt auf der Figur. Dazu gehen Eingaben auf langsamen Handys nicht
  mehr verloren, die Saisonreise springt nicht mehr nach oben, und die App bleibt mit 200 % Text bedienbar.
- **Abgrenzung zum Mindestumfang:** Qualität und Gestaltung der Erweiterung ARDOR XI. Workflows, Punkte, Ränge und Freischaltungen
  sind unverändert. Keine neue Abhängigkeit.
- **Umsetzung:**
  - Figuren: [`figuren-bauen.js`](scripts/figuren-bauen.js) baut aus den vorhandenen Zeichnungen und Trikots 80 fertige
    Kombinationen (8 Figuren, 10 Trikots) in `static/ardor24/`. [`CharakterFigur.svelte`](src/lib/components/CharakterFigur.svelte) und
    [`kitBild.js`](src/lib/kitBild.js) zeigen sie in Profil, Kabine, Erwachen und PNG-Export gleich.
  - Frühe Eingaben: [`frueheEingaben.js`](src/lib/frueheEingaben.js), eingebunden im [Layout](src/routes/+layout.svelte).
  - Barrierefreiheit: grössere Berührflächen, keine zerrissenen Wörter, einspaltige Auswahl bei grosser Schrift.
- **Nachweise:** [Visuelles Review mit Vorher und Nachher](docs/designentscheide-24.md), [Prüfbericht 24](docs/testbericht-ardor-xi-24.md),
  Tests [`paket18.spec.js`](tests/e2e/paket18.spec.js), [`fruehe-eingabe.spec.js`](tests/e2e/fruehe-eingabe.spec.js),
  [`saisonreise.spec.js`](tests/e2e/saisonreise.spec.js) und [`design.spec.js`](tests/e2e/design.spec.js). Links vorher, rechts nachher:

  ![Profil Ganzkörper: vorher mit abgeschnittenen Haaren, nachher vollständige Figur](docs/screenshots/ardor-xi-24/01-ganzkoerper-vorher-nachher.webp)

- **Bezug zur Evaluation:** Nein. Der abgeschnittene Kopf ist eine Rückmeldung der Projektleitung beim eigenen Durchsehen, kein Ergebnis
  eines Nutzertests. Die übrigen Punkte stammen aus einem KI-Review. Mit Spielern ist nichts davon geprüft.

#### 4.1.25 ARDOR XI · Paket 25 · Freiwillige Rangliste der Woche (26.12.2026)

- **Beschreibung & Nutzen:** Unter Team › Rangliste sehen Spieler, wer diese Woche am meisten Einheiten aus dem eigenen Wochenplan geschafft
  hat. Das soll zum Dranbleiben motivieren, ohne jemanden blosszustellen: Zuoberst stehen das Teamziel und die gemeinsame Zahl. Mitmachen ist
  freiwillig und am Anfang aus. Andere sehen nur die Plätze 1 bis 3.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Seite, die Workflows A bis C sind unverändert. XP, Saisonpunkte und Trikots hängen nicht davon ab.
  Die Spielstatistik aus Spielberichten bleibt getrennt. Keine neue Abhängigkeit.
- **Umsetzung:**
  - Regeln als reine Funktionen in [`rangliste.js`](src/lib/rangliste.js): «erledigt» und «ersetzt» zählen je 1, selbst eingetragenes
    Zusatztraining nicht. Gleich viele Einheiten ergeben den gleichen Platz (1, 1, 3). Jeden Montag beginnt die Liste neu.
  - Seite mit Erklärung, Mitmachen, Aufhören und «Rückgängig» in [`+page.svelte`](src/routes/team/rangliste/+page.svelte). Der
    [Server](src/routes/team/rangliste/+page.server.js) sendet nur die Plätze 1 bis 3, den eigenen Eintrag und die gemeinsame Zahl. Pausen und Gründe sendet er nie.
  - Datenbank: [`getRanglisteTeilnehmer`](src/lib/db.js) liest nur Spieler, die mitmachen.
  - **Grenze:** Ohne Login kann jede Person jeden Beispielspieler wählen und auch dessen Teilnahme ändern. Die Einstellung beweist also nicht, wer
    zugestimmt hat. Darum nur Beispieldaten. Echte Namen erst, wenn sich jede Person persönlich anmelden kann (mein Entscheid, 27.12.2026).
  - **Bekannte Grenze:** Gezählt wird die Anzahl geschaffter Einheiten, nicht der Anteil. Wer weniger Einheiten im Plan hat, kann weniger sammeln. Pläne
    mit unterschiedlichem Umfang sind darum nur eingeschränkt vergleichbar. Ich behalte die Anzahl, weil sie leicht zu verstehen ist (Entscheid 27.12.2026).
  - **Aufgeräumt (Paket 26):** Die vier erfundenen Beispielranglisten zu Saisonpunkten, Entwicklung, OVR und Konstanz sind aus dem Reiter Statistik entfernt.
- **Nachweise:** [Entscheidweg und Regeln](docs/designentscheide-25.md), [Prüfbericht 25](docs/testbericht-ardor-xi-25.md), Regeln
  in [`rangliste.js`, Z. 22–55](src/lib/rangliste.js#L22-L55), Tests [`rangliste.test.js`](src/lib/rangliste.test.js) und [`rangliste.spec.js`](tests/e2e/rangliste.spec.js). Links Standard (aus), rechts nach dem
  Mitmachen, mit erfundenen Spielern:

  ![Rangliste der Woche: links Standard ohne Teilnahme, rechts nach dem Mitmachen mit Gleichstand auf Platz 1 und eigenem Platz 4, der nur für die Person selbst sichtbar ist](docs/screenshots/ardor-xi-25/01-rangliste-aus-an.webp)

- **Bezug zur Evaluation:** Ja. Ursprünglich hatte ich Ranglisten ausgeschlossen (Kap. 4.1.1). Im Kano des Folgetests war sie das einzige klare
  Begeisterungsmerkmal (3 von 5, keine Rückweisung, [Abschnitt 12.4](docs/usability-test.md#124-kano)). Darauf habe ich den Entscheid am 24.12.2026
  geändert. Das alte Bedenken bestimmt die Regeln: freiwillig, kein letzter Platz, Pause unsichtbar. Fünf Personen sind nur eine Tendenz, und
  gefragt wurde nach einer Idee, nicht nach dieser Umsetzung. Im
  [Nachtest](docs/usability/nachtest.md#erkenntnisse) fanden alle drei Spieler die gebaute Liste gut. N2 und N3 motiviert sie. N1 fühlt sich beim
  Gedanken an eine Woche ohne Training «nicht so gut». Darum bleibt sie freiwillig und am Anfang aus (mein Entscheid, 29.12.2026). N3 wusste nicht ganz,
  was angezeigt wird. Seit dem 29.12.2026 stehen der eigene Status über den Plätzen und auf der Seite, was andere sehen und was nie erscheint (4.1.26). **Offen:** Im
  [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse) verstand Z1 die Sichtbarkeit erst mit einer Erklärung (Z-B2).

#### 4.1.26 ARDOR XI · Paket 28 · Einfachere Oberfläche und Orientierung (29.12.2026)

- **Beschreibung & Nutzen:** Wer die App öffnet, sieht schneller, wo es losgeht und welche Funktion wofür da ist. Das Wichtigste steht zuoberst,
  Zusätzliches öffnet sich auf Wunsch. Figuren, Farben und Logos bleiben. **Mein Produktentscheid im Wortlaut:** «Die App bietet mittlerweile viele
  sinnvolle Funktionen. Gleichzeitig ist für neue Nutzer teilweise unklar, wo sie anfangen sollen und welche Funktion welchem Zweck dient. Deshalb
  möchte ich die Benutzeroberfläche vereinfachen, die wichtigsten Aktionen hervorheben und die Orientierung verbessern. Die bestehende visuelle
  Identität und die motivierenden Anime-Elemente sollen erhalten bleiben.»
- **Abgrenzung zum Mindestumfang:** Keine neue Funktion, keine neue Abhängigkeit. Workflows A bis C, Berechnungen, Rechte und Datenbank sind unverändert.
- **Umsetzung:**
  - **Start:** Zweck in einem Satz, unter jedem Knopf steht, was danach passiert ([`wer-bist-du`](src/routes/wer-bist-du/+page.svelte)).
  - **Heute:** Dauer, Ort und Material in einer Zeile. «Andere Aktivität» bleibt gleichwertig, weil Testpersonen diesen Weg früher nicht fanden ([`NaechsteAufgabe.svelte`](src/lib/components/NaechsteAufgabe.svelte)).
  - **Training:** die eigene Woche zuerst, die Saisonreise als «Weg des Teams» darunter, Generator und Challenges eingeklappt ([`training`](src/routes/training/+page.svelte)).
  - **Team und Rangliste:** Termine zuerst, eigener Status schon in der Übersicht, «Das sehen andere» und «Das zeigt die Liste nie» ([`team`](src/routes/team/+page.svelte), [`rangliste`](src/routes/team/rangliste/+page.svelte)).
  - **Profil und Hilfe:** XP, Saisonpunkte, Rang und OVR an einem Ort erklärt ([`ZahlenErklaert.svelte`](src/lib/components/ZahlenErklaert.svelte)).
  - **Trainer:** eine Hauptaktion in der Planung, Verlauf je Spieler und freiwillige Felder eingeklappt, das Formular nennt den Spieler ([`trainer`](src/routes/trainer/+page.svelte), [`EinheitFormular.svelte`](src/lib/components/EinheitFormular.svelte)).
- **Nachweise:** [Designentscheide 28](docs/designentscheide-28.md) mit Quelle, Bedürfnis, Umsetzung, Bildern und Grenzen je Verbesserung ·
  [Prüfbericht 28](docs/testbericht-ardor-xi-28.md) · Tests [`paket28.spec.js`](tests/e2e/paket28.spec.js). Links vorher, rechts nachher:

  ![Seite Training: vorher Saisonreise zuoberst und offener Generator, nachher die eigene Woche zuoberst und der Generator eingeklappt](docs/screenshots/ardor-xi-28/03-training.webp)

- **Bezug zur Evaluation:** Ja. Im [Nachtest](docs/usability/nachtest.md#erkenntnisse) wusste N3 nicht ganz, was angezeigt wird und «was für was ist». Das
  passt zu F1, F5, T3 und T7. Im [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse) nannte Z1 die App übersichtlich und verständlich, brauchte bei der Sichtbarkeit in der Rangliste aber eine Erklärung (Z-B2). Das ist ein Einzelfall, **nicht belegt** ist die Wirkung.

#### 4.1.27 ARDOR XI · Paket 29 · Final Design und klare Hauptaktionen (29.12.2026)

- **Beschreibung & Nutzen:** Ein neuer Spieler soll in wenigen Sekunden sehen, wofür die App da ist und was er als Nächstes tun kann. Ich habe jeden Bildschirm
  von Paket 28 mit ChatGPT durchgesehen und die Gestaltung selbst entschieden: eine Hauptaktion pro Bildschirm, kurze Texte, Zusätzliches auf Wunsch.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang (Workflows A bis C) ist unverändert. Neu sind Gestaltung und Reihenfolge. Berechnungen, Rechte, Datenbank und Abhängigkeiten sind gleich geblieben.
- **Umsetzung:**
  - **Heute:** «Training starten» als Hauptaktion und die nächste Belohnung mit Bild ([`NaechsteAufgabe.svelte`](src/lib/components/NaechsteAufgabe.svelte), [`NaechsteBelohnung.svelte`](src/lib/components/NaechsteBelohnung.svelte)).
  - **Training und Team:** Formulare erscheinen erst nach der Auswahl, Uhrzeit und Grund nur, wenn sie nötig sind ([`training`](src/routes/training/+page.svelte), [`RueckmeldeFormular.svelte`](src/lib/components/RueckmeldeFormular.svelte)).
  - **Erwachen:** nur noch ein sichtbarer Spielertyp. Der zweite färbt die Aura, bei Gleichstand nach einer festen, getesteten Regel ([`charaktere.js`](src/lib/charaktere.js)). Gespeicherte Figuren bleiben erhalten.
  - **Trainer:** vier Schnellzugriffe, Spieltag nach vor, während und nach dem Spiel, Spielfeld mit Figuren, Spielbericht in sechs Abschnitten ([`Spielfeld.svelte`](src/lib/components/Spielfeld.svelte), [`SpielberichtFormular.svelte`](src/lib/components/SpielberichtFormular.svelte)).
- **Nachweise:** [13 Verbesserungen mit Vorher-Nachher-Bildern](docs/designentscheide-29.md), [Prüfbericht 29](docs/testbericht-ardor-xi-29.md), Tests in [`paket29.spec.js`](tests/e2e/paket29.spec.js).

  ![Seite Heute: vorher zwei gleich starke Knöpfe, nachher Training starten als Hauptaktion](docs/screenshots/ardor-xi-29/02-heute.webp)

- **Bezug zur Evaluation:** Ja. N3 wusste im [Nachtest](docs/usability/nachtest.md#erkenntnisse) nicht ganz, «was für was ist», F1 und F5 war der Einstieg unklar. **Nicht belegt** ist,
  dass die neue Fassung hilft. Bewusstes Risiko: T2 und E1 fanden «Andere Aktivität» früher nicht. Im [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse) nannte Z1 die
  App übersichtlich, erledigte eine Einheit selbstständig und trug eine andere Aktivität ein (C4). Ob er dabei zögerte, ist nicht festgehalten. Das ist ein Einzelfall.

#### 4.1.28 ARDOR XI · Paket 30 · Verständlichere Rückmeldungen und Absicherung (30.12.2026)

- **Beschreibung & Nutzen:** Drei Befunde aus Runde 2 waren noch offen: Zwei Auswahlen klangen gleich, das Speichern des Trainingsprofils wurde nicht bestätigt, und «Nachholen · Montag» war missverständlich. Alle drei sind behoben.
  Dazu kommen technische Mängel, die eine Schlussprüfung mit KI-Agenten fand und die hier nachgemessen sind.
- **Abgrenzung zum Mindestumfang:** Keine neue Funktion und kein Redesign. Der Mindestumfang verlangt keine Absicherung gegen gleichzeitige Zugriffe oder einen Ausfall der Datenbank.
- **Umsetzung:**
  - **R2-3:** «Fussball / Match» und «Privates Turnier» tragen je ein Beispiel ([`ErsatzFormular.svelte`](src/lib/components/ErsatzFormular.svelte)). Gespeicherte Werte bleiben gleich.
  - **R2-6:** Nach dem Speichern steht auf «Heute» einmal «Trainingsprofil gespeichert.» ([`profil`](src/routes/profil/+page.server.js)).
  - **R2-10:** «Nachholen · war am Montag geplant» ([`status.js`](src/lib/status.js)).
  - **Eingaben und Tastatur:** Eine falsche Minutenzahl im Training führt direkt zum Feld, der Live-Modus behält nach einem Fehler alle Eingaben, und der Fokus bleibt beim Timer und in der Wochenleiste erhalten
    ([`training`](src/routes/einheiten/[id]/training/+page.svelte), [`live`](src/routes/trainer/live/+page.svelte)).
  - **Zugriff:** Eine Einheit mit zugeordnetem Spieler öffnet sich nur für diesen, auch wenn jemand ihre Adresse kennt ([`spieler.js`](src/lib/server/spieler.js)). **Grenze:** Von Hand erfasste Einheiten des Trainers erscheinen beim ersten Beispielspieler, sind in der Datenbank aber keinem Spieler zugeordnet und davon ausgenommen. Das ersetzt kein Login.
  - **Datenbank:** Ein eindeutiger Index verhindert doppelte Plan-Einheiten, und die App verbindet sich nach einem Ausfall wieder von selbst ([`db.js`](src/lib/db.js)).
  - **Nachtrag aus Paket 31C:** Manipulierte Eingaben wie `toString` werden abgelehnt. Vorher liess sich damit die Team-Seite für alle lahmlegen. Fällt die Datenbank aus, melden Einheit und Trainerformular «Die Daten konnten gerade nicht geladen werden» statt fälschlich «Diese Einheit gibt es nicht (mehr)» ([`spieler.js`](src/lib/server/spieler.js), [`manipulierte-eingaben.spec.js`](tests/e2e/manipulierte-eingaben.spec.js)). Gefunden hat beides ein Review-Agent, nachgestellt ist es lokal ([Nachtrag im Prüfbericht](docs/testbericht-paket-30.md#6-nachtrag-paket-31c-30122026)).
- **Nachweise:** [Prüfbericht 30 mit Vorher-Nachher-Messungen](docs/testbericht-paket-30.md), Tests in [`paket30.spec.js`](tests/e2e/paket30.spec.js).

  ![Links die Auswahl der Aktivität mit Beispielen, in der Mitte die Bestätigung nach dem Speichern des Profils, rechts die Zeile Nachholen](docs/screenshots/paket-30/drei-befunde.webp)

- **Bezug zur Evaluation:** Ja. R2-3, R2-6 und R2-10 stammen von T1 aus [Runde 2](docs/usability-test.md#104-durchführung-runde-2). **Nicht belegt** ist, ob die Texte jetzt verstanden werden. Im
  [Abschlusstest](docs/usability/abschlusstest-30.md#ergebnisse) trug Z1 eine andere Aktivität ein (C4) und stellte den Ort um (C6). Ob er die beiden Auswahlen unterschied und die Bestätigung bemerkte, ist nicht festgehalten. Die Zusatzfrage CZ zu R2-10 war nur für Donnerstag und Freitag vorgesehen.

### 4.2 Weitere Erweiterungen

#### 4.2.1 Automatisierte Unit-Tests (Vitest)

- **Beschreibung & Nutzen:** 537 automatische Tests (Stand 31.12.2026; ursprünglich 25, seit der Erweiterung 4.1.1 auch XP, Level, Serie und Abzeichen, seit 4.1.2 Filter, Phasen und Wochen der Trainingspläne) prüfen die Logik, die man von Hand schlecht testen kann: die Berechnung von «Heute» in der Schweizer Zeitzone (auch um Mitternacht UTC und in der Sommerzeit), die Wahl der nächsten offenen Einheit, die Formularvalidierung mit Grenzwerten und die Rückmeldungen. So fallen Fehler wie der frühere «Heute»-Bug vor dem Deployment auf.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt keine automatisierten Tests; geprüft wird dort die funktionierende App. Vitest kam in der Vorlesung SW11 mit einem kurzen Beispiel vor. Darüber hinaus gehen die Grenzfälle der Zeitzone, die Tests der Punkte- und Ranglistenregeln und die Tests der eigenen Prüfskripte.
- **Umsetzung:** Vitest als devDependency, eigene [`vitest.config.js`](vitest.config.js), Tests in [`src/lib/status.test.js`](src/lib/status.test.js), [`src/lib/validation.test.js`](src/lib/validation.test.js) , [`src/lib/meldungen.test.js`](src/lib/meldungen.test.js), [`src/lib/belohnung.test.js`](src/lib/belohnung.test.js) und [`src/lib/planung.test.js`](src/lib/planung.test.js); Befehl `npm run test`. Geschrieben vom KI-Agenten, ausgeführt und committet von mir (siehe Kap. 6).
- **Nachweise:** Endstand 31.12.2026 (lokal): 52 Testdateien, **537 Tests bestanden** ([Nachtrag 9](docs/testbericht-paket-30.md#9-nachtrag-befunde-der-ki-expertenprüfung-31122026)). Am 30.12.2026 waren es 530, neu waren [`wochenwechsel.test.js`](src/lib/wochenwechsel.test.js) (Wochenwechsel, Jahreswechsel, keine doppelten Punkte) und [`kalender.test.js`](src/lib/kalender.test.js) (Termine nach echtem Datum), siehe [Nachtrag 8](docs/testbericht-paket-30.md#8-nachtrag-termine-und-wochenwechsel-30122026).

  <details>
  <summary>Frühere Testläufe seit dem 06.12.2026</summary>

  Testlauf vom 06.12.2026 auf meinem PC: «Test Files 3 passed, Tests 25 passed» (Bild unten); nach der Erweiterung 4.1.1 am selben Tag: «Test Files 4 passed, Tests 55 passed»; nach 4.1.2: 5 Testdateien, 78 Tests bestanden. Stand Paket 08.5 (20.12.2026, lokal durch Claude Code): 17 Testdateien,
  207 Tests bestanden ([Testbericht](docs/testbericht-paket-08-5.md#3-testläufe)). Stand ARDOR XI auf `c41e89c`
  (23.12.2026, lokal durch Claude Code): 45 Testdateien, 464 Tests bestanden
  ([Prüfbericht 23](docs/testbericht-ardor-xi-23.md#1-testläufe)). Stand Paket 24 (26.12.2026, lokal durch Claude Code): 46 Testdateien, 469 Tests bestanden ([Prüfbericht 24](docs/testbericht-ardor-xi-24.md)). Stand Paket 25 (26.12.2026, lokal durch Claude Code): 48 Testdateien, 480 Tests bestanden ([Prüfbericht 25](docs/testbericht-ardor-xi-25.md)). Stand Paket 26 (27.12.2026): 47 Testdateien, 477 Tests bestanden; die drei Tests der entfernten Beispielranglisten fielen mit ihnen weg. Die Tests laufen zusätzlich bei jedem Push automatisch in GitHub Actions (Kap. 4.2.2). Stand Paket 29 (29.12.2026, lokal): 47 Testdateien, 481 Tests bestanden ([Prüfbericht 29](docs/testbericht-ardor-xi-29.md)). Stand Paket 30 (30.12.2026): 49 Testdateien, 487 Tests bestanden ([Prüfbericht 30](docs/testbericht-paket-30.md)). Stand Paket 31C (30.12.2026): 50 Testdateien, 492 Tests bestanden ([Nachtrag im Prüfbericht](docs/testbericht-paket-30.md#6-nachtrag-paket-31c-30122026)).

  </details>

  ![Testlauf vom 06.12.2026: 3 Testdateien, 25 Tests bestanden](docs/artefakte/testlauf.png)

- **Bezug zur Evaluation:** Nein, vor der Evaluation umgesetzt. Indirekt: Die getestete Wochentag-Logik bestimmt, welche Einheit die Testpersonen in SW14 als «Heute» bzw. «Nächste» sehen.

#### 4.2.2 End-to-End-Tests und Continuous Integration

- **Beschreibung & Nutzen:** Playwright-Tests (anfangs 33, davon 12 für die Erweiterung 4.1.1 und 7 für 4.1.2; Stand 01.01.2027: 576 Läufe) klicken die Workflows wie ein Spieler bzw. Trainer durch, auf einem simulierten iPhone 13 und auf Desktop. GitHub Actions führt bei jedem Push Lint, Check, Unit- und E2E-Tests sowie den Build aus. Fehler fallen so vor dem Deployment auf, nicht erst bei den Testpersonen.
- **Abgrenzung zum Mindestumfang:** Nicht verlangt; ergänzt die manuellen Tests. Playwright und GitHub Actions wurden in SW11 erwähnt. Eigene Ergänzungen sind die getrennte Test-Datenbank mit Sperre gegen die Live-Daten, zwei Browserprofile, die automatische Prüfung der Barrierefreiheit und der CI-Ablauf mit eigenem MongoDB-Container.
- **Umsetzung:** Ablauf in [`ci.yml`](.github/workflows/ci.yml), Projekte und feste Testumgebung in [`playwright.config.js`](playwright.config.js), Reset vor jedem Test in [`fixtures.js`](tests/e2e/fixtures.js), Beispiel Workflow A in [`erledigt.spec.js`](tests/e2e/erledigt.spec.js); Übersicht in Kap. 3.4.3. Eigene Test-Datenbank mit Reset vor jedem Test, axe-core für automatische Barrierefreiheitsprüfung, Deploy Previews mit eigener Datenbank.
- **Nachweise:** Endstand 01.01.2027 (lokal, vier Teile gleichzeitig): 576 Läufe, **556 bestanden, 17 übersprungen, 3 fehlgeschlagen**, nach Klärung einzeln wiederholt alle bestanden ([Nachtrag 10](docs/testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027)). Davor am 31.12.2026: 564 Läufe, **547 bestanden, 17 übersprungen, 0 fehlgeschlagen** ([Nachtrag 9](docs/testbericht-paket-30.md#9-nachtrag-befunde-der-ki-expertenprüfung-31122026)). Auch die CI hat diesen Stand (`62e1764`) bestanden ([Lauf vom 31.12.2026](https://github.com/abi262/fcwb-app/actions/runs/52961593106)). Auf `e907386` (nur Dokumentation) bestand [ein Lauf](https://github.com/abi262/fcwb-app/actions/runs/53002245186) sofort. Der [zweite](https://github.com/abi262/fcwb-app/actions/runs/53002255452) brach zuerst am Zeitlimit von 45 Minuten ab, weil die Installation der Testbrowser dort 33 Minuten dauerte. Neu gestartet hat er am 01.01.2027 ebenfalls bestanden (Installation 31 Sekunden). Am 30.12.2026 (lokal, vier Teile gleichzeitig): 556 Läufe, 536 bestanden, 17 übersprungen, 3 fehlgeschlagen (Zeitlimit von 30 s auf dem iPhone-Profil unter Last), die betroffene Testdatei danach allein wiederholt: 11 von 11 bestanden ([Nachtrag 8](docs/testbericht-paket-30.md#8-nachtrag-termine-und-wochenwechsel-30122026)). Davor am selben Tag: 550 Läufe, 529 bestanden, 17 übersprungen, 4 fehlgeschlagen (zweimal Testaufbau, zweimal Zeitlimit unter Last), einzeln wiederholt alle bestanden ([Nachtrag Audit](docs/testbericht-paket-30.md#7-nachtrag-audit-30122026)). Davor, `0432188` (Paket 31C, lokal, je Browser ein Teil): 546 Läufe, **529 bestanden, 17 übersprungen, 0 fehlgeschlagen** ([Nachtrag im Prüfbericht](docs/testbericht-paket-30.md#6-nachtrag-paket-31c-30122026)). Zuvor am selben Tag, `40458fb` (lokal, vier Teile gleichzeitig): 542 Läufe, **525 bestanden, 17 übersprungen, 0 fehlgeschlagen** ([Prüfbericht 30](docs/testbericht-paket-30.md)). Die CI auf `a880f5d` hat ebenfalls bestanden, ein Test in einem der zwei Läufe erst im zweiten Anlauf. Der erste Lauf fand sieben Fehlschläge, sechs davon durch Änderungen aus diesem Paket. Stand 29.12.2026, `691e601` (lokal, eigene MongoDB, drei Teile gleichzeitig): 516 Läufe, 515 bestanden, 1 übersprungen (Tastaturtest in WebKit), 0 fehlgeschlagen. 16 reine Bildläufe nicht gestartet. **CI:** Der Lauf auf `327cc43` schlug fehl, weil eine Zeile der Startseite bei 320 px mit der Schrift der CI 4 px zu breit war. Nach `379d2fd` stimmte die Breite, auf `52f3639` brach dieselbe Zeile aber um und schob den Trainer-Link aus dem Bild (2 von 530 Läufen fehlgeschlagen). Behoben in `691e601`, der Test prüft jetzt zusätzlich mit einer breiten Schrift. Auf `c65e903` sind **beide Läufe bestanden**: [Push](https://github.com/abi262/fcwb-app/actions/runs/52612683775) mit 515 bestanden und 17 übersprungen, [Pull Request](https://github.com/abi262/fcwb-app/actions/runs/52612693553) mit 514 bestanden, 17 übersprungen und 1 Test erst im zweiten Anlauf (Zeitüberschreitung beim Laden einer Seite). CI-Läufe: [GitHub Actions](https://github.com/abi262/fcwb-app/actions).

  <details>
  <summary>Frühere Testläufe seit dem 04.12.2026</summary>

  Lokaler Lauf vom 04.12.2026: 28 von 28 E2E-Tests bestanden (14 × iPhone, 14 × Desktop), 25 Unit-Tests bestanden. Nach der Erweiterung 4.1.1 (06.12.2026): 52 von 52 E2E-Läufen (26 × iPhone, 26 × Desktop) und 55 Unit-Tests bestanden. Nach der Erweiterung 4.1.2 (06.12.2026): 66 von 66 E2E-Läufen und 78 Unit-Tests bestanden. Stand Paket 08.5 (20.12.2026, lokal gegen eine eigene MongoDB auf
  `127.0.0.1`): 173 bestanden, 11 übersprungen (Screenshot-Skripte, Tastaturtest in WebKit), 0 fehlgeschlagen; ein
  vorheriger Lauf hatte einen Timeout ohne App-Fehler ([Testbericht](docs/testbericht-paket-08-5.md#3-testläufe)).
  Stand ARDOR XI auf `c41e89c` (23.12.2026, lokal gegen eine eigene MongoDB): 412 Läufe, 394 bestanden,
  17 übersprungen, 1 fehlgeschlagen (Seitenwechsel in WebKit abgebrochen; die Datei danach 25 von 25 bestanden;
  [Prüfbericht 23](docs/testbericht-ardor-xi-23.md#1-testläufe)). Stand Paket 24 (26.12.2026, lokal gegen eine eigene MongoDB): 456 Läufe, 439 bestanden, 17 übersprungen, 0 fehlgeschlagen ([Prüfbericht 24](docs/testbericht-ardor-xi-24.md)). Stand Paket 25 (26.12.2026, ebenso): 476 Läufe, 459 bestanden, 17 übersprungen, 0 fehlgeschlagen ([Prüfbericht 25](docs/testbericht-ardor-xi-25.md)). CI-Läufe: [GitHub Actions](https://github.com/abi262/fcwb-app/actions).

  </details>

  ![GitHub Actions: Lauf zu PR 59 mit Status Success und einer Dauer von rund 27 Minuten](docs/screenshots/ardor-xi-26/02-ci-lauf-pr59.png)

  _[CI-Lauf vom 27.12.2026](https://github.com/abi262/fcwb-app/actions/runs/52116055074) auf `e073cc1`: Lint, Check, Unit-Tests, Build und E2E erfolgreich, 458 bestanden, 17 übersprungen und 1 Test erst im zweiten Anlauf (Zeitüberschreitung in WebKit). Bei PR #52 brach ein früherer Lauf am Zeitlimit von 30 Minuten ab, der andere war erfolgreich._

  **Gefundene Fehler (Nutzen belegt):** zu geringer Kontrast im Header (4.2:1); auf dem iPhone gingen Eingaben verloren, wenn man tippte, bevor die Seite ganz geladen war. Mit langsamer Verbindung trifft das auch Menschen. Seit Paket 24 stellt die App solche Eingaben wieder her (4.1.24).

- **Bezug zur Evaluation:** Nein, vor der Evaluation umgesetzt. Vor dem Usability-Test sicherstellen, dass alle Workflows funktionieren; Befunde aus der Evaluation können als neue E2E-Tests abgesichert werden.

#### 4.2.3 Zusätzliche Methoden: User Stories (MoSCoW) und Kano-Modell

- **Beschreibung & Nutzen:** Zwei Methoden aus dem Requirements Engineering ergänzen die Design-Thinking-Methoden aus dem Unterricht:
  1. **User Stories mit Akzeptanzkriterien und MoSCoW** ([docs/user-stories.md](docs/user-stories.md)): 32 Stories für Spieler, Trainer und Spielerrat (US1–US16 vom 08.12.2026, US17–US32 später zu ARDOR XI ergänzt) im Format «Als … möchte ich …, damit …», je mit prüfbaren Akzeptanzkriterien, einer Priorität (Must = Mindestumfang, Should = Erweiterungen 4.1.1/4.1.2, Could, Won't) und dem E2E-Test, der sie prüft. So wird sichtbar, welche Anforderung automatisch abgesichert ist und wo eine Lücke besteht.
  2. **Kano-Fragebogen** ([docs/usability-test.md, Abschnitt 6.2](docs/usability-test.md)): Im Usability-Test beantworten die Spieler zu neun Funktionen je eine funktionale und eine dysfunktionale Frage (Level-System, Pläne nach Position, Feedback an Trainer, Ersatz-Aktivität sowie die damals noch nicht umgesetzten Taktik-Tipps pro Position und Wochenrückblick; nach Runde 1 kamen drei weitere Ideen dazu: Rangliste, Bonus-Training selbst auswählen und Reiter unten). Die Auswertung ordnet jede Funktion als Basis-, Leistungs- oder Begeisterungsmerkmal bzw. als indifferent ein. **Die Erweiterung nach dem Test wähle ich nach diesem Ergebnis** statt nach meinem Gefühl.
- **Abgrenzung zum Mindestumfang:** Keine Änderung an der App. User Stories mit Akzeptanzkriterien kommen im Unterricht vor (SW9 und SW11). Zusätzlich sind die Priorisierung mit MoSCoW, die Zuordnung jeder Story zu einem Test und vor allem die Kano-Befragung. MoSCoW und Kano kommen in den lokal vorliegenden Unterlagen des Moduls nicht vor (mit KI durchsucht, 30.12.2026). Die User Stories wurden **nachträglich** am 08.12.2026 aus der bestehenden Dokumentation (Kap. 1–2, Personas, Übung 9/10, Kap. 4.1) abgeleitet; neue Anforderungen sind nicht dazuerfunden. Der Kano-Fragebogen verlängert den Usability-Test um ca. 6 Minuten.
- **Umsetzung:**
  - User Stories: Übersichtstabelle mit MoSCoW und Testverweis, danach jede Story mit Kriterien im Schema Gegeben/Wenn/Dann; Won't-Liste mit Begründung (u. a. Login, Ranglisten, Strafen).
  - Kano: Fragebogen mit fünf Antworten (freuen, voraussetzen, egal, in Kauf nehmen, stören), Auswertungsmatrix nach Berger et al. (1993), Ergebnistabelle pro Funktion in Abschnitt 7.3 der Testvorlage.
  - Technische Vorprüfung vor dem Nachtest: Browserprüfung durch Claude Code mit simulierten Rollen. Sie ersetzt keine Testpersonen und zählt in keiner Kennzahl ([Methode und Grenzen](docs/usability/ki-browserpruefung-preview59.md)).
- **Nachweise:**
  - [docs/user-stories.md](docs/user-stories.md): Von den ersten 16 Stories waren am 08.12.2026 14 umgesetzt, 11 davon mit E2E-Test. Seit 4.1.8 gibt es auch den Wochenrückblick (US16). US17–US32 sind mit Seite und Test aufgeführt. Damals ohne automatischen Test: US2 (Inhalt der Detailseite), US13 (Teamziel), US14 (nächste Einheit ohne Scrollen sichtbar).
  - Kano-Ergebnis ([Tabelle 7.3](docs/usability-test.md#73-kano-ergebnis), Stand 24.12.2026): Nur T1 (Runde 2) ist
    vollständig, **n = 1**, also nur ein Hinweis. Begeisterung (A): Level-System, Feedback, Taktik-Tipps,
    Wochenrückblick, Rangliste, Bonus-Training selbst auswählen. Basis (M): Pläne nach Position, andere Aktivität.
    Indifferent (I): Reiter unten. T2 beantwortete nur die funktionalen Fragen, ohne Gegenfragen gibt es keine Kategorie.
  - Kano im Folgetest ARDOR XI ([Abschnitt 12.4](docs/usability-test.md#124-kano)), **n = 5**: Begeisterung (A):
    Rangliste. Leistung (O): Level-System, Pläne nach Position, andere Aktivität, Reiter unten. Indifferent (I):
    Feedback. Unentschieden: Taktik-Tipps (O/I), Wochenrückblick (A/O), Bonus-Training (A/I). Eine Person gab bei allen
    Funktionen dasselbe Antwortpaar; ohne sie wären drei der O-Ergebnisse unentschieden. Nur eine Tendenz.
  - _Begründung zum Screenshot:_ Beide Methoden ergeben Dokumente und keine Ansicht der App. Belege sind darum die verlinkten Tabellen, die [Antworten als CSV](docs/usability/rohdaten/folgetest-ardor-xi-antworten.csv) und das Ergebnis in der App ([Rangliste, 4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026)).
- **Bezug zur Evaluation:** Ja. Die User Stories entstanden vor der Evaluation, der Kano-Fragebogen war Teil davon und führte zur letzten Erweiterung. Die Must-Stories US1–US4 entsprechen den Szenarien S1–S6 des Usability-Tests, US5/US12 den Trainer-Szenarien S7/S12.

  **Weg zur Rangliste, drei getrennte Schritte:**

  | Schritt                                                  | Was                                                                                              | Beleg                                                                                                                                 |
  | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
  | 1. Frühere Ablehnung (bis 24.12.2026)                    | Keine Ranglisten, weil Vergleiche Druck machen und dem Wunsch nach Fairness widersprechen können | Kap. 2, 3.3 und 4.1.1                                                                                                                 |
  | 2. Kano-Tendenz (Folgetest, n = 5)                       | Rangliste als einziges klares Begeisterungsmerkmal, 3 von 5. Eine Tendenz, kein Beweis           | [Abschnitt 12.4](docs/usability-test.md#124-kano)                                                                                     |
  | 3. Mein Entscheid und die Umsetzung (24. und 26.12.2026) | Rangliste, aber freiwillig, am Anfang aus und ohne letzten Platz                                 | [Kap. 4.1.25](#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026), [Designentscheide 25](docs/designentscheide-25.md) |

  Ob die Rangliste langfristig motiviert, ist nicht geprüft.

#### 4.2.4 Projektorganisation mit Issues, Pull Requests und CI

- **Beschreibung & Nutzen:** Ich arbeite allein, aber wie in einem kleinen Team: Jedes Arbeitspaket hat einen Auftrag, Änderungen entstehen auf einem Branch, ein Pull Request sammelt sie, und die CI prüft sie vor dem Merge. So konnte ich mit KI-Agenten schnell arbeiten, ohne die laufende App zu gefährden, und die meisten Änderungen bis zu einem Issue oder Paketauftrag zurückverfolgen.
- **Abgrenzung zum Mindestumfang:** Verlangt sind ein Repository und die Dokumentation. Der Weg vom Issue zum Commit war Thema in SW11, für Branches und Pull Requests verweist die Vorlesung auf ein späteres Modul. Zusätzlich sind Branches, Pull Requests mit Vorschau, automatische Prüfungen, nummerierte Pakete, Prüfberichte und ein Verzeichnis offener Entscheide.
- **Umsetzung:**

  | Baustein             | So habe ich es gemacht                                                                                                        | Beleg                                                                                              |
  | -------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
  | Issues               | Seit 04.12.2026 pro Arbeitspaket oder Befund eines, zum Beispiel R1-1 als [#26](https://github.com/abi262/fcwb-app/issues/26) | 41 Issues, 35 geschlossen (01.01.2027)                                                             |
  | Commits              | Schema `feat:`, `fix:`, `test:`, `docs:`, seit dem 04.12. mit Issue-Nummer, falls vorhanden                                   | 168 von 345 Commits nennen ein Issue (Stand `62e1764`)                                             |
  | Pull Requests        | Feature-Branch, Vorschau von Netlify, Merge nur durch mich                                                                    | 17 gemergt bis #59, danach #62. 3 alte offen (01.01.2027)                                          |
  | Automatische Prüfung | Lint, Check, Unit-Tests, Build und E2E bei jedem Push                                                                         | [ci.yml](.github/workflows/ci.yml), [Läufe](https://github.com/abi262/fcwb-app/actions)            |
  | Versionen für Tests  | Tags für die getesteten Stände                                                                                                | `usability-v1`, `usability-v2`, `usability-v2.1`                                                   |
  | Pakete 06 bis 32     | Auftrag, Umsetzung, Prüfbericht, Entscheide                                                                                   | [Designentscheide 29](docs/designentscheide-29.md), [Prüfbericht 30](docs/testbericht-paket-30.md) |
  | Offene Entscheide    | Der Agent legt Fragen vor, ich entscheide                                                                                     | [Offene Fragen](docs/offene-fragen.md)                                                             |

  **Was nicht ideal lief:** Für die Pakete 07 bis 23 und ab 28 gibt es keine Issues, 142 Commits tragen «issue pending» (Stand `62e1764`). Ich lege sie für die alten Pakete nicht nachträglich an. Zu welchem Auftrag diese Commits gehören, zeigt eine [nachträgliche Zuordnung](docs/issues/zuordnung-commits.md), erstellt am 30.12.2026 von Claude Code aus Historie, Prüfberichten und Logbuch. Labels und Meilensteine habe ich kaum benutzt. PR #59 ist mit mehreren Paketen zu gross geworden. Der [Bereinigungsplan](docs/issues/bereinigungsplan.md) zeigt, wie ich offene Issues und PRs abschliesse.

- **Nachweise:**

  ![Geschlossene Issues auf GitHub, darunter die Befunde R1-1 bis R1-3 aus Runde 1](docs/screenshots/organisation/01-issues.webp)

  _Öffentliche Issue-Liste am 29.12.2026: 27 geschlossen, 14 offen. Die Befunde aus Runde 1 sind einzelne Issues._

  ![Gemergte Pull Requests auf GitHub mit bestandenen Prüfungen](docs/screenshots/organisation/02-pull-requests.webp)

  _Gemergte Pull Requests, jeder mit bestandenen Prüfungen._

- **Bezug zur Evaluation:** Ja, teilweise. Befunde wurden zu Issues und danach zu Änderungen: #26 bis #28 aus Runde 1, #53 und #56 aus Runde 2 und dem Expertenreview. Die Arbeitsweise selbst wurde nicht mit Testpersonen geprüft.

#### 4.2.5 Expertenreview E1 (Expert Walkthrough)

- **Beschreibung & Nutzen:** Eine Person mit Informatik-Hintergrund spielte am 17.12.2026 alle Aufgaben S1 bis S12 durch und kommentierte jede Ansicht. Ein Usability-Test zeigt, wo jemand hängen bleibt. Der Walkthrough zeigt zusätzlich, was auf Wegen stört, die in einem kurzen Test niemand geht.
- **Abgrenzung zum Mindestumfang:** Verlangt ist die Prüfung mit Nutzenden. Expertenreviews nennt die Vorlesung SW9 als Methode, die Übungen verlangen aber keinen. Er kommt hier dazu. Er zählt in keiner Kennzahl zu Erfolg, Zeit oder SUS.
- **Umsetzung:** Version `usability-v2` in Chrome bei 500 px Breite. 34 Befunde mit Einstufung: 5 hoch, 16 mittel, 7 niedrig, 6 gut gelöst. **Grenze:** Es ist dieselbe Person wie T1, also keine unabhängige zweite Meinung.

  | Befund aus E1                                       | Folge                                                                                                           |
  | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
  | Bestätigung unter der Liste wird übersehen          | Meldung zuoberst und beim Scrollen sichtbar ([#53](https://github.com/abi262/fcwb-app/issues/53), 4.1.23)       |
  | Eintrag für eine andere Aktivität schwer auffindbar | sichtbarer Knopf (4.1.13), gleichwertige Aktionen ([#54](https://github.com/abi262/fcwb-app/issues/54), 4.1.23) |
  | Ersetzte Einheit zeigt weiter die alte Übung        | echte Aktivität als Titel ([#56](https://github.com/abi262/fcwb-app/issues/56), 4.1.23)                         |
  | Testdaten nicht zurückgesetzt                       | Knopf zum Zurücksetzen, `usability-v2.1` ([#32](https://github.com/abi262/fcwb-app/issues/32))                  |

- **Nachweise:**
  - [Anonymisierte Abschrift mit allen 34 Befunden](docs/usability/experten-review-E1.md), veröffentlicht mit Zustimmung der Person
  - [Auswertung im Testplan, Abschnitt 11](docs/usability-test.md#11-experten-review-e1-17122026) und Einordnung in der [Issue Map](docs/usability/issue-map.md)
  - _Begründung zum Screenshot:_ Die Methode ergibt ein Dokument und keine Ansicht der App. Das Original enthält Angaben zur Person und bleibt privat. Die Folgen sind in den [Bildern zu 4.1.23](#4123-redesign-laser-cyan-sichtbare-meldungen-und-gleichwertige-aktionen-25122026) zu sehen.
- **Bezug zur Evaluation:** Ja. Der Review ergänzte Runde 2 und führte zu 4.1.13 und 4.1.23. Dass die Änderungen besser verstanden werden, ist nur für das Eintragen eines Turniers mit Menschen geprüft (Folgetest, 3 von 3 gelöst, einmal mit Hinweis).

#### 4.2.6 Angepasster KI-Agenten-Workflow

- **Beschreibung & Nutzen:** Ich habe nicht einfach einen Chat benutzt, sondern den Ablauf für dieses Projekt eingerichtet: feste Regeln im Repository, Plan vor Umsetzung, getrennte Rollen und technische Sperren. Das verhindert, dass eine KI Entscheide trifft, Daten gefährdet oder ihre eigene Arbeit ungeprüft lobt.
- **Abgrenzung zum Mindestumfang:** Verlangt ist, den KI-Einsatz offenzulegen ([Kapitel 6](#6-ki-deklaration)). `AGENTS.md`, Skills und Plan-Modus waren Thema in SW11. Zusätzlich sind die technischen Sperren mit eigenen Prüfskripten, die Rollen für mehrere KI-Systeme, die gegenseitige Kontrolle und die schriftlichen Übergaben.
- **Umsetzung:**

  | Schritt               | Anpassung für dieses Projekt                                                                                       | Beleg                                                                                                                                      |
  | --------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
  | 1. Regeln             | Eine gemeinsame Anweisung für Claude, Codex und Copilot, seit dem 29.11.2026 laufend ergänzt                       | [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), [Verlauf](https://github.com/abi262/fcwb-app/commits/main/AGENTS.md)                       |
  | 2. Auftrag und Plan   | Ziel, Rahmen und Verbote pro Paket. Grössere Aufgaben beginnen im Plan-Modus und starten erst nach meiner Freigabe | [KI-Logbuch](docs/ki-einsatz.md)                                                                                                           |
  | 3. Fragen statt raten | Fehlende Entscheide sammelt der Agent mit Kontext und Vorschlag                                                    | [Offene Fragen](docs/offene-fragen.md)                                                                                                     |
  | 4. Getrennte Rollen   | Claude Code setzt um, Codex prüfte als zweites System, ChatGPT half bei Bildern, Design und Texten                 | [Codex-Review](docs/tests-paket-08-5/codex-review-08/Review.md), 4.1.17                                                                    |
  | 5. Technische Sperren | Tests nur gegen eine lokale Testdatenbank, keine privaten Bilder im Build oder Repository                          | [testdb-pruefung.js](scripts/testdb-pruefung.js), [build-schutz.js](scripts/build-schutz.js), [repo-pruefung.js](scripts/repo-pruefung.js) |
  | 6. Kontrolle          | Tests, Bildvergleich, Rückmeldungen von Menschen. Push und Merge nur nach meiner Freigabe                          | [Prüfbericht 29](docs/testbericht-ardor-xi-29.md)                                                                                          |

  **Was der Ablauf gebracht hat:** Codex fand vor Paket 16 acht Punkte in der Arbeit von Claude, alle wurden bearbeitet (4.1.17).

  **Was trotzdem schiefging:** Einmal wurde trotz Lint-Fehlern committet. Eine Tabellenzeile in diesem README war durch ein Hilfsskript des Agenten kaputt und blieb bis zur Schlusskontrolle stehen, obwohl das KI-Logbuch sie schon als behoben führte. Eine Aussage zur Sicherheit des Datenbanktreibers war nicht belegt und ist [korrigiert](docs/sicherheit-datenbanktreiber.md#korrektur-einer-früheren-aussage). Prüfungen durch dieselbe KI sind darum nicht unabhängig.

- **Nachweise:**
  - Regeln, Logbuch und Skripte wie oben verlinkt. Die Sperren sind mit Unit-Tests geprüft ([testdb-pruefung.test.js](scripts/testdb-pruefung.test.js)).
  - _Begründung zum Screenshot:_ Der Ablauf besteht aus Textdateien, Skripten und Gesprächen, nicht aus einer Ansicht der App. Das automatische Ergebnis zeigt das Bild des CI-Laufs in [4.2.2](#422-end-to-end-tests-und-continuous-integration).
- **Bezug zur Evaluation:** Nein. Der Workflow steuert die Entwicklung und wurde nicht mit Testpersonen geprüft. Befunde aus den Tests kamen als Auftrag hinein.

#### 4.2.7 KI-gestützte Expertenprüfung mit Walkthroughs und Heuristiken

- **Beschreibung & Nutzen:** Am 30.12.2026 ging Claude Code (Claude Opus 5.6) die App in sechs angenommenen Perspektiven durch: neuer, ambitionierter und gelegentlicher Spieler, erfahrener und unerfahrener Trainer, Person ohne Fussballerfahrung. So findet man Widersprüche auf Wegen, die in kurzen Tests niemand geht.
- **Abgrenzung zum Mindestumfang:** Verlangt ist die Evaluation mit mindestens zwei Testpersonen, sie steht in [3.5](#35-validate). Die zehn Heuristiken waren Thema in SW10, Expertenreviews und Walkthroughs nennt die Vorlesung als Methoden. Keine Übung verlangt, sie an der eigenen App vollständig durchzuführen. Zusätzlich sind hier die sechs getrennten Durchläufe, die festen Fragen je Schritt und eine technische Nachprüfung jedes Befunds.
- **Umsetzung:** Echte Oberfläche des lokalen Builds auf einem simulierten iPhone 13. Pro Schritt vier Walkthrough-Fragen, danach Zuordnung zu einer Heuristik und ein Schweregrad von 0 bis 4 als Vorschlag. Ergebnis: neun Befunde, einer mit Schwere 3, vier mit Schwere 2, vier mit Schwere 1.

  | Befund                                                           | Schwere | Stand 31.12.2026                                                    |
  | ---------------------------------------------------------------- | ------- | ------------------------------------------------------------------- |
  | KE-1: falscher Grund, wenn für den Trainingsort eine Übung fehlt | 3       | korrigiert: wirklicher Grund, Knopf führt zur passenden Einstellung |
  | KE-2: Tipp des Trainers passt nicht zur gezeigten Einheit        | 2       | korrigiert: Hinweis der gezeigten Einheit                           |
  | KE-4: «nichts Weiteres offen» über zwei Kacheln «Zu tun»         | 2       | korrigiert: Satz verweist auf die Steuerzentrale                    |
  | KE-5: Hilfeseite erklärt nur die Spieleransicht                  | 2       | offen, Idee: Abschnitt für Trainer                                  |

- **Nachweise:** [Methode, Perspektiven, alle neun Befunde und Stand der Korrekturen](docs/usability/ki-expertenpruefung-30.md), Tests in [`ki-expertenpruefung.spec.js`](tests/e2e/ki-expertenpruefung.spec.js)

  ![Links die Meldung zur fehlenden Übung mit falschem Grund, rechts «nichts Weiteres offen» über zwei Kacheln «Zu tun»](docs/screenshots/paket-31/ki-expertenpruefung.webp)

  _Vorher: links KE-1 auf «Heute», rechts KE-4 in der Trainer-Übersicht (30.12.2026, erfundene Beispieldaten)._

  ![Links «Für deinen Trainingsort fehlt diese Woche eine passende Übung», in der Mitte der Hinweis zur gezeigten Einheit, rechts der Verweis auf die Steuerzentrale](docs/screenshots/paket-31/ki-expertenpruefung-nachher.webp)

  _Nachher: KE-1, KE-2 und KE-4 (31.12.2026, erfundene Beispieldaten)._

- **Bezug zur Evaluation:** Ergänzend, nicht als Ersatz. Die Prüfung zählt nicht als Testrunde und liefert keine Aussage über Menschen. **Grenze:** Dieselbe KI hat an der App mitgebaut, sie ist keine unabhängige Expertin. Die drei Korrekturen sind automatisch geprüft, aber nicht mit Menschen getestet.

## 5. Projektorganisation [Optional]

> Als Erweiterung mit Nutzen, Abgrenzung und Nachweisen beschrieben in [Kapitel 4.2.4](#424-projektorganisation-mit-issues-pull-requests-und-ci). Hier stehen die Einzelheiten.

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Code in `src/` (Routen in `src/routes`, Komponenten und Datenbankzugriff in `src/lib`), Beispieldaten in `scripts/`, Dokumentation und KI-Logbuch in `docs/`, Agenten-Anweisungen in `AGENTS.md`.
- **Issue-Management:** Seit 04.12. ein [GitHub Issue](https://github.com/abi262/fcwb-app/issues) pro Arbeitspaket (#1 Qualität, #2 E2E-Tests, #3 CI/Netlify, #4 Robustheit/UX/A11y, #5 Aufräumen, #6 Doku; für die Erweiterung 4.1.1: #9 Level-System, #10 Feedback, #11 eigene Aktivität, #12 Recherche/Doku; für 4.1.2: #14 Spielerauswahl und Profil, #15 automatische Planung und Filter, #16 Doku und Usability-Test, #17 Trainer weist Plan zu und tauscht Übungen; für 4.1.3: #19 Gestaltung «Trikot»; Abschluss und Testvorbereitung: #21 Lighthouse und Gesamt-Check, #22 Usability-Test vorbereiten, #23 zusätzliche Methoden (User Stories, Kano), #24 Abgabe vorbereiten). Danach: #26–#28 Befunde aus Runde 1, #30, #33, #38 und #39 Runde 2, #32 Testdaten zurücksetzen, #40–#42 Kabine, Spielplan und Übungsvideos (Paket 06), #53–#56 Redesign, #57 Paket 24, #58 Paket 25, #60 und #61 Paket 26. **Lücke:** Für die Pakete 07 bis 23 und ab 28 habe ich keine Issues angelegt; ihre Commits tragen «issue pending» (142 von 345 Commits, Stand `62e1764`, 31.12.2026). Ich lege sie nicht nachträglich an, damit kein falscher Ablauf entsteht. Nachvollziehbar sind diese Pakete über [Issue-Entwürfe](docs/issues), Designentscheide und Prüfberichte. Gearbeitet wird auf einem Branch; ein Pull Request mit CI und Deploy Preview wird nach meiner Prüfung gemergt. Befunde aus Runde 1 sind als Issues erfasst, die späteren in der Befundtabelle in Kap. 3.5.
- **Pull Requests (Stand 01.01.2027):** 17 gemergt (#7 bis #59), als letzter kommt #62 dazu. Die Abgabeversion kam mit [#59](https://github.com/abi262/fcwb-app/pull/59) auf `main`, [#52](https://github.com/abi262/fcwb-app/pull/52) ist darin vollständig enthalten. [#62](https://github.com/abi262/fcwb-app/pull/62) enthält die Korrektur für das Netlify-Abzeichen und Dokumentation. Offen sind die älteren #37, #44 und #45, deren Commits nicht in die Abgabe einfliessen. #49 und #51 waren laut ihrer Beschreibung nur Testvorschauen und nicht zum Mergen gedacht. Gemergt habe ich sie am 20.12.2026 trotzdem, ein Grund ist nicht dokumentiert.
- **Arbeitspakete:** Seit 19.12. nummerierte Pakete (06 bis 32) mit eigenem Auftrag. Zu den grösseren Paketen ab 08.5 gibt es Prüfberichte. Entscheide stehen in den Designentscheiden, offene Punkte in den [offenen Fragen](docs/offene-fragen.md).
- **Commit-Praxis:** Sprechende Commits nach dem Schema `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`. Seit dem Review vom 30.11. committe ich selbst in VS Code, ein Commit pro Arbeitspaket (ab `900954e`). Die ersten Commits entstanden über ein Hilfsskript in grösseren Gruppen; vier davon (`1af8807`–`ae8dc52`) tragen eine unpassende Message. Die korrekte Zuordnung steht in [docs/ki-einsatz.md](docs/ki-einsatz.md); die Historie wurde bewusst nicht umgeschrieben. Seit 04.12. committet der KI-Agent kleine Schritte mit Issue-Nummer (z. B. `fix: clear messages for empty states … #4`); ich prüfe den Pull Request und merge ihn.

## 6. KI-Deklaration

Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

> **Stand 01.01.2027 (Paket 32).** Dieses Kapitel fasst zusammen; alle Schritte stehen mit Datum im
> [KI-Logbuch](docs/ki-einsatz.md). Meine persönlichen Angaben vom 27.12. und 29.12.2026 stammen von mir. ChatGPT hat mir beim
> Sammeln und Formulieren geholfen, Claude Code hat sie eingeordnet und sprachlich bearbeitet. Was damals nicht festgehalten wurde, ist so gekennzeichnet und nicht nachträglich ergänzt.

### 6.1 KI-Tools

- **Eingesetzte Tools**:
  - **Claude** (Anthropic, Modell Claude Opus 5.5) in der Claude-App mit Zugriff auf meine Projektordner, 29.–30.11. (Plan, Implementierung, Dokumentation, Tutor), dazu am 30.11. ein zweiter Claude-Chat für ein Review.
  - **Claude Code** (Desktop-App, gleiches Modell) ab 04.12.: mit Terminal auf meinem PC (Node.js, npm, Git, Playwright), Websuche, Plan-Modus und einem Browser-Fenster, in dem ich mich selbst bei GitHub angemeldet habe. Am 09.12. arbeitete eine zweite Claude-Code-Sitzung selbstständig an vorbereitenden Aufgaben (Kap. 6.2).
  - **Claude in den Übungen 8–10:** Ideen kritisch vergleichen, Texte überarbeiten, Flowchart.
  - **Codex** (OpenAI) am 20.12.2026 für eine technische Review des Stands `ab0d22b` in einer separaten Kopie
    (Paket 08.5, [Belege](docs/tests-paket-08-5/codex-review-08/Review.md)); das Modell steht nicht im Bericht. Die
    Umsetzung der Befunde machte danach Claude Code (Kap. 4.1.14, [KI-Logbuch](docs/ki-einsatz.md)).
  - **Codex und ChatGPT (OpenAI) ab 21.12.2026 (ARDOR XI):** Codex für die Review vor Paket 16, die visuelle
    Überarbeitung (Paket 17) und die Vorbereitung des Abschlusspakets 18; ChatGPT für die Bildaufträge der fiktiven
    Porträts (Paket 17) und laut Übergabe auch der acht Ganzkörperfiguren (Paket 18). Alle KI-Bilder sind mit ChatGPT
    entstanden (von mir bestätigt, 29.12.2026). Modellversion und genaues Datum der einzelnen Bilder sind nicht festgehalten.
  - **Claude Code (Paket 18, 21.12.2026):** Integration der Ganzkörperfiguren, Tests, Nachweismatrix und Abgleich der
    Dokumentation ([KI-Logbuch](docs/ki-einsatz.md)).
  - **Claude Code (Paket 19, 21.12.2026):** Endkontrolle aller Reiter, zwei kleine Gestaltungsänderungen (Profil,
    Trainer-Übersicht), Kap. 4.1.8–4.1.18 nach dem Schema der Vorlage und Befundübersicht in 3.5
    ([KI-Logbuch](docs/ki-einsatz.md)).
  - **Claude Code (Paket 22, 22.12.2026, Modell Claude Opus 5.6):** Startseite, Kurzfassung des Typentests,
    Übungszeichnungen, Orientierungsseite, Tests und Dokumentation.
  - **Claude Code (Pakete 23 und 24, Redesign, 22.–26.12.2026, Modell Claude Opus 5.6):** Trainerbereich, Redesign «Laser-Cyan», Zusammenbau
    der vollständigen Figuren aus vorhandenen Bildern (keine neue Bilderzeugung), KI-Review, Tests und Dokumentation. Genutzte Skills:
    `frontend-design` und `code-review` ([KI-Logbuch](docs/ki-einsatz.md)).
  - **ChatGPT mit integrierter OpenAI-Bildgenerierung (22.12.2026, Modellversion nicht ausgewiesen):** vier Entwürfe
    A–D für das Startbild, schrittweise im Dialog. Richtung und Auswahl (Variante D) kamen von mir. Inspiration waren
    Fussball-Anime, insbesondere Blue Lock, und die bestehende Gestaltung von ARDOR XI. Alle vier Figuren sind fiktiv,
    eine Darstellung realer Personen ist nicht beabsichtigt
    ([Eingaben](docs/ki-einsatz.md), [Vergleich und Auswahl](docs/designentscheide-22.md#startbild-vier-varianten-und-auswahl)).
  - **Claude Code (Pakete 25 und 26, 26.–27.12.2026, Modell Claude Opus 5.6):** freiwillige Rangliste, Abgabe-Audit, Korrekturen an
    der Dokumentation und Entfernen der erfundenen Beispielranglisten.
  - **ChatGPT/Codex (27.12.2026, Modell nicht ausgewiesen):** Vorprüfung für die Abgabe sowie Auswertung der vier Sprachnachrichten und zweier PDF ([Befragung](docs/usability/befragung-uebung9.md)).
  - **ChatGPT (27.12.2026, Modell nicht ausgewiesen):** sprachliche Hilfe bei meinen Antworten zu Reflexion und Eigenleistung.
  - **Claude Code (Paket 27, 27.12.2026, Claude Opus 5.6):** Qualitätskontrolle, zwei Darstellungskorrekturen im Trainerbereich mit Test, Lighthouse-Messung, Einarbeitung der Befragung.
  - **KI-gestützte Browserprüfung (28.12.2026):** Bedienung der Vorschau #59 aus fünf simulierten Rollen mit Claude Code (von mir bestätigt, 29.12.2026). Die Modellversion dieses Durchlaufs ist nicht festgehalten. Auswertung und Nachmessung mit Claude Code, Claude Opus 5.6 ([Methode](docs/usability/ki-browserpruefung-preview59.md)).
  - **Claude Code (Paket 28, 29.12.2026, Modell Claude Opus 5.6):** Nachtest ausgewertet, Oberfläche nach meinem Entscheid vereinfacht, Tests und Dokumentation.
  - **ChatGPT und Claude Code (Paket 29, 29.12.2026):** Mit ChatGPT habe ich die Bildschirme von Paket 28 durchgesehen und die Gestaltung entschieden (Modell nicht festgehalten). Claude Code (Modell Claude Opus 5.6) hat umgesetzt, getestet und dokumentiert.
  - **Claude Code (Paket 30, 30.12.2026, Modell Claude Opus 5.6):** Schlussprüfung mit fünf Review-Agenten, Behebung der offenen Befunde, Testunterlagen, Entscheidungsregister und Befundketten. Die Agenten sind KI, keine unabhängigen Personen.
  - **ChatGPT/Codex und Claude Code (Pakete 31 und 31C, 30.12.2026, Claude Opus 5.6, Modell von ChatGPT/Codex nicht festgehalten):** meine Angaben zum Abschlusstest gesammelt (ChatGPT/Codex), Dokumentation berichtigt und geprüft, nach meiner Freigabe drei kleine Fehler behoben und getestet (Claude Code). Danach ebenfalls mit Claude Code: Termine und Wochenwechsel korrigiert (30.12.), die [KI-gestützte Expertenprüfung](#427-ki-gestützte-expertenprüfung-mit-walkthroughs-und-heuristiken) und drei Korrekturen daraus (31.12.).
  - **Claude Code (Paket 32, 31.12.2026, Claude Opus 5.6):** letzte Prüfung gegen Raster und Übungen, veraltete Stellen in der Dokumentation berichtigt, Unterlagen für Veröffentlichung und Abgabe vorbereitet. An der App nichts geändert.
  - **Codex (Abgabevideo, 01.01.2027, Modell nicht festgehalten):** Aufnahmen der lokalen App, Schnitt, Abgleich von Bild und Ton, weniger Störgeräusche. **Gesprochen habe ich alles selbst**, eine KI-Stimme kommt nicht vor ([KI-Logbuch](docs/ki-einsatz.md#abgabevideo-01012027)).
  - Im Figma-Mockup wurden keine KI-Funktionen verwendet (von mir bestätigt am 27.12.2026). Weitere KI-Werkzeuge als ChatGPT bzw. Codex und
    Claude bzw. Claude Code habe ich nicht eingesetzt.
- **Zweck & Umfang**:
  - **Mindestumfang (Übung 11):** Der KI-Agent hat nach meinem freigegebenen Plan den Code der App geschrieben (Routen, Komponenten, Datenbankzugriff, Validierung, Seed-Skript, Konfiguration), ebenso Entwürfe von `AGENTS.md`, dieser README und des KI-Logbuchs. Grundlage waren meine eigenen Unterlagen (Übungen 8–10, Mockup, Code von Übung 6, Kursvorgaben).
  - **Werkzeuge und Qualität (04.12.):** ESLint, Prettier, svelte-check, Vitest- und Playwright-Tests, GitHub Actions, Netlify Deploy Previews, Lighthouse-Messungen und Screenshots.
  - **Erweiterungen:** Code, Tests und Dokumentation der Erweiterungen hat der Agent geschrieben; Ideen und Entscheide stammen von mir:

    | Erweiterung                             | Anteil der KI                                                                                               | Mein Anteil                                                                                                                                                 |
    | --------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | 4.1.1 Motivation und eigene Aktivitäten | Recherche per Websuche ([motivation-recherche.md](docs/motivation-recherche.md)), Code, Unit- und E2E-Tests | Ideen (Level-System, Feedback, Ersatz-Aktivität), Entscheid «nur positive Belohnung», Deploy Preview auf dem Handy getestet                                 |
    | 4.1.2 Trainingspläne                    | Recherche mit geprüften Links, 25 Übungen und 2 Vorlagen als JSON, Planungslogik, Code, Tests               | Idee, Entscheide (Phase 1 vor dem Test, Spielerauswahl ohne Passwort, Seed), Issues #14–#17 angelegt, Deploy Preview getestet                               |
    | 4.1.3 Gestaltung «Trikot»               | Drei Entwürfe, Empfehlung «Trikot», Umsetzung mit Design-Tokens                                             | Empfehlung übernommen (ohne die Varianten selbst zu vergleichen), Zustimmung des Vereins zum Wappen eingeholt, Deploy Preview getestet, Lighthouse gemessen |
    | 4.2.1 Unit-Tests                        | Tests geschrieben                                                                                           | Neue Abhängigkeit Vitest freigegeben, Tests auf meinem PC ausgeführt, committet (30.11.)                                                                    |
    | 4.2.2 E2E-Tests und CI                  | Tests, CI-Workflow, eigene Test-Datenbank                                                                   | Neue Abhängigkeiten freigegeben, MongoDB-Container statt Atlas in CI entschieden, bei Netlify selbst angemeldet (Deploy Previews)                           |
    | 4.2.3 User Stories und Kano             | Stories aus der bestehenden Doku abgeleitet, Kano-Fragebogen und Auswertung vorbereitet                     | Unterlagen gelesen; Bangor-Werte samt Quelle selbst geliefert                                                                                               |

  - **Testvorbereitung und Abschluss (08.–09.12.):** Testplan, Moderationsleitfaden, Einverständniserklärung, Checkliste, Abgabe-Checkliste, Gesamt-Check der Live-App, Lighthouse-Messung 3; am 09.12. Skizzen-Fotos, Link-Prüfung, Auswertungsskript und vorbereitete Fehlerbehebungen (nur lokal, siehe Logbuch).
  - Seit 04.12. committet der Agent selbst in kleinen Schritten (mit meiner Zustimmung, Regel in `AGENTS.md`); alle Commits laufen unter meinem Git-Namen. Die Dokumentation hat der Agent entworfen; ich habe sie gelesen und, wo nötig, korrigiert. Die Änderungen der Pakete 26 bis 30 habe ich gelesen und kontrolliert (von mir bestätigt, 30.12.2026). Geschrieben hat sie die KI.
- **Eigene Leistung (Abgrenzung):**
  - _In Kürze:_ Einen grossen Teil der technischen Umsetzung hat die KI übernommen, mein Anteil an von Hand geschriebenem Code ist gering. Von mir stammen das Problem und die Produktidee, die Informationsbeschaffung, Anforderungen und Prioritäten, die Figma-Mockups, die Auswahl und Überarbeitung der Designvarianten (Ausnahme «Trikot»: Empfehlung der KI ohne eigenen Vergleich übernommen), die Steuerung der KI-Arbeiten sowie die Organisation und Durchführung der Nutzertests. Den generierten Code habe ich überwiegend selbst gelesen und geprüft (meine Angabe, 31.12.2026), aber nicht vollständig, siehe [6.2](#62-vorgehen-mit-ki). Die App habe ich selbst ausprobiert, Fehler gemeldet und die Produktentscheide getroffen.
  - _Was ich technisch verstehe:_ die grundlegenden Zusammenhänge zwischen Frontend, Backend, Datenbank, Svelte-Komponenten, GitHub mit Commits und Branches, Netlify und automatisierten Tests.
  - _Übungen 8–10:_ Problemraum, Befragungen, Personas, Skizzen, Voting, Mockup und Kurztests stammen von mir. Die Sprachnachrichten hat später ChatGPT/Codex ausgewertet (27.12.2026), die Zuordnung der Personen stammt von mir.
  - _Übung 11:_ Vorgaben und Freigabe des Plans, alle Accounts und Einstellungen (GitHub, MongoDB Atlas, Netlify, Zugangsdaten), Ausführen und Testen der App, Commits und Deployment.
  - _Nach dem Review:_ eigener Test der Live-App auf Handy und Computer (Workflows A/B, Formular mit Fehleingaben, Erfassen, manipulierte URL, kleiner Bildschirm). Daraus stammen die letzten Verbesserungen (Hinweistext, Löschmeldung, Buttons auf kleinen Handys, Pflichtfeld-Stern, Platz für das Netlify-Badge) sowie vier Verbesserungsvorschläge für die Evaluation.
  - _Ab 04.12.:_ Ideen für die Erweiterungen (Nutzerfeedback von Mitspielern, eigene Überlegungen), Freigabe jedes Plans und jeder neuen Abhängigkeit, Pull Requests geprüft (Diff, CI, Deploy Preview auf dem Handy) und gemergt: #7, #8, #20 und #25 selbst gemergt; #13 und #18 laut GitHub über mein Konto `abi262` am 06.12. und 08.12. Seeden der Live-Datenbank erlaubt, Tag `usability-v1` bestimmt (vom Agenten gesetzt).
  - _Eigene Entscheide:_ Commit-Historie nicht umschreiben, sondern dokumentieren; Netlify-Badge nicht verstecken, sondern Platz schaffen; Datenbank-Passwort erneuern und Netlify-Plan anpassen, als die Gratis-Credits aufgebraucht waren; Feature-Freeze bis nach dem Usability-Test; Reflexion in Kapitel 6.3.

  - _Übersicht über das ganze Projekt (Stand 30.12.2026):_ **Eigene Idee** heisst, der Anstoss kam von mir. **Ausgewählt** heisst, die KI hat vorgeschlagen und ich habe entschieden. Der Code stammt in allen Zeilen von der KI, sofern nichts anderes steht.

    | Meine Tätigkeit oder Entscheidung                                                                                                                                                         | Beteiligung der KI                                                    | Nachweis                                                                                                                                         | Bestätigungsstatus                                    |
    | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
    | **Eigene Idee:** App für die Winterpause, fachliche Ausrichtung, Zielgruppe                                                                                                               | Strukturierung, Umsetzung                                             | [Kap. 1](#1-ausgangslage), [Kap. 3.1](#31-understand--define)                                                                                    | bestätigt 27.12.2026                                  |
    | **Eigene Idee:** Level, Feedback, andere Aktivität, Trainingspläne                                                                                                                        | Recherche, Regeln, Umsetzung                                          | [KI-Logbuch](docs/ki-einsatz.md), Issues [#14](https://github.com/abi262/fcwb-app/issues/14)–[#17](https://github.com/abi262/fcwb-app/issues/17) | bestätigt 27.12.2026                                  |
    | **Eigene Richtung und Auswahl:** Anime-Design und Identität ARDOR XI, Startbild Variante D                                                                                                | Bilder mit ChatGPT, Signet und Entwürfe mit Codex und Claude          | [Designentscheide 22](docs/designentscheide-22.md)                                                                                               | bestätigt 27.12.2026                                  |
    | **Eigenes Konzept und Auswahl:** Charaktere: Erscheinung, Ausstrahlung, Farben, Trikots und Wirkung beschrieben, Ergebnisse beurteilt, Anpassungen verlangt, endgültige Varianten gewählt | Bilder mit ChatGPT, Zusammenbau und Einbau in die App mit Claude Code | [Designentscheide 13–15](docs/designentscheide-13-15.md)                                                                                         | bestätigt 30.12.2026                                  |
    | **Entschieden:** Persönlichkeitstest                                                                                                                                                      | Texte, Auswertung, Umsetzung                                          | [Designentscheide 13–15](docs/designentscheide-13-15.md)                                                                                         | bestätigt 27.12.2026                                  |
    | **Entschieden:** Trikotdesign und Rangstufen                                                                                                                                              | Zeichnungen, Zusammenbau der Figuren                                  | [Designentscheide 23](docs/designentscheide-23.md)                                                                                               | bestätigt 27.12.2026                                  |
    | **Ausgewählt:** freiwillige Rangliste nach dem Kano                                                                                                                                       | Regeln vorgeschlagen, Umsetzung                                       | [Designentscheide 25](docs/designentscheide-25.md), [#58](https://github.com/abi262/fcwb-app/issues/58)                                          | bestätigt 27.12.2026                                  |
    | **Entschieden:** Trainings- und Regenerationskonzept                                                                                                                                      | Recherche, Übungstexte, Planlogik                                     | [Recherche](docs/trainingsplaene-recherche.md), Kap. 4.1.2                                                                                       | bestätigt 27.12.2026; Prüfung durch den Trainer offen |
    | **Eigene Erfahrung als Co-Trainer:** Trainerfunktionen                                                                                                                                    | Prototyp, Umsetzung                                                   | [Designentscheide 16](docs/designentscheide-16.md)                                                                                               | bestätigt 27.12.2026                                  |
    | **Entschieden:** Navigation und Wochenübersicht                                                                                                                                           | Varianten, Umsetzung                                                  | Kap. 3.3, 4.1.12                                                                                                                                 | bestätigt 27.12.2026                                  |
    | **Entschieden:** Änderungen aus Nutzerfeedback                                                                                                                                            | Auswertung vorbereitet, Umsetzung                                     | Kap. 3.5, 4.1.4, 4.1.13                                                                                                                          | bestätigt 27.12.2026                                  |
    | **Entschieden:** Finales Design pro Bildschirm, eine Hauptaktion, ein sichtbarer Spielertyp                                                                                               | mit ChatGPT gesichtet, von Claude Code umgesetzt und geprüft          | [Designentscheide 29](docs/designentscheide-29.md)                                                                                               | bestätigt 29.12.2026                                  |
    | **Selbst gemacht:** Nutzertests organisiert und durchgeführt                                                                                                                              | Testbogen und Auswertung vorbereitet                                  | [Kap. 3.5](#35-validate)                                                                                                                         | bestätigt 29.12.2026                                  |
    | **Selbst gemacht:** Funktionskontrollen auf Windows-Computer und iPhone, Beurteilung der Entwürfe                                                                                         | keine                                                                 | [KI-Logbuch, Schlusskontrolle](docs/ki-einsatz.md#schlusskontrolle-durch-mich-paket-24-und-25)                                                   | bestätigt 27.12.2026                                  |

  - _Commits richtig lesen:_ Alle Commits laufen unter meinem Namen, auch wenn die KI den Code geschrieben hat. Von 285 Commits (Stand `e073cc1`, 27.12.2026) nennen 52 im Commit-Text Claude als Mitautor, 9 nur mein Konto `abi262`, 224 niemanden. Ein Commit ohne Vermerk ist **kein** Beleg, dass ich den Code selbst programmiert habe.

### 6.2 Vorgehen mit KI

- **Arbeitsablauf & Aufgabenverteilung:**
  - _29.–30.11. (ohne Terminal):_ Plan-first: Der Agent las zuerst alle Unterlagen und schlug Routen, Komponenten, Datenmodell und Arbeitspakete vor; umgesetzt wurde erst nach meiner Freigabe. Der Agent hatte Schreibzugriff auf den Projektordner, aber kein Terminal auf meinem PC. Installieren, Starten, Testen, Committen und Deployen habe ich selbst gemacht; Fehlermeldungen habe ich an den Agenten zurückgegeben. Am 30.11. habe ich den Stand zusätzlich von einem zweiten Claude-Chat reviewen lassen (Befunde in 10 Arbeitspaketen); der Agent hat pro Paket die Änderung und eine Commit-Message vorgeschlagen, ich habe jedes Paket selbst committet.
  - _Ab 04.12. (Claude Code mit Terminal):_ Jede grössere Aufgabe beginnt im **Plan-Modus**: Der Agent liest `AGENTS.md`, README und Logbuch, legt mir offene Entscheide vor und setzt erst nach meiner Freigabe um. Vorgesehen ist pro Arbeitspaket ein **GitHub-Issue**; das habe ich nicht durchgehend eingehalten (Lücke in [Kap. 5](#5-projektorganisation-optional)). Gearbeitet wird auf einem Feature-Branch, nie direkt auf `main`. Der Agent führt vor jedem Commit Lint, Check und Tests aus, committet kleine Schritte mit Issue-Nummer und öffnet den **Pull Request**. Ich prüfe CI und Deploy Preview und merge (**Review**).
  - _Handlungsspielraum des Agenten:_ Er darf Code und Doku ändern, Befehle im Terminal ausführen und committen. Nicht erlaubt (Regeln in `AGENTS.md`): Secrets ins Repo, neue Abhängigkeiten ohne Rückfrage, Logins und Passwörter (GitHub, Netlify, Atlas), Mergen. Pushen ist wegen der Netlify-Credits selten und nur nach Absprache.
  - _Eingegriffen habe ich_ bei Entscheiden, die der Agent mir vorlegte (z. B. Seeden der Live-Datenbank, Varianten, Abhängigkeiten), bei Logins (Netlify, GitHub im Browser-Fenster), beim Netzwerk (Handy-Hotspot, weil das WLAN den Datenbank-Port blockiert) und bei Formulierungen im Logbuch, die nicht stimmten (z. B. «Trikot» selbst gewählt → Empfehlung übernommen).
  - _09.12. (selbstständige Sitzung):_ Während ich nicht verfügbar war, arbeitete der Agent nach einer festen Auftragsliste: nur lokale Commits auf Branches, nichts auf `main`, kein Push, keine Live-Datenbank. Fragen an mich sammelte er in [docs/offene-fragen.md](docs/offene-fragen.md), statt selbst zu entscheiden.
- **Prompt-Vorgehen & Kontext:** Ausführlicher Auftrag mit App-Idee, Mindestumfang, Regeln (keine Secrets, keine Dependencies ohne Rückfrage, Logins mache ich selbst) und Verweisen auf die Kursunterlagen als Kontext (Übung 6 als Code-Stil, Netlify-Tutorial, Mockup aus Übung 10). Ab 04.12. pro Aufgabe ein Auftrag mit Ziel, Rahmen (Feature-Freeze, keine Pushes, keine Live-Datenbank) und den Dateien, die der Agent zuerst lesen soll. Für einen Wechsel in einen neuen Chat liess ich den Agenten einen Übergabe-Prompt mit dem aktuellen Stand schreiben.
- **Konfiguration & Werkzeuge:** [AGENTS.md](AGENTS.md) mit Projektinfo, Stack, Befehlen, Konventionen und Regeln (seit 04.12. auch Branch-, Commit- und Push-Regeln); [CLAUDE.md](CLAUDE.md) verweist darauf, damit Claude, Copilot und Codex dieselben Anweisungen nutzen. Werkzeuge des Agenten: Terminal (portables Git und Node.js), Websuche, Browser-Fenster (Playwright-Chromium für Lighthouse und Screenshots). Issues legte der Agent anfangs auf meinen Wunsch im Browser-Fenster an, in dem ich angemeldet war. Die GitHub-CLI ist inzwischen angemeldet; Pushes und Pull Requests macht der Agent nur nach meiner Freigabe. Die CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) prüft jeden Push unabhängig vom Agenten.
- **Prüfung & Überarbeitung:**
  - _Durch mich:_ Am 30.11. die Live-App auf Handy und Computer selbst getestet (Startseite, Formular, Bearbeiten, Fehlerseite, manipulierte URL, kleiner Bildschirm), Workflow A und B durchgespielt, das Formular mit leeren und falschen Eingaben geprüft und eine Testeinheit erfasst. Die gefundenen Probleme (u. a. vortäuschbare Löschmeldung, verdeckte Buttons) hat der Agent danach behoben. Ab 04.12.: Diff in den Pull Requests gelesen (#7, #8), CI-Ergebnis angeschaut, Deploy Previews von #13, #18 und #20 auf dem Handy getestet, Lighthouse selbst gemessen, Testunterlagen gelesen. Den generierten Code habe ich überwiegend gelesen, vor allem wichtige Komponenten und Funktionen, und mich bei Problemen damit befasst. Geprüft habe ich vor allem die laufende App. **Eine vollständige Code-Review durch mich gab es nicht.** Die damalige Version mit Paket 24 und 25 habe ich auf Windows-Computer und eigenem iPhone durchgeklickt ([Schlusskontrolle](docs/ki-einsatz.md#schlusskontrolle-durch-mich-paket-24-und-25)). Die Abgabeversion habe ich selbst mit VoiceOver bedient ([Protokoll](docs/usability/screenreader-test.md#ergebnis)).
  - _Zusammenspiel:_ eigene Nutzung, Vergleich von Screenshots, Rückmeldungen echter Nutzer, automatisierte Tests und die gegenseitige Kontrolle verschiedener KI-Systeme.
  - _Nutzungslimits:_ Die Limits der KI-Werkzeuge waren eine Herausforderung. Darum wurden klare Arbeitspakete, Sicherungen und schriftliche Übergaben zwischen den Systemen wichtig.
  - _Automatisch:_ Lint, svelte-check, Unit- und E2E-Tests (iPhone und Desktop, mit axe) lokal und in der CI; am Anfang 25 Unit-Tests, heute 537 (Stand 31.12.2026). Sie fanden Fehler, die beim Durchklicken nicht auffielen (Kontrast im Header, verlorene Eingaben auf dem iPhone).
  - _Quellen und Urheberrecht:_ Links der Recherchen einzeln geprüft (dabei eine falsche PubMed-Nummer gefunden und ersetzt); Übungen in eigenen Worten mit «Basierend auf …»; keine Zahlen aus nicht geprüften Quellen (Bangor-Werte habe ich selbst geliefert); Wappen nur mit Zustimmung des Vereins. Details im [KI-Logbuch](docs/ki-einsatz.md).

### 6.3 Reflexion

**Was ich aus ARDOR XI mitnehme**

Als Spieler des FCWB kenne ich den guten Vorsatz, in der Winterpause individuell zu trainieren. Im Alltag fehlte mir oft eine einfache Antwort auf die Frage «Was kann ich heute konkret machen?» Mit ARDOR XI wollte ich diese Frage für meine Mitspieler beantworten und unserem Trainer die Planung erleichtern.

**Wann ich meine Meinung geändert habe**

Die Gestaltung der Anime-Figuren und Trikots hat mir besonders viel Freude gemacht. Weil mich sichtbare Fortschritte selbst motivieren, wollte ich herausfinden, wie meine Mitspieler darauf reagieren. Bei der Rangliste habe ich gelernt, dass derselbe Anreiz ganz unterschiedlich wirken kann. Zunächst hatte ich sie ausgeschlossen. Nach der Kano-Auswertung nahm ich sie als freiwillige Funktion auf. Im Nachtest wollte ein Spieler nach einer schwachen Woche umso mehr trainieren. Ein anderer sagte, dass er sich in dieser Situation nicht gut fühlen würde. Deshalb ist mir wichtig, dass jeder selbst über die Teilnahme entscheidet und dadurch keine Belohnungen verliert.

Ein weiterer Spieler fand die Rangliste motivierend, verstand aber nicht genau, welche Daten angezeigt werden. Obwohl laut meiner nachträglichen Bestätigung alle 21 Aufgaben gelöst wurden, blieben also Fragen offen. Deshalb wollte ich den Teilnahmehinweis vor den Platzierungen zeigen und die Zählweise direkt dort erklären. Im Abschlusstest fragte ein Spieler, der die App nicht kannte, trotzdem nach. Erst mit meiner Erklärung verstand er, was andere von ihm sehen. Die Frage ist also noch nicht gelöst.

**Was ich selbst gemacht habe und wo mir KI geholfen hat**

Ich habe die Idee entwickelt, die Spieler und Trainer befragt, das erste klickbare Mockup selbst in Figma gestaltet und die Tests organisiert. Mit ChatGPT und Claude habe ich Lösungsvarianten erarbeitet. Den grössten Teil des Codes habe ich mit KI erstellen lassen. Selbst programmiert habe ich wenig. Ich habe regelmässig Code gelesen, Änderungen ausprobiert und die Ergebnisse mit meinen Vorstellungen und den Rückmeldungen verglichen. Als mir in der Ganzkörperansicht der abgeschnittene Kopf auffiel, konnte ich den Fehler anhand eines Screenshots zeigen und eine Korrektur anfordern.

Eine besonders unangenehme Grenze dieser Arbeitsweise erlebte ich beim Betrieb der App. Claude und ich hatten den Verbrauch bei Netlify unterschätzt. Kurz vor einer Abgabe zeigte die Webseite einen Fehler, und die verfügbaren Credits reichten nicht mehr aus. Ich musste kurzfristig ein kostenpflichtiges Abo abschliessen, um das Passwort aktualisieren zu können ([Logbuch vom 30.11.2026](docs/ki-einsatz.md#30112026--passwort-netlify-credits-und-abo)). Künftig würde ich vor einer Änderung der Zugangsdaten prüfen, ob ich die aktualisierte Version direkt bereitstellen kann. Für mein nächstes Projekt plane ich den Ressourcenverbrauch von Anfang an mit ein.

Neben der Funktion gehören auch Betriebskosten, Ressourcenverbrauch, externe Abhängigkeiten und Verfügbarkeit zur Softwareentwicklung. Auch wenn eine KI mitentwickelt, bleibt die Verantwortung dafür bei mir.

**Was mir andere Module gebracht haben**

Besonders wertvoll war für mich, dass die Zusammenhänge zwischen den Modulen durch das Projekt greifbar wurden.

| Modul                    | Im Projekt angewendet                                   | Beispiel                                                                                                                             |
| ------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| IT-Projektmanagement     | Arbeitspakete, Prioritäten, Planung, Qualitätssicherung | nummerierte Pakete, teilweise mit Issues, und Freigabe vor jedem Push ([Kap. 5](#5-projektorganisation-optional))                    |
| Prozessmodellierung      | Abläufe der Nutzer verstehen und gestalten              | Workflows A bis C mit Korrekturweg ([Kap. 2](#2-lösungsidee))                                                                        |
| Data Management          | Informationen strukturieren und speichern               | Spieler, Einheiten und Status in MongoDB ([Kap. 3.4.2](#342-umsetzung-technik))                                                      |
| Data Analytics           | Tests und Rückmeldungen auswerten                       | SUS, Kano und Befundtabellen ([Kap. 3.5](#35-validate))                                                                              |
| Requirements Engineering | Anforderungen erheben, ableiten und prüfen              | von der Befragung zur Funktion und zurück in den Test ([Befragung](docs/usability/befragung-uebung9.md#von-der-quelle-zum-nachweis)) |
| Programmierung           | technische Zusammenhänge verstehen                      | Code lesen, Fehler eingrenzen, Vorschläge der KI beurteilen                                                                          |

**Verantwortung und Datenschutz**

Besonders wichtig sind mir private Spielerdaten, ein geschützter Trainerbereich, die freiwillige Rangliste, ein vertraulicher Umgang mit Schwächen im Training und ein sorgfältiger Umgang mit allem, was ich erhebe.

| Thema                 | Im Studienprototyp                                                                                    | Zusätzlich nötig für den Einsatz im Verein                                             |
| --------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Spielerdaten          | nur Beispieldaten, Hinweis, keine echten Namen und Gesundheitsangaben einzugeben                      | persönliche Konten, Einwilligung, Löschung und Auskunft, klare Zuständigkeit im Verein |
| Trainerbereich        | Trainer-Code, auf dem Server geprüft                                                                  | persönliche Zugänge mit Rollen                                                         |
| Rangliste             | am Anfang aus, nur Plätze 1 bis 3, keine Gründe und Pausen                                            | Zustimmung der angemeldeten Person selbst                                              |
| Schwächen und Notizen | private Ziele und Rückblicke nicht auf Team- und Trainerseiten, Notizen zur Einheit sieht der Trainer | festgelegt, wer was wie lange sieht                                                    |
| Bilder                | Charaktere fiktiv. Mein persönlicher Charakter bleibt lokal und getrennt                              | Freigabe jeder abgebildeten Person                                                     |
| Testdaten             | anonyme Codes, Originale mit Personenbezug ausserhalb des Repositorys                                 | Aufbewahrung nur mit Zweck und Frist                                                   |

**Was sich für mich am stärksten verändert hat**

Anfangs wollte ich nur eine einfache App entwickeln, die funktioniert. Ich hätte nie erwartet, dass ich durch Interviews, Tests und Gespräche so viele eigene Ideen entwickeln und umsetzen kann. Besonders die Rückmeldungen, dass ich die App auch anderen Amateurvereinen anbieten könnte, haben mir gezeigt, wie viel wir in der Wirtschaftsinformatik lernen, um reale Probleme zu lösen und einen Mehrwert für die Gesellschaft zu schaffen.

**Was mich in den Tests überrascht hat**

Am meisten hat mich das positive Feedback überrascht. Anfangs dachte ich, dass die meisten gar keine Lust hätten, die App auszuprobieren. Besonders gefreut haben mich auch Rückmeldungen ausserhalb der Usability-Tests: Jemand aus der Vereinsleitung und Spieler der 1. Mannschaft möchten die App ihrem Team vorstellen. Ein Mitspieler, der auch Junioren trainiert, könnte sich sogar einen Einsatz im Juniorenbereich vorstellen.

Diese informellen Rückmeldungen zählen in keiner Testauswertung. Sie zeigen Interesse, eine verbindliche Einführung ist nicht vereinbart.

**Meine wichtigste Erkenntnis**

Am schwierigsten war für mich, rechtzeitig herauszufinden, was Spieler und Trainer wirklich brauchen. Eine kurze Rückmeldung kann später eine ganze Designentscheidung erklären. Darin sehe ich den Wert von Informationen für die Wirtschaftsinformatik. Ich möchte künftig schon beim ersten Entwurf kurze Tests durchführen und festhalten, was ich beobachtet habe, welche Entscheidung daraus entstand und ob sie das Problem gelöst hat. So kann ich unnötige Daten weglassen und trotzdem später nachvollziehen, warum ich etwas geändert habe.

Besonders stolz bin ich auf das Design und das Interesse aus beiden Mannschaften. Als nächsten Schritt möchte ich ARDOR XI im Trainingsalltag erproben. Erst dann kann ich einschätzen, ob die App dem Trainer tatsächlich Arbeit erspart und welche Funktionen Spieler über mehrere Wochen nutzen. Diese Erfahrung möchte ich auch auf mein persönliches Dashboard und ein späteres Start-up übertragen.

_Inhaltliche Grundlage sind meine eigenen Erfahrungen und Antworten. ChatGPT und Claude Code haben beim Strukturieren und Formulieren geholfen. Von mir bestätigt am 29.12.2026, der Schlusssatz zur Rangliste und die Abschnitte zur Veränderung und zur Überraschung am 30.12.2026. Der Vorfall mit Netlify ist nach meinen Angaben vom 30.12.2026 ergänzt. Den Absatz zu Kosten und Verantwortung hat die KI vorgeschlagen, ich habe ihn am 30.12.2026 bestätigt._

<details>
<summary><b>Reflexion zum Mindestumfang (30.11.2026, unverändert)</b></summary>

| Bereich                                      | Meine Reflexion                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mehrwert der KI**                          | Die KI hat den Code nach meinen Vorgaben geschrieben; ich habe geplant, entschieden, getestet und deployt. So konnte ich relativ schnell eine funktionsfähige Anwendung entwickeln. Besonders hilfreich war, dass ich meine Aufgaben und Unterlagen als Grundlage verwenden konnte. Dadurch konnte ich mich stärker auf die Anforderungen und die Umsetzung konzentrieren. Innerhalb von zwei Tagen lief die App mit Datenbank, Formular und Deployment auf Netlify.                                                                                                                                                                                                                                                                                                            |
| **Was gut funktioniert hat**                 | Die KI war besonders bei der Entwicklung der einzelnen Funktionen und bei der Suche nach Fehlern hilfreich. Durch die Analyse von Fehlermeldungen und Logs konnten verschiedene technische Probleme schneller gefunden werden. Beispiel: Beim Setup konnte die KI aus den Log-Dateien erkennen, dass Node.js fehlte, das WLAN den Datenbank-Port blockierte und das Passwort falsch war. Auch eine zusätzliche Überprüfung durch eine zweite KI hat mir geholfen, Fehler und Schwachstellen zu erkennen.                                                                                                                                                                                                                                                                        |
| **Was weniger gut funktioniert hat**         | Nicht alle Vorschläge der KI waren von Anfang an richtig. Teilweise wurden Anforderungen falsch interpretiert oder Annahmen getroffen, die nicht zur gewünschten Funktion passten. Beispiel: Im Plan stand die Annahme, die nächste offene Einheit heisse immer «Heute». Dadurch stand am Montag «Heute» bei einer Einheit für Mittwoch. Das fiel erst im Review auf. Einige Probleme wurden erst sichtbar, als ich die Anwendung selbst getestet habe.                                                                                                                                                                                                                                                                                                                         |
| **Grenzen der KI**                           | Obwohl die KI viele Aufgaben übernehmen konnte, konnte sie nicht alle Funktionen direkt in meiner tatsächlichen Umgebung überprüfen. Besonders das Testen auf verschiedenen Bildschirmgrössen und das Überprüfen des tatsächlichen Nutzerverhaltens musste ich selbst durchführen. Beispiel: Erst in meinem eigenen Test fiel auf, dass auf einem kleinen Handy der Button «Als erledigt markieren» nicht sichtbar war und dass sich eine Löschmeldung über die URL vortäuschen liess. Ausserdem benötigt man ein gewisses technisches Verständnis, um die Vorschläge der KI richtig beurteilen zu können.                                                                                                                                                                      |
| **Mögliche Risiken**                         | Ein Risiko besteht darin, dass man Code übernimmt, ohne genau zu verstehen, wie er funktioniert. Dadurch können Fehler entstehen, die man später nur schwer findet. Ausserdem können falsche oder unvollständige Informationen der KI zu schlechten Entscheidungen führen. Auch vertrauliche Daten oder Zugangsdaten sollten niemals unüberlegt an eine KI weitergegeben werden. Im Projekt habe ich einmal versehentlich meinen Connection-String in den Chat kopiert und das Passwort danach sofort geändert. Später war auf einem Screenshot ein Teil des Passworts zu sehen. Beim erneuten Wechsel zeigte sich, dass Netlify wegen aufgebrauchter Gratis-Credits nicht mehr deployen konnte, und die Live-App fiel kurz aus, bis ich den Plan für einen Monat erhöht hatte. |
| **Was ich daraus gelernt habe**              | Ich habe gemerkt, dass KI ein sehr hilfreiches Werkzeug ist, aber nicht jede Entscheidung selbstständig treffen sollte. Es ist wichtig, die Ergebnisse kritisch zu hinterfragen und Funktionen eigenständig zu testen. Nur weil etwas auf den ersten Blick funktioniert, bedeutet das nicht automatisch, dass es auch fehlerfrei ist. Auch meine Beobachtung, dass sich eine Einheit ohne mein Zutun änderte, hat mir gezeigt, dass ein Prototyp ohne Login für echte Tests Grenzen hat.                                                                                                                                                                                                                                                                                        |
| **Was ich nächstes Mal anders machen würde** | Beim nächsten Projekt würde ich die Entwicklung noch stärker in einzelne Schritte aufteilen und jede Funktion direkt nach der Umsetzung testen. Ausserdem würde ich von Anfang an selbst in kleinen Commits arbeiten und Änderungen dokumentieren. Ich würde auch früher mit Tests auf dem Handy beginnen und die Anforderungen vor der Umsetzung genauer überprüfen. Ausserdem würde ich die Kosten der Plattform im Blick behalten (jeder Push kostet auf Netlify Credits) und vor Änderungen an Zugangsdaten prüfen, ob ein neuer Deploy möglich ist.                                                                                                                                                                                                                        |

**Mein persönliches Fazit:** Durch das Projekt habe ich gelernt, dass KI die Entwicklung einer Anwendung deutlich erleichtern und beschleunigen kann. Gleichzeitig habe ich festgestellt, dass man sich nicht vollständig auf die Ergebnisse verlassen darf. Die eigene Kontrolle, das Verständnis des Codes und das selbstständige Testen bleiben sehr wichtig. Für mich ist KI deshalb vor allem ein unterstützendes Werkzeug und kein Ersatz für das eigene Verständnis und die eigene Arbeit.

</details>

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

- **Quellen:**
  - Struktur von `db.js`, `env.js` und Form Actions angelehnt an die Kurslösung «Movie Watchlist» (Übung 6, Prototyping ZHAW).
  - Netlify-Konfiguration nach dem Kurs-Tutorial «Deployment auf Netlify» (SW07) und der [SvelteKit-Dokumentation zu adapter-netlify](https://svelte.dev/docs/kit/adapter-netlify).
  - Trainingsinhalte der Beispieldaten: selbst erstellte Beispieltexte (mit KI-Unterstützung formuliert), keine fremde Quelle.
  - Übungsbibliothek und Planvorlagen (4.1.2): Schritte in eigenen Worten, jeweils «basierend auf» der angegebenen Studie oder dem FIFA-11+-Manual; nichts wörtlich übernommen. Quellenliste: [docs/trainingsplaene-recherche.md](docs/trainingsplaene-recherche.md).
  - Vereinswappen des FC Weinfelden-Bürglen im Header (seit 4.1.3): Der Präsident des FC Weinfelden-Bürglen hat mir die Nutzung des Vereinswappens per Chat erlaubt (meine Angabe, 27.12.2026). Sie umfasst auch die öffentlich erreichbare App, die angepassten Wappen auf den Trikots und die Veröffentlichung im GitHub-Repository (meine Angabe, 29.12.2026). Der Chat bleibt privat und liegt nicht im Repository. Seit Paket 29 zeigt die App das Wappen verkleinert bei Team, Spielplakat und Spielerkarte (`static/ardor29/wappen.webp`), die Originaldatei bleibt lokal. Gegner haben ein neutrales Symbol. Das Favicon ist ein eigenes, einfaches SVG.
  - Bilder der fiktiven Figuren und das Startbild: mit KI erzeugt (ChatGPT, siehe Kap. 6.1), keine realen Personen beabsichtigt. Herkunft und Eingaben, soweit belegt: [Designentscheide 17](docs/designentscheide-17.md), [18](docs/designentscheide-18.md), [22](docs/designentscheide-22.md). Erstellt mit meinem eigenen ChatGPT-Konto, als Vorlagen nur eigene Beschreibungen und eigenes Bildmaterial (meine Angabe, 29.12.2026). Grundlage: [OpenAI-Nutzungsbedingungen für Europa](https://openai.com/de-DE/policies/eu-terms-of-use/), Stand 16.01.2026. Persönliche Charaktere bleiben ausschliesslich lokal. Übungszeichnungen, Signet und Landschaft sind SVG-Grafiken, die mit KI für dieses Projekt entstanden.
  - Usability-Evaluation: SUS nach Brooke (1996), deutsche Fassung von Ruegenhagen und Rummel ([SAP Community, gemeinfrei](https://community.sap.com/t5/additional-blog-posts-by-sap/system-usability-scale-jetzt-auch-auf-deutsch/ba-p/13487686)); Einordnung nach Bangor, A., Kortum, P. & Miller, J. (2009). Determining What Individual SUS Scores Mean: Adding an Adjective Rating Scale. _Journal of Usability Studies_, 4(3), 114–123. [uxpajournal.org/?p=1440](https://uxpajournal.org/?p=1440); Kano-Auswertung nach Berger et al. (1993). Details in [docs/usability-test.md](docs/usability-test.md), Abschnitt 6.
  - Bibliotheken: SvelteKit/Svelte (MIT), MongoDB Node.js Driver (Apache 2.0), adapter-netlify (MIT).
  - Benchmark (abgerufen am 29.11.2026): [B42 App Store](https://apps.apple.com/DE/app/id1453267645), [B42 Comeback-Training](https://b42-website-prod.azurewebsites.net/en/rehab-training-football) (am 30.12.2026 nicht mehr abrufbar) · [Trainsolo](https://apps.apple.com/us/app/trainsolo-soccer/id1582909254) · [drillstars](https://apps.apple.com/app/apple-store/id1535438614) (am 30.12.2026 nicht mehr abrufbar) · [coachbetter](https://apps.apple.com/la/app/coachbetter/id1568995326) · [foomla](https://apps.apple.com/ch/app/foomla/id6478580308) · [Footy Training](https://apps.apple.com/us/app/footy-training/id1272114646) · [SpielerPlus](https://apps.apple.com/DE/app/id914253760) · [Kitman Labs Performance Medicine](https://www.kitmanlabs.com/platform/performance-medicine/)
- **Verzeichnisse:** [Rechte, Quellen und offene Namensstellen](docs/rechte-und-quellen.md) · [Sicherheitshinweise zum Datenbanktreiber](docs/sicherheit-datenbanktreiber.md) · [Abgleich mit den Übungsaufträgen](docs/uebungsabgleich.md)
- **Ausblick:** Nach dem Modul möchte ich ARDOR XI weiterentwickeln und zuerst im FCWB unter realen Bedingungen testen. Was die einzelnen Mannschaften brauchen, will ich mit weiteren Tests mit Spielern und Trainern herausfinden. Aus der 1. und 2. Mannschaft gibt es Interesse, aber keine verbindliche Zusage. Langfristig kann ich mir nach erfolgreicher Prüfung ein Abonnement für andere Amateurvereine vorstellen. Vor einem echten Einsatz braucht es:
  - persönliche Benutzerkonten, Datenschutz und Berechtigungen,
  - Übungsvideos, vor allem für unerfahrene Trainer (Wunsch von TR2 und von TR-Z1 im Abschlusstest), und eine erweiterte Trainerverwaltung,
  - Benachrichtigungen und Erinnerungen (Frage des Trainers vom 22.11.),
  - eine zweite Position oder einen zweiten Schwerpunkt im Profil (Wunsch des Trainers vom 08.12.),
  - für andere Vereine: mehrere Teams, eigene Namen, Wappen und Saisondaten. Andere Vereine habe ich noch nicht befragt. Der Trainer im Abschlusstest konnte sich die App auch in einer weiteren Mannschaft vorstellen, das ist ein Interesse und keine Zusage ([Hypothesen](docs/usability/befragung-uebung9.md#potenzial-über-den-fcwb-hinaus-hypothesen)),
  - für andere Sportarten: Eine Person ausserhalb des Fussballs fragte nach einer ähnlichen App für ihr Volleyballteam. Welche Teile der Trainingsplanung übertragbar wären, müsste ein Gespräch mit einem solchen Team klären,
  - personalisierte Anime-Charaktere,
  - eine längere Evaluation im Vereinsbetrieb.
- **Testskript & Materialien:** [Testplan](docs/usability-test.md), [Moderationsleitfaden](docs/usability/moderationsleitfaden.md), [Aufgabenblatt Folgetest](docs/aufgabenblatt-ardor-xi.md)
- **Rohdaten/Auswertung:** [Rohdaten aller Runden ausser Runde 2](docs/usability/rohdaten), [Runde 2 als JSON](docs/usability/resultate.json), [Nachweis T2](docs/usability/auswertung-T2.md)
- **Technische Review durch Codex (Paket 08.5, 20.12.2026):** [Bericht und Belege](docs/tests-paket-08-5/codex-review-08/Review.md),
  Umsetzung im [Testbericht Paket 08.5](docs/testbericht-paket-08-5.md). Codex vergab 82/100 nach einer selbst gewählten
  Gewichtung (Kernaufgaben 29/30, Mobilansicht 17/25, Trainingslogik 15/20, Testqualität 14/15, Datenschutz im
  Demobetrieb 7/10). Das ist eine **subjektive KI-Einschätzung**: keine ZHAW-Note, kein SUS, kein Nutzerergebnis, keine
  Sicherheitsfreigabe, kein Penetrationstest und kein Beleg für echte Geräte oder Netlify.
- **Stand gegenüber den ZHAW-Kriterien:** Nachweise und Grenzen je Kriterium in der
  [Nachweismatrix](docs/nachweismatrix.md#bewertungsmatrix-29122026).
