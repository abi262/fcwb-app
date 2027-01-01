# Aufgabenblatt Trainertest ARDOR XI · Paket 16 (Entwurf)

Entwurf von Claude Code (KI) zur Prüfung durch mich. **Noch nicht durchgeführt; Ergebnisse gibt es keine.**
Die Aufgaben T1–T4 stammen aus `Prototyping/FCWB-Paket-16-Trainer/00-START.md` und sind nur an die Bezeichnungen der
App angepasst; T5 und T6 sind neu. Testpersonen nur mit Codes (TR1, CO1, …), keine Namen, keine Fotos, nur
Beispieldaten.

## Vorbereitung

- Lokale Testdatenbank `fcwbDB_test` mit Beispieldaten (`npm run seed` prüft, dass nur diese lokale Datenbank
  verwendet wird).
- `TRAINER_CODE` und `CO_TRAINER_CODE` lokal gesetzt (zwei verschiedene Codes).
- Vor dem Test: ein Spiel mit Aufgebot, zwei Antworten offen, ein Helfereinsatz am Samstag mit drei Plätzen, eine
  veröffentlichte Aufstellung, in der ein Verteidiger abgesagt hat.
- Für T6 zwei Geräte oder zwei Browserfenster (Trainer und Co-Trainer).

## Aufgaben

| Nr. | Aufgabe an die Testperson                                                                                                      | Beobachten                                                                                                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| T1  | «Finde heraus, wer noch keine Antwort gegeben hat. Erinnere diese Personen einmal.»                                            | Wird klar, dass die App nichts verschickt? Wird «Als erinnert markieren» gefunden?                          |
| T2  | «Sorge dafür, dass drei Helfer am Samstag verbindlich zugesagt haben. Erkläre, wie du das erkennst.»                           | Wird die Zahl der freien Plätze gelesen? Wird die Warnung bei Überschneidungen verstanden?                  |
| T3  | «Ein Verteidiger fällt aus. Finde einen Ersatz, ohne eine zweite Position zu verändern. Zeige, welche Fassung das Team sieht.» | Wird der erste Vorschlag (passende Stammposition) gewählt? Wird Entwurf von Veröffentlichung unterschieden? |
| T4  | «Halte ein Gegentor nach einer Ecke und den anschliessenden Ausgleich fest. Welche Aussage lässt der Bericht zu?»              | Wird die Minute verstanden? Wird «Rückstand aufgeholt» gelesen? Wird «bestätigen» als nötig erkannt?        |
| T5  | «Pfeife ab und sorge dafür, dass das Spiel in der Statistik zählt.»                                                            | Wird «Bericht bestätigen» gefunden? Wird «Nicht zuverlässig» bei den Minuten verstanden?                    |
| T6  | Trainer und Co-Trainer ändern gleichzeitig den Schwerpunkt derselben Teamwoche.                                                | Wird die Meldung «Inzwischen von Trainer/Co-Trainer geändert» verstanden? Bleiben Eingaben erhalten?        |

Je Aufgabe: **O** (ohne Hilfe), **H** (mit Hinweis), **A** (abgebrochen), **N** (nicht verstanden); Zeit,
Rückfragen und beobachtete Fehler notieren. Keine Ergebnisse vorwegnehmen.

## Fragen danach

1. «Ersetzt die Seite für dich das Nachfragen im Chat, oder ist sie zusätzliche Arbeit?»
2. «Würdest du dem Ersatzvorschlag vertrauen? Was fehlt dir dafür?»
3. «Welche Angabe im Spielbericht würdest du nach dem Spiel wirklich nutzen?»

## Ergebnisse

| Code | T1  | T2  | T3  | T4  | T5  | T6  | Zeit gesamt | Fragen 1–3 |
| ---- | --- | --- | --- | --- | --- | --- | ----------- | ---------- |
| TR1  |     |     |     |     |     |     |             |            |
| CO1  |     |     |     |     |     |     |             |            |

_Von mir nach dem Test auszufüllen._
