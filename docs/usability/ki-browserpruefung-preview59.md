# KI-gestützte Browserprüfung der Vorschau #59

> **Kein Usability-Test.** Eine KI hat die App im Browser bedient und fünf Rollen angenommen. Es gab **keine Testpersonen**. Die Rollen zählen nicht
> zur Stichprobe. SUS-Markierungen und Antworten aus dem Dokument sind erfunden (simuliert) und stehen deshalb nirgends in der
> [Evaluation](../../README.md#35-validate). Der [Nachtest](nachtest.md#ergebnisse-29122026) mit Menschen fand am 29.12.2026 statt.

## Methode

| Punkt       | Angabe                                                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Quelle      | `FCWB_Nachtest_59.pdf`, 10 Seiten, 28.12.2026. Liegt ausserhalb des Repositorys                                                                |
| Umgebung    | In-App-Browser unter Windows, Vorschau #59, Commit laut Dokument unbekannt. Kein echtes Handy, keine Android-Tastatur, keine Touch-Bedienung   |
| Werkzeug    | Claude Code (von mir bestätigt, 29.12.2026). Modellversion nicht festgehalten                                                                  |
| Ablauf      | **Ein** gemeinsamer Durchlauf als Spieler und einer im Trainerbereich, danach aus vier Spielerrollen und einer Trainerrolle kommentiert        |
| Aufgaben    | A1 bis A6 und drei Traineraufgaben aus einer **älteren** Fassung des Testblatts. Die Aufgabe zur Trainer-Übersicht (heute B1) fehlt            |
| Auswertung  | Claude Code (Claude Opus 5.6), 28. und 29.12.2026: alle Seiten gelesen, mit dem Code verglichen, strittige Stellen lokal nachgemessen          |
| Nachmessung | Stand `ffee7bc`, Chromium, isolierte `fcwbDB_test`, sechs Bildschirmgrössen. In den geprüften Spieleransichten gleich wie `2a0eea1` (Vorschau) |

**Codes:** Das Dokument benutzt N1 bis N4 und TR-N1. Diese Codes gehören den echten Personen im Nachtest. Hier heissen die Rollen darum **KI-1 bis KI-4**
und **KI-T**.

**Was die Methode kann:** verdeckte Knöpfe, lange Wege und fehlende Hinweise finden, bevor Menschen testen. **Was sie nicht kann:** zeigen, ob Menschen
etwas verstehen, mögen oder wieder benutzen. «Ohne Hilfe gelöst» heisst nur, dass der Weg technisch funktioniert. Weil alle vier Spielerrollen
denselben Durchlauf kommentieren, ist eine viermal genannte Stelle **ein** Befund, nicht vier.

## Beobachtet und am Stand `ffee7bc` nachgeprüft

| Nr. | Bereich        | Beobachtung                                                                                                              | Nachprüfung                                                                                                                                                                                                                                                                                | Schwere (Vorschlag) |
| --- | -------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| K1  | Einstieg mobil | Beim ersten Öffnen sind «Einheit ansehen» und «Andere Aktivität» teilweise von der Navigation verdeckt (360 × 800)       | **Bestätigt.** Der Willkommenstext schiebt die Karte rund 220 px nach unten. Bei 360 × 800 sind die Knöpfe unten 10 px verdeckt, bei 360 × 740 bis auf 1 px, bei 360 × 640 und 390 × 664 liegen sie ganz unter dem Bild. Nach «Verstanden» sind sie bei allen nachgemessenen Grössen frei. | 3                   |
| K2  | Rangliste      | «Du machst nicht mit» steht unter den Plätzen und ist erst nach dem Scrollen sichtbar                                    | **Bestätigt** mit zwei Einträgen: Überschrift bei 754 px, Navigation ab 743 px (360 × 800). Bei 390 × 664 ebenfalls ausserhalb, bei 390 × 844 knapp sichtbar.                                                                                                                              | 2                   |
| K3  | Aufstellung    | Ohne Aufgebot zeigt die Position ST eine Tauschliste mit lauter freien Positionen. Der Weg zur Spielerauswahl fehlt dort | **Bestätigt.** Zehn Einträge «offen». Der Link «Zuerst Spieler aufbieten» steht rund 670 px weiter oben.                                                                                                                                                                                   | 2                   |
| K4  | Trainerplanung | Beim Erfassen steht nicht, für wen die Einheit gilt                                                                      | **Teilweise bestätigt.** Die Seite Planung sagt «Einzeln geplant für …», das Formular nicht. Eine einzelne Einheit gilt immer für den ersten Spieler.                                                                                                                                      | 2                   |
| K5  | Belohnungen    | Das Turnier bringt +35 XP und Level 3, der Abstand zum Trikot bleibt bei 40 Punkten                                      | **Bestätigt, kein Rechenfehler.** Statuspunkte gibt es einmal pro Woche. Die Meldung nennt nur die XP, die Belohnungskarte steht weit unten (bei rund 1560 px). Der Grund wird nicht erklärt.                                                                                              | 1 bis 2             |
| –   | Trainerplanung | Ziel und erster Schritt sind Pflicht                                                                                     | Bestätigt, so gewollt: Ohne sie hätte der Spieler keine Anleitung.                                                                                                                                                                                                                         | 0                   |

**Funktioniert laut Durchlauf:** Turnier eintragen, rückgängig machen (235 statt 270 XP, wieder Level 2), Einheit ändern und löschen, Stürmer als Entwurf
aufstellen. Eintragen, XP, Level und Trikotabstand habe ich (Claude Code) lokal wiederholt, die übrigen Wege decken bestehende E2E-Tests ab.

**Warum K1 bisher nicht auffiel:** [`startansicht.spec.js`](../../tests/e2e/startansicht.spec.js) prüft genau diese Knöpfe, aber mit einem Spieler, der
den Willkommenstext nicht sieht. Der Text kam mit Paket 26 dazu. K1 ist also eine Nebenwirkung der Korrektur zu F-B1.

## Nur Rolleneinschätzung, kein Befund

Diese Aussagen hat die KI für eine Rolle formuliert. Sie waren **Hypothesen für den Nachtest** ([Vergleich mit den echten Aussagen](nachtest.md#vergleich-mit-der-ki-simulation-keine-empirischen-daten)) und dürfen nicht als Nutzermeinung zitiert werden.

| Einschätzung                                                                        | Rolle      | Im Nachtest beobachten                      |
| ----------------------------------------------------------------------------------- | ---------- | ------------------------------------------- |
| Die Plätze lösen einen Vergleich aus, ohne Training würde man die Liste eher meiden | KI-1, KI-2 | Fragen 2 und 3, Entscheidregel beachten     |
| Der geteilte erste Platz motiviert                                                  | KI-3       | Frage 2                                     |
| Level, OVR und Rang brauchen am Anfang eine Erklärung                               | KI-1       | A1, Frage 1                                 |
| Der Unterschied zwischen XP und Saisonpunkten wird übersehen                        | KI-3       | A5 (passt zu F-B2 aus dem echten Folgetest) |
| Für eine spontane Einheit ist der Chat schneller, bei Änderungen hilft die App      | KI-T       | Trainerfrage 1                              |
| Alle SUS-Markierungen samt Begründung                                               | alle       | nicht übernommen, auch nicht als Vergleich  |

## Vorschläge bewertet

| Vorschlag                                                   | Nutzen | Aufwand | Risiko | Empfehlung                                                                                  |
| ----------------------------------------------------------- | ------ | ------- | ------ | ------------------------------------------------------------------------------------------- |
| Begrüssung kürzen, beide Knöpfe ohne Scrollen sichtbar (K1) | hoch   | klein   | klein  | **vor dem Nachtest**                                                                        |
| Eigenen Status über den Plätzen zeigen (K2)                 | hoch   | klein   | klein  | **vor dem Nachtest**                                                                        |
| Bei leerem Aufgebot Link statt Tauschliste (K3)             | mittel | klein   | klein  | **vor dem Nachtest**                                                                        |
| Im Formular zeigen, für wen die Einheit gilt (K4)           | mittel | klein   | klein  | **vor dem Nachtest**                                                                        |
| Nach dem Eintragen XP und Saisonpunkte getrennt nennen (K5) | mittel | mittel  | mittel | **erst nach A5 entscheiden.** Haben echte Personen dort Mühe, lohnt es sich                 |
| Einheit als Entwurf speichern, Übung später ergänzen        | mittel | gross   | gross  | nein: neuer Status, Spieler dürften Entwürfe nie sehen, neue Funktion vor der Abgabe        |
| Anteil am eigenen Plan in der Rangliste                     | klein  | mittel  | mittel | nein: [Frage 76](../offene-fragen.md) ist entschieden, «x von n erledigt» steht auf «Heute» |
| Level, OVR und Rang erst später zeigen                      | offen  | mittel  | mittel | nein: grösserer Eingriff ohne Beleg von Menschen. K1 löst den Platzmangel                   |
| Link von der Rangliste zur nächsten Einheit                 | klein  | klein   | klein  | nein: «Heute» steht in der Navigation                                                       |

## Korrekturplan

**Status:** Von mir freigegeben und umgesetzt am 29.12.2026, **nach** dem Nachtest. Die drei Testpersonen haben diese Änderungen nicht gesehen. Prüfung:
[Prüfbericht 28](../testbericht-ardor-xi-28.md).

| Schritt | Änderung                                                                                                                                                    | Fertig, wenn                                                                                                                                                  |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 (K1)  | Willkommen auf eine kurze Zeile kürzen: wofür die App ist und wo man beginnt. Reicht der Platz bei 360 × 640 nicht, kommt der Rest unter die Trainingskarte | `startansicht.spec.js` prüft zusätzlich das erste Öffnen im Beispielprofil in allen sechs Grössen und bei 390 × 664. Bestehende Prüfungen bleiben unverändert |
| 2 (K2)  | Eine Zeile über den Plätzen: «Du machst nicht mit. Niemand sieht dich in der Liste.» oder «Du machst mit.» Der Block mit dem Knopf bleibt unten             | Zeile bei 360 × 800 ohne Scrollen sichtbar, Regeln und Datenschutz der Liste unverändert                                                                      |
| 3 (K3)  | Ohne Aufgebot steht bei der Position der Link «Zuerst Spieler aufbieten». Die Tauschliste erscheint nur, wenn mindestens eine Position besetzt ist          | Tests für leere und besetzte Aufstellung, Tausch funktioniert weiterhin                                                                                       |
| 4 (K4)  | Im Formular «Für …» mit dem Namen aus der Planung, beim Erfassen und Bearbeiten                                                                             | Name stimmt mit der Seite Planung überein                                                                                                                     |
| 5       | Lint, Check, Unit- und E2E-Tests, Prüfbericht. Danach **ein** Push zusammen mit `ffee7bc`                                                                   | CI grün, neuer Commit im Nachtest-Protokoll notiert                                                                                                           |

K5 wird nicht umgesetzt: Beide Spieler haben A5 im Nachtest erfüllt. Keine neuen Abhängigkeiten, keine Änderung an Datenbank, Punkten oder Rangliste-Regeln.

**Reihenfolge (Empfehlung vom 28.12.2026, so nicht eingetroffen):** Am sinnvollsten vor der ersten Testperson. Sonst testen alle einen Mangel, der schon bekannt ist. Hat jemand schon getestet, wird die
Version pro Person notiert.
