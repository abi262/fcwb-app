# Prüfbericht ARDOR XI · Paket 25 · Freiwillige Rangliste (26.12.2026, lokal)

Branch `feat/paket-25-rangliste`, nicht gepusht und nicht veröffentlicht. Alles sind technische Prüfungen durch Claude Code mit Beispieldaten in
lokalen Datenbanken `fcwbDB_test`. **Kein echtes Handy, kein Screenreader, keine Nutzenden.** Regeln und Entscheidweg:
[Designentscheide 25](designentscheide-25.md).

## 1. Schlusslauf

App-Code von `c67034e`, E2E auf einer sauberen Kopie davon. Danach änderten sich nur Dokumente.

| Prüfung             | Ergebnis                                                               |
| ------------------- | ---------------------------------------------------------------------- |
| `npm.cmd run lint`  | 0 Fehler                                                               |
| `npm.cmd run check` | 606 Dateien, 0 Fehler, 0 Warnungen                                     |
| `npm.cmd run test`  | 48 Dateien, 480 Tests bestanden                                        |
| `npm.cmd run build` | erfolgreich, keine lokalen Bilder in der Ausgabe                       |
| E2E, alle Tests     | 476 Läufe: **459 bestanden, 0 fehlgeschlagen**, 17 übersprungen, 688 s |

Der erste Gesamtlauf auf `0faf3a8` ergab 457 bestanden, 17 übersprungen, 0 fehlgeschlagen. Er wurde wegen der Korrektur in Abschnitt 3 wiederholt.
Kein bestehender Test wurde abgeschwächt.

## 2. Anforderungen und Tests

| Anforderung                                                        | Geprüft in                                             |
| ------------------------------------------------------------------ | ------------------------------------------------------ |
| Nur geschaffte Einheiten aus dem Wochenplan dieser Woche           | `rangliste.test.js`, `rangliste.spec.js`               |
| Standardmässig aus, auch in eigenen Demos                          | `rangliste.spec.js`, `beispieldaten.rangliste.test.js` |
| Niemand ausserhalb der Teilnehmenden in der Antwort des Servers    | `rangliste.spec.js`                                    |
| Pause, Notizen und Gründe erscheinen nicht                         | `rangliste.spec.js`                                    |
| Gleichstand teilt den Platz, Plätze ab 4 nur für die Person selbst | `rangliste.test.js`, `rangliste.spec.js`               |
| XP und Saisonpunkte bleiben nach Mitmachen und Aufhören gleich     | `rangliste.spec.js`                                    |
| Eine fremde ID im Formular schaltet niemand anderen um             | `rangliste.spec.js`                                    |
| Ohne JavaScript bedienbar                                          | `rangliste.spec.js`                                    |
| Spielstatistik unverändert                                         | bestehende Tests in `team-spieltag.spec.js`            |

## 3. Darstellung und Barrierefreiheit

54 Seiten bei 320 und 390 px sowie 360 px mit 200 % Text: keine Hinweise (axe WCAG 2.2 A und AA, Breite, Berührflächen, fehlende Bilder). Die
gefüllte Rangliste zusätzlich bei 1280 px. axe findet nur einen Teil der Hürden.

**Dabei gefunden und behoben:** Unter Trainer › Team stand der Titel «Aufgebot» bei 200 % Text Buchstabe für Buchstabe untereinander. Der Fehler
bestand schon in Paket 24; der Prüfbericht 24 meldete dort fälschlich keine Hinweise. Jetzt mit eigenem Test.

## 4. Nicht geprüft

- Wirkung auf Menschen, vor allem auf Spieler mit wenig Training ([Plan](usability-test.md#13-nachprüfung-der-rangliste-plan-26122026))
- Echtes Handy, Screenreader, Netlify-Vorschau und CI mit diesem Stand
