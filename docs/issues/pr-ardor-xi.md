# PR-Entwurf: ARDOR XI · Heute, Training, Team (Pakete 10–12)

Basis `main`, Branch `feat/ardor-xi`. Entwurf von Claude Code; Issue-Nummern ergänzen, sobald die Issues A0–A7
angelegt sind ([Entwürfe](ardor-xi.md)).

## Titel

ARDOR XI: Heute, Training mit Saisonreise, Team mit Spieltag (Pakete 10–12)

## Beschreibung

**Was:** Die Gestaltungsentwürfe aus Paket 10 («Heute»), 11 («Saisonreise») und 12 («Team») sind in die App
übernommen. Details: README 4.1.15, [Designentscheide](../designentscheide-ardor-xi.md),
[Testbericht](../testbericht-ardor-xi.md).

- Navigation Heute, Training, Team, Profil; alle bisherigen Seiten bleiben erreichbar
- Trainer-Bereich nur mit Trainer-Code (`TRAINER_CODE`, signiertes Cookie); Spieler wählen sich weiter selbst
- Heute: Spielerkarte mit OVR (Vorschlag), eine Hauptaufgabe je Tageslage, Wochenstreifen, Zusatzmission ohne
  Punkte, Abschluss überspringbar
- Training: Kalender, Saisonreise mit 12 Etappen (offen erst nach Freigabe), freies Training, Kurzversion,
  Generator mit Erholung vor Spieltagen
- Team: Übersicht, Spieltag, Kader, Statistik, Trophäen; Aufgebot, Rückmeldungen (Grund nur für Trainer),
  Terminänderung, Aufstellung erst nach Veröffentlichung, Statistik nur aus bestätigten Spielberichten,
  Ranglisten nur mit Beispieldaten
- Beispielspieler «Abilasan» heisst jetzt «Flügel Test» (gleiche ID)
- Punkteregeln, XP-Regel und bestehende Daten unverändert

**Tests (lokal, Testdatenbank):** voller E2E-Lauf 207 bestanden, 11 übersprungen, 0 fehlgeschlagen (vorher 173);
255 Unit-Tests; Lint und Check ohne Befund. Kein Usability-Test mit Menschen.

**Vor dem Testen der Vorschau:**

- `TRAINER_CODE` (mind. 8 Zeichen) im Netlify-UI setzen, sonst ist der Trainer-Bereich gesperrt
- Personenbilder, Logo und Karte sind nur lokal; die Vorschau zeigt den SVG-Ersatz
- Die Vorschau schreibt wie bisher in die Datenbank aus den Netlify-Einstellungen; neue Sammlungen für Team-Daten
  entstehen beim ersten Speichern

**Offen:** Trainer bestätigt OVR-Formel, Zusatzmission und Gold-Regel (offene Fragen 42–46).

Enthält zusätzlich `7618293` (Nachtrag zum Testbericht Paket 08.5, bisher nur lokal).
