# Designentscheide ARDOR XI · Paket 16 (Trainerbereich) und Codex-Review

Stand 21.12.2026, Branch `feat/ardor-xi-16-quality` ab `cdc3500`. Nicht gepusht, gemergt oder deployt.
Kennzeichnung wie im [Entwicklungsprozess](entwicklungsprozess.md): **[PL]** Projektleitung, **[TR]** Trainer,
**[KI]** KI-Vorschlag, **[TEST]** technischer Test, **[UX]** Usability-Ergebnis, **[HYP]** offene Hypothese.

Quelle der Gestaltung: Offline-Prototyp `Prototyping/FCWB-Paket-16-Trainer/Trainer.html` (lokal, nicht im Repo).
Ausgangspunkt sind die Erfahrungen der Projektleitung als Co-Trainer **[PL]**: Erinnerungen an Zusagen,
unbesetzte Helfereinsätze, Zusagen, die im Chat untergehen, kurzfristige Ausfälle und wechselnde Positionen.

## 1. Rollen und Zugang

| Thema         | Entscheid                                                                                                                                                | Kennz. |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Zwei Codes    | `TRAINER_CODE` und `CO_TRAINER_CODE`, gleiche fachliche Rechte. Ohne Co-Code gibt es nur den Trainer; derselbe Code für beide wird ignoriert.            | [PL]   |
| Cookie        | `ablauf.rolle.hmac`; eine ausgetauschte Rolle macht die Signatur ungültig. Alte zweiteilige Cookies gelten nicht mehr (einmal neu anmelden).             | [KI]   |
| Anzeige       | «Angemeldet als Trainer/Co-Trainer» in der Trainer-Navigation; Entwürfe, Freigaben und Spielberichte speichern `von`.                                    | [PL]   |
| Trainerstimme | **Eine** gemeinsame Stimme pro Spiel (Wähler `trainerteam`, Gewicht 2). Alte Stimmen mit dem Wähler `trainer` werden beim nächsten Abstimmen übernommen. | [PL]   |
| Grenze        | Wer einen Code kennt, gilt als diese Rolle. Keine persönlichen Konten (Studienversion).                                                                  | [KI]   |

## 2. Navigation und Seiten

Eigene Trainer-Navigation wie im Prototyp: **Übersicht | Planung | Aufstellung | Live**. Die Spielernavigation
(Heute | Training | Team | Profil) bleibt unverändert.

**Abweichung vom Prototyp [KI]:** Im Prototyp ersetzt die Trainer-Navigation die untere Leiste. In der App steht sie
als Leiste mit vier Feldern oben auf jeder Trainerseite. Die untere Spielernavigation bleibt, weil Trainer und
Co-Trainer die App auch als Spieler nutzen und die bestehenden Abläufe und Tests dieselbe Leiste erwarten. Offen für
den Trainertest: ob die obere Leiste gefunden wird **[HYP]**.

| Seite                  | Inhalt                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `/trainer`             | Dashboard oben (nächster Termin mit Balken, «Zu erledigen», Trainingsbeteiligung, Mannschaftsziel), darunter Kader und Einheiten wie bisher |
| `/trainer/einsaetze`   | Helfereinsätze und Organisation erfassen, bearbeiten, löschen; Zusagen mit Namen, Warnung bei Überschneidungen                              |
| `/trainer/team`        | Aufgebot, Rückmeldungen, «Erinnerung vorbereiten», Spielbericht mit Bestätigung, Trainerstimme                                              |
| `/trainer/aufstellung` | Taktiktafel mit vier Formationen, Ersatzvorschlägen, Bank und Veröffentlichung                                                              |
| `/trainer/live`        | Live-Modus mit Serveruhr, Ereignissen, Zeitachse und Spielbericht                                                                           |
| `/trainer/woche`       | Teamwochen wie bisher, neu mit Versionen und Rolle                                                                                          |

**Abweichung vom Plan [KI]:** Der Plan sah vor, den bisherigen Inhalt von `/trainer` nach `/trainer/kader` zu
verschieben. Umgesetzt ist das Dashboard **oben auf derselben Seite**; Kader und Einheiten folgen darunter. So bleiben
alle Adressen, Links und bestehenden Tests unverändert, und der Trainer findet alles wie bisher. Nachteil: Die Seite
ist länger.

## 3. Gleichzeitige Änderungen (Trainer und Co-Trainer)

Jedes bearbeitbare Trainerobjekt hat eine Version `rev`: Teamwoche (Entwurf), Aufstellung, Einsatz, Spielbericht,
Mannschaftsziel, Live-Spiel (Halbzeit, Abpfiff). Das Formular sendet die gesehene Version mit; die Datenbank speichert
nur mit einer bedingten Änderung (`updateOne` mit `rev`). Sonst erscheint
«Inzwischen von Trainer/Co-Trainer geändert – bitte neu laden. Deine Eingaben sind unten noch da.» (409), und die
Eingaben bleiben im Formular. Die Vorschau einer Teamwoche gibt nur genau die gezeigte Fassung frei. **[PL]**

## 4. Rückmeldungen und Erinnerungen

- **Kein Versand [PL]:** «Erinnerung vorbereiten» zeigt einen Text zum Kopieren und die Liste der offenen Antworten.
  Erst «Als erinnert markieren» speichert das Datum. Die App schickt nichts; das steht so auf der Seite.
- Wer schon geantwortet hat, erscheint nicht in der Liste. Das Dashboard zeigt «n Antworten offen · m noch nicht
  erinnert».

## 5. Helfereinsätze

- Arten: Helfer, Anlass, Testspiel, Material, Fahrgemeinschaft, Einzelauftrag. Plätze 1–30.
- **Letzter Platz atomar [TEST]:** Die Zusage ist eine einzige bedingte Änderung «Zusagen < Plätze und Spieler noch
  nicht eingetragen». Drei gleichzeitige Zusagen auf den letzten Platz ergeben genau eine Zusage.
- **Überschneidungen [PL]:** Vor der Zusage prüft der Server die Zeit gegen andere Zusagen und gegen Spiele mit
  Aufgebot (Spiel: 60 Minuten vorher bis 120 Minuten nach Anpfiff, Annahme **[KI]**). Eine kurze Sperre pro Spieler
  verhindert, dass zwei gleichzeitige Zusagen zu überlappenden Einsätzen beide durchgehen.
- Spieler sehen unter «Team» nur Titel, Zeit, Ort, freie Plätze und die eigene Zusage, keine Namen anderer.
- Weniger Plätze als Zusagen beim Bearbeiten: abgelehnt, statt still jemanden zu streichen.

## 6. Taktiktafel

| Thema               | Entscheid                                                                                                                                           | Kennz. |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Formationen         | 4-3-3 (Standard des Teams), 4-4-2, 4-2-3-1, 3-5-2. Gleiche Positions-Id = gleiche Rolle, darum bleiben beim Wechsel möglichst viele Spieler stehen. | [PL]   |
| Bedienung           | Position antippen (Link), dann Vorschlag, Tausch oder Bank. Funktioniert mit Tastatur und ohne JavaScript; kein Ziehen nötig.                       | [KI]   |
| Ersatzvorschläge    | Zuerst verfügbare Bankspieler mit passender Stammposition, dann positionsfremde, eingesetzte Spieler nur «wenn nötig». Abgesagte nie.               | [KI]   |
| Markierungen        | Positionsfremd gelb, Absage rot, jeweils zusätzlich als Text für Screenreader.                                                                      | [KI]   |
| Entwurf/Veröffentl. | Spieler sehen nur die veröffentlichte Aufstellung mit Formation. Abgesagte stehen nicht auf der veröffentlichten Bank.                              | [PL]   |
| Nicht umgesetzt     | Eigene Formation, Rollen je Spieler als Freitext, Pass- und Laufwege (P2).                                                                          | –      |

## 7. Live-Modus und Spielbericht

- **Uhr vom Server [KI]:** Anpfiff, Halbzeit, zweite Halbzeit und Abpfiff sind Zeitstempel. Die Minute wird daraus
  berechnet; Neuladen oder ein zweites Gerät zeigen dieselbe Minute. Nachspielzeit als «45+2'».
- **Keine Doppelerfassung:** Jedes Formular trägt eine Id; ein zweites Absenden (Doppelklick, Zurück) ändert nichts
  und zeigt einen ruhigen Hinweis.
- Ereignisse: Tor (mit Vorbereiter und Standard), Gegentor, Wechsel, Karte, Standard, Beobachtung. Minute leer =
  aktuelle Spielminute; korrigieren und löschen in der Zeitachse.
- **Bericht als Entwurf [PL]:** Nach dem Abpfiff entsteht der Bericht aus der Zeitachse (Resultat, Torschützen,
  Vorbereiter, Gegentore mit Minute, ohne Gegentor, Rückstand aufgeholt/Führung verspielt, Formation). Er zählt erst
  nach «Bericht bestätigen». Eine Änderung nach der Bestätigung setzt ihn auf «neu bestätigen»; die Statistik zählt
  pro Spiel genau einen bestätigten Bericht.
- **Einsatzminuten nur zuverlässig [PL]:** nur mit veröffentlichter Startelf (11) und vollständigen Wechseln, sonst
  «Nicht zuverlässig» und keine Minuten.
- **Trainingshinweis:** nur aus mindestens drei bestätigten Berichten mit mindestens drei Gegentoren, immer mit
  Grundlage; sonst «Zu wenige Daten». Die Regeln (nach der 75. Minute, erste 15 Minuten) sind ein **[KI]**-Vorschlag.

## 8. Planung

- Teamwochen wie bisher (Entwurf, Vorschau, Freigabe), neu mit Version, `von` und `freigegebenVon`.
- Vorschläge tragen sichtbar «KI-Vorlage, fachlich nicht freigegeben» **[PL]**.
- **Nicht umgesetzt:** zusätzliche Planungsfelder und kombinierbare Philosophien (siehe offene Fragen 61).

## 9. Bilder und Build (Codex P6, Entscheid 2a/7)

- Vereinswappen und Trikotbilder liegen nur lokal unter `static/lokal/fcwb/` (Kopien mit Hash geprüft, Originale nie
  gelöscht, aus dem Git-Index entfernt, Historie bleibt).
- Öffentlicher Build: neutrales SVG-Abzeichen «FCWB» statt Wappen; Trikots als gezeichnete Figur. Mit `npm run dev`
  erscheinen lokal Wappen und Fotos.
- Der Build liest eine erzeugte öffentliche Kopie von `static/` ohne lokale Ordner; danach prüft er alle Ausgaben auf
  Pfade, Hashes der lokalen Dateien und eingebettete Rasterbilder.

## 10. Vergleich mit den Prototypen 10–16

Siehe [Testbericht Paket 16, Abschnitt Gestaltung](testbericht-ardor-xi-16.md#gestaltung-im-vergleich-mit-den-prototypen).
