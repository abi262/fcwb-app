# Checkliste Testtag (Usability-Test, 14.–20.12.2026)

> Zum Ausdrucken. Gehört zu [docs/usability-test.md](../usability-test.md) und dem
> [Moderationsleitfaden](moderationsleitfaden.md). Datum und Ort des Testtags: 🔲

## Am Vortag

- [ ] Getestete Version steht fest: Tag `usability-v1`, im README unter «Getestete Version» verlinkt
- [ ] Live-App öffnet sich: https://fcwb-rueckrunde.netlify.app
- [ ] `npm run seed` funktioniert lokal (Zugang in `.env`)
- [ ] Ausgedruckt pro Person: Einverständniserklärung, Protokollvorlage (Abschnitt 6), SUS (6.1), Kano (6.2, nur
      Spieler); dazu 1× Moderationsleitfaden und diese Checkliste
- [ ] Termine mit den Testpersonen bestätigt (Spieler mit verschiedenen Positionen, Trainer für S7/S12)
- [ ] Zweite Person für das Protokoll angefragt (optional)

## Mitnehmen

- [ ] Laptop (für den Seed) und eigenes Handy geladen, Ladekabel/Powerbank
- [ ] Stoppuhr (Handy der Protokollperson oder Uhr)
- [ ] Kugelschreiber, Klemmbrett, Ausdrucke
- [ ] Mobile Daten bzw. WLAN-Zugang geprüft

## Vor jeder Testperson

- [ ] Daten zurücksetzen: `npm run seed` (gleicher Startzustand für alle)
- [ ] Auf dem Testgerät die Spielerauswahl zurücksetzen: privates Fenster öffnen oder Cookies der Seite löschen,
      damit die App mit «Wer bist du?» startet
- [ ] Wochentag notieren und prüfen, was die gelbe Karte anzeigt («Heute» / «Nächste · …» / «Nachholen · …»)
- [ ] Niemand sonst nutzt die App während des Tests
- [ ] Neue Protokollvorlage mit T-Nummer beschriftet; Stoppuhr auf 0
- [ ] Einverständnis unterschrieben, Kreuze für Aufnahme/Zitate geprüft

## Nach jeder Testperson

- [ ] Protokoll vervollständigen (Zeit, Erfolg ja/teilweise/nein, Zitate) solange die Erinnerung frisch ist
- [ ] SUS-Wert ausrechnen und in 7.2 eintragen; Kano-Antworten in 7.3 zählen
- [ ] Auffälligkeiten als Befund-Kandidat (7.4) notieren

## Nach dem Testtag

- [ ] Nochmals `npm run seed`, damit die Live-App sauber startet
- [ ] Protokolle in docs/usability-test.md übertragen (ohne Namen), Papier sicher aufbewahren
- [ ] Befunde mit Schwere kritisch/mittel als GitHub-Issues anlegen
- [ ] README Kap. 3.5 ausfüllen
