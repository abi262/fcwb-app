# FCWB Rückrunde · Technische Review zu Paket 08

> **Historischer Bericht von Codex (KI), inhaltlich unverändert übernommen am 20.12.2026.** Lokale Pfade in den Logs
> sind durch `<Testkopie>` ersetzt, die Tabellen nur automatisch formatiert (Prettier). Die Punktzahl 82/100 beruht auf einer von Codex selbst gewählten
> Gewichtung: Sie ist eine subjektive KI-Einschätzung, keine ZHAW-Note, kein SUS-Wert, kein Nutzerergebnis und keine
> Sicherheitsfreigabe. Die Umsetzung der Befunde steht in [../../testbericht-paket-08-5.md](../../testbericht-paket-08-5.md).

20.12.2026 · feat/anpfiff-vorschau · ab0d22b · lokale Arbeitskopie mit eigener MongoDB und Beispieldaten. Keine Änderungen am Original. Kein Live-Test von Netlify, kein Pilot-Branch und keine Tests mit Menschen.

## Bewertung des Studienprototyps

| Bereich                          |     Punkte | Begründung                                                                                                 |
| -------------------------------- | ---------: | ---------------------------------------------------------------------------------------------------------- |
| Kernaufgaben                     |      29/30 | K1–K4 technisch möglich. Termin und Änderung überstehen Neuladen.                                          |
| Mobilansicht und Bedienung       |      17/25 | Verständliche Statusangaben. Einstieg bei 360 × 640 verdeckt. Play-Symbol mehrdeutig laut Projektfeedback. |
| Trainingslogik und Motivation    |      15/20 | Saisonpunkte konsistent. Die freiwillige Einheit kann die Serie kosten.                                    |
| Testqualität und Zuverlässigkeit |      14/15 | Breite automatisierte Prüfung. Test für die erste Ansicht fehlt.                                           |
| Datenschutz im Demobetrieb       |       7/10 | Testdaten und Hinweis zur Auswahl vorhanden. Der Rollenwechsel ist offen.                                  |
| Gesamt                           | **82/100** | Eigene Gewichtung, keine ZHAW-Note, kein SUS-Wert und keine Freigabe für den Mannschaftsbetrieb.           |

## 1 · Erste Ansicht korrigieren

In Chromium mit Testprofil bei 360 × 640 ohne Scrollen liegt die Aktionszeile zwischen y=563 und 632. Ab y=583 beginnt die fixe Navigation. Die Mittelpunkte beider Aktionen treffen die Navigation. Scrollen hilft. Bei 375 × 667 sind die Mittelpunkte frei, die Unterkante liegt knapp hinter der Leiste. Bei 360 × 740, 390 × 844, 412 × 915 und 1280 × 800 sind die Mittelpunkte frei. 320 × 568 liegt unter der Zielbreite und erfordert Scrollen.

![Start bei 360 × 640](ux-640.png)

[Vergleich mit 390 × 844](ux-844.png)

Empfehlung: «Einheit ansehen» und «Andere Aktivität» direkt unter den Titel setzen. Terminwahl und Material darunter. Alternativ «Termin ändern» einklappen. Bei 360 × 640 müssen beide Aktionen vor dem Scrollen vollständig über der Navigation stehen. In tests/e2e/design.spec.js zusätzlich die Unterkanten mit der Oberkante der Navigation vergleichen und die Trefferfläche prüfen. Der bisherige Test scrollt auf der Startseite ans Ende.

## 2 · Serie und freiwillige Einheit

src/lib/belohnung.js zählt alle geplanten Einheiten. wocheZaehlt verlangt mindestens zwei, falls zwei geplant sind. Eine erledigte Pflichtaufgabe bei offener freiwilliger Aufgabe ergibt false. Der Zusatztest bildet eine vorgeschlagene neue Anforderung ab. Die Regel muss noch entschieden werden. Empfehlung für neue Pläne: Pflicht erledigt oder ersetzt genügt. Pause schützt die Serie. Ergänzend prüfen, dass allein die freiwillige Einheit die Pflicht nicht ungewollt ersetzt. Altdaten getrennt behandeln.

## 3 · Blackbox, Smoke und Whitebox

- Acht Seiten direkt mit Testprofil aufgerufen, alle 200 und 360 px breit. Unbekannte Route korrekt 404. Siehe smoke.log und layout.log.
- K1 Termin Freitag gespeichert und neu geladen. K2 «Ersetzt · Privates Turnier · 35 Min.» sichtbar. K3 Rückgängig führt zu 1 von 3, beide weiteren Aufgaben offen. K4 100 Punkte, nächste Schwelle 140, korrekt 40 fehlend. Automatisiertes Bedienen belegt keine Auffindbarkeit durch Spieler.
- 191 von 191 bestehenden Unit-Tests bestanden. Svelte-Check ohne Fehler oder Warnungen. Zusatztests in separater Kopie: 64 Kombinationen von Wochenstatus, Quiz und Rückblick sowie alle 481 ganzzahligen Punktestände von 0 bis 480 bestanden. Der dritte Zusatztest zur vorgeschlagenen Serienregel scheiterte wie oben beschrieben.
- Automatisierte axe-Prüfungen im Browser decken ausgewählte WCAG-A/AA-Regeln ab. Keine vollständige Prüfung mit Screenreader oder echtem Smartphone.

## 4 · Defensiver Sicherheitscheck

Quellcode-Stichprobe in src/lib/server/spieler.js und src/routes/trainer/+page.server.js. Auswahl per Cookie ohne persönliche Anmeldung. Die Trainerübersicht begrenzt die Stammdaten des ersten Spielers auf ID und Name. Aktivitätsnotizen sind als «Notiz für den Trainer» bezeichnet. Persönliche Rückblicke und explizite Trainernotizen getrennt halten. Bis zur Prüfung echter Konten, serverseitiger Rollen und Datentrennung ausschliesslich Beispieldaten verwenden. Kein aktiver Penetrationstest und keine Aussage zur Sicherheit der Live-Umgebung.

## 5 · Nachprüfung

Nach Korrektur die Mobilansicht erneut mit demselben Profil testen. Dann K1–K4 mit 3–5 Spielern, frischen Beispieldaten und festgehaltenem Commit durchführen. Besonders beobachten, ob der Turniereintrag selbstständig wiedergefunden wird. Technische Tests und Beobachtungen getrennt dokumentieren.

## Protokoll der Browser-Tests

160 Fälle im Playwright-Lauf mit WebKit im iPhone-13-Profil und Chromium im Desktop-Profil. 152 bestanden, 8 Screenshot-Skripte übersprungen, 0 fehlgeschlagene Testfälle. Der lokale Produktionsbuild wurde dabei erstellt. Details in e2e.log. Die zusätzlichen 360-px-Messungen erfolgten separat in Chromium.
