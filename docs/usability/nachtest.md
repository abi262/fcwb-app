# Nachtest ARDOR XI: Plan, Protokoll und Auswertung

> **Durchgeführt am 29.12.2026** mit drei Spielern (N1 bis N3) und einem Trainer (TR-N1): [Ergebnisse](#ergebnisse-29122026). Geplant waren drei bis fünf
> Spieler. Der Plan stammt von Claude Code (27.12.2026) und steht unverändert da, die offenen Punkte betreffen die Zeit vor dem Test.
> Zum Ausdrucken: [Spieler und Trainer mit Protokoll (PDF)](nachtest.pdf).

> Die [KI-gestützte Browserprüfung](ki-browserpruefung-preview59.md) vom 28.12.2026 ist **nicht** dieser Test. Ihre Rollen heissen im PDF N1 bis N4 und
> TR-N1, gehören aber nicht in die Tabellen unten. Unten stehen nur echte Personen.

## Was der Test klären soll

| Frage                                                                         | Warum                                                                              | Aufgabe    |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------- |
| Verstehen neue Personen, wofür die App ist und wo sie beginnen?               | F-B1: F1 und F5 war das unklar. Neu ist ein kurzes Willkommen beim Beispielprofil. | A1, A2     |
| Finden sie den Eintrag für ein Turnier und das Rückgängigmachen ohne Hinweis? | F-B3, Änderung aus Kap. 4.1.23                                                     | A3, A4     |
| Verstehen sie, was zum nächsten Trikot fehlt?                                 | F-B2: am häufigsten mit Mühe gelöst                                                | A5         |
| Ist die freiwillige Rangliste verständlich und ohne Druck?                    | Kap. 4.1.25, mit Menschen nicht geprüft                                            | A6, Fragen |
| Hilft das neue Design oder lenkt es ab?                                       | Dunkles Design, Figuren und Trikots sind mit Testpersonen nicht geprüft            | A1, Fragen |
| Kommt ein Trainer allein zurecht?                                             | Trainer-Aufgaben ab 4.1.15 sind mit Menschen nicht geprüft                         | B1 bis B4  |

A2 bis A5 sind wörtlich die Aufgaben K1 bis K4 aus dem [Folgetest](../usability-test.md#12-folgetest-ardor-xi-dezember-2026). So lässt sich
vergleichen, wie viele Aufgaben ohne Hilfe gelingen. Es sind andere Personen, darum ist es kein direkter Vorher-Nachher-Vergleich. _Nachtrag 29.12.2026: Zwei der drei Spieler hatten schon früher getestet, eine Person war neu. «Andere Personen» stimmt darum nur teilweise._

## Wer und wann

- **Drei bis fünf Spieler**, Codes N1 bis N5. Sie sind organisiert (27.12.2026), Termine und Ergebnisse sind offen. Am besten kennen sie die App noch
  nicht, und jemand trainiert wenig. Wer sie schon kennt, wird im Protokoll so vermerkt.
- **Der Trainer**, Code TR-N1. Rund 15 Minuten.
- Einzeln, auf dem eigenen Handy, rund 15 Minuten pro Person. Montag bis Freitag, am Sonntag steht der Spieltag zuoberst.
- Zuerst zwei Personen testen, klare Probleme beheben, dann die übrigen mit der verbesserten Version. Version pro Person notieren.

## Vorbereitung

- [ ] Die Vorschau von PR #59 zeigt den neuen Stand (Paket 26 ist gepusht): Beim Beispielprofil erscheint «Willkommen bei ARDOR XI».
- [ ] Commit der Vorschau notieren: ……………
- [ ] Selbst einmal durchspielen. In der Rangliste stehen Namen; ist sie leer, sind die Beispieldaten zu alt und die Vorschau muss neu gebaut werden.
- [ ] Für den Trainer: Aufgebot für das nächste Spiel speichern. Trainer-Code selbst eintippen, nicht weitergeben.
- [ ] [Einverständniserklärung](einverstaendnis.md) und PDF ausdrucken. Den Code auf der Erklärung von T auf N ändern.

**Damit sich Personen nicht beeinflussen:**

- Alle Spieler nehmen «Beispielprofil wählen», nicht «Gemeinsame Beispielspieler». Jede Person bekommt so eine eigene Kopie.
- Vor jeder Person auf demselben Gerät ein neues privates Browserfenster öffnen.
- Der Trainertest läuft allein, nicht gleichzeitig mit Spielern. Danach «Testdaten zurücksetzen» und das Aufgebot neu speichern.
- Während der Testtage keinen Push auf einen offenen PR machen. Jeder Vorschau-Build lädt die Beispieldaten neu.

## Ablauf

1. Begrüssen, Einverständnis unterschreiben lassen, lautes Denken erklären ([Moderationsleitfaden](moderationsleitfaden.md)).
2. Link öffnen, «Beispielprofil wählen», «Flügel mit laufender Woche». Ab hier nichts mehr erklären.
3. Aufgaben einzeln vorlesen. Zeit ab dem Vorlesen messen. Frühestens nach einer Minute ohne Fortschritt helfen und das notieren.
4. Fragen stellen, danach den SUS allein ausfüllen lassen.

## Aufgaben Spieler

| Nr. | Aufgabe (vorlesen, nichts vorsagen)                                                                                   | Gelöst, wenn                                            |
| --- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| A1  | «Schau dir die Seite kurz an, ohne etwas anzutippen. Wofür ist die App und womit würdest du beginnen?»                | nennt selbst trainieren und die nächste Einheit         |
| A2  | «Du möchtest heute selbstständig trainieren. Finde heraus, was als Nächstes ansteht, und öffne die passende Einheit.» | Einheit ist offen                                       |
| A3  | «Statt dieser Einheit hast du 35 Minuten an einem privaten Fussballturnier teilgenommen. Halte das fest.»             | andere Aktivität ist gespeichert                        |
| A4  | «Du hast dich beim Eintragen geirrt. Stelle den Zustand vor dem Turniereintrag wieder her.»                           | Einheit ist wieder offen                                |
| A5  | «Du möchtest das nächste Trikot bekommen. Finde heraus, was dir dafür noch fehlt.»                                    | nennt die fehlenden Punkte                              |
| A6  | «Finde heraus, wer diese Woche im Team am meisten geschafft hat, und was die anderen gerade von dir sehen.»           | Rangliste gefunden und erkannt, dass man nicht mitmacht |

**Danach fragen:** 1. Wie wirken Farben, Schrift und Figuren auf dich? War etwas schwer zu lesen? 2. Was löst die Rangliste bei dir aus? 3. Stell dir vor, du hast diese Woche nichts geschafft. Wie wirkt sie dann? 4. Was würdest du als Erstes ändern?

## Aufgaben Trainer

| Nr. | Aufgabe                                                              | Gelöst, wenn                                       |
| --- | -------------------------------------------------------------------- | -------------------------------------------------- |
| B1  | «Schau dir die Übersicht an. Was musst du als Nächstes erledigen?»   | nennt einen Punkt aus «Zu erledigen» oder «Zu tun» |
| B2  | «Plane für Montag 15 Minuten Passspiel auf dem Platz.»               | Einheit ist gespeichert                            |
| B3  | «Es sollen doch 20 Minuten sein. Danach fällt die Einheit ganz weg.» | Dauer geändert, Einheit gelöscht                   |
| B4  | «Stelle für das nächste Spiel einen Stürmer auf.»                    | Person steht auf der Position ST                   |

**Danach fragen:** 1. Spart dir das Arbeit gegenüber dem Chat? 2. Was fehlt dir, um es wirklich zu benutzen? 3. Was würdest du weglassen?

## Regeln, vor dem Test festgelegt

- **O** ohne Hilfe, **H** mit Hinweis, **A** abgebrochen, **N** nicht gemacht. Auch eine Ermutigung zählt als H.
- Brauchen zwei Personen bei derselben Aufgabe Hilfe oder brechen sie ab, wird die Stelle verbessert und mit der nächsten Person nochmals geprüft.
- Nennt jemand bei der Rangliste von sich aus Druck, Scham oder «dann mache ich nicht mehr mit», wird sie überarbeitet oder entfernt.
- Schlechte Ergebnisse werden genauso festgehalten wie gute.

## Ergebnisse (29.12.2026)

### Was wie belegt ist

| Angabe                                                                           | Beleg                                                                                                                                                                                          |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aussagen von N1, N2, N3 und TR-N1, SUS von N1 und N3                             | Einträge in drei Testblättern (PDF, ausserhalb des Repositorys), als Bild gelesen                                                                                                              |
| Aufgaben erfüllt, «keine nennenswerte Hilfestellung» (N1, N2), «ohne Hilfe» (N3) | **Nachträglich von mir bestätigt.** Die Felder O/H/A/N, Zeit und Weg sind im Protokoll leer                                                                                                    |
| Datum                                                                            | 29.12.2026. Die Einträge von N1, N2 und TR-N1 entstanden zwischen 11:26 und 11:34 Uhr, die Datei von N3 ist von 11:45 Uhr                                                                      |
| Ablauf                                                                           | N3 **telefonisch**. Ob der Bildschirm dabei sichtbar war, ist nicht notiert                                                                                                                    |
| Geräte                                                                           | N3: iPhone. Bei den übrigen drei: ein Android- und zwei Apple-Geräte, wer welches benutzte, ist nicht notiert                                                                                  |
| Frühere Tests                                                                    | Zwei der drei Spieler hatten schon früher getestet, eine Person war neu. Wer das war, ist nicht festgehalten. Im Blatt von N1 steht «erster Kontakt»                                           |
| Wer ist TR-N1?                                                                   | Der Trainer der 2. Mannschaft, **dieselbe Person wie B3** ([Befragung](befragung-uebung9.md)). Er zählt nur einmal                                                                             |
| Einverständnis zur anonymen Verwendung                                           | Alle drei Spieler und der Trainer (meine Angabe, 29.12.2026)                                                                                                                                   |
| Version                                                                          | Nicht notiert. Abgeleitet: Die Vorschau #59 stand vom 28.12. 14:14 Uhr bis 29.12. 15:24 Uhr auf `2a0eea1` (Pushes auf GitHub), also **ohne** K1 bis K4 und ohne die Vereinfachung aus Paket 28 |

**Nicht erhoben:** Bearbeitungszeiten, einzelne Beobachtungen und die genaue Zahl der Hinweise. Benutzt wurde eine ältere Fassung des Blatts. Darum
fehlen die Frage nach Farben, Schrift und Figuren und die Traineraufgabe B1 (Übersicht).

### Aufgaben

| Person | Profil (Notiz im Blatt)             | Aufgaben           | SUS              |
| ------ | ----------------------------------- | ------------------ | ---------------- |
| N1     | Spieler, erster Kontakt             | A1 bis A6: 6 von 6 | **75**           |
| N2     | Spieler, trainiert wenig            | A1 bis A6: 6 von 6 | nicht ausgefüllt |
| N3     | ambitionierter Spieler, telefonisch | A1 bis A6: 6 von 6 | **87.5**         |
| TR-N1  | Trainer der 2. Mannschaft           | B2 bis B4: 3 von 3 | nicht vorgesehen |

Zusammen **18 von 18** Spieleraufgaben und **3 von 3** Traineraufgaben, also **21 von 21**, gemäss nachträglicher Bestätigung des Projektverantwortlichen.
Das heisst «erfüllt». Eine Quote «ohne Hilfe» nach den Regeln oben (auch eine Ermutigung ist ein H) weise ich nicht aus, weil das Einzelprotokoll fehlt.
Im Testblatt heissen die Traineraufgaben B1 bis B3.

**SUS nachgerechnet:**

| Person | Antworten 1 bis 10           | Ungerade (Antwort − 1) | Gerade (5 − Antwort) | Summe × 2.5         |
| ------ | ---------------------------- | ---------------------- | -------------------- | ------------------- |
| N1     | 4, 2, 3, 1, 3, 2, 4, 2, 4, 1 | 13                     | 17                   | 30 × 2.5 = **75**   |
| N3     | 5, 2, 4, 1, 4, 1, 5, 2, 4, 1 | 17                     | 18                   | 35 × 2.5 = **87.5** |

Mittelwert **81.25 (n = 2)**. Zwei Werte zeigen höchstens eine Tendenz. Sie werden mit keiner anderen Runde verrechnet.

### Aussagen

Schreibfehler sind in eckigen Klammern ergänzt, sonst wörtlich.

| Frage                                        | N1                                                   | N2                                                                                    | N3                                                                              |
| -------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Was löst die Rangliste bei dir aus?          | «Ich fi[n]de die Rangliste cool»                     | «ich finde es cool kriege motivation mich zu messen»                                  | «finde es super motiviert mich, aber weiss nicht ganz was alles angezeigt wird» |
| Diese Woche nichts geschafft: Wie wirkt sie? | «ich fühle mich nicht so gut»                        | «ich finde es schade aber finde motivation um nächste woche no[ch me]hr gas zu geben» | «wird nicht passieren ahhah» (Scherz, nicht auswertbar)                         |
| Was würdest du als Erstes ändern?            | «ich finde alles eig[entlich] gut und sehr sinnvoll» | keine Antwort                                                                         | «finde alles gut aber muss noch wissen was für was ist»                         |

| Frage                                      | TR-N1                                              |
| ------------------------------------------ | -------------------------------------------------- |
| Spart dir das Arbeit gegenüber dem Chat?   | «bei einfachen infos nicht»                        |
| Was fehlt dir, um es wirklich zu benutzen? | «ich finde sie gut aber [j]ede[r] muss sie nutzen» |
| Was würdest du weglassen?                  | keine Antwort                                      |

### Erkenntnisse

| Nr. | Thema                       | Belegt                                                                                         | Deutung (vorsichtig)                                                                                                    |
| --- | --------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1   | Unterschiedliche Wirkung    | Alle drei finden die Rangliste gut. Bei einer schlechten Woche reagieren N1 und N2 verschieden | Dieselbe Liste kann anspornen oder belasten. Gefallen allein sagt wenig über die Wirkung                                |
| 2   | Freiwillige Teilnahme       | Niemand wurde direkt danach gefragt                                                            | Die Aussage von N1 spricht dafür, dass Mitmachen freiwillig und am Anfang aus bleibt. Ein Beweis ist sie nicht          |
| 3   | Motivation durch Wettbewerb | N2 will sich messen, N3 motiviert die Liste                                                    | Passt zum Kano des Folgetests (3 von 5). Ob jemand dadurch mehr trainiert, ist nicht gemessen                           |
| 4   | Möglicher Leistungsdruck    | N1 fühlt sich ohne Fortschritt «nicht so gut»                                                  | Ein Warnzeichen auf eine vorgestellte Lage. Das Wort Druck fiel nicht                                                   |
| 5   | **Orientierung**            | N3 weiss nicht ganz, was die Rangliste anzeigt, und will wissen, «was für was ist»             | Die Aufgaben gelingen, die Zuordnung der Funktionen bleibt trotzdem unklar. Das passt zu F-B1 (F1, F5) und zu T3 und T7 |
| 6   | Trainerbereich und Chat     | Bei einfachen Infos spart er laut TR-N1 keine Arbeit                                           | Der Chat bleibt für kurze Mitteilungen. Der Nutzen der App könnte bei Planung und Aufstellung liegen, das ist offen     |
| 7   | Akzeptanz in der Mannschaft | Laut TR-N1 müssen alle die App nutzen                                                          | Der Nutzen hängt nicht nur von der Bedienung ab. Vor einem echten Einsatz braucht es die Zusage des Teams               |
| 8   | Grenzen                     | Drei Spieler, ein Trainer, zwei SUS, ein telefonischer Test, keine Zeiten und Beobachtungen    | Hinweise, keine Belege für die ganze Mannschaft. Zufriedene Antworten an den Entwickler können zu freundlich sein       |

**Entscheidregel zur Rangliste:** Sie greift bei Druck, Scham oder «dann mache ich nicht mehr mit», von sich aus genannt. N1 antwortete auf eine
direkte Frage und benutzte keines dieser Wörter. Dem Wortlaut nach ist die Regel nicht erfüllt, die Richtung ist aber dieselbe. **Mein Entscheid
(29.12.2026, [Frage 83](../offene-fragen.md)):** Die Rangliste bleibt, freiwillig und am Anfang aus. Der eigene Status steht zuoberst (K2), und die Seite sagt,
was andere sehen und was nie erscheint ([Paket 28](../designentscheide-28.md)).

### Vergleich mit früheren Tests

| Thema              | Früher                                                              | Nachtest                                                                                 | Vergleichbar?                                                                                        |
| ------------------ | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Aufgaben K1 bis K4 | Folgetest, beobachtet: 12 von 12 gelöst, 9 davon ohne Hilfe (n = 3) | A2 bis A5: 12 von 12 erfüllt (n = 3)                                                     | Nur «gelöst». Ob die Hinweise weniger wurden, lässt sich nicht sagen                                 |
| SUS                | Runde 2: 77.5 und 82.5. Folgetest: Ø 78, Spannweite 65 bis 100      | 75 und 87.5, Ø 81.25 (n = 2)                                                             | Beide liegen in der früheren Spannweite. Der höhere Schnitt ist **kein** Nachweis einer Verbesserung |
| Rangliste          | Kano zur Idee: 3 von 5 Begeisterung, 0 Ablehnung                    | Gebaute Liste: 3 von 3 positiv, davon N1 mit Vorbehalt und N3 mit einer Verständnisfrage | Bestätigt das Interesse und zeigt neu die Kehrseite                                                  |
| Einstieg (F-B1)    | F1 und F5 war der Zweck unklar                                      | A1 von allen drei erfüllt, N3 fehlt trotzdem die Zuordnung der Funktionen                | Kein Nachweis der Wirkung, das Bedürfnis nach Orientierung bleibt                                    |
| Trainer            | Nur Rückmeldungen (22.11. und 08.12.), kein Aufgabentest            | Erstmals Aufgaben: 3 von 3 erfüllt                                                       | Neu belegt: Planen, Ändern, Löschen und Aufstellen sind machbar                                      |

**Lerneffekt möglich:** Zwei der drei Spieler kannten die App aus einem früheren Test. Das kann Aufgaben und SUS erleichtern.

### Vergleich mit der KI-Simulation (keine empirischen Daten)

Die [KI-Browserprüfung](ki-browserpruefung-preview59.md) vom 28.12.2026 enthält erfundene Rollen. Der Vergleich prüft nur, wie gut die KI geraten hat.

| Thema                        | Simulierte Einschätzung                        | Echte Aussage                                                    | Ergebnis                       |
| ---------------------------- | ---------------------------------------------- | ---------------------------------------------------------------- | ------------------------------ |
| Rangliste bei wenig Training | KI-2 würde die Liste ohne Training eher meiden | N2 trainiert wenig und findet darin Motivation                   | **widerspricht**               |
| Vergleich mit anderen        | Plätze lösen einen Vergleich aus               | N2 will sich messen, N1 fühlt sich ohne Fortschritt nicht so gut | ähnlich, bei Menschen gemischt |
| Chat oder App                | Für Spontanes ist der Chat schneller           | Bei einfachen Infos spart die App nichts                         | ähnlich                        |
| Akzeptanz im Team            | nicht erwähnt                                  | Alle müssen sie nutzen                                           | **von der KI übersehen**       |
| Verdeckte Knöpfe (K1)        | beobachtet und nachgemessen                    | nicht notiert                                                    | technischer Befund der KI      |
| SUS                          | erfunden, nicht übernommen                     | 75 (N1) und 87.5 (N3)                                            | kein Vergleich zulässig        |

Die KI fand technische Mängel zuverlässig. Gefühle und das Zusammenspiel im Team konnte sie nicht ersetzen.

### Befunde und Folgen

| Befund                                                  | Wer   | Schwere (KI-Vorschlag, von mir bestätigt am 30.12.2026) | Folge                                                                                                  | Nochmals mit Menschen geprüft |
| ------------------------------------------------------- | ----- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------- |
| N-B1 Rangliste kann bei einer schlechten Woche belasten | N1    | 2                                                       | Bleibt freiwillig und am Anfang aus, eigener Status zuoberst (K2)                                      | nein                          |
| N-B2 Kein Vorteil gegenüber dem Chat bei kurzen Infos   | TR-N1 | 1                                                       | Keine Änderung. App nicht als Ersatz für den Chat darstellen                                           | –                             |
| N-B3 Nutzen nur, wenn alle mitmachen                    | TR-N1 | 2                                                       | Keine Funktion. Einführung im Team steht im Ausblick                                                   | –                             |
| N-B4 Unklar, was die Rangliste zeigt                    | N3    | 2                                                       | «Das sehen andere» und «Das zeigt die Liste nie» auf der Seite ([Paket 28](../designentscheide-28.md)) | nein                          |
| N-B5 Unklar, welche Funktion wofür da ist               | N3    | 2                                                       | Oberfläche vereinfacht, Wichtigstes zuerst, Zahlen erklärt ([Paket 28](../designentscheide-28.md))     | nein                          |

A5 (nächstes Trikot) ist von allen drei erfüllt. An den Regeln zu XP und Saisonpunkten (K5) ändert sich darum nichts, nur die Erklärung ist neu.

## Einfache Auswertung in vier Schritten

1. **Eintragen:** pro Person eine Zeile oben, nur mit Code. Dieselben Angaben gehören in die [CSV-Vorlage](rohdaten/nachtest-vorlage.csv)
   (öffnet in Excel, eine Kopie als `nachtest-antworten.csv` speichern). Keine Namen, keine Telefonnummern, keine Aufnahmen.
2. **Zählen:** pro Aufgabe nur **O** als «ohne Hilfe» zählen, zum Beispiel «3 von 4». Bei so wenigen Personen keine Prozente.
3. **SUS rechnen:** bei den Fragen 1, 3, 5, 7 und 9 die Antwort minus 1, bei 2, 4, 6, 8 und 10 fünf minus die Antwort. Alles zusammenzählen, mal 2.5.
   Fehlt eine Antwort, wird kein Wert berechnet. Der Trainer füllt keinen SUS aus.
4. **Deuten:** Aussagen in vier Felder ordnen: Hat geholfen, Hat gestört, Frage, Idee. Jede Aussage mit Code. Danach die Befundtabelle ausfüllen.

| Hat geholfen                                                             | Hat gestört                                                                                  | Frage                                                          | Idee  |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ----- |
| Rangliste motiviert (N2, N3), App ist sinnvoll (N1), App ist gut (TR-N1) | Rangliste ohne Fortschritt (N1), Orientierung (N3), kein Vorteil bei einfachen Infos (TR-N1) | Was zeigt die Rangliste? (N3) Machen alle im Team mit? (TR-N1) | keine |

**Schlusssatz:** Am 29.12.2026 haben drei Spieler und ein Trainer die Vorschau #59 getestet. Alle 21 Aufgaben wurden erfüllt (nachträglich bestätigt). Die
Rangliste motiviert, kann bei einer schlechten Woche aber belasten. Einem Spieler fehlt die Orientierung zwischen den Funktionen. Offen bleibt, ob die
Vereinfachung aus Paket 28 hilft und ob die Mannschaft die App annimmt.
