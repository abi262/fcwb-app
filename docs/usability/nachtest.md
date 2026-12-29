# Nachtest ARDOR XI: Plan, Protokoll und Auswertung

> **Noch nicht durchgeführt.** Entwurf von Claude Code (27.12.2026), von mir zu bestätigen 🔲. Leere Felder bleiben leer, bis jemand getestet hat.
> Zum Ausdrucken: [Spieler und Trainer mit Protokoll (PDF)](nachtest.pdf).

> Die [KI-gestützte Browserprüfung](ki-browserpruefung-preview59.md) vom 28.12.2026 ist **nicht** dieser Test. Ihre Rollen heissen im PDF N1 bis N4 und
> TR-N1, gehören aber nicht in die Tabellen unten. Die Codes bleiben für echte Personen frei.

## Was der Test klären soll

| Frage                                                                         | Warum                                                                              | Aufgabe    |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------- |
| Verstehen neue Personen, wofür die App ist und wo sie beginnen?               | F-B1: F1 und F5 war das unklar. Neu ist ein kurzes Willkommen beim Beispielprofil. | A1, A2     |
| Finden sie den Eintrag für ein Turnier und das Rückgängigmachen ohne Hinweis? | F-B3, Änderung aus Kap. 4.1.23                                                     | A3, A4     |
| Verstehen sie, was zum nächsten Trikot fehlt?                                 | F-B2: am häufigsten mit Mühe gelöst                                                | A5         |
| Ist die freiwillige Rangliste verständlich und ohne Druck?                    | Kap. 4.1.25, mit Menschen nicht geprüft                                            | A6, Fragen |
| Hilft das neue Design oder lenkt es ab?                                       | Dunkles Design, Figuren und Trikots sind mit Testpersonen nicht geprüft            | A1, Fragen |
| Kommt ein Trainer allein zurecht?                                             | Trainer-Aufgaben ab 4.1.15 sind mit Menschen nicht geprüft                         | B1 bis B4  |

A2 bis A5 sind wörtlich die Aufgaben K1 bis K4 aus dem [Folgetest](../usability-test.md#12-folgetest-ardor-xi-dezember-2026). So lässt sich
vergleichen, wie viele Aufgaben ohne Hilfe gelingen. Es sind andere Personen, darum ist es kein direkter Vorher-Nachher-Vergleich.

## Wer und wann

- **Drei bis fünf Spieler**, Codes N1 bis N5. Sie sind organisiert (27.12.2026), Termine und Ergebnisse sind offen. Am besten kennen sie die App noch
  nicht, und jemand trainiert wenig. Wer sie schon kennt, wird im Protokoll so vermerkt.
- **Der Trainer**, Code TR-N1. Rund 15 Minuten.
- Einzeln, auf dem eigenen Handy, rund 15 Minuten pro Person. Montag bis Freitag, am Sonntag steht der Spieltag zuoberst.
- Zuerst zwei Personen testen, klare Probleme beheben, dann die übrigen mit der verbesserten Version. Version pro Person notieren.

## Vorbereitung

- [ ] Die Vorschau von PR #59 zeigt den neuen Stand (Paket 26 ist gepusht): Beim Beispielprofil erscheint «Willkommen bei ARDOR XI».
- [ ] Commit der Vorschau notieren: ……………
- [ ] Selbst einmal durchspielen. In der Rangliste stehen Namen; ist sie leer, sind die Beispieldaten zu alt und die Vorschau muss neu gebaut werden.
- [ ] Für den Trainer: Aufgebot für das nächste Spiel speichern. Trainer-Code selbst eintippen, nicht weitergeben.
- [ ] [Einverständniserklärung](einverstaendnis.md) und PDF ausdrucken. Den Code auf der Erklärung von T auf N ändern.

**Damit sich Personen nicht beeinflussen:**

- Alle Spieler nehmen «Beispielprofil wählen», nicht «Gemeinsame Beispielspieler». Jede Person bekommt so eine eigene Kopie.
- Vor jeder Person auf demselben Gerät ein neues privates Browserfenster öffnen.
- Der Trainertest läuft allein, nicht gleichzeitig mit Spielern. Danach «Testdaten zurücksetzen» und das Aufgebot neu speichern.
- Während der Testtage keinen Push auf einen offenen PR machen. Jeder Vorschau-Build lädt die Beispieldaten neu.

## Ablauf

1. Begrüssen, Einverständnis unterschreiben lassen, lautes Denken erklären ([Moderationsleitfaden](moderationsleitfaden.md)).
2. Link öffnen, «Beispielprofil wählen», «Flügel mit laufender Woche». Ab hier nichts mehr erklären.
3. Aufgaben einzeln vorlesen. Zeit ab dem Vorlesen messen. Frühestens nach einer Minute ohne Fortschritt helfen und das notieren.
4. Fragen stellen, danach den SUS allein ausfüllen lassen.

## Aufgaben Spieler

| Nr. | Aufgabe (vorlesen, nichts vorsagen)                                                                                   | Gelöst, wenn                                            |
| --- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| A1  | «Schau dir die Seite kurz an, ohne etwas anzutippen. Wofür ist die App und womit würdest du beginnen?»                | nennt selbst trainieren und die nächste Einheit         |
| A2  | «Du möchtest heute selbstständig trainieren. Finde heraus, was als Nächstes ansteht, und öffne die passende Einheit.» | Einheit ist offen                                       |
| A3  | «Statt dieser Einheit hast du 35 Minuten an einem privaten Fussballturnier teilgenommen. Halte das fest.»             | andere Aktivität ist gespeichert                        |
| A4  | «Du hast dich beim Eintragen geirrt. Stelle den Zustand vor dem Turniereintrag wieder her.»                           | Einheit ist wieder offen                                |
| A5  | «Du möchtest das nächste Trikot bekommen. Finde heraus, was dir dafür noch fehlt.»                                    | nennt die fehlenden Punkte                              |
| A6  | «Finde heraus, wer diese Woche im Team am meisten geschafft hat, und was die anderen gerade von dir sehen.»           | Rangliste gefunden und erkannt, dass man nicht mitmacht |

**Danach fragen:** 1. Wie wirken Farben, Schrift und Figuren auf dich? War etwas schwer zu lesen? 2. Was löst die Rangliste bei dir aus? 3. Stell dir vor, du hast diese Woche nichts geschafft. Wie wirkt sie dann? 4. Was würdest du als Erstes ändern?

## Aufgaben Trainer

| Nr. | Aufgabe                                                              | Gelöst, wenn                                       |
| --- | -------------------------------------------------------------------- | -------------------------------------------------- |
| B1  | «Schau dir die Übersicht an. Was musst du als Nächstes erledigen?»   | nennt einen Punkt aus «Zu erledigen» oder «Zu tun» |
| B2  | «Plane für Montag 15 Minuten Passspiel auf dem Platz.»               | Einheit ist gespeichert                            |
| B3  | «Es sollen doch 20 Minuten sein. Danach fällt die Einheit ganz weg.» | Dauer geändert, Einheit gelöscht                   |
| B4  | «Stelle für das nächste Spiel einen Stürmer auf.»                    | Person steht auf der Position ST                   |

**Danach fragen:** 1. Spart dir das Arbeit gegenüber dem Chat? 2. Was fehlt dir, um es wirklich zu benutzen? 3. Was würdest du weglassen?

## Regeln, vor dem Test festgelegt

- **O** ohne Hilfe, **H** mit Hinweis, **A** abgebrochen, **N** nicht gemacht. Auch eine Ermutigung zählt als H.
- Brauchen zwei Personen bei derselben Aufgabe Hilfe oder brechen sie ab, wird die Stelle verbessert und mit der nächsten Person nochmals geprüft.
- Nennt jemand bei der Rangliste von sich aus Druck, Scham oder «dann mache ich nicht mehr mit», wird sie überarbeitet oder entfernt.
- Schlechte Ergebnisse werden genauso festgehalten wie gute.

## Ergebnisse

| Person | Datum, Gerät, Commit | A1  | A2  | A3  | A4  | A5  | A6  | SUS |
| ------ | -------------------- | --- | --- | --- | --- | --- | --- | --- |
| N1     |                      |     |     |     |     |     |     |     |
| N2     |                      |     |     |     |     |     |     |     |
| N3     |                      |     |     |     |     |     |     |     |
| N4     |                      |     |     |     |     |     |     |     |
| N5     |                      |     |     |     |     |     |     |     |

| Person | Datum, Gerät, Commit | B1  | B2  | B3  | B4  |
| ------ | -------------------- | --- | --- | --- | --- |
| TR-N1  |                      |     |     |     |     |

**Vergleich ohne Hilfe gelöst.** Folgetest, nur beobachtete Personen (n = 3): K1 3/3, K2 2/3, K3 2/3, K4 2/3.

| Aufgabe                    | Folgetest | Nachtest |
| -------------------------- | --------- | -------- |
| Nächste Einheit (K1, A2)   | 3 von 3   |          |
| Turnier eintragen (K2, A3) | 2 von 3   |          |
| Rückgängig (K3, A4)        | 2 von 3   |          |
| Nächstes Trikot (K4, A5)   | 2 von 3   |          |

| Befund | Wer | Schwere 0 bis 4 | Änderung | Bild vorher und nachher | Nochmals geprüft mit |
| ------ | --- | --------------- | -------- | ----------------------- | -------------------- |
|        |     |                 |          |                         |                      |

## Einfache Auswertung in vier Schritten

1. **Eintragen:** pro Person eine Zeile oben, nur mit Code. Dieselben Angaben gehören in die [CSV-Vorlage](rohdaten/nachtest-vorlage.csv)
   (öffnet in Excel, eine Kopie als `nachtest-antworten.csv` speichern). Keine Namen, keine Telefonnummern, keine Aufnahmen.
2. **Zählen:** pro Aufgabe nur **O** als «ohne Hilfe» zählen, zum Beispiel «3 von 4». Bei so wenigen Personen keine Prozente.
3. **SUS rechnen:** bei den Fragen 1, 3, 5, 7 und 9 die Antwort minus 1, bei 2, 4, 6, 8 und 10 fünf minus die Antwort. Alles zusammenzählen, mal 2.5.
   Fehlt eine Antwort, wird kein Wert berechnet. Der Trainer füllt keinen SUS aus.
4. **Deuten:** Aussagen in vier Felder ordnen: Hat geholfen, Hat gestört, Frage, Idee. Jede Aussage mit Code. Danach die Befundtabelle ausfüllen.

| Hat geholfen | Hat gestört | Frage | Idee |
| ------------ | ----------- | ----- | ---- |
|              |             |       |      |

**Schlusssatz für README 3.5, erst nach dem Test ausfüllen:** «Am …… haben …… Spieler und …… Trainer die Version …… getestet. Ohne Hilfe gelang …… .
Mühe machte …… . Darum habe ich …… geändert. Offen bleibt …… .»
