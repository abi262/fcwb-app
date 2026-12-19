# Usability-Test Runde 2 – Nachweis T2 (anonymisiert)

> Teil von [Runde 2](../usability-test.md#104-durchführung-runde-2). Grundlage: SUS-Fragebogen, teilweise ausgefüllter
> Kano-Fragebogen und schriftliche Kommentare von T2 im Aufgabenblatt. Die Kommentare sind sinngemäss zusammengefasst, nicht
> wörtlich. Das unterschriebene Original mit der Einwilligung liegt nicht im Repository.

## Durchführung

T2 ist ein Aussenverteidiger aus unserer Mannschaft, also aus der Zielgruppe. Er führte den Test selbstständig zu Hause durch.
Ich war nicht dabei und habe den Test weder moderiert noch live beobachtet. Geplant war ein moderierter Test mit lautem Denken
([Testplan, Abschnitt 2](../usability-test.md#2-rahmen)); bei T2 weicht die Durchführung davon ab.

| Angabe                   | Stand                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| Rolle                    | Spieler (echte Position: Aussenverteidiger)                                                  |
| Aufgabenblatt            | Spieler; für S11 wählte T2 wie vorgegeben das Testprofil «Stürmer Test» (Sturm)              |
| Version                  | Nicht bestätigt. Auf dem Fragebogen steht `usability-v2`; ab T2 war `usability-v2.1` geplant |
| Gerät, Browser, Datum    | Nicht bestätigt                                                                              |
| Testdaten zurückgesetzt? | Nicht bestätigt                                                                              |
| Testleiterprotokoll      | Leer: Erfolg, Hilfe, Zeit und Zahl der Durchgänge sind nicht erfasst                         |

## SUS

| Aussage | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | 10  |
| ------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Antwort | 4   | 1   | 4   | 1   | 3   | 2   | 4   | 1   | 4   | 1   |
| Beitrag | 3   | 4   | 3   | 4   | 2   | 3   | 3   | 4   | 3   | 4   |

Rohsumme 33 von 40, **SUS 82.5** (ungerade Aussagen: Antwort − 1, gerade: 5 − Antwort, Summe × 2.5). Mit `npm run auswertung`
nachgerechnet: T1 77.5 und T2 82.5 ergeben im Mittel **80.0 (n = 2)**. T1 und das Experten-Review E1 stammen von derselben
Person; E1 zählt nicht als weitere Antwort. Zwei Werte zeigen weder eine Verbesserung zwischen den Versionen noch die Meinung der
ganzen Mannschaft.

## Kano (unvollständig)

| Funktion                           | Funktionale Antwort | Dysfunktionale Antwort | Kategorie      |
| ---------------------------------- | ------------------- | ---------------------- | -------------- |
| K1 Level-System                    | 1                   | fehlt                  | nicht bestimmt |
| K2 Pläne nach Position             | 1                   | fehlt                  | nicht bestimmt |
| K3 Feedback                        | 3                   | fehlt                  | nicht bestimmt |
| K4 Andere Aktivität                | 2                   | fehlt                  | nicht bestimmt |
| K5 Taktik-Tipps                    | 1                   | fehlt                  | nicht bestimmt |
| K6 Wochenrückblick                 | 1                   | fehlt                  | nicht bestimmt |
| K7 Rangliste / Team-Wettbewerb     | 1                   | fehlt                  | nicht bestimmt |
| K8 Bonus-Training selbst auswählen | 2                   | fehlt                  | nicht bestimmt |
| K9 Reiter unten                    | 1                   | fehlt                  | nicht bestimmt |

Antworten: 1 freuen, 2 voraussetzen, 3 egal. Alle neun Gegenfragen fehlen, deshalb bestimme ich für T2 keine Kano-Kategorie.
Die Auswertung ([scripts/auswertung-logik.js](../../scripts/auswertung-logik.js)) braucht beide Antworten; in
[resultate.json](resultate.json) bleibt Kano bei T2 deshalb leer, die Werte stehen nur hier. Bei K1 war T2 teilweise unklar,
welche Funktion gemeint ist. Das Kano-Ergebnis im README stützt sich weiterhin nur auf die vollständigen Paare von T1.

## Schriftliche Rückmeldungen (Selbstauskunft)

| Szenario       | Rückmeldung von T2 (sinngemäss)                                                                                                                                         | Meine Interpretation                                                                                                                                                                                             | Vorgeschlagene Änderung (nicht umgesetzt)                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| S8, **hoch**   | Wusste nicht, wo sich das Turnier eintragen lässt                                                                                                                       | Passt zu E1 #11 (Link «Andere Aktivität» schwer zu finden); T1 fand ihn dagegen ohne Hilfe                                                                                                                       | «Andere Aktivität eintragen» direkt bei der Einheit anbieten; im nächsten Test prüfen, ob man es ohne Hinweis findet |
| S11            | Nach Wahl des Testprofils «Stürmer Test» wirkte die Frage nach der Position doppelt                                                                                     | Kann vom Testaufbau kommen: Das Testprofil heisst schon nach einer Position, die Person spielt aber eine andere                                                                                                  | Bei Beispielprofilen die Position vorbelegen und änderbar lassen; prüfen, ob die Irritation vom Testaufbau kommt     |
| S1–S3          | Namensauswahl und Zahl der zu bearbeitenden Übungen teilweise unklar; Erledigen positiv; bei der Korrektur unklar, ob mehrere Aktionen rückgängig gemacht werden können | Teils Aufgabenblatt (welcher Spieler, wie viele Übungen), teils App: «Rückgängig» steht nur in der Meldung zum letzten Schritt, frühere Schritte korrigiert man auf der Einheit mit «Wieder als offen markieren» | Aufgabenstellung präzisieren; getrennt beobachten, ob die App den Status jeder Übung verständlich zeigt              |
| S4             | Hat nach eigener Angabe «Auslassen» gewählt                                                                                                                             | Berichtete Handlung, keine beobachtete; Hilfe und Zeit unbekannt                                                                                                                                                 | Keine                                                                                                                |
| Testunterlagen | Grundidee gefällt; Bedienung stellenweise unlogisch; Zeitangabe für Test und Fragebögen unklar zugeordnet                                                               | Allgemeiner Eindruck ohne genaue Stelle                                                                                                                                                                          | Im Aufgabenblatt die Zeit für den Test und für die Fragebögen getrennt angeben                                       |

## Grenzen

- Unmoderiert: Ich habe nichts beobachtet. Erfolg, Hilfe und Zeit bleiben leer; T2 zählt weder als Erfolg noch als Misserfolg
  in den Quoten.
- Version, Gerät, Browser, Datum und Reset der Testdaten sind nicht bestätigt.
- Kano unvollständig (siehe oben).
- Die Rückmeldungen sind Selbstauskünfte, sinngemäss zusammengefasst; keine wörtlichen Zitate.
