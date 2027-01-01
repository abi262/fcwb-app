# ARDOR XI · Designentscheide und Weiterentwicklung (Pakete 10–12)

Stand 21.12.2026, Branch `feat/ardor-xi` (lokal, nicht gepusht). Verfasst von Claude Code (KI) als Entwurf zur
Prüfung. Getrennt gekennzeichnet:

- **[Entscheid Projektinhaber]**: im Gespräch vom 21.12.2026 von mir getroffen, hier wörtlich oder sinngemäss
  übernommen.
- **[KI-Vorschlag]**: Vorschlag von Claude Code, von mir oder dem Trainer noch zu bestätigen.
- **[Trainer offen]**: braucht den Entscheid des Trainers.
- Echte Testergebnisse mit Menschen gibt es zu ARDOR XI noch **keine**.

## 1. Quellen

| Paket | Entwurf                       | Rolle in der App           |
| ----- | ----------------------------- | -------------------------- |
| 10    | `Heute-Abi-Anime.html`        | Startseite «Heute»         |
| 11    | `Saisonreise.html`            | «Training» und Saisonreise |
| 12    | `Team.html`, `Captain-V1.png` | «Team» mit Unterreitern    |

Die Entwürfe sind Offline-Demos mit vereinfachter Logik. Übernommen wurden Aufbau, Farbwelt und Abläufe, nicht die
Demo-Regeln (siehe Abschnitt 3).

## 2. Gestaltung

- **Farbwelt:** Nachtblau, elektrisches Blau und Eisblau mit Kristallen. Keine Sponsoren. Gold nur noch für den Rang
  SS. **[KI-Vorschlag, Trainer offen: Gold-Regel]**
- **Bilder:** Spielerfigur, Logo und Saisonreise-Karte liegen nur lokal in `static/lokal/`. Dieser Ordner ist per
  `.gitignore` ausgeschlossen. Im Repository und in jeder Vorschau erscheinen ein SVG-Kristall bzw. ein Farbverlauf.
  **[Entscheid Projektinhaber: «Alle Bilder nur lokal»]**
  Seit Paket 23 (22.12.2026) sind Logo und Karte freigegeben, siehe [Designentscheide 23](designentscheide-23.md).
- **Navigation:** 4 Reiter Heute, Training, Team, Profil. Die früheren Seiten bleiben erreichbar:
  - Verlauf, Kabine und Einstellungen über Profil
  - Übungen über Training
  - Spielplan über Team

  Ein Play-Symbol gibt es nur bei echten Videos.

- **Bewegung:** Animationen nur ohne `prefers-reduced-motion` und ohne die Einstellung in «Mehr». Die
  Abschlussanimation lässt sich mit «Überspringen» abbrechen.
- **Mobile first:** ab 360 px, geprüft auch bei 320 px. Die Aktionen der Hauptaufgabe stehen ohne Scrollen über der
  Navigation (Regressionstest `startansicht.spec.js`).

## 3. Abweichungen von den Entwürfen (Demo-Logik nicht übernommen)

| Entwurf                           | App                                                                                                                   | Grund                              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| «+5 XP» für die Bonusmission      | Zusatzmission gibt 0 XP und 0 Saisonpunkte, nur ein Häkchen                                                           | XP nur für echte Trainingszeit     |
| «LV. 8»                           | bestehende 6 Level                                                                                                    | Regel unverändert                  |
| OVR 34                            | Start höchstens 30, markierte Simulation                                                                              | Paket 09, Entscheid Projektinhaber |
| Gegner «FC Nord», 16 Uhr          | echte Daten aus dem OFV-Spielplan                                                                                     | keine erfundenen Termine           |
| Rollenwechsel per Knopf           | Trainer-Code, serverseitig geprüft                                                                                    | Entscheid Projektinhaber           |
| Stimmen werden im Browser gezählt | Server zählt, keine Zwischenstände                                                                                    | Anonymität und Manipulationsschutz |
| Ranglisten mit erfundenen Werten  | echte Spielstatistik; weitere Ranglisten nur mit «Beispiel A–E» (_27.12.2026 entfernt, [Frage 77](offene-fragen.md)_) | Entscheid Projektinhaber           |

## 4. Regeln, die unverändert bleiben

- 20 Statuspunkte pro Woche, höchstens einmal (erledigt, ersetzt oder Pause). Ausgelassen gibt 0.
- Quiz und Rückblick geben je 10.
- Höchstens 40 Punkte pro Woche und 480 pro Saison.
- XP, Saisonpunkte und OVR bleiben getrennt.
- Nichts wird rückwirkend geändert. Private Daten bleiben privat.

## 5. Neue Logik (alle als reine Funktionen mit Unit-Tests)

| Datei                            | Inhalt                                                                                       |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| `src/lib/ovr.js`                 | OVR-Simulation: Start 30, aktive Wochen, Rückblicke, erreichte Ziele. **[KI-Vorschlag]**     |
| `src/lib/tageslage.js`           | Tageszustand für «Heute»: Pause, Spieltag, Spielvortag, Training, Teamtraining, Ruhetag usw. |
| `src/lib/mission.js`             | freiwillige Zusatzmission, nie am Spieltag, am Vortag oder in der Pause. **[KI-Vorschlag]**  |
| `src/lib/saisonreise.js`         | 12 Etappen ab 18.01.2027; offen nur, wenn die Woche erreicht **und** freigegeben ist         |
| `src/lib/generator.js`           | Trainingsvorschlag; vor und am Spieltag nur Erholung (≤ 15 Min.), höchstens 2 freiwillige    |
| `src/lib/teamlogik.js`           | Rückmeldungen, Gründe nur für Trainer, Terminänderung, Aufstellung, Spielbericht, Abstimmung |
| `src/lib/ranglisten-beispiel.js` | fiktive Ranglisten mit Opt-in-Feld `vergleichFreigabe`                                       |
| `src/lib/server/rolle.js`        | Trainer-Code und signiertes Cookie (HMAC, 12 Stunden)                                        |

## 6. Team: Sichtbarkeit

- Teamtraining gilt automatisch für alle. Für ein Spiel braucht es ein Aufgebot des Trainers. Nur aufgebotene
  Spieler können antworten; das prüft der Server.
- Antworten: Dabei, Verspätet (mit Uhrzeit), Unsicher, Abwesend (mit Grund). Den Grund sehen nur Trainer. Spieler
  sehen nur Zahlen, keine Namensliste.
- Bei einer Zeitänderung müssen frühere Antworten neu bestätigt werden.
- Die Aufstellung (4-3-3 mit Ersatzbank) sehen Spieler erst nach dem Veröffentlichen, nie den Entwurf.
- Die Statistik zählt nur Spielberichte, die der Trainer bestätigt hat.
- Spieler des Spiels: Gespeichert wird nur, _dass_ jemand abgestimmt hat, getrennt vom Stimmzettel. Die Trainerstimme
  zählt doppelt. Ein Ergebnis gibt es erst ab 5 Spielerstimmen. In der Studienversion ist das eine **Demo**: Echte
  Anonymität gibt es erst mit persönlichen Konten.
- Nie im Team sichtbar: Verletzungsdaten, Absagegründe, private Ziele, persönliche Rückblicke.

## 7. Weiterentwicklung gegenüber Paket 09

Paket 09 sah **keine Ranglisten nach Trainings- oder Fitnesswerten** vor. ARDOR XI entwickelt das Konzept weiter:

- **Echte Daten:** nur die Spielstatistik aus bestätigten Spielberichten.
- **Zusätzliche Ranglisten** (Saisonpunkte, Entwicklung, OVR, Trainingskonstanz): nur mit den fiktiven Spielern
  «Beispiel A–E», klar als Beispieldaten markiert und nie mit echten Werten gemischt. _Nachtrag 27.12.2026: Die erfundenen Ranglisten sind entfernt ([Frage 77](offene-fragen.md))._
- **Später im Verein:** Die Teilnahme an persönlichen Vergleichen ist freiwillig (Opt-in). Im Beispiel hat
  «Beispiel E» nicht zugestimmt und erscheint deshalb nicht.
- **Navigation:** Paket 08.6 und 09 sahen Woche, Verlauf, Profil und Mehr vor. Der Auftrag ARDOR XI verlangt Heute,
  Training, Team und Profil. Alle alten Seiten bleiben erreichbar.

**[Entscheid Projektinhaber, 21.12.2026]:** «Den Unterschied zu Paket 09 als Weiterentwicklung des Konzepts
dokumentieren und beim nächsten Usability-Test gezielt untersuchen.» Testfrage siehe
[Aufgabenblatt ARDOR XI](aufgabenblatt-ardor-xi.md).

## 8. Studienversion und späterer Vereinseinsatz

| Studienversion (jetzt)                                     | Später im Verein                                  |
| ---------------------------------------------------------- | ------------------------------------------------- |
| Trainer-Code, Spieler wählen sich selbst                   | persönliche Konten, Co-Trainer-Rolle              |
| Rückmeldungen als Vorschau, SpielerPlus bleibt verbindlich | Abgleich mit SpielerPlus, Push-Nachrichten        |
| OVR und Team-OVR als Simulation                            | vom Trainer bestätigte Formel                     |
| Abstimmung als Demo                                        | echte anonyme Abstimmung                          |
| Ranglisten mit fiktiven Spielern                           | freiwillige Teilnahme mit echten Daten            |
| Duelle nur als Text, Knopf deaktiviert                     | Duelle mit gegenseitiger Zustimmung               |
| Bilder nur lokal                                           | Bildfreigabe der Betroffenen, Hosting             |
| neutrale Beispielnamen im öffentlichen Repository          | echte Spielerdaten erst mit persönlichen Zugängen |
