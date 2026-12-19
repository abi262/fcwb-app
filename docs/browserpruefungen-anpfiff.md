# Eigene Browserprüfungen · Anpfiff-Vorschau

Diese Prüfungen hat der KI-Assistent selbst im Browser gemacht. Es sind **keine Usability-Ergebnisse**: Ob echte
Testpersonen etwas finden oder verstehen, zeigt erst der nächste Test. Automatisierte Tests stehen getrennt im
README (Kapitel Tests).

- Branch: `feat/anpfiff-vorschau` (lokal, nicht gepusht)
- Umgebung: Produktions-Build (`npm run preview`) gegen die Testdatenbank `fcwbDB_test`, vorher auf die
  Beispieldaten zurückgesetzt; «heute» = Mittwoch (`FCWB_HEUTE=Mi`); Profil «Testspieler»
- Browser: eingebauter Browser der Claude-Desktop-App (Chromium), Ansicht 360 × 740 px

## B1 · «Andere Aktivität eintragen» bei 360 px (19.12.2026)

**Anlass:** T2 hat in Runde 2 den Einstieg für ein privates Turnier nicht gefunden. Der Link hiess «Andere Aktivität»
und war ein reiner Textlink unter den beiden Knöpfen.

**Änderung:** Der Link heisst jetzt «Andere Aktivität eintragen» und sieht wie ein Knopf aus (Rahmen, volle Breite,
48 px hoch). Er steht in derselben Leiste wie «Als erledigt markieren» und «Auslassen»; die Leiste bleibt beim
Scrollen unten sichtbar. Reihenfolge und Text der beiden bestehenden Knöpfe sind unverändert. Datei:
`src/routes/einheiten/[id]/+page.svelte`.

| Prüfpunkt                                                                                                                                                  | Ergebnis  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Detail «Antritt und Sprint» (Freitag, offen): «Als erledigt markieren», «Auslassen» und «Andere Aktivität eintragen» ohne Scrollen sichtbar, je 48 px hoch | bestanden |
| Kein seitliches Scrollen (Seitenbreite 360 px)                                                                                                             | bestanden |
| Neben dem neuen Knopf «Mit Timer trainieren» (unter den Schritten) bleibt die Leiste mit allen drei Aktionen sichtbar                                      | bestanden |
| «Privates Turnier», 120 Min. eintragen → Wochenübersicht «2 von 3», +90 XP (Obergrenze pro Aktivität)                                                      | bestanden |
| Nach dem Neuladen: Freitag steht genau einmal in der Woche, Status «Ersetzt»; insgesamt 3 Einheiten, nur eine «Ersetzt»                                    | bestanden |
| Detailseite zeigt «Privates Turnier, 120 Min.» genau einmal                                                                                                | bestanden |
| «Wieder als offen markieren» → Status «Offen», kein Turnier mehr; die drei Aktionen sind wieder direkt erreichbar                                          | bestanden |

**Beobachtung für den Folgetest:** In der Wochenübersicht steht beim ersetzten Tag nur «Ersetzt», nicht
«Privates Turnier». Die Art der Aktivität sieht man erst auf der Detailseite. Ob das Testpersonen stört, ist offen.

**Automatisiert abgesichert:** `tests/e2e/ersatz.spec.js`, Test «360 px: «Andere Aktivität eintragen» neben Erledigen
und Auslassen, Turnier genau einmal» (iPhone- und Desktop-Profil). Letzter Gesamtlauf: 120 bestanden, 6 übersprungen.

**Für den Folgetest (Aufgabe S8, Turnier statt Übung):** Beobachten, ob T2 bzw. die nächste Testperson den Knopf
«Andere Aktivität eintragen» ohne Hilfe findet und wie lange es dauert. Ergebnis hier **nicht** eintragen, sondern in
`docs/usability-test.md`.
