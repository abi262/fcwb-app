# Aufgabenblatt · Anpfiff-Vorschau (Folgetest nach Runde 2)

Für 3–5 Spieler der 2. Mannschaft und den Trainer. Methode wie in Runde 2 ([usability-test.md](usability-test.md)):
Thinking aloud, ich helfe nur, wenn jemand nicht weiterkommt, und notiere das. Testpersonen nur mit Codes (T3, T4, …,
Trainer = TR), keine Namen.

> **Stand:** vorbereitet, **noch nicht durchgeführt**. Alle Ergebnisfelder sind leer und werden nur nach einem echten
> Test ausgefüllt. Die Prüfungen des KI-Assistenten (automatisierte Tests und eigene Browserprüfungen B1/B2) sind
> keine Usability-Ergebnisse.

## 1. Vorbereitung

1. Getestete Version: Branch `feat/anpfiff-vorschau`, lokal oder als Deploy Preview (Datenbank `fcwbDB_preview`,
   nie die Live-Datenbank). Commit hier eintragen: \_\_\_\_\_\_\_\_
2. Vor **jeder** Testperson die Testdaten zurücksetzen (Trainer-Bereich → «Testdaten zurücksetzen»).
3. **Zuerst der Trainer-Ablauf (TR1–TR3)**, damit die Spieler eine freigegebene Teamwoche sehen. Ist der Trainer nicht
   dabei, gebe ich die Teamwoche selbst frei und notiere das.
4. Handy der Testperson, Bildschirm ab 360 px Breite. Ton aus ist kein Problem, die App spielt keine Töne.

## 2. Einleitung (vorlesen)

«Wir testen eine neue Version der Trainings-App für die Rückrunde. Wir testen die App, nicht dich. Sag bitte laut, was du
denkst und was du suchst. Es gibt keine falschen Antworten. Wenn du nicht weiterkommst, ist das ein Hinweis für mich.»

## 3. Aufgaben Trainer (vorlesen, ohne Knopfnamen)

| Nr. | Aufgabe (vorlesen)                                                                                  | Erwarteter Weg                                                | Erfolgskriterium                                                    |
| --- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------- |
| TR1 | «Plane die aktuelle Woche. Ändere den Hinweis für die Spieler, aber gib die Woche noch nicht frei.» | Trainer-Bereich → Teamwochen → Woche → bearbeiten → speichern | Entwurf gespeichert; erklärt, dass die Spieler ihn noch nicht sehen |
| TR2 | «Schau dir an, wie die Spieler die Woche sehen würden, und gib sie dann frei.»                      | Vorschau → freigeben                                          | Freigabe ohne Hilfe; erkennt den Status «freigegeben»               |
| TR3 | «Ein Übungsvideo soll für die Spieler sichtbar werden. Prüfe zuerst den Clip und entscheide dann.»  | Trainer-Bereich → Übungsvideos → Clip ansehen → freigeben     | Prüft den Clip vor der Freigabe; findet «Freigabe zurückziehen»     |

## 4. Aufgaben Spieler (vorlesen, ohne Knopfnamen)

| Nr. | Aufgabe (vorlesen)                                                                                                         | Erwarteter Weg                                                  | Erfolgskriterium                                                               |
| --- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| A1  | «Was ist diese Woche der Schwerpunkt der Mannschaft, und was steht heute für dich an?»                                     | Startseite: Teamwoche und hervorgehobene Einheit lesen          | Nennt den freigegebenen Schwerpunkt und die nächste Einheit                    |
| A2  | «Trainiere die heutige Übung mit Zeitmessung. Mitten drin klingelt das Telefon. Danach hörst du nach etwa der Hälfte auf.» | Einheit → Timer starten → Pause → fortsetzen → früher beenden   | Pausiert ohne Hilfe; trägt die tatsächlichen Minuten ein                       |
| A3  | «Am Freitag warst du statt der Übung an einem privaten Turnier. Halte das fest.»                                           | Einheit Freitag → andere Aktivität eintragen → Privates Turnier | Ersatz gespeichert, ohne Hilfe gefunden (Befund T2, Runde 2); Zeit notieren    |
| A4  | «Eine Übung schaffst du diese Woche nicht. Halte das ehrlich fest.»                                                        | Einheit → auslassen                                             | Status «Ausgelassen»; sagt, ob es zählt (nein, 0 Punkte, aber kein Abzug)      |
| A5  | «Mach das Wochenquiz und den Rückblick.»                                                                                   | Startseite unten → Quiz → Rückblick                             | Beides gespeichert; versteht die Erklärung bei einer falschen Antwort          |
| A6  | «Wie viele Saisonpunkte hast du, und was fehlt bis zum nächsten Trikot? Zieh ein freigeschaltetes Trikot an.»              | Mehr → Kabine → Trikot anlegen                                  | Nennt Punkte und Rest; legt ein Trikot an                                      |
| A7  | «Ergänze deine Spielerkarte. Du entscheidest selbst, was du angibst.»                                                      | Profil → Spielerkarte → speichern (mit oder ohne Siegel)        | Gespeichert; versteht, dass alles freiwillig ist                               |
| A8  | «Wann ist das nächste Spiel? Und wo findest du eine Anleitung für die Hüftbrücke?»                                         | Mehr → Spielplan; Mehr → Übungen                                | Nennt Datum und Gegner; findet die Textanleitung (Video nur, wenn freigegeben) |

## 4a. Kernaufgaben Folgetest nach Paket 08 (vorlesen, ohne Knopfnamen)

Vorgabe aus Paket 08 (`02-ABNAHME.md`). Erst nach der technischen Prüfung einen stabilen Commit wählen und die zugehörige
Vorschau auf einem Handy prüfen. Vor jedem Durchgang ein Testprofil mit offener Einheit und Rang unter SSS herstellen
(Testdaten zurücksetzen). 3–5 Spieler, nur Codes. Vorher keine Erfolgsaussage.

| Nr. | Aufgabe (vorlesen)                                                                             | Erwarteter Weg                                                                 | Erfolgskriterium                                                   |
| --- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| K1  | «Finde deine nächste Einheit und lege in der App fest, an welchem Tag du sie machen möchtest.» | Erster Bildschirm: Karte «Nächste Aufgabe» → «Termin ändern» → Tag → speichern | Nennt die Einheit; gespeicherter Tag bleibt nach Neuladen          |
| K2  | «Du warst an einem privaten Turnier, 35 Minuten. Trag das ein und zeig mir, wo man es sieht.»  | «Andere Aktivität» → Privates Turnier → 35 → eintragen                         | Gespeichert; erkennt «Ersetzt · Privates Turnier · 35 Min.» wieder |
| K3  | «Du hast dich vertan: Das Turnier war gar nicht. Korrigiere den Eintrag.»                      | Einheit → «Wieder als offen markieren» oder Rückgängig                         | Einheit wieder offen, Original sichtbar                            |
| K4  | «Wie viele Punkte fehlen dir bis zum nächsten Trikot?»                                         | Karte «Nächste Aufgabe», Profil oder Kabine                                    | Nennt die richtige Zahl                                            |

Bewertung pro Aufgabe: **O** = ohne Hilfe gelöst, **H** = mit Hinweis gelöst, **A** = abgebrochen, **N** = nicht
gelöst/falsch. Zeit pro Aufgabe messen. Beobachtung (was ich sehe) und Selbstauskunft (was die Person sagt) getrennt
notieren. Danach SUS und kurze Nachbefragung (Abschnitt 6). Nicht gestellte Aufgaben als «nicht erhoben» führen, nicht
als N.

> **Paket 08.5 (20.12.2026):** K1 neu formuliert (vorher: «Was ist deine nächste Einheit, und wann machst du sie?»),
> weil das Erfolgskriterium Speichern verlangt. Getestete Version vor Testbeginn hier fixieren (Commit, Vorschau-Link):
> \_\_\_\_\_\_\_\_. Die Frage zum Symbol auf der hervorgehobenen Karte erst **nach** K1–K4 stellen (Abschnitt 6, Frage 6),
> damit sie die Kernaufgaben nicht beeinflusst.

| Code | K1 O/H/A/N | Zeit | K2 O/H/A/N | Zeit | K3 O/H/A/N | Zeit | K4 O/H/A/N | Zeit | Beobachtung | Selbstauskunft |
| ---- | ---------- | ---- | ---------- | ---- | ---------- | ---- | ---------- | ---- | ----------- | -------------- |
|      |            |      |            |      |            |      |            |      |             |                |

> **Abgleich mit der App (26.12.2026, Paket 24):** K1–K4 stimmen weiterhin. Für K4 zeigt die App mit frischen Testdaten 100 von 140
> Punkten, es fehlen also 40 bis Rang B «Kristallherz». Für neue Tests gelten andere Wege: A6 über Profil → Kabine & Sammlung, A7 über
> Profil → Trainingsprofil, A8 über Team → Spielplan und Training → Übungsbibliothek. Frühere Ergebnisse bleiben unverändert.

## 5. Protokoll (pro Person kopieren)

Code: \_\_\_\_ · Rolle: Spieler / Trainer · Position: \_\_\_\_ · Gerät/Browser: \_\_\_\_ · Datum: \_\_\_\_

| Nr. | Weg (was hat die Person getan?) | Erfolg ja / teilweise / nein | Hilfe nötig (was?) | Fehler / Umwege | Zeit (mm:ss) | Zitate / Beobachtungen |
| --- | ------------------------------- | ---------------------------- | ------------------ | --------------- | ------------ | ---------------------- |
| TR1 |                                 |                              |                    |                 |              |                        |
| TR2 |                                 |                              |                    |                 |              |                        |
| TR3 |                                 |                              |                    |                 |              |                        |
| A1  |                                 |                              |                    |                 |              |                        |
| A2  |                                 |                              |                    |                 |              |                        |
| A3  |                                 |                              |                    |                 |              |                        |
| A4  |                                 |                              |                    |                 |              |                        |
| A5  |                                 |                              |                    |                 |              |                        |
| A6  |                                 |                              |                    |                 |              |                        |
| A7  |                                 |                              |                    |                 |              |                        |
| A8  |                                 |                              |                    |                 |              |                        |

## 6. Nachbefragung (2–3 Min.)

1. Was war am klarsten, was am unklarsten?
2. Motivieren dich Saisonpunkte und Trikots, oder setzen sie dich unter Druck? Würdest du deswegen mehr trainieren, als
   geplant ist?
3. Ist es für dich in Ordnung, dass «Ausgelassen» keine Statuspunkte gibt, aber auch nichts abzieht?
4. Wer sollte deine Einträge und deine Spielerkarte sehen dürfen: nur du, der Trainer, die Mannschaft?
5. Fehlt dir etwas, um die App in der Rückrunde wirklich zu benutzen?
6. (Erst nach K1–K4, auf die hervorgehobene Karte in der Wochenliste zeigen:) «Was hättest du beim Antippen dieser
   Karte erwartet?»

Danach SUS-Fragebogen wie in [usability-test.md, Abschnitt 6.1](usability-test.md#61-sus-fragebogen-nach-allen-szenarien-auf-papier-oder-formular-ca-2-min).

## 7. Auswertung

Ergebnisse in [usability-test.md](usability-test.md) eintragen, mit Schweregrad und Bezug zur Aufgabe. Hier bleibt das
Blatt leer als Vorlage.
