# Issue-Entwürfe Paket 18 (lokal, noch nicht auf GitHub)

> Entwürfe zum Anlegen durch mich. Nummern vergibt GitHub; hier stehen absichtlich keine.

## Ganzkörper-Illustration in Profil und Enthüllung

- **Ziel:** Die acht frei wählbaren Looks erscheinen als Anime-Illustration in Profil › Ganzkörper und in der
  Enthüllung, ohne die echte Ausrüstung zu verfälschen.
- **Akzeptanzkriterien:**
  - f1–f4 oben, f5–f8 unten im Bildbogen; jede Figur zeigt ihre eigene Kachel.
  - Ein Wechsel des Looks wechselt die Kachel.
  - Bild fehlt → Vektorfigur, keine leere Fläche.
  - Hinweis «Illustration · Basistrikot für alle Stufen»; angelegte Ausstattung mit Text und Link zur Kabine.
  - Torhüter sehen die Vektorfigur (schwarzes Basistrikot).
  - Kein Laden des Bildes auf anderen Seiten; keine Figur im kleinen Wochenkopf.
  - `tests/e2e/paket18.spec.js` grün in beiden Browserprofilen.

## Nachweismatrix und Dokumentation abgleichen

- **Ziel:** README, KI-Logbuch, Abgabe-Checkliste und Nachweismatrix widersprechen sich nicht.
- **Akzeptanzkriterien:**
  - README-Kopf trennt veröffentlichte Version, Vorschau #52 und lokalen Arbeitsstand.
  - Kap. 3.5 beschreibt den Stand der Runde 2 ohne «läuft».
  - Persönliche Felder bleiben als Fragen offen, nichts erfunden.

## Folgetest ARDOR XI

- **Ziel:** Wirkung von «Heute», Ersatz-Einstieg und Ganzkörper mit Spielern prüfen.
- **Akzeptanzkriterien:**
  - Anzahl Personen: am Schluss fünf (F1 bis F5); Zielgruppe, anonym (Codes), mit Einverständnis.
  - Auswertung in `docs/usability-test.md`; Befunde als Issues.
