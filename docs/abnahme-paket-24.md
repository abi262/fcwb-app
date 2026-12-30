# Abnahme Paket 24 und 25 und Prüfung auf dem Handy

**Historisch (Paket 24 und 25), wird nicht mehr nachgeführt.** Leere Felder heissen: nicht einzeln geprüft.

**Stand 27.12.2026:** Paket 24 und 25 in der lokalen Vorschau (`eb24e64`) von mir gesamthaft angenommen («passt so»). Die
einzelnen Zeilen habe ich dabei nicht abgehakt.

**Nachtrag 27.12.2026:** Ich habe die Version mit Paket 24 und 25 auf dem Windows-Computer und auf dem eigenen iPhone durchgeklickt. Was ich
geprüft habe, steht im [KI-Logbuch](ki-einsatz.md#schlusskontrolle-durch-mich-paket-24-und-25). Die einzelnen Punkte unten (Querformat, grosse
Systemschrift, VoiceOver, Mobilfunknetz) habe ich nicht einzeln bestätigt, sie bleiben darum offen. Das ist meine Kontrolle, kein Nutzertest.

## 1. Abnahme am Computer (höchstens 20 Minuten)

Lokale Vorschau mit Testdaten öffnen, Fenster schmal ziehen (etwa Handybreite), «Beispielprofil wählen» → «Flügel mit laufender Woche».

| Min. | Wo                                                    | Was stimmen muss                                                             | OK? |
| ---- | ----------------------------------------------------- | ---------------------------------------------------------------------------- | --- |
| 2    | Profil › Ganzkörper                                   | Haare, Hals, Trikot, Hose und Schuhe sind vollständig                        | 🔲  |
| 2    | Profil › Spielerkarte bearbeiten                      | Andere Figur wählen und speichern: Sie erscheint in Profil, Kabine und Heute | 🔲  |
| 2    | Kabine › Trikot-Show ansehen, Stufen E, A, S, SS, SSS | Jedes Trikot sitzt am Körper, bei SSS liegen die Flügel hinten               | 🔲  |
| 1    | Heute                                                 | Nächste Einheit zuoberst, Laser-Cyan nur für Wichtiges                       | 🔲  |
| 2    | Einheit öffnen                                        | Erledigt, Rückgängig, Andere Aktivität, Auslassen                            | 🔲  |
| 1    | Training › Saisonreise                                | Etappe antippen: Die Seite springt nicht nach oben                           | 🔲  |
| 1    | Team › Statistik                                      | Spielstatistik getrennt, erfundene Ranglisten als Beispieldaten beschriftet  | 🔲  |
| 1    | Team › Rangliste der Woche                            | Am Anfang aus. Zwei teilen Platz 1, die Erklärung ist verständlich           | 🔲  |
| 1    | dort «In der Rangliste mitmachen»                     | Mein Platz erscheint nur für mich, «Rückgängig» entfernt ihn                 | 🔲  |
| 2    | Trainer-Bereich                                       | Einheit erfassen, Fehler am Feld, Aufstellung                                | 🔲  |
| 2    | [Vorher und Nachher](designentscheide-24.md)          | Die Änderung gefällt mir                                                     | 🔲  |

«Heute» richtet sich nach dem echten Datum. Am Wochenende kann deshalb eine andere Karte zuoberst stehen als unter der Woche.

## 2. Prüfung auf dem eigenen Handy

Erst nach dem Push über die Netlify-Vorschau möglich. Gerät und Browser: 🔲 · Datum: 🔲 · Commit: 🔲

- [ ] «Heute», Profil und Kabine laden vollständig, Bilder sind scharf genug
- [ ] Nichts läuft seitlich über den Rand, auch nicht quer gehalten
- [ ] Alle Knöpfe lassen sich mit dem Daumen gut treffen
- [ ] Die untere Navigation verdeckt nichts Wichtiges
- [ ] Die Tastatur verdeckt beim Formular das aktive Feld nicht
- [ ] Mit grosser Systemschrift bleibt alles lesbar
- [ ] Mit VoiceOver oder TalkBack: Knöpfe haben verständliche Namen, die Meldung wird vorgelesen
- [ ] Im Mobilfunknetz sofort nach dem Laden tippen: Die Eingabe bleibt stehen

## 3. Workflows vor Video und Abgabe

- [ ] **A:** Einheit erledigen, rückgängig machen, später wieder als offen markieren
- [ ] **B:** Einheit auslassen: neutrale Meldung, kein Punkt, rückgängig möglich
- [ ] **C:** Trainer erfasst mit Fehler, speichert, bearbeitet, löscht nach Bestätigung
- [ ] Ohne Trainer-Code ist der Trainerbereich gesperrt
- [ ] Unbekannte Adresse zeigt eine verständliche Fehlerseite
