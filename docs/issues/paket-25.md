# Paket 25 · Issue- und PR-Entwurf

Nichts davon ist auf GitHub angelegt. Die Nummer vergibt GitHub; danach die Commits «issue pending» im PR-Text zuordnen.

## Issue

**Titel:** Freiwillige Rangliste der Woche aus dem Wochenplan (Paket 25)

**Beschreibung:** Die Rangliste ist nach dem Kano im Folgetest (n = 5) die gewählte Erweiterung. Bisher zeigt die App nur erfundene Beispiele.
Weg vom früheren Entscheid dagegen bis hierher: [Designentscheide 25](../designentscheide-25.md).

**Abnahme:**

- [ ] Gezählt werden nur geschaffte Einheiten aus dem Wochenplan der laufenden Woche
- [ ] Teilnahme ist standardmässig aus und jederzeit umkehrbar
- [ ] Von Spielern, die nicht mitmachen, steht nichts in der Antwort des Servers
- [ ] Pause, Verletzung und Gründe erscheinen nie
- [ ] Gleich viele Einheiten ergeben den gleichen Platz, die Regel steht auf der Seite
- [ ] XP, Saisonpunkte, Trikots und Spielstatistik sind unverändert
- [ ] Bei 320 bis 1280 px und mit 200 % Text läuft nichts über den Rand, axe ohne Befund

## Pull Request

Paket 25 baut auf Paket 24 auf. Möglich ist ein eigener PR nach dem [Redesign-PR](paket-24.md) oder ein gemeinsamer.

**Titel:** Freiwillige Rangliste der Woche

**Basis:** `main` nach dem Redesign-PR · **Branch:** `feat/paket-25-rangliste` · nicht squashen

**Was sich ändert:**

- Neue Seite «Rangliste der Woche» im Team, Teilnahme standardmässig aus
- Beispieldaten: vier erfundene Kaderspieler machen mit
- Kein neues Paket, keine Änderung an Punkten und Statistik

**Prüfung:** [Prüfbericht 25](../testbericht-ardor-xi-25.md). Kein echtes Handy, kein Screenreader, kein Test mit Menschen.

**Grenze:** Ohne Login beweist die Einstellung nicht, wer zugestimmt hat. Nur Beispieldaten.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
