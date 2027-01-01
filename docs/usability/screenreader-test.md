# Screenreader-Test (VoiceOver auf dem iPhone)

> **Vorbereitet am 29.12.2026, als Kurztest mit fünf Aufgaben durchgeführt, Ergebnis am 01.01.2027 mitgeteilt.** Ich habe den Test selbst gemacht. Er prüft, was automatische Prüfungen nicht können: ob die App auch
> vorgelesen verständlich ist. Er ersetzt keinen Test mit Menschen, die täglich einen Screenreader benutzen.

## Ergebnis

Manueller Selbsttest des Entwicklers, ein Gerät. Kein Nutzertest, darum zählt er nicht zu den Testrunden in README 3.5.

| Angabe           | Wert                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Gerät und System | Apple iPhone 14 Pro, iOS 27.2.1                                                                                 |
| Hilfsmittel      | Apple VoiceOver                                                                                                 |
| Umgebung         | Netlify-Vorschau von PR #59. Commit nicht notiert, App-Code nach dem Verlauf von Netlify `62e1764` (abgeleitet) |
| Dauer            | ungefähr 15 Minuten insgesamt, keine Einzelzeiten                                                               |
| Datum            | nicht genannt, mitgeteilt am 01.01.2027                                                                         |

| Nr. | Aufgabe                             | Beobachtung                                                                  | Ergebnis  |
| --- | ----------------------------------- | ---------------------------------------------------------------------------- | --------- |
| V1  | «Heute» durchgehen                  | Trainingseinheit und beide Schaltflächen wurden verständlich vorgelesen      | bestanden |
| V2  | Einheit als erledigt markieren      | Die Erfolgsmeldung wurde automatisch vorgelesen, «Rückgängig» war erreichbar | bestanden |
| V3  | «Andere Aktivität» leer absenden    | Die Validierungsfehler wurden automatisch vorgelesen                         | bestanden |
| V4  | Rangliste öffnen                    | Die Information zur Nichtteilnahme wurde vorgelesen                          | bestanden |
| V5  | Trainer-Anmeldung mit falschem Code | Eingabefeld und Fehlermeldung wurden korrekt vorgelesen                      | bestanden |

Bei diesen fünf Aufgaben habe ich keine Probleme festgestellt. Der genaue Wortlaut der Ansagen ist nicht festgehalten.

**Was der Test nicht zeigt**

- Ich kenne die App und weiss, was kommen sollte. Menschen, die täglich einen Screenreader benutzen, können auf andere Hürden stossen.
- Geprüft ist ein Gerät. TalkBack auf Android und Screenreader am Computer fehlen.
- Nicht Teil der fünf Aufgaben waren Kabine, Sprung von Überschrift zu Überschrift, Wechsel zwischen den Reitern und die übrigen Seiten.
- Eine vollständige Konformität mit WCAG ist damit nicht belegt.

## Vorbereitung

1. Vorschau in Safari öffnen, «App direkt ausprobieren» → «Flügel mit laufender Woche».
2. Einstellungen → Bedienungshilfen → **Kurzbefehl** → VoiceOver wählen. Danach schaltet **dreimal Seitentaste** VoiceOver ein und aus.
3. Lautsprecher an. Beim zweiten Durchgang den Bildschirm mit **dreimal tippen mit drei Fingern** verdunkeln (Bildschirmvorhang).

| Geste                                           | Wirkung                                        |
| ----------------------------------------------- | ---------------------------------------------- |
| mit einem Finger nach rechts oder links wischen | nächstes oder voriges Element                  |
| doppelt tippen                                  | Element auslösen                               |
| zwei Finger drehen, dann auf und ab wischen     | Rotor: von Überschrift zu Überschrift springen |
| mit zwei Fingern Z zeichnen                     | zurück                                         |

## Ursprünglicher Plan (29.12.2026)

Der Plan hatte acht Aufgaben. Durchgeführt habe ich die Kurzfassung oben, die Trainer-Anmeldung kam dazu.

| Nr. | Aufgabe                                                               | Erwartet                                                                                        | Im Kurztest                                                           |
| --- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | «Heute» öffnen und mit dem Rotor durch die Überschriften gehen        | Eine Hauptüberschrift, danach sinnvolle Abschnitte                                              | teilweise (V1), ohne Sprung über Überschriften                        |
| 2   | Die nächste Einheit finden und öffnen                                 | Name, Dauer und Tag werden verständlich gesagt                                                  | teilweise (V1, V2), Dauer und Tag nicht festgehalten                  |
| 3   | Die Einheit als erledigt markieren                                    | Die Meldung wird **von selbst** vorgelesen, «Rückgängig» ist erreichbar                         | ja (V2)                                                               |
| 4   | «Rückgängig» auslösen                                                 | Der neue Status ist zu hören                                                                    | «Rückgängig» war erreichbar (V2), das Auslösen ist nicht festgehalten |
| 5   | «Andere Aktivität» eintragen und das Formular absichtlich leer senden | Der Fehler wird vorgelesen, und man weiss, welches Feld betroffen ist                           | ja (V3)                                                               |
| 6   | Kabine öffnen                                                         | Die Figur hat eine Beschreibung, gesperrte Trikots heissen «gesperrt», Zierbilder bleiben stumm | nicht Teil des Kurztests                                              |
| 7   | Rangliste öffnen                                                      | Eigener Status und Plätze sind verständlich                                                     | Status ja (V4), Plätze nicht festgehalten                             |
| 8   | Unten zwischen Heute, Training, Team und Profil wechseln              | Der aktive Reiter wird als aktuell angesagt                                                     | nicht Teil des Kurztests                                              |

**Auswertung:** Jedes ✗ bekommt einen Schweregrad von 0 bis 4 wie im Usability-Test. Ab 3 beheben, sonst als Grenze dokumentieren. Das Resultat steht auch in README 3.4.3.

## Was automatisch geprüft ist (29.12.2026, lokal, Chromium)

18 Seiten bei 320 px Breite, mit Beispieldaten aus `fcwbDB_test`:

| Prüfung                                                                                                        | Ergebnis                                                                          |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| axe mit WCAG 2.0 bis 2.2 (A, AA) und «best practice»                                                           | 0 Verstösse                                                                       |
| Genau eine Hauptüberschrift, keine übersprungene Ebene, ein Hauptbereich, Sprache `de-CH`, eigener Seitentitel | 18 von 18                                                                         |
| Kein seitliches Scrollen, auch mit vergrösserten Zeichen- und Zeilenabständen (WCAG 1.4.12)                    | 18 von 18                                                                         |
| Mit der Tabulatortaste erreichte Elemente: Name vorhanden, sichtbarer Fokus, im Bild                           | keine Auffälligkeit                                                               |
| Breite Schrift (Verdana) bei 320 px                                                                            | Startseite ragte 11 px hinaus, **behoben**, übrige 17 geprüften Seiten in Ordnung |

**Grenzen:** Der Fokus wurde am Vorhandensein eines Rahmens oder Schattens erkannt, nicht von Auge auf jeder Seite. Vorlesereihenfolge und Verständlichkeit zeigt nur ein Test mit Screenreader, siehe [Ergebnis](#ergebnis).
