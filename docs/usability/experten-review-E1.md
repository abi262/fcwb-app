# Experten-Review E1 (17.12.2026), anonymisierte Abschrift

> **Zustimmung:** E1 hat mir die anonymisierte Veröffentlichung erlaubt (meine Angabe, 29.12.2026).
> **Anonymisiert:** Die Screenshots fehlen, weil sie Vornamen und das Vereinswappen zeigen. Vornamen sind durch «Spieler» und «der Trainer» ersetzt. Das
> Original-PDF mit seinen Metadaten liegt nicht im Repository. Sonst ist der Inhalt unverändert, Beobachtungen sind leicht gekürzt.
> **Einordnung:** Zusätzliche Methode, kein Usability-Test. E1 ist dieselbe Person wie T1. Zusammenfassung und Folgen:
> [Testplan, Abschnitt 11](../usability-test.md#11-experten-review-e1-17122026).

- **App und Stand:** Live-App, 17.12.2026, vor Testrunde 2
- **Methode:** Expert Walkthrough aller Aufgaben S1 bis S12, Handy-Ansicht 500 px, Chrome
- **Umfang:** Spieler-Ansichten (Woche, Detail, Andere Aktivität, Fortschritt, Profil) und Trainer-Bereich (Übersicht, Plan, Woche anpassen)
- **Priorität:** Hoch = blockiert eine Testaufgabe oder führt zu falschen Daten · Mittel = verwirrt, kostet Zeit · Niedrig = Feinschliff
- **Aufwand (grobe Schätzung von E1):** S = unter 1 Stunde, M = halber Tag
- **Ergebnis:** 5 hoch, 16 mittel, 7 niedrig, 6 gut gelöst

## Die 34 Befunde

| Nr. | Ansicht           | Befund                                                                                                    | Priorität  | Vorschlag                                                                | Aufwand |
| --- | ----------------- | --------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------ | ------- |
| 1   | Wer bist du?      | Versprechen wird nicht eingelöst: «4 kurze Fragen» angekündigt, bei vorhandenem Profil erscheinen sie nie | Mittel     | Text je nach Zustand oder Profil beim ersten Mal kurz bestätigen lassen  | S       |
| 2   | Wer bist du?      | Spielerliste ohne Kontext: keine Position, kein Bild, kein Hinweis, wer schon eingerichtet ist            | Niedrig    | Initialen und Position pro Button                                        | S       |
| 3   | Wer bist du?      | Trainer-Bereich so auffällig wie die Spielerauswahl und ungeschützt                                       | Mittel     | Dezenter Link unten, im Prototyp mit einfachem PIN schützen              | S       |
| 4   | alle              | Netlify-Badge verdeckt Meldungen und Buttons                                                              | **Hoch**   | Badge ausblenden oder unten Abstand lassen                               | S       |
| 5   | Meine Woche       | Herkunft des Fokus unklar: im Profil steht «Gemischt», der Fokus heisst wie eine Übung                    | Mittel     | Zeigen, dass der Fokus vom Trainer kommt, anderer Name als die Übung     | S       |
| 6   | Meine Woche       | Ort «Draussen» passt nicht zum Profil mit Gym und Zuhause                                                 | Mittel     | Beim Planen warnen, wenn der Ort nicht passt                             | M       |
| 7   | Meine Woche       | Wochenstand klar: «3 von 3 erledigt» mit Balken auf einen Blick                                           | Gut gelöst | –                                                                        | –       |
| 8   | Woche nach Aktion | Bestätigung unter der Wochenliste, oft ausserhalb des Blickfelds                                          | **Hoch**   | Unten fixieren oder direkt unter dem Header zeigen                       | S       |
| 9   | Woche nach Aktion | «Nachholen · Montag» unklar: verpasst, Pflicht oder Termin?                                               | Mittel     | Zum Beispiel «Verpasst am Mo – heute nachholen?» und eigene Farbe        | S       |
| 10  | Woche nach Aktion | Level sinkt ohne Erklärung, beim erneuten Abhaken wieder Jubel                                            | Mittel     | XP-Abzug nennen, Aufstieg nur beim ersten Erreichen feiern               | S       |
| 11  | Offene Einheit    | «Andere Aktivität» schwer zu finden, nur ein kleiner Textlink                                             | Mittel     | Dritter, gleichwertiger Button oder Menü «Nicht wie geplant?»            | S       |
| 12  | Offene Einheit    | Auslassen ohne Rückfrage und Grund, der Trainer erfährt nicht warum                                       | Mittel     | Freiwillige Gründe und Kommentarfeld                                     | M       |
| 13  | Offene Einheit    | Fixe Leiste schneidet den Hinweis des Trainers ab                                                         | Niedrig    | Abstand am Seitenende so hoch wie die Leiste                             | S       |
| 14  | Offene Einheit    | Eckdaten kompakt: Dauer, Ort und Material sofort sichtbar                                                 | Gut gelöst | –                                                                        | –       |
| 15  | Erledigte Einheit | Feedback («Wie war die Übung?») erst nach dem Scrollen sichtbar                                           | Mittel     | Nach «Erledigt» kurz drei Buttons zeigen (zu leicht, passend, zu schwer) | M       |
| 16  | Andere Aktivität  | Unterschied «Fussball / Match» und «Privates Turnier» nicht klar                                          | Mittel     | Zusammenlegen oder je kurz erklären                                      | S       |
| 17  | Andere Aktivität  | Feld «Was genau?» immer sichtbar, gilt aber nur für «Etwas anderes»                                       | Niedrig    | Nur bei «Etwas anderes» zeigen                                           | S       |
| 18  | Andere Aktivität  | Dauer nur per Tastatur                                                                                    | Niedrig    | Schnellwahl 30, 60, 90, 120 Min.                                         | S       |
| 19  | Andere Aktivität  | «Aktivität eintragen» angeschnitten und teils vom Badge verdeckt                                          | Mittel     | Button unten fixieren                                                    | S       |
| 20  | Woche nach Ersatz | Die Liste zeigt weiter die ursprüngliche Übung statt des Turniers                                         | **Hoch**   | Karte umschreiben: «Privates Turnier · 120 Min. (statt Ausdauerlauf)»    | M       |
| 21  | Woche nach Ersatz | Meldung verdeckt und mit falschem Text («Wie war die Übung?» nach einem Turnier)                          | **Hoch**   | Link weglassen oder umformulieren                                        | S       |
| 22  | Woche nach Ersatz | Belohnung motiviert: XP, Level und Abzeichen sofort sichtbar                                              | Gut gelöst | –                                                                        | –       |
| 23  | Fortschritt       | XP-Regeln transparent, auch dass Auslassen nichts abzieht. Nimmt Druck weg                                | Gut gelöst | –                                                                        | –       |
| 24  | Fortschritt       | Pause für die ganze Woche ohne Rückfrage und ohne Info an den Trainer                                     | Niedrig    | Bestätigung mit Grund, Trainer informieren                               | S       |
| 25  | Profil            | «Frage 1 von 4» auf einer einzigen Seite                                                                  | Niedrig    | Echte Schritte oder Nummern weglassen                                    | S       |
| 26  | Profil            | Keine Bestätigung nach dem Speichern                                                                      | Mittel     | Meldung «Profil gespeichert» und Hinweis, ob sich der Plan anpasst       | S       |
| 27  | Trainer-Bereich   | Untertitel nennt immer denselben Spieler                                                                  | Mittel     | Untertitel entfernen oder «Team-Übersicht»                               | S       |
| 28  | Trainer-Bereich   | Zwei Konzepte auf einer Seite: Pläne aller Spieler und Einheiten eines Spielers                           | Mittel     | Einzeleinheiten auf die Seite des Spielers verschieben                   | M       |
| 29  | Trainer-Bereich   | Gute Übersicht pro Spieler. Tipp: Badge bei neuem Feedback oder ausgelassenen Einheiten                   | Gut gelöst | –                                                                        | –       |
| 30  | Trainingsplan     | Einheiten lassen sich nicht anklicken, der Weg zum Ersetzen liegt weit unten                              | **Hoch**   | «Ersetzen» pro Einheit oder ganze Karte anklickbar, mit gewähltem Tag    | M       |
| 31  | Trainingsplan     | Profil auf einen Blick über dem Plan                                                                      | Gut gelöst | –                                                                        | –       |
| 32  | Woche anpassen    | Reihenfolge umgekehrt: zuerst Übungssuche, dann «Was willst du ändern?»                                   | Mittel     | Zuerst den Tag wählen, dann die Übung                                    | S       |
| 33  | Woche anpassen    | 18 Übungen in einer langen Liste, unpassende mitten drin                                                  | Mittel     | Passende oben, unpassende eingeklappt, nach Kategorie                    | M       |
| 34  | Woche anpassen    | Filter missverständlich, er betrifft nur den Ort                                                          | Niedrig    | Umbenennen und auf Ort, Niveau und Position anwenden                     | S       |

Dazu ohne Nummer, Priorität hoch: Testdaten vor jeder Testperson zurücksetzen (S).

## Übergreifende Punkte

- **Navigation:** keine feste Navigation. Eine Tab-Leiste wäre auf dem Handy schneller.
- **Rückmeldungen:** ein Muster für alle Aktionen. Manche bestätigen mit «Rückgängig», andere gar nicht.
- **Wortwahl:** «Einheit», «Übung», «Training» und «Aktivität» sind gemischt. Glossar: Einheit = geplant, Aktivität = selbst eingetragen.
- **Gamification fair halten:** Jubel und Abzeichen dürfen beim Wiederholen nicht mehrfach erscheinen.
- **Barrierefreiheit:** Statusfarben mit Icon und Text unterscheiden, Kontrast der grauen Texte prüfen.
- **Trainer-Sicht:** In der Übersicht ist nicht sichtbar, wer Feedback gab oder Einheiten ausliess.
- **Gut:** Rückgängig bei allen Statuswechseln.
