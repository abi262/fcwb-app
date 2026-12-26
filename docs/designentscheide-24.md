# Paket 24 · Umsetzungsbericht, visuelles Review und Designentscheide (26.12.2026, lokal)

Herkunft: **[PL]** Entscheid oder Beobachtung der Projektleitung · **[KI-Review]** Befund von Claude Code · **[Test]** technisch geprüft.
Das KI-Review stammt von derselben KI, die den Code geschrieben hat. Es ersetzt keine unabhängige Kontrolle. Nichts hier ist ein
Ergebnis mit Nutzenden. Prüfzahlen: [Prüfbericht 24](testbericht-ardor-xi-24.md).

## 1. Ausgangslage

- **[PL] Projektleitungsfeedback:** In Profil › Ganzkörper ist der Kopf abgeschnitten. Die Figur soll vollständig sein.
- Basis ist das ganze Redesign (`f36577c`). Branch `feat/paket-24-ganzkoerper`, nicht gepusht.

## 2. Ganzkörperansicht

**Ursache:** Die Haare waren schon in den Bilddateien der Köpfe oben gerade abgeschnitten. Darüber lag das Trikot als eigenes Bild. Eine
Änderung am CSS hätte das nicht behoben.

**Lösung [KI]:** Ein Skript setzt aus den vorhandenen Zeichnungen und Trikots fertige Bilder zusammen: 8 Figuren mal 10 Trikots. Das Trikot
folgt Körper, Armen und Haaren. Es wurden keine neuen Figuren erzeugt.

![Profil Ganzkörper, zwei Figuren, jeweils vorher und nachher](screenshots/ardor-xi-24/01-ganzkoerper-vorher-nachher.webp)

_Links jeweils vorher: Haare oben gerade abgeschnitten, Körper nur bis zur Hüfte. Rechts nachher: ganze Figur._

![Acht Figuren mit den acht Trikotstufen E bis SSS](screenshots/ardor-xi-24/03-figuren-und-trikots.webp)

_Alle acht Figuren, je mit einer Stufe von E bis SSS._

![Kabine, Vorschau der Stufe SSS, vorher und nachher](screenshots/ardor-xi-24/02-sss-vorher-nachher.webp)

_Stufe SSS: Die Flügel liegen jetzt hinter der Figur._

| Ansicht                                        | Vorher                         | Nachher                               |
| ---------------------------------------------- | ------------------------------ | ------------------------------------- |
| Profil › Ganzkörper                            | Oberkörper, Kopf abgeschnitten | ganze Figur bis zu den Schuhen        |
| Profil › Karte und Teamansicht, Kabine, Heute  | Trikot aufgesetzt              | dieselbe Figur, passend zugeschnitten |
| Erwachen, Vorher-Nachher-Vergleich, PNG-Export | gemischt                       | dieselbe Figur                        |
| Torwart                                        | Trikot der Feldspieler         | eigenes schwarzes Trikot              |
| Bild lädt nicht                                | leere Fläche                   | Umriss mit Trikot                     |

## 3. Trikots im Vergleich mit den Vorlagen

| Stufe          | Vorgabe                                                                      | Stand  |
| -------------- | ---------------------------------------------------------------------------- | ------ |
| E, D, C, B     | wie ursprünglich gewählt                                                     | stimmt |
| A              | Königsblau, goldene Linien, Goldstern                                        | stimmt |
| S              | dunkel, violette Energieblitze                                               | stimmt |
| SS Seraphim    | Perlweiss und Silber, eisblaue Details                                       | stimmt |
| SSS Apotheosis | Diamantweiss, violette Energie, Phönixkopf, kein Gold, Flügel im Hintergrund | stimmt |

Das Vereinswappen der Vorlagen ist überall durch das eigene ARDOR-Zeichen ersetzt.

## 4. Befunde und Änderungen

Priorität: **hoch** = stört eine Aufgabe oder verliert Daten · **mittel** = sichtbar oder für einige nicht bedienbar · **tief** = kosmetisch.

| Nr. | Priorität | Befund                                                              | Ursache                                    | Änderung                                  | Beleg                            |
| --- | --------- | ------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------- | -------------------------------- |
| 1   | hoch      | Kopf abgeschnitten [PL]                                             | Bilddateien                                | fertige Figuren                           | `paket18.spec.js`                |
| 2   | hoch      | Frühe Eingaben gehen verloren [Test]                                | Beim Start überschreibt die Seite das Feld | `frueheEingaben.js`                       | `fruehe-eingabe.spec.js`         |
| 3   | mittel    | Saisonreise springt nach oben                                       | Attribut ohne Wirkung in SvelteKit 3       | `data-sveltekit-reset`                    | `saisonreise.spec.js`            |
| 4   | mittel    | Team und Spielerkarte laufen bei 200 % Text über den Rand           | Raster ohne Untergrenze                    | Spalten passen sich an                    | `design.spec.js`                 |
| 5   | mittel    | «Auswahl schliessen» ist nur 21 px hoch                             | Link ohne Mindesthöhe                      | 44 px                                     | Messung auf 53 Seiten            |
| 6   | mittel    | Reiter Aufstellung und Live liegen über der Rollenzeile             | Reihenfolge                                | darunter gesetzt                          | Bildvergleich                    |
| 7   | mittel    | Wörter ohne Trennstrich zerrissen, etwa «Woche 1/1» und «Unsich/er» | zu schmale Felder                          | Umbruch und Breite angepasst              | Suchlauf bei 320, 360 und 390 px |
| 8   | mittel    | Name auf der Karte bricht vor dem letzten Buchstaben um             | **Fehler der KI in diesem Paket**          | Schrift richtet sich nach der Namenslänge | `design.spec.js`                 |
| 9   | tief      | Sprachausgabe nennt «Hier» auf der Karte nicht                      | Etikett ersetzt den Text                   | Name steht als Text im Link               | axe                              |
| 10  | tief      | Grosse Lücken auf «Meine Ziele»                                     | doppelte Abstände                          | entfernt                                  | Bildvergleich                    |

**Ohne Befund geprüft:** Schutz des Trainerbereichs, Datenschutz im Kader, Punkte bei doppeltem Absenden, Spielminuten, lokale Bilder im
Build ([Prüfbericht 24, Abschnitt 3](testbericht-ardor-xi-24.md#3-datenschutz-und-technik)).

## 5. Designentscheide

- Laser-Cyan bleibt der einzige Akzent, der Hintergrund bleibt dunkel. Keine neuen Farben, keine neue Animation.
- Fertige Bilder statt Ebenen im Browser: überall gleich, ein Bild pro Figur und Trikot, zusammen etwa 6 MB, geladen wird nur das gezeigte.
- Hose, Stutzen und Schuhe sind für alle Stufen gleich. Die App sagt das im Profil.

## 6. Bewusst nicht umgesetzt

| Thema                                  | Grund                                                                                         |
| -------------------------------------- | --------------------------------------------------------------------------------------------- |
| Rangliste aus dem Wochenplan (Kano K7) | Entschieden, aber als Kür nicht freigegeben. Die App zeigt nur gekennzeichnete Beispieldaten. |
| Levelnamen Junior bis Clubikone        | Entschieden, aber ebenfalls Kür. Die App zeigt weiter «Aufwärmen», «Im Spiel» usw.            |

## 7. Fehlende Bilder (Auftrag für ChatGPT)

Die App funktioniert ohne diese Bilder. Vorgaben für alle: fiktive Person, kein Vereinswappen, keine Marke, transparenter Hintergrund, Haare
und Schuhe vollständig mit Rand.

| Bild                                               | Grund                                                                        | Format                                              |
| -------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------- |
| Acht Figuren in höherer Auflösung, gleiche Haltung | Vorlage nur 313 × 627 px, die Haarspitzen sind etwas weicher als das Gesicht | mindestens 1000 × 2000 px, neutrales dunkles Trikot |
| Torwart mit Handschuhen                            | Bisher nur ein anderes Trikot                                                | wie oben                                            |
| Hose und Stutzen je Stufe                          | Bisher für alle gleich                                                       | wie oben, 8 Stufen                                  |
| Übungsvideos                                       | Bei den Übungen steht «Video folgt»                                          | braucht Freigabe des Trainers                       |
