# Prüfbericht ARDOR XI · Paket 18 (21.12.2026)

> **[TEST]** Automatisierte Prüfungen durch Claude Code auf meinem PC. **Keine Usability-Ergebnisse**, keine
> vollständige Security- oder Accessibility-Prüfung. Lokale MongoDB auf `127.0.0.1` mit der Datenbank `fcwbDB_test`
> (vorher mit `scripts/testdb-pruefung.js` geprüft), nur Beispieldaten. Historische Zahlen früherer Berichte wurden nicht
> übernommen.

## Stand

- Basis `37229f2` auf `feat/ardor-xi-16-quality`. Änderungen siehe [Designentscheide 18](designentscheide-18.md).
- Der lokale Commit mit diesen Änderungen folgt nach den Pflichtchecks; seine Kennung steht in der Abschlussmeldung
  und im Dateinamen des ZIP. Nicht gepusht, nicht deployt.

## Läufe

| Prüfung                                                                                              | Ergebnis                                                                                      |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Ausgangslage vor den Änderungen: E2E paket17, ardor-design, startansicht, team-datenschutz, profil13 | 50 bestanden, 0 fehlgeschlagen                                                                |
| `npm run lint`                                                                                       | Exitcode 0                                                                                    |
| `npm run check`                                                                                      | 571 Dateien, 0 Fehler, 0 Warnungen                                                            |
| `npm run test` (Vitest)                                                                              | 37 Dateien, 394 Tests bestanden                                                               |
| `npm run test:e2e` (vollständig, iPhone 13 + Desktop, Produktionsbuild inkl. Build-Schutz)           | **329 bestanden, 13 übersprungen, 0 fehlgeschlagen**, 0 Wiederholungen, 18,5 Min., Exitcode 0 |
| `npm run pruefe:repo` am vorgesehenen Dateisatz                                                      | siehe Abschlussmeldung (nach dem Stagen)                                                      |

**Übersprungen (13):** 12 Screenshot-Skripte, die nur mit `SCREENSHOTS=1` laufen (6 Fälle in 4 Dateien × 2 Profile), und 1 Tastaturtest in WebKit (Tab überspringt dort Links
standardmässig, bewusst ausgenommen).

## Neue und geänderte Tests

- [`paket18.spec.js`](../tests/e2e/paket18.spec.js): alle acht Zuordnungen f1–f8 inkl. Wechsel, Bildausfall →
  Vektorfigur, Torhüter → Vektorfigur, Bild wird auf `/` und `/profil` (Karte) nicht geladen, keine Captain-Behauptung.
- [`ardor-design.spec.js`](../tests/e2e/ardor-design.spec.js):
  - `/profil?ansicht=ganz` zusätzlich in den Prüfungen 320–1280 px und 200 % Schrift.
  - «Figur vorhanden» zählt jetzt SVG **oder** die geladene öffentliche Illustration. Grund: Die Enthüllung zeigt
    gewollt die Illustration. Die Prüfung auf kaputte Bilder bleibt unverändert.
  - Vor der Breitenmessung wird auf das Ende des Ladens gewartet. Grund: Auf der Seite mit dem grossen Bild unterbrach
    SvelteKits Verlaufsaktualisierung nach der Hydration den nächsten Seitenaufruf des Tests. Ein App-Fehler lag nicht
    vor (Konsole ohne Fehler auf der Seite selbst).

## Beobachtungen und Grenzen

- Beim schnellen Seitenwechsel im Test meldete WebKit einmal «Unable to preload CSS» für eine Seite, die gerade
  verlassen wurde. Kein Einfluss auf die Ergebnisse; im normalen Gebrauch nicht beobachtet, aber nicht separat geprüft.
- Sichtprüfung der Screenshots durch die KI, nicht durch Menschen.
- Wirkung auf die Motivation und Verständlichkeit von «Illustration» vs. «Angelegte Ausstattung»: offen.

## Empfehlung für den Folgetest

Zuerst die Kernaufgaben mit der Zielgruppe prüfen, bevor weitere Gestaltung folgt: (1) nächste Handlung auf «Heute»
finden, (2) privates Turnier über «Andere Aktivität» eintragen (Befund T2, noch nicht erneut geprüft), (3) Ganzkörper
öffnen und erklären, welches Trikot man tatsächlich trägt. Begründung: (1) und (2) betreffen den Mindestumfang und
einen offenen Befund; (3) prüft das neue Risiko, dass die Illustration mit der echten Ausrüstung verwechselt wird.
