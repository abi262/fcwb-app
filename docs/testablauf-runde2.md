# Testablauf Runde 2 (zum Abhaken, pro Testperson)

> Kurzfassung für den Testtag 18.–20.12.2026 ([#38](https://github.com/abi262/fcwb-app/issues/38)). Gilt ab T2, Version
> `usability-v2.1`: gleich wie T1 (`usability-v2`), dazu der Button «Testdaten zurücksetzen». Details stehen in den
> bestehenden Vorlagen, hier nur verlinkt: [Checkliste Testtag](usability/checkliste-testtag.md) ·
> [Moderationsleitfaden](usability/moderationsleitfaden.md) · [Einverständnis](usability/einverstaendnis.md) ·
> Aufgabenblatt [Spieler](usability/aufgabenblatt-runde2.pdf) / [Trainer](usability/aufgabenblatt-runde2-trainer.pdf) ·
> Szenarien S1–S12 in [usability-test.md, Abschnitt 4](usability-test.md).

Testperson: T\_\_\_\_ · Rolle: ☐ Spieler ☐ Trainer · Datum: \_\_\_\_\_\_\_\_ · Wochentag: \_\_\_\_ · Gerät/Browser: \_\_\_\_\_\_\_\_\_\_\_\_

## 1. Vor jeder Person (ca. 3 Min.)

- [ ] Handy-Hotspot an, Laptop verbunden
- [ ] `npm.cmd run seed` im Projektordner. **Achtung:** geht auf `fcwbDB`, die Datenbank der Live-App, und löscht alle
      Einträge aller Spieler. Ersatz ohne Laptop: Trainer-Bereich → ganz unten «Testdaten zurücksetzen …» → «Ja, zurücksetzen»
- [ ] App kurz kontrollieren: «Abilasan» zeigt «1 von 3», «Stürmer Test» zeigt im Trainer-Bereich «Profil fehlt noch»
- [ ] Testgerät: neues privates Fenster, «Abilasan» wählen
- [ ] Wochentag prüfen. Fr: gelbe Karte «Heute · Freitag». Sa/So: «Nachholen · Mittwoch». Auf dem Blatt bei Aufgabe 5
      ankreuzen, welcher Tag **noch offen** ist: Fr → ☐ Mi, Sa/So → ☐ Fr
- [ ] Protokoll (letzte Seite des PDFs) mit T-Nummer beschriftet, Stoppuhr auf 0

## 2. Begrüssung und Einverständnis (ca. 3 Min.)

- [ ] Begrüssung nach [Leitfaden](usability/moderationsleitfaden.md): «Wir testen die App, nicht dich», laut denken
- [ ] [Einverständnis](usability/einverstaendnis.md) unterschrieben
- [ ] Anonyme Zitate: ☐ ja ☐ nein · Bildschirmaufnahme: ☐ ja ☐ nein

## 3. Szenarien

**Spieler:** Aufgaben 1–6 = S1, S2, S3, S4, S8, S11 (vor Aufgabe 6 neues privates Fenster). Optional S12 als Bonus.
**Trainer:** S12 (Trainer-Bereich finden, Plan zuweisen, Montag ersetzen), danach S7 (Einheit eintragen).

| Szenario                      | Erfolg (ja / teilw. / nein) | Hilfe nötig (nein / welche) | Weg (erster Tipp, Umwege) | Zitat (nur wenn erlaubt) |
| ----------------------------- | --------------------------- | --------------------------- | ------------------------- | ------------------------ |
| S1 Was steht an               |                             |                             |                           |                          |
| S2 Erledigt                   |                             |                             |                           |                          |
| S3 Korrigieren                |                             |                             |                           |                          |
| S4 Keine Zeit                 |                             |                             |                           |                          |
| S8 Turnier (☐ Mi ☐ Fr)        |                             |                             |                           |                          |
| S11 Einrichten                |                             |                             |                           |                          |
| S12 Trainer: Plan und Ersatz  |                             |                             |                           |                          |
| S7 Trainer: Einheit eintragen |                             |                             |                           |                          |

## 4. Danach (ca. 10 Min.)

- [ ] Feedback Grid (vier Felder auf dem Protokoll): gut · gestört · Ideen · unklar
- [ ] SUS (alle), [Fragebogen 6.1](usability-test.md#61-sus-fragebogen-nach-allen-szenarien-auf-papier-oder-formular-ca-2-min)
- [ ] Kano (nur Spieler), [Fragebogen 6.2](usability-test.md#62-kano-fragebogen-nur-spieler-nach-dem-sus-ca-6-min)
- [ ] Danke sagen; Protokoll sofort vervollständigen
- [ ] Werte in [resultate.json](usability/resultate.json) übertragen, `npm.cmd run auswertung`

## 5. Bekannte Stolpersteine aus dem Prüflauf (18.12.2026)

Geprüft lokal mit den Seed-Daten (Testdatenbank, nicht live), Wochentag Fr und Sa. Nur Hinweise für die Moderation, nichts
davon wird vor Ende der Runde geändert.

- **S8 am Freitag nach S4:** Ist die Freitags-Einheit ausgelassen, fehlt dort «Andere Aktivität». Am Freitag darum S8 auf
  Mittwoch; wählt die Person trotzdem Freitag, geht es erst nach «Wieder als offen markieren».
- **Sa/So:** Keine Karte heisst «Heute». S1–S4 laufen über den Mittwoch («Nachholen · Mittwoch», Button «Auslassen»
  statt «Heute auslassen»), S8 über den Freitag.
- **S8:** Nach dem Eintragen fragt die App «Wie war die Übung?», und die Karte zeigt weiter den geplanten Titel (E1 #20, #21).
- **S2/S3/S4:** Die Meldung mit «Rückgängig» steht unter der Wochenliste (E1 #8).
- **S7:** Eine neue Einheit erscheint immer bei «Abilasan» (erster Spieler), auch wenn gerade ein anderer Spieler gewählt
  ist (laut Code: `createEinheit` in `src/lib/db.js` speichert keinen Spieler). Passt zum Kopf «Einheiten für Abilasan» (E1 #27).
- **S12:** Ersetzt man den Montag durch dieselbe Übung wie am Freitag, zeigt «Diese Woche» am Freitag die alte Übung,
  «Alle Wochen» aber eine andere («Sprünge für den Antritt»).
- **S11:** Danach ist die Woche leer («Für diese Woche sind noch keine Einheiten geplant») – so gewollt (G3).
