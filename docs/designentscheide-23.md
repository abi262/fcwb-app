# Designentscheide Paket 23 · Trainerbereich, Spielwelt und Übungen (22.12.2026, lokal)

Herkunft: **[PL]** Entscheid oder Beobachtung der Projektleitung · **[Trainer]** Entscheid des Trainers ·
**[Feedback]** Rückmeldung einer anderen Person · **[KI]** Vorschlag von Claude Code · **[Test]** technisch geprüft ·
**[Hypothese]** Annahme, noch nicht mit Menschen geprüft.

Für Paket 23 gibt es **keinen neuen Entscheid des Trainers** und **kein Usability-Ergebnis**. Alles, was hier als
Verbesserung beschrieben ist, bleibt bis zum Nachtest eine Hypothese.

## 1. Rückmeldungen und Entscheide

| Quelle                         | Person oder Rolle                 | Beobachtung                                                                   | Problem                                                                                                                  | Prio | Designalternative                                       | Entscheid                                                       | Umsetzung                                                            | Technischer Nachweis                                                                                                               | Geplanter Nachtest                                       | Ergebnis              |
| ------------------------------ | --------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---- | ------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------------------- |
| [Feedback] schriftlich         | T4, Spieler                       | Gestaltung und «Heute» gefallen, der Typentest hat zu viele Fragen            | Einstieg dauert zu lang                                                                                                  | P1   | 5–6, 9 oder 12 Fragen                                   | [PL] 9 als Vorschlag, 12 wählbar (Paket 22)                     | Bleibt, nur Bild und Logo neu                                        | [erwachen.spec.js](../tests/e2e/erwachen.spec.js)                                                                                  | Bricht jemand den Test ab?                               | nicht einzeln geprüft |
| [Feedback] schriftlich         | T7, Spieler                       | Mehr Anime auf der ersten Seite; unklar, was wo ist                           | Orientierung                                                                                                             | P1   | Startbild A–D; Hilfe automatisch oder auf Wunsch        | [PL] Variante D, Hilfe auf Wunsch (Paket 22)                    | Bleibt; Logo auf jeder Seite als fester Anker                        | [paket22.spec.js](../tests/e2e/paket22.spec.js)                                                                                    | Findet T7 seine nächste Einheit ohne Hilfe?              | nicht einzeln geprüft |
| [Feedback] schriftlich         | T3, **ausserhalb der Zielgruppe** | Nächster Schritt nicht immer klar                                             | Orientierung                                                                                                             | P2   | –                                                       | Nur als Hinweis gewertet, nicht als Befund der Zielgruppe       | «Deine Woche» zeigt pro Tag, was ansteht                             | [ardor-heute-training.spec.js](../tests/e2e/ardor-heute-training.spec.js)                                                          | Mit Spielern prüfen, nicht mit T3 allein                 | nicht einzeln geprüft |
| [Feedback] laut Projektleitung | T8, weiterer Spieler              | Fragt nach Trainingsplanung aus Trainersicht und Nutzung in der ganzen Saison | **Interesse, kein bestandener Test**                                                                                     | P2   | Planung nur für Trainer oder auch für Spieler           | Kein Funktionsumbau; als Interesse festgehalten                 | Bereich «Training und Planung» kürzer erreichbar                     | [paket23-bereiche.spec.js](../tests/e2e/paket23-bereiche.spec.js)                                                                  | T8 plant in der Demo eine Woche und denkt laut           | nicht einzeln geprüft |
| [Feedback] schriftlich         | TR2, Trainersicht                 | Übungen visuell erklären, vor allem für unerfahrene Trainer                   | Nur eine Übung hatte Bilder                                                                                              | P1   | Eingebettetes Video, eigenes Video, Zeichnung, Textlink | [PL] Zeichnung und Text, externer Link nur mit geprüfter Quelle | Details zu 25 Übungen, 8 gezeichnete Abläufe, 2 geprüfte Quellen     | [uebungen.spec.js](../tests/e2e/uebungen.spec.js), [uebungsdetails.test.js](../src/lib/uebungsdetails.test.js)                     | Erklärt eine Person die Übung nur mit der Seite richtig? | nicht einzeln geprüft |
| [Feedback] schriftlich         | T5, Spieler                       | Designreferenzen nutzen, Sicherungen machen                                   | Uneinheitliche Zustände                                                                                                  | P2   | Fremde Bibliothek oder eigenes CSS                      | [PL] Keine neue Abhängigkeit                                    | Klare Hierarchie und Zustände mit eigenem CSS, geprüfte Sicherung    | [design.spec.js](../tests/e2e/design.spec.js)                                                                                      | –                                                        | nicht einzeln geprüft |
| [PL] eigene Durchsicht         | Projektleitung, Paket 22 lokal    | «Deine Woche» sieht anklickbar aus, ist es aber nicht                         | Erwartung und Verhalten passen nicht zusammen                                                                            | P1   | Knöpfe entfernen oder bedienbar machen                  | [PL] Bedienbar, ohne etwas zu verändern                         | Tag wählen, «Zurück zu heute»                                        | [ardor-heute-training.spec.js](../tests/e2e/ardor-heute-training.spec.js)                                                          | Finden Spieler die Einheit vom Donnerstag?               | nicht einzeln geprüft |
| [PL] eigene Durchsicht         | Projektleitung, Co-Trainer        | Spielminuten von Hand ausrechnen ist mühsam und fehleranfällig                | [Test] Rückwechsel, Platzverweis und kurze Spiele wurden falsch gerechnet                                                | P0   | Handeingabe behalten oder aus Wechseln rechnen          | [PL] Aus Startelf und Wechseln rechnen                          | [`spielminuten.js`](../src/lib/spielminuten.js) für Live und Bericht | [spielminuten.test.js](../src/lib/spielminuten.test.js), [paket23-spiel-aemtli.spec.js](../tests/e2e/paket23-spiel-aemtli.spec.js) | Trainer erfasst ein echtes Spiel nach                    | nicht einzeln geprüft |
| [PL] eigene Durchsicht         | Projektleitung, Co-Trainer        | Auf Helferaufrufe im Mannschaftschat antworten zu wenige                      | Niemand fühlt sich angesprochen                                                                                          | P1   | Feste Zuteilung oder Anfrage                            | [PL] Direkte Anfrage, freiwillige Anmeldung bleibt              | Ämtliplan mit Anfrage, Zu- oder Absage und Ersatz                    | [paket23-spiel-aemtli.spec.js](../tests/e2e/paket23-spiel-aemtli.spec.js)                                                          | Werden mehr Plätze besetzt als im Chat?                  | nicht einzeln geprüft |
| [PL] eigene Durchsicht         | Projektleitung                    | Nach dem Wochenquiz war keine XP-Belohnung zu sehen                           | Kein Rechenfehler: Das Quiz gibt Saisonpunkte, keine XP. Rückblick und Statuspunkte waren aber nicht als Gewinn sichtbar | P2   | Neue XP vergeben oder vorhandene Punkte besser zeigen   | [PL] Keine neuen Punkteregeln                                   | «+10» nach dem Rückblick, «+20» nach der ersten Einheit der Woche    | [trainerbereich23.test.js](../src/lib/trainerbereich23.test.js), [wochenabschluss.spec.js](../tests/e2e/wochenabschluss.spec.js)   | Kann eine Person XP und Saisonpunkte unterscheiden?      | nicht einzeln geprüft |
| [PL] eigene Durchsicht         | Projektleitung                    | Geometrische Standardfiguren und fehlendes Logo wirken unfertig               | Bruch zwischen Startseite und übriger App                                                                                | P1   | Zeichnungen verfeinern oder Illustrationen einsetzen    | [PL] Illustrationen überall, eigenes Logo auf allen Seiten      | Abschnitte 2 und 3                                                   | [kabine.spec.js](../tests/e2e/kabine.spec.js), [paket18.spec.js](../tests/e2e/paket18.spec.js)                                     | Wirkt die App auf Spieler motivierend?                   | nicht einzeln geprüft |

T4 ist dieselbe Person, die früher die Zahl der Fragen nannte, und zählt nur einmal. Datum, Gerät, Version und
Einverständnis je Person sind nicht festgehalten. Darum zählen diese Rückmeldungen nur als Hinweise, nicht als Test.

## 2. Trikots: vom Entwurf zur Auswahl

Alle Bilder entstanden mit der Bildgenerierung von **ChatGPT**. Die Modellversion ist nicht bekannt. Die Entwürfe
enthalten das Vereinswappen und liegen darum nur lokal. Öffentlich sichtbar sind die Endfassungen mit ARDOR-XI-Emblem.

**Wünsche der Projektleitung [PL]:** epische, motivierende Anime-Ästhetik · keine geometrischen Standardfiguren ·
hochwertige Trikots ohne überladene Luxusmuster · Wappen auf allen Trikots · weniger schwarze Flächen.

| Stufe   | Entwurf                                                                           | Entscheid [PL]                                                      |
| ------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| E bis B | Erster Gesamtentwurf mit acht Stufen                                              | Übernommen                                                          |
| A       | Königsblau und Gold. Der Schnitt wurde zum Massstab für die höchsten Stufen       | Übernommen                                                          |
| S       | Violette Blitze aus dem Gesamtentwurf                                             | Übernommen, zusammen mit SS der Favorit                             |
| SS      | Zuerst dunkel, dann «Seraphim» in Weiss und Silber mit Eisflügeln                 | Weiss und Silber ersetzt den dunklen Entwurf                        |
| SSS     | Fassung neben A, «Apotheosis», Phönixkopf, Goldlinien, Amethyst, **Diamantweiss** | Diamantweiss, weil S und SS stärker wirkten als die früheren Stände |
| Torwart | Dunkle Fassungen von E und D                                                      | Wie bisher nur für E und D                                          |

**SSS «Apotheosis» in der Endfassung [PL]:** Weiterentwicklung von S und SS. Der Phönixkopf bleibt. Die Flügel stehen nur
im Hintergrund. Diamantweisse Kanten lösen die goldenen Akzente ab, dazu violette Energie und eisblaue Details.

Reihenfolge laut Dateizeiten vom 22.12.2026: Gesamtentwurf 17:18, SS «Seraphim» 17:29, A mit erstem SSS 17:32, «Apotheosis» 17:35, Phönixkopf 17:37, Goldlinien 17:38, Amethyst 17:41, Diamantweiss 17:43. Punkte, Schwellen und Freischaltungen sind unverändert.

**Mein Grund (29.12.2026):** Die Varianten mit viel Gold wirkten auf mich überladen. Darum habe ich das diamantweisse Design gewählt.

![Alle acht Trikots in der öffentlichen Fassung](screenshots/ardor-xi-23/08b-trikots-alle.webp)

## 3. Bilder und Marke

| Bild                                                | Im Repository und öffentlich       | Nur auf dem Computer der Projektleitung |
| --------------------------------------------------- | ---------------------------------- | --------------------------------------- |
| ARDOR-XI-Logo und Emblem                            | ✅ `static/ardor23/`               | Original in voller Grösse               |
| Acht Trikots, zwei Torwarttrikots                   | ✅ ohne Wappen, mit Emblem         | Fassungen mit Vereinswappen             |
| Fiktiver Coach                                      | ✅                                 | Original                                |
| Saisonkarte, Szene «Flutlicht im Regen»             | ✅                                 | Original der Karte                      |
| Acht fiktive Spieler, Startfigur                    | ✅ `static/ardor17/`, `ardor22/`   | –                                       |
| Vereinswappen                                       | ❌ (seit Paket 29 ✅, siehe unten) | ✅ nur im Entwicklungsmodus             |
| Personalisierte Figuren, Originalfotos, Übungsclips | ❌                                 | ✅                                      |

- **Freigabe [PL], 22.12.2026:** Fiktive Figuren, Coach, Trikots, Saisonkarte und Logo dürfen ohne Vereinswappen
  öffentlich sein, «sofern die Nutzungsrechte geklärt sind». Geklärt am 29.12.2026: [Rechteverzeichnis](rechte-und-quellen.md).
- **Nachtrag 30.12.2026:** Das Vereinswappen liegt seit Paket 29 mit Erlaubnis des Präsidenten als `static/ardor29/wappen.webp` im Repository.
- **Kein Wappen im Bild [Test]:** Die öffentlichen Dateien sind neu gespeicherte, verkleinerte Kopien. Das Wappen ist
  mit Stoff aus demselben Trikot ersetzt, darüber liegt das Emblem. Der Build bricht ab, wenn eine lokale Datei darin
  auftaucht ([`build-schutz.js`](../scripts/build-schutz.js)).
- **Figur trägt das gewählte Trikot [KI]:** Kopf und Trikot sind getrennte Bilder und werden zusammengesetzt. So stimmt
  das Trikot auf Karte, Profil, Kabine, Teamansicht und PNG. Eine Ganzkörperfigur je Trikot gibt es nicht. Die
  bestehende Ganzkörper-Illustration steht darum mit dem Hinweis «Basistrikot» daneben.
- **Gesperrte Trikots [KI]:** nur als Silhouette mit Schloss. «So sähe es an dir aus» ist eine Vorschau und ändert nichts.

## 4. Trainerbereich

**Problem [PL]:** Eine lange Seite mit allen Listen und Formularen. **Alternativen:** Karteireiter auf derselben Seite,
eigene Unterseiten oder fünf Bereiche. **Entscheid [PL]:** fünf Bereiche mit einer Übersicht als Steuerzentrale.

| Bereich                 | Inhalt                                                                     |
| ----------------------- | -------------------------------------------------------------------------- |
| Übersicht               | Nächstes Spiel, «Zu erledigen», Steuerzentrale mit Zahlen aus echten Daten |
| Training und Planung    | Aktuelle Woche, Teamwochen, einzelne Einheiten, Übungsvideos               |
| Mannschaft und Aufgebot | Aufgebot, Rückmeldungen, Ankündigung, Trainingspläne je Spieler            |
| Spieltag und Taktik     | Aufstellung, Live-Modus, Spielbericht, kurzfristige Änderung               |
| Organisation            | Ämtli und Einsätze, Teamziel, Testdaten                                    |

- **[KI]** Jede Kachel führt genau an die Stelle, an der die Aufgabe erledigt wird. Fehlen Daten, steht das in Worten,
  nie als «0». Was zu tun ist, trägt die Marke «Zu tun», also Text und Farbe.
- **[KI]** Formulare sind einklappbar. Sie funktionieren auch mit Tastatur und ohne JavaScript.
- **Abweichung:** Die Navigation hat fünf statt vier Punkte. «Live» und «Aufstellung» liegen jetzt unter «Spieltag» und
  haben dort einen eigenen Umschalter.

**Wie Trainer heute planen können [Test]:** Teamwoche mit Schwerpunkt, Hinweis, Vorschau und Freigabe · Trainingsplan je
Spieler zuweisen · Woche anpassen und Übungen aus der Bibliothek tauschen · Einzelne Einheiten erfassen. **Lücke:** Eine
Trainingseinheit mit Einleitung, Hauptteil und Ausklang lässt sich nicht als Ganzes planen. Eine Recherche bei
mobilesport.ch und J+S wurde versucht, die Dokumente waren nicht lesbar. Sie sind darum **nicht** als Quelle verwendet.
Ob diese Lücke stört, soll der Trainertest zeigen.

## 5. Deine Woche, Saisonreise, Übungen

- **Deine Woche [PL]:** Heute und der gewählte Tag sind verschieden gekennzeichnet. Die Vorschau zeigt Datum, Einheit,
  Uhrzeit, Fokus oder Ruhe und speichert nichts.
- **Saisonreise [PL]:** Zwölf bedienbare Etappen auf einer Anime-Karte. Sie zeigt den **Saisonverlauf**, nicht die eigene
  Leistung und nicht die Woche des Trainingsplans. Die Freigabe durch den Trainer bleibt. Eine Liste ersetzt die Karte
  für alle, die sie nicht nutzen können oder wollen.
- **Übungen [PL], Texte [KI]:** Aufbau, Umfang, typische Fehler, leichter, schwerer. Alles trägt «Entwurf: vom Trainer noch
  nicht geprüft». Es gibt keine medizinischen Aussagen.

| Externe Quelle                                                                                                                                                                                        | Anbieter             | Zeigt                                  | Geprüft am | Status                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | -------------------------------------- | ---------- | -------------------------------------- |
| [Core Strength](https://www.fifatrainingcentre.com/en/practice/training-perspectives/athleticism-for-young-players/athleticism-for-young-players-core-strength.php)                                   | FIFA Training Centre | Stütz, Seitstütz, Copenhagen-Stütz     | 22.12.2026 | Seite geöffnet; fachlich nicht geprüft |
| [Functional lower-body strength](https://www.fifatrainingcentre.com/en/practice/training-perspectives/athleticism-for-young-players/athleticism-for-young-players-functional-lower-body-strength.php) | FIFA Training Centre | Ausfallschritte, einbeinige Kniebeugen | 22.12.2026 | Seite geöffnet; fachlich nicht geprüft |

Alle anderen Übungen haben kein Video: «Quelle offen». Die Links sind reiner Text. Vor dem Antippen geht keine Anfrage
an fremde Server.

## 6. Bewusst nicht gemacht

- Keine neuen Punkteregeln, keine Fitness-Ranglisten, keine neue Abhängigkeit.
- Keine öffentlichen Absagegründe. Wer ein Ämtli ablehnt, muss keinen Grund nennen.
- Keine einzelne Trainingseinheit mit Phasen (siehe Abschnitt 4).
- Kein Push, kein Merge, kein Deployment. Die laufende Testversion für die Nutzertests ist unverändert.
