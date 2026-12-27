# Paket 26 · Issue- und PR-Entwurf (27.12.2026)

Mit meiner Freigabe angelegt als [#60](https://github.com/abi262/fcwb-app/issues/60) und [#61](https://github.com/abi262/fcwb-app/issues/61). Der PR-Teil ist noch offen.

## Issue 1

**Titel:** Abgabe-Audit und Dokumentation (Paket 26)

**Beschreibung:** Angaben in README und Nachweisen sind veraltet, Testresultate und persönliche Angaben fehlen.

**Abnahme:**

- [ ] README-Kopf, Testzugänge und Routen entsprechen der aktuellen App
- [ ] Resultate der Evaluation stehen bei den betroffenen Erweiterungen, Lücken sind offen benannt
- [ ] Eigenleistung, KI-Werkzeuge und Reflexion sind eingetragen und von mir bestätigt
- [ ] Drehbuch passt zur App, der Weg zur Veröffentlichung ist beschrieben
- [ ] Interne Links funktionieren

## Issue 2

**Titel:** Erfundene Beispielranglisten aus der Statistik entfernen (Frage 77)

**Beschreibung:** Neben der freiwilligen Rangliste der Woche verwirren vier Listen mit erfundenen Werten.

**Abnahme:**

- [ ] Team › Statistik zeigt keine erfundenen Ranglisten mehr
- [ ] Spielstatistik aus bestätigten Berichten und Rangliste der Woche bleiben
- [ ] Ein E2E-Test prüft das in beiden Browsern

## Issue 3 (Entwurf, noch nicht angelegt)

**Titel:** Kurzes Willkommen beim Beispielprofil (Befund F-B1)

**Beschreibung:** F1 und F5 war im Folgetest unklar, wofür die App ist und wo man beginnt. Beim Beispielprofil fehlte die gewählte Massnahme.

**Abnahme:**

- [ ] «Heute» erklärt beim Beispielprofil in zwei Sätzen Zweck und ersten Schritt
- [ ] Nach «Verstanden» erscheint die Karte nicht mehr
- [ ] Der Nachtest zeigt, ob neue Personen den Einstieg finden

## Vorgeschlagene Commits

1. `fix: remove invented example rankings` (Issue 2)
2. `chore: fix false alarm of the repo check, longer CI limit` (Issue 1)
3. `docs: README and evidence for submission` (Issue 1)

Ziel ist der bestehende PR [#59](https://github.com/abi262/fcwb-app/pull/59), damit es nur einen Vorschau-Build gibt.
