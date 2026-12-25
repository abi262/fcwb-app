# Designentscheide ARDOR XI · Pakete 13–15 (Profil, Erwachen, Kabine)

Stand 21.12.2026, Branch `feat/ardor-xi-13-15` ab `feat/ardor-xi` (`1ebb6ba`). Nicht gepusht, gemergt oder
deployt. Kennzeichnung wie im [Entwicklungsprozess](entwicklungsprozess.md): **[PL]** Projektleitung, **[TR]** Trainer,
**[KI]** KI-Vorschlag, **[TEST]** technischer Test, **[UX]** Usability-Ergebnis, **[HYP]** offene Hypothese.

Quelle der Gestaltung: drei Offline-Entwürfe (Profil.html, Erwachen.html, Kabine.html; lokal, git-ignoriert, weil sie
eingebettete Bilder enthalten). Übernommen wurden Aufbau, Farbwelt (#030812, Verläufe #102748 → #060d1d, kursive
900er-Titel, Akzent pro Aura) und Abläufe. Die Demo-Logik wurde durch serverseitige Logik ersetzt.

## 1. Datenmodell

Nur zusätzliche, optionale Felder im bestehenden Spieler-Dokument unter `spieler.ardor` (Schreiben nur über
`db.setzeArdor` mit Allowlist: `charakter`, `erwachen`, `aussehen`, `pakt`, `ziele`, `profil`, `kabine`, `erfolge`).
Keine Migration; alte Dokumente funktionieren unverändert. **[KI]**

- **Eine Quelle für Punkte und Rang:** `kabine.js`. Erwachen, Pakt, Aussehen, Aura, Effekte, Teilen und Ziele geben
  0 Punkte und 0 XP. XP (`belohnung.js`), Saisonpunkte, OVR (`ovr.js`) und Trophäen bleiben getrennt.
- **Keine Rohantworten gespeichert:** Nach dem Test bleiben nur Haupt-, Neben- und Ursprungstyp.
- **Pakt:** `{ besiegelt, am, art: 'halten'|'tastatur'|'klick' }`, keine Biometrie, keine Unterschrift.

## 2. Paket 13 · Profil

| Thema          | Umsetzung                                                                                                                                                                    | Kennz.       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Übersicht      | Karte, Ganzkörper, Teamansicht als Links (`?ansicht=`); darunter fünf Bereiche: Entwicklung, Meine Ziele · Privat, Kabine & Sammlung, Privatsphäre & Effekte, Karte als Bild | [PL] Entwurf |
| Charaktertitel | Automatisch der Titel des Haupttyps; ohne Test der Trainingsstil oder die Position                                                                                           | [KI] (W5)    |
| OVR            | Wert aus Paket 09, immer mit «Simulation» beschriftet                                                                                                                        | [PL]         |
| Leitspruch     | Drei Vorschläge pro Typ, wählbar                                                                                                                                             | Entwurf      |
| Spitzname      | 2–20 Zeichen, nur Buchstaben, Zahlen, Leerzeichen, Punkt, Apostroph, Bindestrich; leer = Name aus dem Kader; serverseitig geprüft                                            | [KI]         |
| Sichtbarkeit   | Name und Figur immer; Position und Titel standardmässig; alles andere nur nach Häkchen; Ziele, Pakt, Rückblicke, Gesundheit nie                                              | [PL]         |
| PNG-Export     | Canvas im Browser aus den Feldern, die der Server liefert (`exportFelder`); Download, kein Upload, keine Veröffentlichung                                                    | [PL]         |
| Ziele          | 1 Haupt- und 2 Nebenziele, drei verschiedene; Vorschlag aus den Daten, übernommen erst nach Klick (Server prüft, dass es der aktuelle Vorschlag ist)                         | [PL]         |

### 2.1 OVR: Unterschied Paket 09 und Paket 13

|                    | Paket 09 (angezeigt)                                                                                       | Paket 13 (Alternative)                                               |
| ------------------ | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Idee               | Aktivität und Reflexion                                                                                    | Sechs Attribute, nach Position gewichtet                             |
| Start              | 30                                                                                                         | 30 je Attribut                                                       |
| Zuwachs            | +1 je aktive Woche (max. 12), +1 je Rückblick (max. 8), +1 je erreichtes Entwicklungsziel (max. 3, noch 0) | +1 je Attribut und Woche mit passender Einheit (max. +12 pro Saison) |
| Maximum pro Saison | 53                                                                                                         | 42                                                                   |
| Quelle             | `ovr.js`                                                                                                   | `entwicklung.js`                                                     |
| Status             | Vorschlag Paket 09, Formel nicht bestätigt [TR offen]                                                      | Gewichte Flügel/ZM aus Paket 13, TW/IV/ST [KI]                       |

- **Entscheid [PL]:** Paket 09 bleibt der angezeigte Wert. Paket 13 erscheint als «Entwicklungsprofil (Simulation)»
  mit Netzdiagramm und im Fenster «Wie entsteht mein OVR?» als gewichteter Mittelwert zum Vergleich.
- **Keine bestätigte Formel**, kein medizinischer oder wissenschaftlicher Wert, keine rückwirkende Änderung gespeicherter
  Daten (beides wird bei jedem Aufruf aus den Daten berechnet, nichts wird gespeichert).
- Vergleiche «letzter Fitnesscheck» und «frühere Saisons» zeigen «Noch keine Daten»: Die App erfindet keine Werte.

## 3. Paket 14 · Das Erwachen

| Thema         | Umsetzung                                                                                                                                                               | Kennz.       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Ablauf        | Start → Geschichte → Szene → 12 Fragen → (Gleichstand-Wahl) → Figur → Pakt → Enthüllung → Kräfte → Evolution → Mission                                                  | Entwurf      |
| Freiwillig    | «Später» auf jeder Seite, Fortsetzen bei der nächsten offenen Frage; Einladung auf «Heute» ausblendbar                                                                  | [PL]         |
| Auswertung    | Je Typ genau 4 Gelegenheiten (zwei Optionen inhaltlich passend umgehängt)                                                                                               | [PL] W2      |
| Gleichstand   | 1. Szenario-Wahlen, 2. Skalenstärke, 3. die Person wählt selbst                                                                                                         | [PL] W2      |
| Wiederholung  | Möglich; der ursprüngliche Haupttyp bleibt, neu wird nur der Nebentyp                                                                                                   | [PL] Auftrag |
| Figur         | Automatisch zugeteilt (Hash der Spieler-ID, nicht aus den Antworten), frei änderbar; 8 Figuren mit 6 Hauttönen und verschiedenen Frisuren; keine Ableitung von Herkunft | [PL]         |
| Pakt          | 3 s halten; Alternative Tastatur (Enter/Leertaste halten) und «Mit einem Klick besiegeln»; überspringbar                                                                | [PL]         |
| Klang         | Nur nach eigenem Häkchen bzw. Knopf, nie automatisch                                                                                                                    | [PL]         |
| Foto-zu-Anime | Nur als Zukunftsidee beschrieben; kein Upload, keine Gesichtserkennung, keine externe Bild-API                                                                          | [PL]         |

### 3.1 Verteilung der Auswertung [TEST]

Skript `scripts/charakter-verteilung.js`, alle 16'777'216 Antwortkombinationen gleich gewichtet
([Ergebnis](tests-ardor-xi-13-15/charakter-verteilung.txt)):

- Entwurf (Listenposition entscheidet): Spanne 4.77 Prozentpunkte (Aether 12.85 %, Prometheus 8.08 %).
- App: Spanne 0.64 Prozentpunkte (9.81–10.46 %).
- Eigene Wahl nötig: beim Haupttyp in 15.56 %, beim Nebentyp in 22.05 % der Kombinationen.
- **[HYP]** Echte Antworten sind nicht gleich verteilt; ob die Wahl bei Gleichstand verstanden wird, zeigt erst ein Test.
- Spielerische Selbsteinschätzung, keine Diagnose (steht auf Start- und Ergebnisseite).

## 4. Paket 15 · Kabine

| Thema         | Umsetzung                                                                                                                                                                        | Kennz.                  |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Raum          | Kabine und Tempel: Flutlicht, Siegel mit Ecken der Aura, Kristalle, Figur im angelegten Trikot                                                                                   | Entwurf                 |
| 8 Stufen      | E Ursprung 0, D Silberfunke 40, C Sturmfront 80, B Kristallherz 140, A Königsblau 200, S Obsidian 260, SS Seraphim 320, SSS Apotheosis 380 (Grenzen unverändert)                 | [PL] Auftrag            |
| SSS           | Kosmisches Gold, Geometrie, Energieflügel                                                                                                                                        | Entwurf                 |
| Gesperrt      | Silhouette der Figur im Trikot (SVG) mit «Gesperrt · ab N Punkten» und «Noch N Punkte · Rangtitel»                                                                               | [PL]                    |
| Rückwechsel   | Tieferes Trikot anlegen senkt den Rang nie (`kabine.stand` bleibt)                                                                                                               | [PL]                    |
| Auren         | Alle 10 frei wählbar, Haupt- und Nebenaura kombinierbar; Vorgabe aus dem Charakter                                                                                               | [PL]                    |
| Effekte       | Aus, Dezent, Episch; «Bewegung reduzieren» (System und App) stoppt alle Animationen                                                                                              | [PL]                    |
| Freischaltung | 1 Abdunkeln, 2 Siegel, 3 Kristalle, 4 Energiestoss, 5 neues Trikot, 6 Rang und Titel; einmal pro Tab, «Überspringen» und Escape; Fokus auf «Überspringen»                        | [PL]                    |
| Sammlung      | Captain, Aufstieg, Meister, Derby-Sieger, Spieler des Spiels, Comeback, Vereinslegende als «Vorschau · noch offen»; geheime Phönix-Form aus den Daten (Pause, dann aktive Woche) | [PL], Phönix-Regel [KI] |
| Teilen        | «Im Team teilen» pro erreichtem Rang einmal; Text ohne Punkte und ohne Vergleich; in den Ankündigungen als «vom Spieler selbst geteilt» markiert                                 | [PL]                    |
| Kein Echtgeld | Kein Shop, keine Währung, keine Zufallsbelohnung                                                                                                                                 | [PL]                    |
| Torwart       | Bestehende schwarze Trikots für E und D bleiben; eigene Torwartserie zurückgestellt                                                                                              | [PL] W9                 |

**Abweichung zum Entwurf:** Gesperrte Trikots zeigen keine Fotos, weil die Trikotbilder einen deckenden Hintergrund
haben (ein CSS-Filter ergab schwarze Quadrate). Stattdessen die gezeichnete Silhouette. **[TEST]** Browserprüfung.

## 5. Verbindungen

- **Heute:** Figur (Porträt, ohne lokales Bild als SVG), Trikot, Aura-Farbe, Charaktertitel; Hinweis «Passt zu deinem
  Ziel …» unter der nächsten Aufgabe, ohne zusätzliche Einheit; Einladung zum Erwachen, ausblendbar.
- **Team · Kader:** Name und Figur, sonst nur freigegebene Felder. Fremde Wochen werden dafür nie geladen oder erzeugt;
  der Rang zählt dort die abgeschlossenen Wochen. Level, OVR und Trophäen erscheinen im Kader nicht.
- **Paket 16 (nur Schnittstelle, keine Oberfläche):** `src/lib/server/trainerAktionen.js` mit `captainErnennen`,
  `editionVergeben` (nur Editionen aus `VERGEBBAR_DURCH_TRAINER`) und `spielerProfilFuerTrainer` (ohne Ziele, Pakt,
  Rückblicke); jede Funktion prüft die Trainer-Sitzung serverseitig.
- **Saisonwechsel (nur Konzept, `saisonUebergang()` ohne Schreibzugriff):** Punkte und Rang neu, Charakter, Aussehen,
  Editionen und Trophäen bleiben; OVR-Übertrag, Attribut-Übertrag und Zeitpunkt offen.

## 6. Bilder und Datenschutz

- Personalisierte Bilder und Entwürfe mit eingebetteten Bildern liegen nur lokal (`static/lokal/`, git-ignoriert;
  zusätzliche Muster `*.lokal.*`, `docs/**/lokal/`, Entwurfs-HTML).
- `npm run build` ruft danach `scripts/build-schutz.js` auf: entfernt `lokal/` und `videos/` aus `build/` und
  `.svelte-kit/output/client` und bricht ab, falls doch etwas übrig bleibt. **[TEST]** 4 Unit-Tests, Build geprüft.
- Die App ist ohne lokale Bilder voll nutzbar (gezeichnete Figuren, Siegel, Silhouetten). **[TEST]** `ardor-design.spec.js`.
- **Die freie Spielerauswahl ist kein Zugriffsschutz.** Deshalb nur Beispieldaten, bis persönliche Zugänge umgesetzt
  sind (Hinweis auch auf «Privatsphäre & Effekte»).

## 7. Zurückgestellt

Persönliche Konten, Foto-zu-Anime, Fitnesschecks und Trainerfeedback als Attributquelle, Torwart-Trikotserie,
virtuelle Währung, echte Vergabe weiterer Sondereditionen, OVR-Saisonübertrag, Trainerbereich (Paket 16).
