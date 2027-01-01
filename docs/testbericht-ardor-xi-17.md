# Technische Prüfung · ARDOR XI 17

21.12.2026 · Arbeitsbaum auf Basis b7013be · ausschliesslich lokale fcwbDB_test mit Beispieldaten. [Vergleich und Bildquellen](designentscheide-17.md)

## Ziel und Ergebnis

- **[TEST]** 394 Unit-Tests bestanden. Svelte-Check ohne Fehler und Warnungen. Lint bestand nach dem Ergänzen zweier fehlender Schleifenschlüssel. Die Browserfälle liefen vor dieser letzten Änderung.

- **[TEST] Build** mit Schutzprüfung der Ausgabedateien erfolgreich. Keine persönlichen Originale übernommen. Das belegt keine Bildrechte.
- **[TEST] Browserfälle.** 50 Einzelresultate mit «ok», je 25 im iPhone- und Desktop-Profil. [Gefiltertes Protokoll](tests-ardor-xi-17/ergebnisse.txt). Die erste Ausführung scheiterte am belegten Port, eine zweite am laufenden Vorschauprozess. Nach dessen Beendigung liefen die 50 Fälle. Nach dem letzten Einzelresultat blieb der Prozess hängen und wurde manuell beendet (Exit 1). Kein regulär abgeschlossener Gesamtlauf.
- **[TEST] Sichtkontrolle.** Bei 360 × 740 px in Chromium und WebKit je acht Aufrufe mit HTTP 200 und ohne horizontalen Seitenüberlauf. Die fünf Teamreiter sind in zwei Reihen erreichbar. Vor der Korrektur erforderte die letzte Kategorie seitliches Wischen.
- **[TEST] Grenzen.** Browserprofile ersetzen keinen Test auf einem echten Handy. Keine abschliessende Aussage über Barrierefreiheit oder Nutzbarkeit. Der spätere Vollauf ist unten separat ausgewiesen.

## Abschliessender Vollauf

**[TEST]** Nach dem letzten Codewechsel liefen 332 Fälle im iPhone- und Desktop-Profil. 321 bestanden, 11 übersprungen, kein Fehlschlag, 11,0 Minuten, Exitcode 0. Frischer Build mit lokaler fcwbDB_test. Für einen sauberen Abschluss wurde der Vite-Vorschauprozess separat gestartet und nach Playwright beendet. Testauswahl, Assertions und Browserprofile blieben unverändert. [Gefilterte Einzelresultate](tests-ardor-xi-17/vollauf.txt)

## Wiederholung

Nur mit lokal konfigurierter Testdatenbank und freiem Port 4173 ausführen. Die Tests setzen Beispieldaten zurück.

```sh
npm run test:e2e -- paket17.spec.js ardor-design.spec.js startansicht.spec.js team-datenschutz.spec.js profil13.spec.js
```

Die neuen Tests in [paket17.spec.js](../tests/e2e/paket17.spec.js) prüfen Laden und Seitenverhältnis des Porträtbildes, Sichtbarkeit aller fünf Teamreiter, die Vektorzeichnung bei blockiertem Bild und den Wechsel zur Ganzkörperansicht. Die übrigen Tests decken unter anderem Tastatur, reduzierte Bewegung, Textvergrösserung, Startaktionen, PNG-Export und die vom Server gelieferten Teamfelder ab.

## Validierung mit Personen

**[UX]** Noch offen. Beim nächsten Test Version, Gerät, Aufgabenverlauf, Hilfe und anonymisierte Aussagen festhalten. Die Frage «Woran erkennst du, was du heute tun kannst?» erst nach der ungestützten Aufgabe stellen. Persönliche Reflexion und Schlussfolgerungen durch die Projektleitung ergänzen.
