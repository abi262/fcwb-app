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

## Messung 3 – Live-App nach 4.1.2 und 4.1.3 (08.12.2026)

Nach dem Merge von #18 (Trainingspläne) und #20 (Gestaltung «Trikot») und einem frischen Seed der Live-Datenbank.
Gleiche Einstellungen wie Messung 1 (Lighthouse 12, mobil). Weil Lighthouse auf diesem PC kein Chrome fand, lief
es mit dem Chromium von Playwright (`CHROME_PATH`). Ohne Spieler-Cookie leitet `/` zu «Wer bist du?» weiter; für
die Wochenübersicht habe ich deshalb das Cookie des Beispielspielers mitgegeben (`--extra-headers`).

| Seite                                    | Performance | Accessibility | Best Practices | SEO | Bericht                                                                        |
| ---------------------------------------- | ----------- | ------------- | -------------- | --- | ------------------------------------------------------------------------------ |
| Einstieg `/wer-bist-du` (ohne Cookie)    | 100         | 100           | 100            | 100 | [live-2026-12-08-einstieg.html](live-2026-12-08-einstieg.html)                 |
| Formular `/trainer/neu`                  | 100         | 100           | 100            | 100 | [live-2026-12-08-formular.html](live-2026-12-08-formular.html)                 |
| Wochenübersicht `/` (mit Spieler-Cookie) | 90          | 100           | 100            | 100 | [live-2026-12-08-wochenuebersicht.html](live-2026-12-08-wochenuebersicht.html) |

Kennzahlen Einstieg und Formular: First Contentful Paint 1.0 s, Largest Contentful Paint 1.0 s, Total Blocking Time
0 ms, Cumulative Layout Shift 0.003.

**Performance der Wochenübersicht schwankt** (vier Läufe am selben Tag: 82, 99, 100, 90). Ursachen laut Bericht:

- Der Netlify-Badge (von Netlify eingefügtes Skript `/.netlify/scripts/hud` mit einem `iframe` unten rechts)
  animiert Breite und Höhe. Das verschlechtert im Lauf mit 90 den Speed Index (13 s), obwohl die App nach 1.0 s
  vollständig angezeigt ist (LCP 1.0 s, TBT 0 ms). Im Lauf mit 82 verursachte er zusammen mit nicht zuordenbaren
  Aufgaben 610 ms Total Blocking Time ([Bericht Lauf 1](live-2026-12-08-wochenuebersicht-lauf1.html)).
- Kaltstart der Netlify-Funktion (Serverantwort 0.7–1.3 s), wie schon in Messung 1.

Accessibility, Best Practices und SEO sind in allen Läufen 100. Der Badge gehört nicht zur App und wird auf der
Live-Seite nur angezeigt, solange Netlify ihn einblendet. Ich ändere deshalb nichts am Code.
