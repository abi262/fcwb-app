# Prüfbericht ARDOR XI · Paket 28 (29.12.2026)

Claude Code, lokal auf Windows. Geprüft ist der App-Code von Paket 28 samt K1 bis K4, aufgebaut auf `7f15b3c`. Datenbank nur `fcwbDB_test` in eigenen lokalen
Containern. Kein Seed und kein Schreibzugriff ausserhalb davon, kein Push, kein Deployment.

## 1. Testläufe

| Prüfung                                                     | Ergebnis                                                                              |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Lint (ESLint, Prettier)                                     | ohne Fehler                                                                           |
| svelte-check                                                | 0 Fehler, 0 Warnungen                                                                 |
| Unit-Tests                                                  | 47 Dateien, 478 Tests bestanden                                                       |
| Build mit Schutz vor lokalen Bildern                        | ohne Fehler                                                                           |
| E2E, alle 516 Läufe (iPhone in WebKit, Desktop in Chromium) | **499 bestanden, 17 übersprungen, 0 fehlgeschlagen** (Schlusslauf, ohne Wiederholung) |
| Repo-Prüfung                                                | keine lokalen Bilder                                                                  |

**Vorgeschichte des Schlusslaufs:** Der erste vollständige Lauf hatte 496 bestandene, 17 übersprungene und 3 fehlgeschlagene Läufe, alle drei Zeitüberschreitungen (30 s) in WebKit.

- **Ursache, gemessen:** Die Aufzeichnung (`trace`) nahm von jedem Test ein Bildband auf. Ohne Bildband brauchten die drei Tests 12, 10 und 7 statt 22, 16 und 10 Sekunden (je eine Messung). Vier Testreihen gleichzeitig trieben sie über die Grenze.
- **Behebung:** In `playwright.config.js` ist nur das Bildband ausgeschaltet. Bei Fehlern bleiben Schritte, Seitenstände, Netzwerk und Bildschirmfoto. Zeitgrenze, Tests und Prüfungen sind unverändert, die App auch. Gelaufen wird in zwei statt vier Reihen.
- **Geprüft und verworfen:** Die Daueranimationen auf «Heute» senken in WebKit unter Windows die Bildrate (rund 12 statt 61 Bilder pro Sekunde). Klicks dauern mit und ohne sie etwa gleich lang. Wie flüssig ein echtes iPhone zeichnet, ist nicht gemessen.
- **Zusätzlich gefunden:** Der nächste Lauf hatte einen Fehler in einem neuen Test von Paket 28. Er mass zwei Knöpfe nacheinander, während die Seite noch einlief (0.51 statt höchstens 0.5 Pixel). Jetzt misst er beide im selben Augenblick und mit engerer Toleranz: 30 von 30 Wiederholungen bestanden, danach der Schlusslauf.

**Übersprungene Tests:** 16 Läufe erzeugen nur Bilder für die Dokumentation und starten nur auf Wunsch (`SCREENSHOTS=1`). Ein Tastaturtest ist in WebKit ausgeschlossen, weil Tab dort Links
standardmässig überspringt. In Chromium läuft er.

**Was die Tests unterwegs gefunden haben:** «Andere Aktivität» war auf «Heute» kurz als schwächerer Knopf gestaltet. Der bestehende Test aus Issue #54 schlug an. Der
Knopf ist wieder gleichwertig, der Test blieb unverändert. Ein erster voller Lauf zählt nicht: Drei der vier Arbeitskopien enthielten Teile eines älteren Builds.

## 2. Verhalten von Paket 28

Sechs neue Tests in [`paket28.spec.js`](../tests/e2e/paket28.spec.js): Start bei 360 × 640 und 390 × 664 ohne Scrollen, Material auf «Heute», Reihenfolge und Aufklappen
auf «Training» (auch mit Tastatur), Status und Sichtbarkeit der Rangliste, Erklärung der Zahlen, Trainerplanung und Formular. Dazu Tests für K1 bis K4. Ein
bestehender Test öffnet jetzt zuerst den eingeklappten Generator. Seine Erwartungen sind gleich geblieben.

## 3. Durchsicht der Oberfläche

49 Seiten bei 320, 360, 390, 430 und 1280 px: keine Seite ragt seitlich hinaus, keine JavaScript-Fehler. Bilder: [Designentscheide 28](designentscheide-28.md).
Nach dieser Durchsicht wurde nur der Knopf auf «Heute» zurückgestellt und ein Leerzeichen für Screenreader angepasst.

## 4. Lighthouse

Acht Seiten, Lighthouse 13.7.0, lokaler Build: Accessibility 100, SEO 100, Best Practices 96 bis 100, **Performance 58 bis 95**. «Heute» dreimal: 62, 62, 64. Gegenüber Paket 27 (50 bis 100)
ist das weder belegt besser noch schlechter, die Werte schwanken. Zahlen und Einordnung: [Messung 5](lighthouse/README.md#messung-5--paket-28-lokaler-build-29122026).

## 5. Datenschutz

- Nachtest und Expertenreview nur anonym. Die Abschrift von E1 enthält keine Bilder, Vornamen und Metadaten.
- TR2 erscheint nur als Trainer der 1. Mannschaft.
- Bilder zeigen ausschliesslich Beispielspieler und fiktive Figuren.

## 6. Nicht geprüft

Wirkung auf Testpersonen, echtes Handy mit diesem Stand, Screenreader, CI und Netlify-Vorschau (nicht gepusht), Live-App.

**Nachtrag 29.12.2026:** Der Stand `45a05ce` liegt seither auf PR #59. CI und Netlify-Vorschau sind bestanden.
