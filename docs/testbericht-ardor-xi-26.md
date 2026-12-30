# Prüfbericht ARDOR XI · Paket 26 · Abgabe-Audit und Korrekturen (27.12.2026, lokal)

Branch `feat/paket-26-abgabe` ab `e073cc1`, lokal committet, nicht gepusht und nicht veröffentlicht. App-Code und Tests: `ccde4ec`. Alles sind technische Prüfungen durch Claude Code
mit Beispieldaten in eigenen lokalen Datenbanken `fcwbDB_test`. **Kein echtes Handy, kein Screenreader, keine Nutzenden.**

## 1. Prüfungen

| Prüfung                   | Ergebnis                                                                                                                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm.cmd run lint`        | 0 Fehler                                                                                                                                                                                  |
| `npm.cmd run check`       | 604 Dateien, 0 Fehler, 0 Warnungen                                                                                                                                                        |
| `npm.cmd run test`        | 47 Dateien, 477 Tests bestanden                                                                                                                                                           |
| `npm.cmd run build`       | erfolgreich, keine lokalen Bilder in der Ausgabe                                                                                                                                          |
| `npm.cmd run pruefe:repo` | keine lokalen Bilder gefunden; acht bekannte Ausnahmen (Lighthouse-Berichte)                                                                                                              |
| E2E, betroffene Dateien   | `rangliste`, `team-spieltag`, `team-datenschutz`, `design`, `trainer16-live`, je iPhone (WebKit) und Desktop: 60 Läufe, 58 bestanden, 2 fehlgeschlagen. Nach Korrektur des Tests siehe 2. |
| Interne Links             | alle Markdown-Dateien, 0 kaputte Links                                                                                                                                                    |
| Schema README Kap. 4      | alle Erweiterungen vollständig                                                                                                                                                            |

**Vollständiger E2E-Lauf** auf einer sauberen Kopie von `ccde4ec`, drei eigene lokale Datenbanken, ohne automatische Wiederholung:
478 Läufe, **460 bestanden, 17 übersprungen, 1 fehlgeschlagen**, 842 s.

Fehlgeschlagen ist `paket22.spec.js:51` (Desktop, Bewegung auf der Startseite). Der Test zählt die laufenden Animationen, bevor die Seite fertig
aufgebaut ist: Er fand 2 statt mehr als 5. Die Stelle ist von Paket 26 nicht betroffen. Danach bestand er fünfmal in Folge, und die ganze Datei
bestand in beiden Browsern (12 von 12). Es ist ein zeitabhängiger Test, **kein durchgehend grüner Gesamtlauf**. Der Test ist unverändert.

## 2. Angepasster Test

`team-spieltag.spec.js` verlangte den Hinweis «Beispieldaten mit erfundenen Spielern.» in der Statistik. Dieser Text gehörte zu den entfernten
Ranglisten ([Frage 77](offene-fragen.md)). Der Test schlug darum in beiden Browsern fehl. Neu prüft er das Gegenteil: Weder der Hinweis noch erfundene
Spieler «Beispiel A» bis «Beispiel E» erscheinen. Alle anderen Prüfungen des Tests sind unverändert. Danach die ganze Datei: 14 von 14 bestanden.

Entfernt wurde `ranglisten-beispiel.test.js` mit drei Tests, zusammen mit dem Code, den sie prüften. Neu ist ein Test in `rangliste.spec.js`: Die
Statistik zeigt keine erfundenen Listen und führt zur Rangliste der Woche.

## 3. Bildprüfung und CI-Zeitlimit

- **Bildprüfung:** `npm run pruefe:repo` meldete fälschlich `figuren-bauen.js`. Eine Ausnahme in der Regel hätte zwei Fälle nicht mehr erkannt: ein
  Bild in einer Variablen und einen leeren Platzhalter vor den Bilddaten. Sie wurde deshalb vor dem Commit zurückgenommen. `build-schutz.js` ist
  gegenüber `e073cc1` unverändert, angepasst ist nur die Schreibweise im Skript. Geprüft wurden PNG, JPEG, Variable, leerer Platzhalter (alle
  erkannt) und SVG (erlaubt).
- **Bekannte Lücke:** Im Repository prüft das Werkzeug `.svelte` und `.md` nicht auf eingebettete Bilder. Eine Suche über alle Textdateien fand nur die
  acht bekannten Lighthouse-Berichte. Im Build werden auch Svelte-Seiten geprüft, weil sie dort als JavaScript vorliegen.
- **CI-Zeitlimit:** Die letzten Läufe dauerten 20 bis 28 Minuten, einer brach bei 30 Minuten ab. 45 Minuten lassen genügend Reserve und beenden einen
  hängenden Lauf trotzdem. Es wird kein Test ausgelassen.

## 4. Abgleich des Video-Drehbuchs

Auf `ccde4ec` in der lokalen App durchgespielt: Workflow A mit Rückgängig (1 → 2 → 1 → 2 von 3), Workflow B (bleibt 2 von 3), andere Aktivität
(3 von 3), Rangliste ein und aus, Profil, Kabine, Saisonreise, Spielplan, Workflow C mit sechs Feldfehlern, Speichern, Bearbeiten und Löschen,
Aufgebot speichern, Aufstellung mit Positionswahl, Formular des Spielberichts. Nicht von Hand ausgelöst: eine Person in die Aufstellung setzen und
einen Spielbericht speichern; das prüfen die E2E-Tests. Korrigiert: Aufgebot als Vorbereitung und der Hinweis zur eigenen Demo
([Drehbuch](abgabe-checkliste.md#video-drehbuch-stand-30122026)).

## 5. Netlify, nur gelesen

Live ist `d04f4d3` vom 20.12.2026. Vorschau #59 zeigt `e073cc1`. In Production ist nur `DB_URI` gesetzt, die Trainer-Codes gibt es nur für Vorschauen.
Keine Werte angezeigt, nichts geändert.

## 6. Nachtrag: Willkommen, stabiler Test, kleinere Bilder

Stand `c4ff193` und `da12fb7`, lokal, 27.12.2026.

- Lint und Check ohne Fehler, 478 Unit-Tests bestanden.
- **Voller E2E-Lauf:** 480 Läufe, **463 bestanden, 17 übersprungen, 0 fehlgeschlagen**, 694 s, ohne automatische Wiederholung. Damit gibt es den
  durchgehend grünen Lauf, der in Abschnitt 1 noch fehlte.
- Ein früherer Lauf (462 bestanden, 1 fehlgeschlagen) zählt nicht: Zwei seiner drei Teile liefen gegen vergessene Testserver mit dem alten Stand.
- `paket22.spec.js` wartet nun, bis die Animationen gestartet sind. Die geprüften Grenzen (mehr als 5 Animationen, höchstens 5 Sekunden) sind gleich.
- Auf 360 × 640 px liegt der Knopf «Einheit ansehen» unter dem Willkommen und erst nach kurzem Scrollen im Bild, auf 390 × 844 px sofort.
