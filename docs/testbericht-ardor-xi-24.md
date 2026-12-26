# Prüfbericht ARDOR XI · Paket 24 · Vollständige Figur und Qualitätskontrolle (26.12.2026, lokal)

Branch `feat/paket-24-ganzkoerper`, nicht gepusht und nicht veröffentlicht. Alles sind technische Prüfungen durch Claude Code mit
Beispieldaten in lokalen Datenbanken `fcwbDB_test`. **Kein echtes Handy, kein Screenreader, keine Nutzenden.**

## 1. Schlusslauf

App-Code von `d1f9d5a`, saubere Kopie von `7fa9bc8`. Danach änderten sich nur Dokumente.

| Prüfung             | Ergebnis                                                                |
| ------------------- | ----------------------------------------------------------------------- |
| `npm.cmd run lint`  | 0 Fehler                                                                |
| `npm.cmd run check` | 601 Dateien, 0 Fehler, 0 Warnungen                                      |
| `npm.cmd run test`  | 46 Dateien, 469 Tests bestanden                                         |
| `npm.cmd run build` | erfolgreich, keine lokalen Bilder in der Ausgabe                        |
| E2E, alle Tests     | 456 Läufe: **439 bestanden, 0 fehlgeschlagen**, 17 übersprungen, 1006 s |

E2E heisst: iPhone 13 simuliert (WebKit) und Desktop (Chromium), ein Build, drei Teile gleichzeitig mit je eigener Datenbank.
Übersprungen werden vor allem Skripte, die nur Screenshots machen.

**Frühere Gesamtläufe dieses Pakets:**

| Stand     | Ergebnis                                         | Ursache und Folge                                                                                                                                                                                                                                     |
| --------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `5e7e1e5` | 435 bestanden, 17 übersprungen, 2 fehlgeschlagen | Eigener Fehler: neuer Name der Etappen. App in `c147ab7` korrigiert, Test unverändert                                                                                                                                                                 |
| `0f98f21` | 431 bestanden, 17 übersprungen, 6 fehlgeschlagen | Fünf Zeitüberschreitungen in WebKit und eine Messung in Chromium, bevor die Seite fertig war. Der PC war mit fünf Teilen überlastet. Dieselben sechs Dateien danach mit drei Teilen: 246 bestanden, 0 fehlgeschlagen (fünf davon dreifach wiederholt) |

Keine Wartezeit wurde erhöht, kein Test abgeschwächt oder ausgeschaltet.

## 2. Die beiden WebKit-Ausfälle

- **Betroffen:** `trainer16-helfer.spec.js` und `trainer16-aufstellung.spec.js`, gelegentlich, nur in WebKit.
- **Ursache:** Der Test tippte, bevor das JavaScript geladen war. Beim Start setzte die Seite das Feld auf den alten Wert zurück. Das trifft
  auch Menschen mit langsamer Verbindung.
- **Lösung:** `src/lib/frueheEingaben.js` merkt sich frühe Eingaben und stellt sie wieder her.
- **Beleg:** `fruehe-eingabe.spec.js` erzwingt den Fall: vorher rot, nachher grün. Die beiden Trainer-Tests liefen fünfmal in beiden
  Browsern ohne Ausfall, zusammen mit den übrigen wiederholten Tests 142 bestanden, 0 fehlgeschlagen.

## 3. Datenschutz und Technik

| Prüfung                                                                     | Ergebnis              |
| --------------------------------------------------------------------------- | --------------------- |
| 62 Anfragen an den Trainerbereich ohne Anmeldung (Seiten, Daten, Formulare) | alle abgewiesen       |
| Geheimnisse oder lokale Bilder im Repository                                | keine gefunden        |
| Vereinswappen in öffentlichen Figuren                                       | keines                |
| Private Angaben im Kader, doppeltes Absenden, Punkte                        | bestehende Tests grün |
| Neue Abhängigkeiten                                                         | keine                 |

**Grenze des Prototyps:** Spieler wählen ihr Profil ohne Passwort. Wer die Adresse kennt, kann als jeder Beispielspieler handeln. Für echte
Personendaten bräuchte es ein Login.

## 4. Darstellung und Barrierefreiheit

53 Seiten bei 320, 360, 390, 430, 768 und 1280 px, dazu 360 px mit 200 % und 320 px mit 150 % Textgrösse. Geprüft: axe (WCAG 2.2 A und AA),
Breite, Berührflächen, fehlende Bilder. Vorher fünf kleine Mängel, nach der Korrektur keine Hinweise.

**Nachtrag 26.12.2026:** Eine Wiederholung fand bei 200 % Text doch einen Fehler unter Trainer › Team. Er ist in
[Paket 25](testbericht-ardor-xi-25.md) behoben.

Der letzte Stand wurde bei 320 px und bei 360 px mit 200 % Text nochmals gemessen, die übrigen Breiten zuletzt vor den Umbruch-Korrekturen.
Alle 48 Hauptseiten wurden zusätzlich als Bild angesehen. axe findet nur einen Teil der Hürden.

## 5. Nicht geprüft

- Echtes Handy, Screenreader, langsames Mobilfunknetz
- Netlify-Vorschau und CI mit diesem Stand, weil nichts gepusht ist
- Wirkung auf Spieler und Trainer
- Lighthouse mit diesem Stand
