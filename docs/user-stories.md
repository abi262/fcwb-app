# User Stories mit Akzeptanzkriterien und MoSCoW

> Erstellt am 08.12.2026 als zusätzliche Methode aus dem Requirements Engineering (README Kap. 4.2.3).
> **Nachträglich abgeleitet** aus README Kap. 1–2, den Proto-Personas aus Übung 8/9 (Timo = Spieler,
> Reto = Trainer, Sandro = Spielerrat; frei gewählte Pseudonyme für Personas nach echten Vereinsmitgliedern), dem Referenz-Mockup (Übung 10) und den umgesetzten Erweiterungen.
> Neue Anforderungen sind hier nicht dazuerfunden. Die Stories dienen als Prüfliste: Jede Story verweist auf den
> E2E-Test, der ihre Akzeptanzkriterien automatisch prüft. Fehlt ein Test, steht dort **Lücke**.

## MoSCoW-Einteilung

| Priorität  | Bedeutung in diesem Projekt                                                                    |
| ---------- | ---------------------------------------------------------------------------------------------- |
| **Must**   | Mindestumfang: Wochenübersicht, Detail, Workflows A–C (ohne sie ist die App nicht brauchbar)   |
| **Should** | Umgesetzte Erweiterungen mit klarem Auslöser aus Befragung oder Rückmeldung (Kap. 4.1.1–4.1.2) |
| **Could**  | Nützlich, aber verzichtbar; teils umgesetzt (4.1.3), teils Kandidat für nach dem Test (Kano)   |
| **Won't**  | Bewusst nicht in diesem Prototyp, mit Begründung                                               |

## Übersicht

| Nr.   | Rolle      | Story (Kurzform)                                                                                         | MoSCoW | Umgesetzt                          | E2E-Test                                       |
| ----- | ---------- | -------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------- | ---------------------------------------------- |
| US1   | Spieler    | Sehen, was diese Woche und als Nächstes ansteht                                                          | Must   | ja                                 | navigation.spec.js                             |
| US2   | Spieler    | Eine Einheit ohne Vorwissen verstehen                                                                    | Must   | ja                                 | Lücke (nur indirekt)                           |
| US3   | Spieler    | Einheit als erledigt markieren und korrigieren                                                           | Must   | ja                                 | erledigt.spec.js                               |
| US4   | Spieler    | Einheit auslassen, ohne mich zu rechtfertigen                                                            | Must   | ja                                 | auslassen.spec.js                              |
| US5   | Trainer    | Einheit erfassen und bearbeiten                                                                          | Must   | ja                                 | trainer.spec.js                                |
| US6   | Trainer    | Einheit löschen, ohne versehentlich Daten zu verlieren                                                   | Must   | ja                                 | trainer.spec.js                                |
| US7   | alle       | Bei Fehlern verstehen, was passiert ist                                                                  | Must   | ja                                 | navigation.spec.js                             |
| US8   | Spieler    | Fortschritt über Wochen sehen (Level, Serie)                                                             | Should | ja (4.1.1)                         | belohnung.spec.js                              |
| US9   | Spieler    | Eigene Aktivität statt der Übung eintragen                                                               | Should | ja (4.1.1)                         | ersatz.spec.js                                 |
| US10  | Spieler    | Dem Trainer zur Übung Rückmeldung geben                                                                  | Should | ja (4.1.1)                         | feedback.spec.js                               |
| US11  | Spieler    | App für mich einrichten (Profil)                                                                         | Should | ja (4.1.2)                         | profil.spec.js                                 |
| US12  | Trainer    | Mit wenig Aufwand einen passenden Plan zuweisen                                                          | Should | ja (4.1.2)                         | trainingsplan.spec.js                          |
| US13  | Spielerrat | Ein gemeinsames Teamziel sehen                                                                           | Should | ja                                 | Lücke                                          |
| US14  | Spieler    | Die nächste Einheit auf dem Handy ohne Scrollen sehen                                                    | Could  | ja (4.1.3)                         | Lücke (gemessen auf Screenshots, README 4.1.3) |
| US15  | Spieler    | Taktik-Tipps zu meiner Position                                                                          | Could  | nein                               | – (Kano K5)                                    |
| US16  | Spieler    | Am Wochenende einen Rückblick auf meine Woche                                                            | Could  | ja, seit 20.12.2026 (README 4.1.8) | – (Kano K6)                                    |
| W1–W6 | –          | Login, Ranglisten (später geändert, siehe US32), Strafen, WhatsApp-Erinnerung, Pulsband, zweite Position | Won't  | nein                               | –                                              |

## Must – Mindestumfang

### US1 – Wochenübersicht

**Als** Spieler der 2. Mannschaft **möchte ich** auf einen Blick meinen Fokus, die Einheiten dieser Woche und die
nächste offene Einheit sehen, **damit** ich ohne Nachdenken weiss, was ich heute trainieren soll.

- Gegeben drei Einheiten (Mo erledigt, Mi und Fr offen), wenn heute Mittwoch ist, dann ist die Mittwochs-Einheit
  gelb hervorgehoben und mit «Heute» beschriftet.
- Wenn die nächste offene Einheit an einem anderen Tag liegt, dann heisst sie «Nächste · ‹Tag›» bzw.
  «Nachholen · war am ‹Tag› geplant», nie «Heute».
- Der Wochenstand zeigt «x von n erledigt»; jeder Status steht als Text und Farbe.
- Öffnen einer Einheit und Zurückgehen ändert keinen Status.

Test: [`navigation.spec.js`](../tests/e2e/navigation.spec.js) – «‹Heute› nur bei der Einheit für den heutigen
Wochentag», «Zurück-Link führt zur Wochenübersicht, ohne den Status zu ändern».

### US2 – Einheit verstehen

**Als** Spieler, der gern allein und mit vertrauten Übungen trainiert (Befragung B2, sinngemäss), **möchte ich** zu jeder Einheit Dauer, Ort,
Material, Ziel und drei Schritte sehen, **damit** ich sie ohne Vorwissen allein machen kann.

- Wenn ich eine Einheit öffne, dann sehe ich Titel, Dauer, Ort, Material, Ziel und drei nummerierte Schritte.
- Bei Plan-Übungen steht die Quelle («Basierend auf …») und der Gesundheitshinweis.

Test: **Lücke** – die Detailseite wird in `erledigt.spec.js` und `trainingsplan.spec.js` geöffnet, die Inhalte
(Material, Schritte) werden aber nicht geprüft. Im Usability-Test prüft S1 dies («kann Dauer/Ort/ersten Schritt
nennen»).

### US3 – Erledigt markieren und korrigieren (Workflow A)

**Als** Spieler **möchte ich** eine Einheit als erledigt markieren und einen Fehler selbst rückgängig machen,
**damit** mein Wochenstand stimmt.

- Wenn ich «Als erledigt markieren» tippe, dann komme ich zur Übersicht, die Einheit ist «Erledigt», der
  Wochenstand steigt um 1 und eine Meldung mit «Rückgängig» erscheint.
- Wenn ich «Rückgängig» tippe, dann ist die Einheit wieder «Offen» und der Wochenstand wie vorher.
- Später kann ich auf der Detailseite «Wieder als offen markieren».
- Eine Meldung aus der URL erscheint nur, wenn sie zum aktuellen Status passt.

Test: [`erledigt.spec.js`](../tests/e2e/erledigt.spec.js) – «Einheit als erledigt markieren und rückgängig
machen», «Erledigte Einheit später wieder als offen markieren».

### US4 – Auslassen (Workflow B)

**Als** Spieler **möchte ich** eine Einheit bewusst auslassen, ohne Begründung, **damit** ich ehrlich bleiben kann,
ohne mich unter Druck gesetzt zu fühlen.

- Wenn die Einheit für heute geplant ist, heisst der Button «Heute auslassen», sonst «Auslassen».
- Nach dem Auslassen ist der Status «Ausgelassen», der Wochenstand bleibt gleich, die Meldung ist neutral (grau)
  und bietet «Rückgängig»; es gibt kein Lob und keine XP, aber auch keinen Abzug.

Test: [`auslassen.spec.js`](../tests/e2e/auslassen.spec.js) – «Einheit heute auslassen und wieder öffnen», «An
einem anderen Tag heisst der Button nur ‹Auslassen›»; [`belohnung.spec.js`](../tests/e2e/belohnung.spec.js) –
«Auslassen gibt keine XP und zieht nichts ab».

### US5 – Einheit erfassen und bearbeiten (Workflow C)

**Als** Trainer **möchte ich** Einheiten in einem Formular erfassen und ändern, **damit** ich die Woche mit wenig
Aufwand (5–10 Min. pro Spieler) planen kann.

- Wenn ich das Formular leer absende, dann sehe ich unter jedem Pflichtfeld eine verständliche Fehlermeldung.
- Wenn ich falsche Werte eingebe, dann bleiben meine Eingaben erhalten.
- Wenn alles gültig ist, dann erscheint die Einheit in der Liste mit Erfolgsmeldung und beim Spieler.

Test: [`trainer.spec.js`](../tests/e2e/trainer.spec.js) – «Leeres Formular zeigt verständliche
Fehlermeldungen», «Fehleingaben bleiben erhalten», «Neue Einheit erfassen und bearbeiten».

### US6 – Einheit löschen

**Als** Trainer **möchte ich** eine Einheit erst nach einer Bestätigung löschen, **damit** ich nichts aus Versehen
entferne.

- Wenn ich «Löschen» tippe, dann erscheint zuerst ein Bestätigungsschritt (`?loeschen=1`).
- Erst nach der Bestätigung ist die Einheit weg, und eine Erfolgsmeldung nennt den Titel.
- Eine Löschmeldung lässt sich nicht über die URL vortäuschen (kurzlebiges Cookie, behoben nach dem Selbsttest vom
  30.11., README Kap. 6.2).

Test: [`trainer.spec.js`](../tests/e2e/trainer.spec.js) – «Einheit löschen nur nach Bestätigung» (erste zwei
Kriterien); das dritte Kriterium ist **nicht** im E2E-Test abgedeckt.

### US7 – Verständliche Fehler

**Als** Nutzer **möchte ich** bei einer falschen Adresse oder einer gelöschten Einheit eine deutsche Meldung sehen,
**damit** ich weiss, wie ich weiterkomme.

- Unbekannte Adresse → deutsche Fehlerseite mit Link zur Übersicht.
- Ungültige oder gelöschte Einheit → klare Meldung statt technischem Fehler.

Test: [`navigation.spec.js`](../tests/e2e/navigation.spec.js) – «Unbekannte Adresse zeigt die deutsche
Fehlerseite», «Ungültige Einheit-ID …», «Status einer gelöschten Einheit ändern …».

## Should – Erweiterungen 4.1.1 und 4.1.2

### US8 – Fortschritt über Wochen (Level, Serie, Pause)

**Als** Spieler **möchte ich** für echte Trainingszeit XP sammeln und meine Wochen-Serie sehen, **damit** ich
dranbleibe (Wunsch eines Mitspielers, sinngemäss).

- Erledigen gibt XP nach Dauer (max. 90) und zeigt den Bonus; ein Levelaufstieg wird gefeiert, «Rückgängig» nimmt
  ihn zurück.
- Auslassen gibt 0 XP und zieht nichts ab; es gibt keine Ranglisten und keine Verlust-Warnungen.
- Auf «Mein Fortschritt» sehe ich Abzeichen und kann eine Pause-Woche setzen.

Test: [`belohnung.spec.js`](../tests/e2e/belohnung.spec.js) – alle fünf Tests.

### US9 – Eigene Aktivität

**Als** Spieler **möchte ich** eintragen, dass ich statt der Übung etwas anderes gemacht habe (Match, Turnier, Gym),
**damit** auch das zählt.

- Nach dem Speichern ist der Status «Ersetzt», der Wochenstand steigt, der Trainer sieht die Aktivität.
- Das Formular prüft Art und Dauer und behält die Eingaben; «Rückgängig» funktioniert.

Test: [`ersatz.spec.js`](../tests/e2e/ersatz.spec.js) – alle vier Tests.

### US10 – Feedback an den Trainer

**Als** Spieler **möchte ich** zu einer erledigten Übung «zu leicht / passend / zu schwer» und einen Kommentar
geben, **damit** der Trainer den Plan anpassen kann (Rückmeldung vom 04.12.2026).

- Feedback gibt es nur bei erledigten oder ersetzten Einheiten; nach dem Erledigen führt ein Link aus der Meldung
  direkt dorthin.
- Der Trainer sieht Bewertung und Kommentar; «Wieder offen» entfernt das Feedback.

Test: [`feedback.spec.js`](../tests/e2e/feedback.spec.js) – alle drei Tests.

### US11 – App einrichten

**Als** Spieler **möchte ich** beim ersten Öffnen meinen Namen wählen und Position, Trainingsorte, Niveau und Fokus
angeben, **damit** ich passende Übungen bekomme.

- Ohne Auswahl startet die App mit «Wer bist du?», ohne Profil mit dem Profil-Formular.
- Fehlende Angaben werden pro Gruppe gemeldet; danach sehe ich meine eigene Woche.
- «Spieler wechseln» zeigt die Einheiten des anderen Spielers.

Test: [`profil.spec.js`](../tests/e2e/profil.spec.js) – alle drei Tests.

### US12 – Plan zuweisen und anpassen

**Als** Trainer **möchte ich** einem Spieler eine passende Planvorlage zuweisen und einzelne Übungen ersetzen,
**damit** jeder Übungen nach Position und Möglichkeiten bekommt, ohne dass ich alles einzeln plane (Wunsch aus
Übung 9).

- Die zum Fokus passende Vorlage ist vorgeschlagen; nach dem Zuweisen sehe ich alle 10 Wochen.
- Ich kann in einer Woche eine Übung suchen und ersetzen; der Spieler trainiert danach damit.
- Ohne Gym-Abo bekommt der Spieler keine Gym-Übung.
- Ein Plan lässt sich nur nach Bestätigung entfernen.

Test: [`trainingsplan.spec.js`](../tests/e2e/trainingsplan.spec.js) – alle vier Tests.

### US13 – Teamziel

**Als** Mitglied des Spielerrats **möchte ich**, dass alle Spieler dasselbe Teamziel sehen, **damit** die
Vorbereitung ein gemeinsames Ziel hat (Erkenntnis aus Übung 9, Befragung B1).

- Auf der Wochenübersicht steht unter den Einheiten «Teamziel: …».

Test: **Lücke** – wird nur in den Screenshots sichtbar, nicht geprüft.

## Could

### US14 – Nächste Einheit ohne Scrollen (umgesetzt, 4.1.3)

**Als** Spieler auf dem Handy **möchte ich** die nächste Einheit beim Öffnen sehen, ohne zu scrollen, **damit** ich
schnell starten kann.

- Auf einem iPhone 13 (664 px sichtbare Höhe) beginnt die gelbe Karte oberhalb von 664 px.

Test: **Lücke** – einmal auf Screenshots gemessen (485 px, README 4.1.3), kein automatischer Test. Im
Usability-Test bei S1 beobachtet.

### US15 – Taktik-Tipps pro Position (nicht umgesetzt)

**Als** Spieler **möchte ich** kurze Erklärungen, was meine Position im Spiel macht, **damit** ich auch taktisch
vorbereitet in die Rückrunde gehe.

Status: Kandidat für die Erweiterung nach dem Test; Entscheid nach Kano (K5 in
[usability-test.md](usability-test.md#62-kano-fragebogen-nur-spieler-nach-dem-sus-ca-6-min)).

### US16 – Wochenrückblick (seit 20.12.2026 umgesetzt)

**Als** Spieler **möchte ich** am Ende der Woche sehen, was ich erledigt und ausgelassen habe, mit einem Tipp für
die nächste Woche, **damit** ich meine Woche reflektieren kann.

Status am 08.12.2026: Kandidat; Entscheid nach Kano (K6). _Nachtrag 27.12.2026: Umgesetzt mit Paket 07 unter `/woche/rueckblick` (README 4.1.8)._

## ARDOR XI · Pakete 13–15 (21.12.2026, Entwurf der KI)

**Priorität: Could** (von mir festgelegt am 30.12.2026, nachträglich).

| Nr.  | User Story                                                                                                                                                                   | Umsetzung                          | Test                                           |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ---------------------------------------------- |
| US17 | **Als** Spieler **möchte ich** meine Spielerkarte mit Figur, Titel, Rang und OVR sehen, **damit** ich meine Entwicklung als Spielfigur erlebe.                               | `/profil`                          | `profil13.spec.js`                             |
| US18 | **Als** Spieler **möchte ich** sehen, wie sich meine sechs Attribute entwickeln, **damit** ich weiss, woran ich arbeite.                                                     | `/profil/entwicklung` (Simulation) | `profil13.spec.js`, `entwicklung.test.js`      |
| US19 | **Als** Spieler **möchte ich** private Ziele festlegen und Vorschläge nur auf Wunsch übernehmen, **damit** ich selbst entscheide.                                            | `/profil/ziele`                    | `profil13.spec.js`                             |
| US20 | **Als** Spieler **möchte ich** bestimmen, was mein Team von meiner Karte sieht, **damit** Privates privat bleibt.                                                            | `/profil/sichtbarkeit`, Kader      | `profil13.spec.js`, `ardor-verbindung.spec.js` |
| US21 | **Als** Spieler **möchte ich** freiwillig in wenigen Minuten meinen Spielertyp entdecken und jederzeit unterbrechen, **damit** der Einstieg Spass macht und nichts erzwingt. | `/erwachen`                        | `erwachen.spec.js`, `charaktere.test.js`       |
| US22 | **Als** Spieler **möchte ich** freigeschaltete Trikots wählen, ohne meinen Rang zu verlieren, **damit** ich mein Lieblingstrikot tragen kann.                                | `/kabine`                          | `kabine.spec.js`, `kabine15.spec.js`           |
| US23 | **Als** Spieler **möchte ich** einen Aufstieg nur teilen, wenn ich es will, **damit** kein Vergleichsdruck entsteht.                                                         | Kabine «Im Team teilen»            | `kabine15.spec.js`                             |
| US24 | **Als** Trainer **möchte ich** später den Captain ernennen können, **damit** Sondereditionen echte Momente zeigen.                                                           | Schnittstelle Paket 16             | `trainerAktionen.test.js`                      |

## ARDOR XI · Paket 16 Trainerbereich (21.12.2026, Entwurf der KI)

**Priorität: Should** (von mir festgelegt am 30.12.2026, nachträglich).

| Nr.  | User Story                                                                                                                                                             | Umsetzung                     | Test                                                   |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------ |
| US25 | **Als** Co-Trainer **möchte ich** mit einem eigenen Code dieselben Aufgaben erledigen wie der Trainer, **damit** wir die Arbeit teilen können.                         | `/trainer/anmelden`           | `trainer16-rollen.spec.js`, `rolle.test.js`            |
| US26 | **Als** Trainer **möchte ich** auf einen Blick sehen, was vor dem nächsten Termin offen ist, **damit** ich nichts vergesse.                                            | `/trainer` (Dashboard)        | `trainer16-helfer.spec.js`, `trainerbereich.test.js`   |
| US27 | **Als** Trainer **möchte ich** offene Antworten gesammelt sehen und als erinnert markieren, **damit** ich nicht jeden einzeln suchen muss.                             | `/trainer/team`               | `trainer16-helfer.spec.js`                             |
| US28 | **Als** Spieler **möchte ich** mich für einen Helfereinsatz eintragen und wieder austragen, **damit** klar ist, wer kommt.                                             | `/team`, `/trainer/einsaetze` | `trainer16-helfer.spec.js`                             |
| US29 | **Als** Trainer **möchte ich** bei einem Ausfall zuerst Ersatz mit passender Stammposition vorgeschlagen bekommen, **damit** ich keine zweite Position umstellen muss. | `/trainer/aufstellung`        | `trainer16-aufstellung.spec.js`, `aufstellung.test.js` |
| US30 | **Als** Trainer **möchte ich** während des Spiels Tore und Wechsel erfassen und danach einen Bericht bestätigen, **damit** die Statistik stimmt.                       | `/trainer/live`               | `trainer16-live.spec.js`, `live.test.js`               |
| US31 | **Als** Trainer **möchte ich** gewarnt werden, wenn der Co-Trainer inzwischen etwas geändert hat, **damit** keine Änderung verloren geht.                              | alle Trainerformulare         | `trainer16-*.spec.js` (zwei Browser-Kontexte)          |

## ARDOR XI · Paket 25 Rangliste (26.12.2026, Entwurf der KI)

**Priorität: Could** (von mir festgelegt am 30.12.2026, nachträglich).

| Nr.  | User Story                                                                                                                                                                       | Umsetzung         | Test                                     |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---------------------------------------- |
| US32 | **Als** Spieler **möchte ich** freiwillig sehen, wie viele geplante Einheiten wir diese Woche schaffen, **damit** wir zusammen dranbleiben, ohne dass jemand blossgestellt wird. | `/team/rangliste` | `rangliste.spec.js`, `rangliste.test.js` |

- **Gegeben** ich habe nichts eingestellt, **wenn** andere die Rangliste öffnen, **dann** steht nichts über mich darin.
- **Gegeben** zwei Spieler haben gleich viele Einheiten, **wenn** die Liste erscheint, **dann** teilen sie den Platz.
- **Gegeben** ich mache mit und bin nicht unter den ersten drei, **wenn** andere die Liste öffnen, **dann** sehen sie meinen Platz nicht.

## Won't – bewusst nicht in diesem Prototyp

| Nr. | Was                                    | Begründung                                                                                                                                             |
| --- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| W1  | Login und Rechteverwaltung             | Für einen Prototyp mit Beispieldaten genügt die Spielerauswahl (README Kap. 2, Annahmen)                                                               |
| W2  | Ranglisten und Vergleich               | Widerspricht dem Fairness-Motiv, dass jeder Stammspieler werden kann (Kap. 4.1.1). _Nachtrag 26.12.2026: Nach dem Kano geändert, siehe US32_           |
| W3  | Strafen, Punktabzug, Verlust-Warnungen | Dark Patterns; «Ausgelassen» bleibt neutral (Regel aus Übung 10)                                                                                       |
| W4  | Erinnerung per WhatsApp                | Abgrenzung in Kap. 2; Trainer (Zusammenfassung Übung 9): Pläne per WhatsApp würden nicht eingehalten                                                   |
| W5  | Nachweis per Pulsband                  | Abgrenzung in Kap. 2; zu aufwendig für den Prototyp                                                                                                    |
| W6  | Zwei Positionen oder Schwerpunkte      | Wunsch des Trainers vom 08.12.2026, zurückgestellt ([Begründung](usability/befragung-uebung9.md#mehrere-positionen-und-schwerpunkte-stand-in-der-app)) |

## Lücken und Folgerungen

- US2 (Inhalt der Detailseite), US13 (Teamziel) und US14 (sichtbar ohne Scrollen) haben keinen automatischen Test.
  Während des Feature-Freeze schreibe ich keine neuen Tests dafür; sie sind Kandidaten nach dem Usability-Test.
- Die Kano-Auswertung (usability-test.md 7.3) entscheidet, welche Could-Story (US15, US16) oder welche Verbesserung
  einer Should-Story nach dem Test umgesetzt wird.
