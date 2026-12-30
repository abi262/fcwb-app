# Kurztest der vereinfachten Fassung (Paket 29): fünf Aufgaben

> **Ersetzt am 30.12.2026 durch den [Abschlusstest](abschlusstest-30.md).** Dieser Kurztest wurde nie durchgeführt und bleibt nur als früherer Stand stehen.
>
> **Vorbereitet am 29.12.2026, noch nicht durchgeführt.** Den Test führe ich selbst durch. Plan und Aufgaben hat Claude Code vorgeschlagen. Unten stehen
> keine Ergebnisse, bis echte Personen getestet haben. Der frühere [Nachtest](nachtest.md) prüfte eine Fassung vor Paket 28.

## Wozu

| Aufgabe | Klärt                                                | Herkunft                             |
| ------- | ---------------------------------------------------- | ------------------------------------ |
| 1       | Sind Zweck und erster Schritt sofort klar?           | F1, F5, N3                           |
| 2       | Führt die Hauptaktion bis zum Abschluss?             | Paket 29, V2                         |
| 3       | **Wird der zweite, schwächere Knopf noch gefunden?** | T2, E1, bewusstes Risiko in Paket 29 |
| 4       | Ist klar, was zur nächsten Belohnung fehlt?          | F-B2                                 |
| 5       | Versteht man, was andere von einem sehen?            | N1, N3                               |

## Ablauf, rund 15 Minuten pro Person

- **Drei Spieler** genügen, Codes K1 bis K3 (nicht verwechseln mit den Korrekturen K1 bis K4). Am besten ist jemand dabei, der die App noch nicht kennt.
- Montag bis Freitag, eigenes Handy, neues privates Browserfenster. Commit der Vorschau notieren: ……………
- [Einverständnis](kurztest-einverstaendnis.md) unterschreiben lassen, lautes Denken erklären ([Leitfaden](moderationsleitfaden.md)).
- Vorschau öffnen. **Aufgabe 1 auf der Startseite stellen.** Danach selbst «App direkt ausprobieren» → «Flügel mit laufender Woche» öffnen und das Handy zurückgeben.
- Aufgaben einzeln vorlesen und nichts erklären. Pro Person ein [Einzelprotokoll](kurztest-29-protokoll.md).

| Teil | Inhalt                                     | Minuten |
| ---- | ------------------------------------------ | ------- |
| 1    | Begrüssung, Einverständnis, lautes Denken  | 2       |
| 2    | fünf Aufgaben                              | 8       |
| 3    | drei Fragen                                | 2       |
| 4    | SUS, von der Person allein ausgefüllt      | 2       |
| 5    | Dank, danach sofort Feedback Grid ergänzen | 1       |

## Zeit messen

- **Start:** letztes Wort der vorgelesenen Aufgabe. **Stopp:** Bedingung aus «Gelöst, wenn» erfüllt, oder die Person sagt «fertig».
- Eine Stoppuhr auf einem zweiten Gerät, ganze Sekunden. Fällt sie aus, das Feld leer lassen und **nicht schätzen**.
- Frühestens nach 60 Sekunden ohne Fortschritt ein Hinweis, zuerst «Wo würdest du das suchen?». Höchstens zwei Hinweise, Wortlaut notieren.
- Nach drei Minuten abbrechen und **A** eintragen. Lautes Denken kostet Zeit, darum die Sekunden nie als Leistung der App ausgeben.

## Aufgaben zum Vorlesen

1. «Ein Mitspieler schickt dir diese Seite. Schau sie kurz an, ohne etwas anzutippen. Wozu ist sie da, und was würdest du zuerst tun?»
2. «Du hast jetzt etwas Zeit und möchtest dich fit halten. Finde heraus, was für dich vorgesehen ist, mach es in Gedanken und halte fest, dass du fertig bist.»
3. «Für das Nächste, was vorgesehen ist, warst du stattdessen 40 Minuten im Gym. Dein Trainer soll das sehen. Halte es fest.»
4. «Deine Figur soll bald neu eingekleidet werden. Finde heraus, was dir dafür noch fehlt.»
5. «Du fragst dich, was die anderen im Team diese Woche von dir sehen. Finde es heraus.»

**Danach fragen:** Was war klar? Was war mühsam? Was hättest du woanders erwartet?

## Gelöst, wenn (nicht vorlesen)

| Aufgabe | Gelöst, wenn                                                                                                           |
| ------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1       | nennt selbst Training oder Vorbereitung und einen der beiden Knöpfe                                                    |
| 2       | die Einheit ist als erledigt gespeichert, mit Timer oder über die Einheit                                              |
| 3       | Gym mit 40 Minuten ist als Ersatz eingetragen. Als freies Zusatztraining gilt als **teilweise** gelöst, bitte notieren |
| 4       | nennt die fehlenden Saisonpunkte                                                                                       |
| 5       | erkennt, dass man in der Rangliste nicht mitmacht und nicht sichtbar ist                                               |

## Protokoll

Pro Person ein [Einzelprotokoll](kurztest-29-protokoll.md). Danach alle drei in die [CSV-Vorlage](rohdaten/kurztest-29-vorlage.csv) übertragen und als
`kurztest-29-antworten.csv` speichern. Codes: **O** ohne Hilfe · **H** mit Hinweis · **T** teilweise · **A** abgebrochen · **N** nicht gestellt.

## Auswertung

1. **Lösungen zählen**, zum Beispiel «2 von 3 ohne Hilfe, 1 mit Hinweis». Gelöst sind O und H, sie werden immer getrennt genannt. T und A zählen nicht als gelöst, N zählt nicht mit.
2. **Zeit pro Aufgabe:** alle Einzelwerte und der mittlere Wert (Median) der gelösten Durchgänge. Keine Prozente und kein Vergleich mit früheren Tests, weil die Aufgaben anders sind.
3. **SUS:** ungerade Aussagen Antwort − 1, gerade 5 − Antwort, Summe × 2.5. Einzelwerte und Mittelwert mit n nennen. Unvollständige Bögen nicht zählen.
4. **Befunde:** jede Schwierigkeit mit Person, Aufgabe und Beobachtung als K-B1, K-B2 und so weiter. Schweregrad 0 bis 4 setze ich, nicht die KI.
5. **Issue Map ergänzen:** [neue Zeilen](issue-map.md) für K1 bis K3 mit Priorität und Handlungsempfehlung.
6. **README 3.5** nachführen: Ablauf, Zahlen, Befunde, Folgen. Auch schlechte Ergebnisse kommen hinein.

| Aufgabe | O   | H   | T   | A   | Zeiten K1 / K2 / K3 | Median | Befunde |
| ------- | --- | --- | --- | --- | ------------------- | ------ | ------- |
| 1       |     |     |     |     |                     |        |         |
| 2       |     |     |     |     |                     |        |         |
| 3       |     |     |     |     |                     |        |         |
| 4       |     |     |     |     |                     |        |         |
| 5       |     |     |     |     |                     |        |         |

## Was die Ergebnisse auslösen (Vorschlag, von mir vor dem Test zu bestätigen 🔲)

- Brauchen zwei von drei Personen bei **Aufgabe 3** Hilfe, werden die beiden Knöpfe auf «Heute» wieder gleich stark.
- Brauchen zwei Personen bei einer anderen Aufgabe Hilfe, wird nur der Text oder der Platz dieser Stelle verbessert. Keine neue Funktion.
- Drei Personen zeigen Probleme, beweisen aber keine Wirkung. Keine Prozente, keine Durchschnitte ohne Angabe von n.

## Checkliste

**Vorher**

- [ ] Regeln oben bestätigen, bevor die erste Person testet
- [ ] Vorschau selbst einmal durchspielen, Commit aufschreiben. Bis alle drei getestet haben, nichts pushen (ein neuer Build löscht die Demos)
- [ ] Drei Einverständnisse, drei Protokolle und drei SUS-Bögen drucken, Stoppuhr bereitlegen

**Nach jeder Person**

- [ ] Protokoll sofort fertig ausfüllen, privates Browserfenster schliessen
- [ ] Zwischen den Personen nichts an der App ändern

**Am Schluss**

- [ ] CSV ausfüllen, auswerten, Issue Map und README ergänzen, unterschriebene Blätter privat aufbewahren
