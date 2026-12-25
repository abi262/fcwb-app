# Issue-Entwürfe Redesign «Laser-Cyan» (nicht auf GitHub angelegt)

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

### P4 · Woche zeigt die echte Aktivität als Titel (E1 #20)

- «Privates Turnier, 35 Min.» als Titel, «statt …» darunter, Status mit Icon und Text.

## Kür

### K1 · Rangliste der Woche (Kano K7, Entscheid zur Messgrösse offen)

- Teamziel steht darüber, Neustart am Montag, kein letzter Platz, Teilnahme abschaltbar, Pause ohne Nachteil.
- Der Server sendet nur Daten von Spielern, die mitmachen.

### K2 · Reiter Woche, Entdecken, Team, Ich (Kano K9, offen)

- Alte Adressen funktionieren weiter. Kein Funktionsverlust.

### K3 · Entdecken mit Bonus-Training (Kano K8, Regel offen)

- 50 % XP und höchstens zwei pro Woche, serverseitig geprüft, ohne rückwirkende Änderung.

### K4 · Spielerkarte mit Radar und Fussball-Rängen (Typensystem offen)

- XP-Schwellen unverändert. Werte stehen auch als Text da.

### K5 · Rückrunden-Weg

- Zwölf Etappen aus der bestehenden Saisonreise, Ziel Rückrundenstart, Pause-Woche ohne Lücke.

## Reihenfolge

P1, P2, P4, P3, danach K1. K2 bis K5 erst nach den offenen Entscheiden.
