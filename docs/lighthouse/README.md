# Lighthouse- und Barrierefreiheits-Check

Werkzeug: Lighthouse 12 (Kommandozeile, Chromium, **mobile Emulation**: Moto G Power, gedrosseltes 4G).
Befehl: `npx lighthouse <URL> --only-categories=performance,accessibility,best-practices,seo`.
Die HTML-Berichte in diesem Ordner lassen sich direkt im Browser öffnen.

## Messung 1 – Live-App vor den Verbesserungen (04.12.2026)

| Seite                   | Performance | Accessibility | Best Practices | SEO | Bericht                                                        |
| ----------------------- | ----------- | ------------- | -------------- | --- | -------------------------------------------------------------- |
| Wochenübersicht `/`     | 94          | 95            | 100            | 90  | [live-2026-12-04-start.html](live-2026-12-04-start.html)       |
| Formular `/trainer/neu` | 100         | 95            | 100            | 90  | [live-2026-12-04-formular.html](live-2026-12-04-formular.html) |

Kennzahlen Wochenübersicht: First Contentful Paint 1.3 s, Largest Contentful Paint 1.4 s, Total Blocking Time 0 ms,
Cumulative Layout Shift 0.003.

**Befunde und Massnahmen**

| Befund                                  | Ursache                                                                                             | Massnahme                                                                                        |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Kontrast zu gering (Accessibility)      | Kleine Zeile «FCWB · 2. Mannschaft · Rückrunde» im Header mit `opacity: 0.9` → 4.2:1 statt 4.5:1    | Volle Deckkraft (weiss auf Blau 4.8:1). Wird zusätzlich automatisch im E2E-Test mit axe geprüft. |
| Keine Meta-Beschreibung (SEO)           | fehlte in `app.html`                                                                                | Beschreibung ergänzt                                                                             |
| Serverantwort 3.4 s auf `/`             | «Kaltstart»: Die Netlify-Funktion startet nach einer Pause neu und verbindet sich mit MongoDB Atlas | Bewusst belassen (Gratis-Plan). Bei weiteren Aufrufen antwortet der Server schnell.              |
| Cache-Dauer statischer Dateien (11 KiB) | Netlify-Standard                                                                                    | Vernachlässigbar, keine Massnahme                                                                |

## Messung 2 – Live-App nach dem Merge der Verbesserungen

Die Deploy Preview (PR #7, 04.12.2026) läuft und zeigt die Beispieldaten aus `fcwbDB_preview`. Für Lighthouse
eignet sie sich aber nicht: Netlify schützt Deploy Previews, nicht eingeloggte Besucher erhalten HTTP 401 und
Lighthouse würde nur die Login-Seite messen. Deshalb habe ich nach dem Merge nochmals auf der Live-App gemessen
(04.12.2026, gleiche Einstellungen wie Messung 1).

| Seite                   | Performance | Accessibility | Best Practices | SEO | Bericht                                                                        |
| ----------------------- | ----------- | ------------- | -------------- | --- | ------------------------------------------------------------------------------ |
| Wochenübersicht `/`     | 100         | 100           | 100            | 100 | [live-2026-12-04-nachher-start.html](live-2026-12-04-nachher-start.html)       |
| Formular `/trainer/neu` | 100         | 100           | 100            | 100 | [live-2026-12-04-nachher-formular.html](live-2026-12-04-nachher-formular.html) |

Kennzahlen Wochenübersicht: First Contentful Paint 1.3 s, Largest Contentful Paint 1.5 s, Total Blocking Time 0 ms,
Cumulative Layout Shift 0.003. Accessibility steigt dank besserem Kontrast im Header von 95 auf 100, SEO dank
Meta-Beschreibung von 90 auf 100. Performance hängt vom Kaltstart der Netlify-Funktion ab und schwankt etwas.

## Manuelle Prüfung Barrierefreiheit (04.12.2026)

| Kriterium     | Ergebnis                                                                                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Labels        | Alle Formularfelder haben ein sichtbares `<label>`; Schritte 1–3 mit unsichtbarem Label. Fehler mit `aria-invalid` + `aria-describedby` am Feld verknüpft. |
| Kontrast      | Text ≥ 4.5:1 (axe-Test ohne Befund auf `/`, `/trainer`, `/trainer/neu`); Status immer mit Text **und** Farbe.                                              |
| Fokus         | Fokusring dunkelblau (6.3:1), im Header weiss; nach einem Formularfehler springt der Fokus neu auf das erste fehlerhafte Feld.                             |
| Touch-Grössen | Buttons mind. 48 px, Links mind. 44 px hoch. Korrigiert: Link «Zum Trainer-Bereich» war nur ca. 41 px hoch.                                                |
| Rückmeldungen | Meldungen mit `role="status"` bzw. `role="alert"`; Buttons zeigen beim Speichern «Wird gespeichert …» (`aria-busy`).                                       |
| Sprache       | `lang="de-CH"`, Seitentitel pro Seite.                                                                                                                     |
