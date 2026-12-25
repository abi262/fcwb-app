# Issues Redesign «Laser-Cyan» (P1–P4 angelegt als #53–#56, Kür nur Entwurf)

Grundlage: [Entwurf](../entwurf/README.md). Nummern vergibt GitHub. Umsetzung erst nach meiner Freigabe.
Für alle gilt: Lint, Check, Vitest und E2E gegen die lokale `fcwbDB_test` grün, 320 und 360 px ohne seitliches Scrollen,
Vorher/Nachher-Screenshots, keine neue Abhängigkeit.

## Pflicht

### P1 · Statusmeldungen immer sichtbar (E1 #4, #8, #21)

- Meldung ist auf jeder Seite das erste Element und bleibt beim Scrollen oben stehen.
- E2E: Bei 360 × 740 liegt sie nach jeder Aktion aus der Messtabelle ganz im sichtbaren Bereich.
- «Rückgängig» funktioniert auch ohne JavaScript. Kein «Wie war die Übung?» nach einer anderen Aktivität.

### P2 · «Andere Aktivität» gleichwertig (E1 #11, T2/S8)

- Drei gleich grosse Aktionen auf der Einheit; «Erledigt» und «Andere Aktivität» gleich gestaltet.
- Bei 360 px alle drei ohne Scrollen sichtbar, mit und ohne Badge.

### P3 · Farben «Laser-Cyan»

- Farbrollen in `src/app.css` gemäss Kontrasttabelle, keine festen Farben in Komponenten.
- `tests/e2e/design.spec.js` (axe) grün auf jeder Seite.

### P4 · Heute zeigt die echte Aktivität als Titel (E1 #20)

- «Privates Turnier, 35 Min.» als Titel, «statt …» darunter, Status mit Icon und Text.

## Kür

### K1 · Rangliste der Woche (Kano K7)

- Zählt geschaffte Einheiten, nicht XP. Teilnahme standardmässig aus. Gleiche Anzahl, gleicher Platz.
- Teamziel (Satz des Trainers) steht darüber, Neustart am Montag, Pause ohne Nachteil.
- Der Server sendet nur Daten von Spielern, die mitmachen.
- Vorher klären: Zählen freiwillige Einheiten mit?

### K2 · Layout und Stil der Reiter Heute, Training, Team, Profil

- Namen, Adressen und Funktionen bleiben. Bonusregel unverändert.

### K3 · Spielerkarte mit Radar und neuen Levelnamen

- Junior, Talent, Stammspieler, Leistungsträger, Teamstütze, Vereinslegende. XP-Schwellen unverändert.
- Nur die bestehenden Spielertypen. Werte stehen auch als Text da.
- Vorher klären: «Vereinslegende» heisst auch eine Trikot-Sonderedition.

### K4 · Saisonreise als Weg

- Zwölf bestehende Etappen, Ziel Rückrundenstart, Pause-Woche ohne Lücke.

## Reihenfolge

P1, P2, P4, P3 (umgesetzt am 25.12.2026, lokal), danach K1 bis K4 nach eigener Freigabe.
