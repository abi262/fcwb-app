# Checkliste Testtag (Usability-Test Runde 2, 17.–20.12.2026)

> Zum Ausdrucken. Gehört zu [docs/usability-test.md](../usability-test.md) und dem
> [Moderationsleitfaden](moderationsleitfaden.md). Kurzfassung pro Person: [Testablauf Runde 2](../testablauf-runde2.md). Vorlage für Runde 2, durchgeführt vom 17. bis 20.12.2026

## Am Vortag

- [x] Getestete Version steht fest: Tag `usability-v2` (T1), ab T2 `usability-v2.1` mit Reset-Button, im README unter «Getestete Version» verlinkt
- [ ] Live-App öffnet sich: https://fcwb-rueckrunde.netlify.app, und oben steht «Trainer-Bereich» (= neue Version ist live)
- [ ] Button «Testdaten zurücksetzen …» unten im Trainer-Bereich ist live (`usability-v2.1`); als Ersatz `npm run seed` lokal (Zugang in `.env`)
- [ ] Pro Person ein PDF ausgedruckt: [Spieler](aufgabenblatt-runde2.pdf) (5 Seiten) oder [Trainer](aufgabenblatt-runde2-trainer.pdf)
      (4 Seiten). Die letzte Seite (Protokoll) abtrennen und selbst behalten, T-Nummer eintragen
- [ ] 1× Moderationsleitfaden und diese Checkliste ausgedruckt
- [ ] QR-Code auf dem Ausdruck mit dem Handy geprüft
- [ ] Termine mit den Testpersonen bestätigt (Spieler mit verschiedenen Positionen, Trainer für S7/S12)
- [ ] Zweite Person für das Protokoll angefragt (optional)

## Mitnehmen

- [ ] Eigenes Handy (für den Reset im Trainer-Bereich; Laptop nur als Ersatz für den Seed) geladen, Ladekabel/Powerbank
- [ ] Stoppuhr (Handy der Protokollperson oder Uhr)
- [ ] Kugelschreiber, Klemmbrett, Ausdrucke
- [ ] Mobile Daten bzw. WLAN-Zugang geprüft

## Vor jeder Testperson

- [ ] Daten zurücksetzen: im Trainer-Bereich ganz unten «Testdaten zurücksetzen …» und bestätigen (ab `usability-v2.1`; Ersatz: `npm run seed` am Laptop). Gleicher Startzustand für alle; kontrollieren: «Abilasan» 1 von 3, «Stürmer Test» «Profil fehlt noch»
- [ ] Auf dem Testgerät die Spielerauswahl zurücksetzen: privates Fenster öffnen oder Cookies der Seite löschen,
      und den ersten Spieler («Abilasan») vorwählen
- [ ] Vor Aufgabe 6 (S11): neues privates Fenster öffnen, damit die App mit «Wer bist du?» startet
- [ ] Vor Aufgabe 5 (S8) auf dem Aufgabenblatt und im Protokoll den Tag ankreuzen, dessen Einheit **noch offen** ist.
      Testtag Do/Fr: meist «Mittwoch», Sa/So: meist «Freitag» (Begründung: [Abschnitt 10.2](../usability-test.md#102-gezielt-beobachten))
- [ ] Wochentag notieren und prüfen, was die gelbe Karte anzeigt («Heute» / «Nächste · …» / «Nachholen · …»)
- [ ] Niemand sonst nutzt die App während des Tests
- [ ] Neue Protokollvorlage mit T-Nummer beschriftet; Stoppuhr auf 0
- [ ] Einverständnis unterschrieben, Kreuze für Aufnahme/Zitate geprüft

## Nach jeder Testperson

- [ ] Protokoll vervollständigen (Zeit, Gerät, Erfolg ja/teilweise/nein, Art der Hilfe, Zitate) solange die Erinnerung frisch ist
- [ ] Protokoll, SUS und Kano in [resultate.json](resultate.json) übertragen; `npm run auswertung` rechnet die Tabellen aus
- [ ] Auffälligkeiten als Befund-Kandidat (7.4) notieren

## Nach dem Testtag

- [ ] Nochmals die Testdaten zurücksetzen, damit die Live-App sauber startet
- [ ] Protokolle in docs/usability-test.md übertragen (ohne Namen), Papier sicher aufbewahren
- [ ] Befunde mit Schwere kritisch/mittel als GitHub-Issues anlegen
- [ ] README Kap. 3.5 ausfüllen
