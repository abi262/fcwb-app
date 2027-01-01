# Paket 24 · Issue- und PR-Entwurf

_Nachtrag 27.12.2026: Angelegt als [#57](https://github.com/abi262/fcwb-app/issues/57), PR [#59](https://github.com/abi262/fcwb-app/pull/59). Der Text darunter ist der Entwurf vom 26.12.2026._

Nichts davon ist auf GitHub angelegt. Die Nummer vergibt GitHub; danach die Commits «issue pending» im PR-Text zuordnen.

## Issue

**Titel:** Ganzkörperansicht vollständig, frühe Eingaben sichern, Qualitätskontrolle (Paket 24)

**Beschreibung:** Der Kopf der Figur ist im Profil abgeschnitten (Rückmeldung der Projektleitung). Zusätzlich gehen auf langsamen Handys
Eingaben verloren, wenn man tippt, bevor die Seite bereit ist.

**Abnahme:**

- [ ] Alle acht Figuren sind mit allen Trikots von den Haaren bis zu den Schuhen sichtbar
- [ ] Profil, Kabine, Erwachen, Vergleich und PNG-Export zeigen dieselbe Figur
- [ ] Eine Eingabe vor dem Start der Seite bleibt erhalten
- [ ] Die Saisonreise bleibt beim Wechsel der Etappe an ihrem Ort
- [ ] Bei 320 bis 1280 px und mit 200 % Text läuft nichts über den Rand
- [ ] Punkte, Ränge und Workflows sind unverändert

## Pull Request (ein PR für Redesign und Paket 24, nach dem Merge von #52)

**Titel:** Redesign «Laser-Cyan» und vollständige Figuren

**Basis:** `main` · **Branch:** `feat/paket-24-ganzkoerper` · nicht squashen, das KI-Logbuch nennt Commit-Nummern

**Was sich ändert:**

- Meldungen stehen immer oben und bleiben sichtbar, closes #53
- «Andere Aktivität» ist gleichwertig mit «Erledigt», closes #54
- Farben «Laser-Cyan», closes #55
- «Heute» zeigt die echte Aktivität als Titel, closes #56
- Figuren vollständig in Profil, Kabine, Erwachen und Export
- Frühe Eingaben gehen nicht mehr verloren, die Saisonreise springt nicht mehr
- Auswertung von T2 im README, refs #39

**Prüfung:** [Prüfbericht 24](../testbericht-ardor-xi-24.md). Kein echtes Handy, kein Screenreader, kein Test mit Menschen.

**Nicht enthalten:** Rangliste aus dem Wochenplan ([Paket 25](paket-25.md)), neue Levelnamen.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
