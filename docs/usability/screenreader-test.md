# Screenreader-Test in 15 Minuten (VoiceOver auf dem iPhone)

> **Vorbereitet am 29.12.2026, noch nicht durchgeführt.** Ich führe den Test selbst durch. Er prüft, was automatische Prüfungen nicht können: ob die App auch
> vorgelesen verständlich ist. Er ersetzt keinen Test mit Menschen, die täglich einen Screenreader benutzen.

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

## Aufgaben

| Nr. | Aufgabe                                                               | Erwartet                                                                                        | Ergebnis (✓ / ✗) und was vorgelesen wurde |
| --- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| 1   | «Heute» öffnen und mit dem Rotor durch die Überschriften gehen        | Eine Hauptüberschrift, danach sinnvolle Abschnitte                                              |                                           |
| 2   | Die nächste Einheit finden und öffnen                                 | Name, Dauer und Tag werden verständlich gesagt                                                  |                                           |
| 3   | Die Einheit als erledigt markieren                                    | Die Meldung wird **von selbst** vorgelesen, «Rückgängig» ist erreichbar                         |                                           |
| 4   | «Rückgängig» auslösen                                                 | Der neue Status ist zu hören                                                                    |                                           |
| 5   | «Andere Aktivität» eintragen und das Formular absichtlich leer senden | Der Fehler wird vorgelesen, und man weiss, welches Feld betroffen ist                           |                                           |
| 6   | Kabine öffnen                                                         | Die Figur hat eine Beschreibung, gesperrte Trikots heissen «gesperrt», Zierbilder bleiben stumm |                                           |
| 7   | Rangliste öffnen                                                      | Eigener Status und Plätze sind verständlich                                                     |                                           |
| 8   | Unten zwischen Heute, Training, Team und Profil wechseln              | Der aktive Reiter wird als aktuell angesagt                                                     |                                           |

**Protokoll:** Datum …… · Gerät und iOS …… · Commit der Vorschau …… · Dauer ……

**Auswertung:** Jedes ✗ bekommt einen Schweregrad von 0 bis 4 wie im Usability-Test. Ab 3 beheben, sonst als Grenze dokumentieren. Resultat danach in
README 3.4.3 eintragen. Bis dahin gilt: **mit Screenreader nicht geprüft.**

## Was automatisch geprüft ist (29.12.2026, lokal, Chromium)

18 Seiten bei 320 px Breite, mit Beispieldaten aus `fcwbDB_test`:

| Prüfung                                                                                                        | Ergebnis                                                                          |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| axe mit WCAG 2.0 bis 2.2 (A, AA) und «best practice»                                                           | 0 Verstösse                                                                       |
| Genau eine Hauptüberschrift, keine übersprungene Ebene, ein Hauptbereich, Sprache `de-CH`, eigener Seitentitel | 18 von 18                                                                         |
| Kein seitliches Scrollen, auch mit vergrösserten Zeichen- und Zeilenabständen (WCAG 1.4.12)                    | 18 von 18                                                                         |
| Mit der Tabulatortaste erreichte Elemente: Name vorhanden, sichtbarer Fokus, im Bild                           | keine Auffälligkeit                                                               |
| Breite Schrift (Verdana) bei 320 px                                                                            | Startseite ragte 11 px hinaus, **behoben**, übrige 17 geprüften Seiten in Ordnung |

**Grenzen:** Der Fokus wurde am Vorhandensein eines Rahmens oder Schattens erkannt, nicht von Auge auf jeder Seite. Vorlesereihenfolge und Verständlichkeit kann nur der Test oben zeigen.
