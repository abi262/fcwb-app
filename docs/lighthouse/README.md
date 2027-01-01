# Lighthouse- und Barrierefreiheits-Check

Werkzeug: Lighthouse 12 (Kommandozeile, Chromium, **mobile Emulation**: Moto G Power, gedrosseltes 4G).
Befehl: `npx lighthouse <URL> --only-categories=performance,accessibility,best-practices,seo`.
Die HTML-Berichte in diesem Ordner lassen sich direkt im Browser öffnen.

> Neuste Messung: [Messung 10, veröffentlichte App (01.01.2027)](#messung-10--veröffentlichte-app-01012027). Ab Messung 4 mit Lighthouse 13.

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

## Messung 4 – ARDOR XI, lokaler Build (27.12.2026)

Commit `9acce9f`, Lighthouse 13.7.0, mobil simuliert, Produktions-Build auf meinem PC mit Beispieldaten aus `fcwbDB_test`. **Keine Messung der
Live-App:** Dort läuft noch der Stand vom 20.12.2026, und die Vorschau lässt sich nicht messen (HTTP 401). «Heute» dreimal gemessen (59, 61, 61),
die anderen Seiten einmal.

| Seite                                                        | Performance | Accessibility | Best Practices | SEO | LCP   | TBT     |
| ------------------------------------------------------------ | ----------- | ------------- | -------------- | --- | ----- | ------- |
| Heute `/` ([Bericht](lokal-2026-12-27-heute.html))           | 61          | 100           | 100            | 100 | 2.9 s | 9730 ms |
| Einheit                                                      | 73          | 100           | 100            | 100 | 1.1 s | 1140 ms |
| Training                                                     | 100         | 100           | 100            | 100 | 1.1 s | 10 ms   |
| Rangliste                                                    | 68          | 100           | 100            | 100 | 0.9 s | 4620 ms |
| Kabine ([Bericht](lokal-2026-12-27-kabine.html))             | 50          | 100           | 100            | 100 | 3.9 s | 9760 ms |
| Trainer-Übersicht ([Bericht](lokal-2026-12-27-trainer.html)) | 97          | 100           | 100            | 100 | 2.6 s | 10 ms   |
| Formular `/trainer/neu`                                      | 70          | 100           | 100            | 100 | 0.9 s | 3370 ms |
| Einstieg `/wer-bist-du`                                      | 70          | 100           | 96             | 100 | 2.6 s | 1610 ms |

LCP = Largest Contentful Paint, TBT = Total Blocking Time. Cumulative Layout Shift ist überall 0.

**Warum die Performance so schwankt:** Fast der ganze Abzug kommt von TBT. In der Aufzeichnung von «Heute» dauert eine einzige Aufgabe im
Hauptthread 2.8 s, verbraucht dort aber **keine Rechenzeit** (0 ms CPU). Zur gleichen Zeit wartet auch der Zeichen-Thread, und der Grafikprozess
ist beschäftigt. Der Browser wartet also, statt Code der App auszuführen; Lighthouse rechnet die Wartezeit danach für ein langsames Handy hoch.
Dafür sprechen auch das schlichte Formular mit 3370 ms und «Training», das in einem früheren Lauf 66 und jetzt 100 erreichte. Mit echter vierfacher
Drosselung in Playwright dauerte die längste Aufgabe auf «Heute» rund 0.4 bis 0.6 s.

Das spricht für einen Einfluss der Messumgebung. **Bewiesen ist es nicht.** Ohne Animationen und ohne Figuren blieb der Wert ähnlich.

**Sicher bestätigt:** Grosse Figurenbilder kosten Zeit (LCP 2.9 s auf «Heute», 3.9 s in der Kabine; empfohlen sind höchstens 2.5 s). Kleinere
Bildvarianten wären der nächste Schritt. Nicht umgesetzt, weil das kurz vor der Abgabe viele Bilder und Tests betrifft. Auf
`/wer-bist-du` ist ein Bild für scharfe Bildschirme etwas zu klein (Best Practices 96).

**Offen:** nach der Veröffentlichung dieselben Seiten auf der Live-App messen.

## Messung 5 – Paket 28, lokaler Build (29.12.2026)

Gleiches Vorgehen wie Messung 4, Lighthouse 13.7.0, Beispieldaten aus `fcwbDB_test`. «Heute» dreimal gemessen (62, 62, 64), die anderen Seiten einmal.

| Seite                   | Performance | Accessibility | Best Practices | SEO | LCP   | TBT     |
| ----------------------- | ----------- | ------------- | -------------- | --- | ----- | ------- |
| Heute `/`               | 62          | 100           | 100            | 100 | 2.8 s | 6090 ms |
| Einheit                 | 69          | 100           | 100            | 100 | 1.1 s | 3510 ms |
| Training                | 95          | 100           | 100            | 100 | 1.1 s | 260 ms  |
| Rangliste               | 75          | 100           | 100            | 100 | 0.9 s | 1320 ms |
| Kabine                  | 58          | 100           | 100            | 100 | 3.8 s | 3080 ms |
| Trainer-Übersicht       | 64          | 100           | 100            | 100 | 2.5 s | 4290 ms |
| Formular `/trainer/neu` | 73          | 100           | 100            | 100 | 0.9 s | 1750 ms |
| Einstieg `/wer-bist-du` | 74          | 100           | 96             | 100 | 2.6 s | 1030 ms |

**Einordnung:** Paket 28 ändert Reihenfolge und Texte, nicht die Bilder. Die Unterschiede zu Messung 4 gehen in beide Richtungen (Trainer-Übersicht 97 → 64, Rangliste 68 → 75) und
stammen wieder fast ganz aus TBT. Mit je einem Lauf lässt sich daraus weder eine Verbesserung noch eine Verschlechterung ableiten.

## Messung 6 – Paket 29, lokaler Build (29.12.2026)

Gleiches Vorgehen wie Messung 5, Lighthouse 13.7.0, Beispieldaten aus `fcwbDB_test`. «Heute» dreimal gemessen (71, 95, 96), die anderen Seiten einmal.

| Seite                   | Performance | Accessibility | Best Practices | SEO | LCP   | TBT     |
| ----------------------- | ----------- | ------------- | -------------- | --- | ----- | ------- |
| Heute `/`, erster Lauf  | 71          | 100           | 100            | 100 | 1.1 s | 2260 ms |
| Einheit                 | 100         | 100           | 100            | 100 | 1.1 s | 50 ms   |
| Training                | 97          | 100           | 100            | 100 | 2.6 s | 30 ms   |
| Rangliste               | 100         | 100           | 100            | 100 | 1.1 s | 0 ms    |
| Kabine                  | 69          | 100           | 100            | 100 | 3.9 s | 780 ms  |
| Trainer-Übersicht       | 96          | 100           | 100            | 100 | 2.7 s | 0 ms    |
| Formular `/trainer/neu` | 100         | 100           | 100            | 100 | 0.9 s | 0 ms    |
| Einstieg `/wer-bist-du` | 96          | 100           | 96             | 100 | 2.7 s | 20 ms   |

**Einordnung:** Die Werte sind höher als bei Messung 5. Das ist **kein Beweis für eine schnellere App**: Der Unterschied steckt fast ganz in TBT, das auf diesem PC stark schwankt, wie die drei
Läufe von «Heute» zeigen. Stabil ist der Befund zur Kabine: Die grosse Figur braucht 3.9 s bis zur vollen Anzeige, empfohlen sind höchstens 2.5 s.

## Messung 7 – Kabine mit kleineren Trikotbildern (29.12.2026, lokal)

**Änderung:** Die Trikotvorschauen sind höchstens 202 px breit, geladen wurden 640 px. Neu gibt es Kopien mit 480 px ([Skript](../../scripts/kits-verkleinern.js)). Die grosse Ansicht benutzt weiter das Original.

| Kabine                                                            | vorher                    | nachher          |
| ----------------------------------------------------------------- | ------------------------- | ---------------- |
| Übertragene Datenmenge (Lighthouse)                               | 769 KB                    | 607 KB (−21 %)   |
| LCP in Lighthouse, mobil simuliert                                | 3.85 bis 3.86 s (5 Läufe) | 3.63 s (2 Läufe) |
| Figur vollständig geladen, gedrosselt auf 1.6 Mbit/s (je 3 Läufe) | 3.91 bis 3.99 s           | 3.48 bis 3.52 s  |
| LCP im selben gedrosselten Versuch                                | 2.96 bis 3.01 s           | 2.85 bis 2.91 s  |

**Qualität:** Alte und neue Bilder nebeneinander bei dreifacher Pixeldichte verglichen, kein sichtbarer Unterschied (Prüfung durch die KI).

**Einordnung:** Eine kleine, wiederholbare Verbesserung. Der empfohlene Wert von 2.5 s ist **weiterhin nicht erreicht**. Die Gesamtnote «Performance» schwankte zwischen 64 und 89 und sagt hier nichts aus.
Eine höhere Ladepriorität für die Figur brachte nichts und wurde wieder entfernt.

## Messung 8 – Kabine, zwei Versuche ohne Übernahme (30.12.2026, lokal)

Gleiche Bedingungen für alle Varianten: Produktions-Build, Chromium, 390 px Breite, gedrosselt auf 1.6 Mbit/s mit 150 ms Verzögerung, abwechselnd gemessen.

| Versuch                                      | LCP vorher      | LCP nachher     | Entscheid |
| -------------------------------------------- | --------------- | --------------- | --------- |
| Figur zusätzlich in 704 px, Pixeldichte 1.75 | 2.85 bis 2.90 s | 2.51 bis 2.57 s | verworfen |
| dasselbe, Pixeldichte 3 (übliche iPhones)    | 2.94 s          | 2.76 bis 2.86 s | verworfen |
| Trikotkarten mit tieferer Ladepriorität      | 2.81 bis 2.96 s | 2.80 bis 2.93 s | verworfen |

**Warum verworfen:** Die kleineren Figuren wären 88 zusätzliche Dateien (4.3 MB) und helfen auf Handys mit hoher Pixeldichte kaum, weil diese weiter das grosse Bild laden. Die Ladepriorität wirkt nicht messbar.
Der empfohlene Wert von 2.5 s ist in der Kabine **weiterhin nicht erreicht**. Die Kabine liegt ausserhalb der Workflows A bis C.

## Messung 9 – Paket 30, lokaler Build (30.12.2026)

Lighthouse 13.7.0, Standardwerte für Handys, `fcwbDB_test`, Endstand `40458fb`.

| Seite             | Performance | Accessibility | Best Practices | SEO | LCP   |
| ----------------- | ----------- | ------------- | -------------- | --- | ----- |
| Heute (dreimal)   | 72, 72, 68  | 100           | 100            | 100 | 1.1 s |
| Einheit           | 83          | 100           | 100            | 100 | 1.1 s |
| Training          | 65          | 100           | 100            | 100 | 2.6 s |
| Rangliste         | 73          | 100           | 100            | 100 | 1.1 s |
| Kabine            | 72          | 100           | 100            | 100 | 3.7 s |
| Trainer-Übersicht | 67          | 100           | 100            | 100 | 2.7 s |
| Neue Einheit      | 70          | 100           | 100            | 100 | 0.9 s |
| Startseite        | 75          | 100           | 96             | 100 | 2.7 s |

**Einordnung:** Die Performance war an diesem Tag auf diesem Computer durchgehend tief und schwankte stark, auch mit dem unveränderten Stand von Paket 29. Fünfmal gemessen:

| Seite        | Paket 29           | Paket 30            | LCP beide |
| ------------ | ------------------ | ------------------- | --------- |
| Neue Einheit | 90, 93, 72, 70, 81 | 70, 70, 71, 70, 100 | 0.9 s     |
| Training     | 71, 67, 68, 67, 67 | 65, 65, 66, 67, 75  | 2.6 s     |

Beim Formular liegt Paket 30 im Median tiefer (70 statt 81). Darum habe ich die Rechenzeit der Seiten im Browser zusätzlich direkt gemessen, elfmal abwechselnd: Neue Einheit 78 ms vorher und 76 ms nachher,
Training 90 und 91 ms. **Die App ist also weder schneller noch langsamer geworden**, der Unterschied stammt aus der schwankenden Sperrzeit (10 bis 7820 ms). Aussagekräftig wird erst eine Messung auf der Live-App.

## Messung 10 – veröffentlichte App (01.01.2027)

**Bedingungen:** `https://fcwb-rueckrunde.netlify.app`, Commit `9b4322d`, 01.01.2027 ab 20:20 Uhr. Lighthouse 13.7.0, Chromium ohne Fenster, mobile Ansicht, simuliertes langsames 4G. Jeder Lauf mit leerem Cache, alle nacheinander. Gemessen von Claude Code.

**Nur öffentliche Seiten, ohne Datenänderung:** Die Seiten lassen sich ohne Anmeldung und ohne Spielerwahl öffnen. «Heute», Rangliste, Kabine eines Spielers und der Trainer-Bereich sind **nicht** live gemessen, weil dafür ein Profil oder eine Anmeldung nötig ist.

**Zwei Messreihen:** Lighthouse meldete in der ersten Reihe selbst, dass dieser Computer langsamer ist als vorausgesetzt (`benchmarkIndex` 574 bis 904). Das entspricht laut [Anleitung](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md#calibrating-the-cpu-slowdown) bereits ungefähr einem mittleren Handy. Die übliche vierfache Bremse kommt dann zusätzlich dazu. Darum gibt es eine zweite Reihe ohne diese zusätzliche Bremse (`--throttling.cpuSlowdownMultiplier=1`).

| Seite                     | Performance, Standard (4×) | Performance, angepasst (1×) | Accessibility | Best Practices | SEO | LCP (Standard) | Sperrzeit (4× / 1×) |
| ------------------------- | -------------------------- | --------------------------- | ------------- | -------------- | --- | -------------- | ------------------- |
| Startseite `/wer-bist-du` | 80, 70, 73                 | 91, 92, 72                  | 100           | 96             | 100 | 2.3 s          | 953 / 212 ms        |
| Trainer-Anmeldung         | 73, 66, 66                 | 88, 89, 87                  | 100           | 100            | 100 | 2.1 s          | 1861 / 300 ms       |
| Übungsbibliothek          | 66, 66, 68                 | 88, 93, 93                  | 100           | 100            | 100 | 1.2 s          | 2329 / 183 ms       |
| Hilfe                     | 70                         | 85                          | 100           | 100            | 100 | 1.1 s          | 3005 / 497 ms       |
| Mehr                      | 67                         | 92                          | 100           | 100            | 100 | 1.1 s          | 5476 / 233 ms       |
| Trikotübersicht           | 63                         | 87                          | 100           | 100            | 100 | 2.1 s          | 2455 / 286 ms       |
| Spielplan                 | 67                         | 97                          | 100           | 100            | 100 | 1.1 s          | 4114 / 121 ms       |

Bei drei Läufen stehen LCP und Sperrzeit als Median. Die Seiten verschieben sich beim Laden kaum (CLS höchstens 0.004).

**Einordnung:**

- **Accessibility und SEO:** in allen Läufen 100. Das ist eine automatische Prüfung und ersetzt den [VoiceOver-Test](../usability/screenreader-test.md#ergebnis) nicht.
- **Best Practices 96 auf der Startseite:** Ein Bild ist für scharfe Bildschirme etwas zu klein. Das war schon in Messung 4 so und bleibt, weil es der Bedienung nicht schadet.
- **Performance:** Standard 63 bis 80, angepasst 72 bis 97. Den Unterschied macht die Sperrzeit, also die Rechenleistung. Der grösste Teil der Rechenzeit liess sich in der geprüften Messdatei (Übungsbibliothek, erster Lauf) keiner Datei der App zuordnen.
- **Grenze:** Die angepassten Werte sind mit den früheren Messungen nicht direkt vergleichbar. Die Messungen 1 bis 3 liefen mit Lighthouse 12 und einer kleineren App. Ein Test auf einem echten Handy unter langsamem Netz fehlt.

Berichte: [Startseite, Standard](live-2027-01-01-start.html) · [Startseite, angepasst](live-2027-01-01-start-angepasst.html).
