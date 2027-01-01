# Prüfbericht ARDOR XI · Paket 30 (30.12.2026)

Claude Code, lokal auf Windows. Aufgebaut auf `fbf1f2f` (Paket 29), geprüfter App-Code `40458fb`. Datenbank nur `fcwbDB_test` in eigenen lokalen Containern. Keine Live-Daten, kein Seed-Befehl
(die Browsertests füllen ihre Testdatenbank selbst), kein Push, kein Deployment.

## 1. Testläufe

| Prüfung                                                 | Ergebnis                                                                                                                                                                                  |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lint (ESLint, Prettier)                                 | ohne Fehler                                                                                                                                                                               |
| svelte-check                                            | 609 Dateien, 0 Fehler, 0 Warnungen                                                                                                                                                        |
| Unit-Tests                                              | 49 Dateien, 487 Tests bestanden                                                                                                                                                           |
| Build                                                   | ohne Fehler                                                                                                                                                                               |
| Browsertests, iPhone 13 (WebKit) und Desktop (Chromium) | 542 Läufe auf dem Endstand: **525 bestanden, 17 übersprungen, 0 fehlgeschlagen** (16 reine Bildskripte, ein Tastaturtest in WebKit)                                                       |
| Bildvergleich mit Paket 29                              | 36 Seiten bei 320, 390 und 1280 px. Unterschiede nur auf «Mehr» (neuer Link zurück) und im Formular «Neue Einheit» (Beispieltexte besser lesbar). Keine Überbreite, keine defekten Bilder |
| Lighthouse 13.7.0                                       | acht Seiten: Accessibility 100, SEO 100, Best Practices 96 bis 100, **Performance 65 bis 83**, siehe [Messung 9](lighthouse/README.md)                                                    |
| Links in README und `docs/`                             | kein defekter interner Link. Externe Links nicht geprüft                                                                                                                                  |

## 2. Was der erste volle Lauf gefunden hat

Der erste volle Lauf vor dem Commit hatte **518 bestandene und 7 fehlgeschlagene** Tests. Kein bestehender Test wurde angepasst oder abgeschwächt.

| Fehlgeschlagen                                                                             | Ursache                                                                         | Folge                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Kabine bei 200 % Schrift 417 statt 360 px breit (beide Browser), Startseite 364 px         | Der Name «ARDOR XI» durfte nicht mehr umbrechen, eine Änderung aus diesem Paket | zurückgenommen                                                       |
| «Andere Aktivität erfassen» bei 360 × 640 mit breiter Schrift 8 px zu tief (beide Browser) | Kopfzeile der Spielerkarte durfte umbrechen, ebenfalls aus diesem Paket         | zurückgenommen                                                       |
| Fehler beim Training auf dem iPhone nicht sichtbar                                         | **echter Mangel:** Safari setzt den Fokus, bleibt aber oben auf der Seite       | behoben für alle Formulare ([`formular.js`](../src/lib/formular.js)) |
| Datenschutzhinweis, WebKit: ein Seitenwechsel unterbrach den nächsten                      | nicht wiederholbar, achtmal wiederholt und achtmal bestanden                    | keine Änderung                                                       |

**Lauf vor dem Push (30.12.2026, nach der Einrichtung von `fcwbDB_demo`):** 524 bestanden, 17 übersprungen, **1 fehlgeschlagen**. Der Spielbericht-Test auf dem iPhone überschritt mit 31.5 Sekunden das Zeitlimit von 30 Sekunden, während drei Läufe
gleichzeitig liefen. Ohne diese Last bestand er sechsmal von sechs, je in rund 9 Sekunden. Das Zeitlimit ist unverändert, und am Code der Seiten hatte sich seit dem Endstand oben nichts geändert.

## 3. Vorher und nachher gemessen

| Thema                                              | Vorher (`fbf1f2f`)                                                                           | Nachher                                                                    | Bedingung                                                    |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Datenbank beim Start nicht erreichbar              | erste Antwort nach 30 s, danach **dauerhaft Fehler 500**, auch als die Datenbank wieder lief | Fehlerseite nach 5 s, **sofort wieder normal**, sobald die Datenbank läuft | gleiche Datenbank, beide Server gleichzeitig                 |
| Gleiche Plan-Einheit viermal gleichzeitig angelegt | in 39 von 40 Versuchen doppelt                                                               | in 0 von 40                                                                | nachgestellt direkt in MongoDB, ohne und mit dem neuen Index |
| Fremde Einheit über ihre Adresse geöffnet          | bei gemeinsamen Beispielspielern sichtbar                                                    | 404, auch beim Senden                                                      | Test in `paket30.spec.js`                                    |
| Beispieltexte in leeren Feldern                    | Kontrast rund 2.6 : 1                                                                        | Farbe der übrigen Nebentexte, von axe ohne Verstoss geprüft                | –                                                            |

**Kabine:** Zwei Versuche, die Bilder schneller zu laden, brachten auf üblichen Handys nichts und wurden verworfen ([Messung 8](lighthouse/README.md)).

## 4. Datenbank für die Produktion

Eine leere Datenbank wurde lokal geprüft: Startseite und Anmeldung funktionieren, `/trainer` meldet Fehler 503. Darum genügt ein neuer Datenbankname allein nicht. Die beiden möglichen Wege stehen in der
[Abgabe-Checkliste](abgabe-checkliste.md#veröffentlichung-der-abgabeversion). Nichts davon ist ausgeführt.

## 5. Nicht geprüft

Echter Screenreader, Live-App und der erste Produktions-Build auf Netlify.

**Nachtrag vom 01.01.2027:** Den Screenreader habe ich inzwischen in einem [Selbsttest mit VoiceOver](usability/screenreader-test.md#ergebnis) geprüft, fünf Aufgaben auf einem iPhone. Live-App und Produktions-Build sind weiterhin offen.

**Nachtrag vom 30.12.2026:** Die CI auf `a880f5d` hat in zwei Läufen bestanden ([Push](https://github.com/abi262/fcwb-app/actions/runs/52773276685): 525 bestanden, [Pull Request](https://github.com/abi262/fcwb-app/actions/runs/52773283344): 524 bestanden und einer erst im zweiten Anlauf wegen
des Zeitlimits, je 17 übersprungen). Auf der Vorschau #59 benutzten ein Spieler und ein Trainer Paket 30 auf echten iPhones, laut Testleiter ohne kritische Probleme. Der Spieler brauchte bei der Sichtbarkeit in der Rangliste eine Erklärung ([Abschlusstest](usability/abschlusstest-30.md#ergebnisse)). Das sind zwei Einzelfälle, keine
technische Prüfung.
Fünf KI-Agenten prüften Dozentensicht, Bedienung, Technik, Evaluation und Dokumentation. Das sind keine unabhängigen Personen.

## 6. Nachtrag Paket 31C (30.12.2026)

Ein Review-Agent fand drei Fehler, die Projektleitung gab die Korrektur frei. Geprüfter Code `0432188`, lokal auf Windows, Datenbank nur `fcwbDB_test` in eigenen lokalen MongoDB-Instanzen. Kein Push, keine Live-Daten.

| Fehler                                               | Vorher                                                                 | Nachher                                                                                                               | Nachweis                                                                                         |
| ---------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Manipulierte Anerkennung (`toString`, `constructor`) | wird gespeichert, danach antwortet `/team` mit **Fehler 500**          | abgelehnt (400), `/team` bleibt erreichbar                                                                            | gleicher Test gegen alten und neuen Build                                                        |
| Manipulierte Auswahl im freien Training              | wird angenommen                                                        | abgelehnt (400)                                                                                                       | gleicher Test gegen alten und neuen Build                                                        |
| Datenbank fällt im Betrieb aus                       | «Diese Einheit gibt es nicht (mehr)» (im Code gelesen, nicht gemessen) | nach 5 s Fehler 503 «Die Daten konnten gerade nicht geladen werden», sofort wieder normal, sobald die Datenbank läuft | Datenbank am laufenden Server gestoppt: Einheit öffnen, auslassen, im Trainer-Bereich bearbeiten |
| Quelle «FIFA 11+» bei vier Übungen                   | Seite nicht mehr vorhanden                                             | frei zugänglicher Übersichtsartikel, der die Übungsteile beschreibt                                                   | Text abgerufen                                                                                   |

| Prüfung            | Ergebnis                                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Lint, svelte-check | ohne Fehler, 0 Warnungen                                                                                                            |
| Unit-Tests         | 50 Dateien, 492 Tests bestanden (5 neu)                                                                                             |
| Build              | ohne Fehler                                                                                                                         |
| Browsertests       | 546 Läufe (4 neu): **529 bestanden, 17 übersprungen, 0 fehlgeschlagen**. iPhone 13 (WebKit) 264 und 9, Desktop (Chromium) 265 und 8 |

Kein bestehender Test wurde angepasst oder abgeschwächt, `teamlogik.test.js` ist um zwei Prüfungen erweitert. Bereits geladene Übungen in einer bestehenden Datenbank behalten den alten Link, bis sie neu gefüllt wird.

## 7. Nachtrag Audit (30.12.2026)

Vier Prüfagenten suchten nochmals nach Fehlern, zwei betrafen den Code. Lokal auf Windows, Datenbank nur `fcwbDB_test` in eigenen lokalen MongoDB-Instanzen. Kein Push, keine Live-Daten.

| Fehler                                      | Vorher                                                                                                                           | Nachher                                                                                                   | Nachweis                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Planseite eines Spielers im Trainer-Bereich | Die ausgelieferten Daten enthielten private Ziele, Rückblicke und Antworten des Spielers. Sichtbar auf der Seite waren sie nicht | Der Server gibt nur Name und Profil weiter                                                                | Test sucht fiktive Marker in den ausgelieferten Daten, schlägt am alten Build fehl |
| Veraltetes Formular «Andere Aktivität»      | überschrieb eine inzwischen erledigte Einheit und löschte ihr Feedback                                                           | gespeicherter Stand bleibt, Hinweis «Diese Einheit war nicht mehr offen. Es gilt der gespeicherte Stand.» | Test mit zwei Fenstern, schlägt am alten Build fehl                                |

| Prüfung                              | Ergebnis                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Lint, svelte-check                   | ohne Fehler, 0 Warnungen                                                                         |
| Unit-Tests                           | 50 Dateien, 492 Tests bestanden                                                                  |
| Build                                | ohne Fehler                                                                                      |
| Browsertests, ganzer Lauf            | 550 Läufe (4 neu), vier Teile gleichzeitig: 529 bestanden, 17 übersprungen, **4 fehlgeschlagen** |
| Die 4 Fehlschläge einzeln wiederholt | alle bestanden                                                                                   |
| Endstand mit dem neuen Hinweis       | betroffene Testdateien auf beiden Browsern: Desktop 57 von 57, iPhone 57 von 57 bestanden        |

**Zu den 4 Fehlschlägen:** Zweimal fehlte meinem Testaufbau die Portangabe für den Live-Test (Aufbau, nicht App). Zwei iPhone-Tests überschritten bei voller Last das Zeitlimit von 30 s. Einer davon lief beim ersten Wiederholen nochmals ins Zeitlimit und bestand danach allein in 16 s.

**Grenze:** Der ganze Lauf entstand kurz vor dem Hinweis «nicht mehr offen». Nach dieser kleinen Ergänzung liefen Unit-Tests, Build und die betroffenen Browsertests, nicht nochmals alle 550. Die CI prüft den vollständigen Stand erst nach einem Push.

## 8. Nachtrag Termine und Wochenwechsel (30.12.2026)

Zwei Schwächen aus dem Audit, nach Vorschlag der KI von der Projektleitung freigegeben. Lokal auf Windows, Datenbank nur `fcwbDB_test` in eigenen lokalen MongoDB-Instanzen. Kein Push, keine Live-Daten.

| Schwäche                        | Vorher                                                                                                                         | Nachher                                                                        | Nachweis                                                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Termine von Spieler und Trainer | Spieler sahen Termine im Februar, der Trainer den 19.01.2027. An jedem Sonntag meldete «Heute» im Flügel-Profil einen Spieltag | beide Ansichten rechnen mit dem echten Datum, Spieltag nur am wirklichen Datum | [`kalender.test.js`](../src/lib/kalender.test.js), [`spielplan.spec.js`](../tests/e2e/spielplan.spec.js)                   |
| Punkte über den Montag          | XP, Saisonpunkte und Serie aus dem Wochenplan fielen am Montag auf den Stand davor zurück                                      | frühere Wochen zählen weiter, abgeleitet aus den gespeicherten Einheiten       | [`wochenwechsel.test.js`](../src/lib/wochenwechsel.test.js), [`wochenwechsel.spec.js`](../tests/e2e/wochenwechsel.spec.js) |

**Ausdrücklich getestet:** Jahreswechsel (Woche 53 auf Woche 1) · jede Einheit zählt in genau einer Woche · wieder geöffnet und neu erledigt zählt einmal · Rückgängig in der neuen Woche ändert keine frühere · ausgelassen gibt keine Punkte · leere Woche unterbricht die Serie · Pause gilt nur für ihre Woche · höchstens 40 Punkte pro Woche und 480 pro Saison · bestehende Profile.

| Prüfung            | Ergebnis                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| Lint, svelte-check | ohne Fehler, 0 Warnungen                                                                         |
| Unit-Tests         | 52 Dateien, 530 Tests bestanden (38 neu)                                                         |
| Build              | ohne Fehler                                                                                      |
| Browsertests       | 556 Läufe (6 neu), vier Teile gleichzeitig: 536 bestanden, 17 übersprungen, **3 fehlgeschlagen** |

**Zu den 3 Fehlschlägen:** Alle in `demo.spec.js` auf dem iPhone-Profil, jedes Mal das Zeitlimit von 30 s, während mehrere Läufe gleichzeitig liefen. Die ganze Datei allein wiederholt: 11 von 11 bestanden, ohne Änderung am Code.

**Angepasst:** Die Browsertests laufen neu mit einem festen Datum (`FCWB_SAISONTAG`, 17.02.2027), weil die Termine nicht mehr von der Profilwoche abhängen. Ein bestehender Test (`spielplan.spec.js`) erwartet deshalb einen anderen Text. Der Text vor Saisonbeginn hat damit keinen automatischen Test mehr. Geprüft ist die Berechnung dahinter (Unit-Test), den Text selbst hat die KI im Browser am echten Datum gesehen.

**Grenzen:** Einen echten Montag hat niemand beobachtet, der Wechsel ist mit gesetztem Datum simuliert. Die Saisonwoche eines Profils zählt weiter seinen Verlauf. Die CI prüft diesen Stand erst nach einem Push.

## 9. Nachtrag Befunde der KI-Expertenprüfung (31.12.2026)

Drei Befunde aus der [KI-gestützten Expertenprüfung](usability/ki-expertenpruefung-30.md), nach Freigabe der Projektleitung korrigiert. Lokal auf Windows, Datenbank nur `fcwbDB_test` in eigenen lokalen MongoDB-Instanzen. Kein Push, keine Live-Daten.

| Befund | Vorher                                                   | Nachher                                                                  |
| ------ | -------------------------------------------------------- | ------------------------------------------------------------------------ |
| KE-1   | Bei einer fehlenden Übung stand immer die Zeit als Grund | Zeit, Trainingsort oder Plan, je nachdem, was die Lücke wirklich erklärt |
| KE-2   | Tipp des Trainers passte nicht zur gezeigten Einheit     | Hinweis der gezeigten Einheit                                            |
| KE-4   | «nichts Weiteres offen» über Kacheln mit «Zu tun»        | Satz verweist auf die Kacheln                                            |

| Prüfung            | Ergebnis                                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Lint, svelte-check | ohne Fehler, 0 Warnungen                                                                                                     |
| Unit-Tests         | 52 Dateien, 537 Tests bestanden (7 neu)                                                                                      |
| Build              | ohne Fehler                                                                                                                  |
| Gegenprobe         | Die vier neuen Browsertests schlagen am Stand `fff7b2a` alle fehl (iPhone-Profil), einer davon nur wegen des neuen Wortlauts |
| Browsertests       | 564 Läufe (8 neu), vier Teile gleichzeitig: 547 bestanden, 17 übersprungen, 0 fehlgeschlagen                                 |

**CI:** Der Stand davor (`fff7b2a`) hat in beiden Läufen bestanden. Nach dem Push vom 31.12.2026 hat auch `62e1764` mit diesen Korrekturen bestanden ([Lauf](https://github.com/abi262/fcwb-app/actions/runs/52961593106), 23 Minuten).

**Nachtrag vom 01.01.2027:** Auf `e907386` (nur Dokumentation) bestand der [Push-Lauf](https://github.com/abi262/fcwb-app/actions/runs/53002245186). Der [Pull-Request-Lauf](https://github.com/abi262/fcwb-app/actions/runs/53002255452) brach nach 45 Minuten ab: Die Installation der Testbrowser brauchte 33 Minuten, für die E2E-Tests blieben 12. Der Neustart bestand in 35 Minuten, mit gleichem Commit und ohne Änderung am Code. Ob im ersten Versuch bis zum Abbruch ein Test fehlschlug, lässt sich nicht sagen, das Protokoll fehlt.

**Grenze:** Ob Menschen die neuen Texte besser verstehen, ist nicht getestet.

## 10. Nachtrag: Veröffentlichung (01.01.2027)

PR #59 habe ich gemergt, die Live-App zeigt den Commit `9b4322d`.

| Prüfung                                                           | Ergebnis                                                                                                                               | Durch                            |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Erster Produktions-Build                                          | Datenbank `fcwbDB_demo` eingerichtet. Protokoll: 16 Spieler, 1 Teamziel, 12 Einheiten, 25 Übungen, 4 Planvorlagen                      | ich                              |
| Zweiter Build, gleicher Commit (19:50 Uhr)                        | nötig, weil ein geänderter Co-Trainer-Code erst mit einem neuen Deploy gilt. Protokoll: «enthält schon Beispieldaten, nichts geändert» | Claude Code, von mir freigegeben |
| Workflow A mit «Rückgängig», Workflow B, wieder öffnen, neu laden | bestanden, mit einer eigenen Demo-Kopie im iPhone-Profil (Chromium)                                                                    | Claude Code                      |
| Rangliste, Kabine, `/trainer` ohne Anmeldung gesperrt             | bestanden                                                                                                                              | Claude Code                      |
| Anmeldung mit Trainer-Code und mit Co-Trainer-Code                | beide funktionieren                                                                                                                    | ich                              |
| Workflow C als Trainer: Einheit erfassen, ändern und löschen      | funktioniert                                                                                                                           | ich                              |

**Beobachtet:** Die beiden Codes waren zuerst gleich. Die App ignoriert einen gleichen Co-Trainer-Code absichtlich, darum gab es die zweite Rolle bis zum zweiten Build nicht.

**Öffentliche Seiten zusätzlich geprüft (01.01.2027, Claude Code):** acht Adressen und eine Fehlerseite, je bei 360 px und 1280 px in Chromium und bei 390 px in WebKit, ohne Anmeldung und ohne ein Formular abzusenden.

- Ausser dem Befund L-1 unten keine Darstellungsfehler: kein Querscrollen, kein fehlendes Bild, jede Seite mit genau einer Hauptüberschrift, axe bei 360 px ohne Befund.
- Keine Fehler in der Browserkonsole. Eine unbekannte Adresse liefert richtig den Status 404 mit der eigenen Fehlerseite.
- Chromium zeigt eine harmlose Warnung: Der Schutz-Header nennt mit `browsing-topics` eine Funktion, die dieser Browser nicht kennt. Das hat keine Wirkung und bleibt vor der Abgabe unverändert.

**Befund L-1, im Code behoben am 01.01.2027 (Schwere 3, nur auf dem Handy):** Netlify blendet unten rechts das Abzeichen «Powered by Netlify» ein. Unter 768 px Breite liegt es über der unteren Navigation und fängt die Klicks ab.

| Breite         | «Team»   | «Profil»                     | Trainer-Bereich auf der Startseite            |
| -------------- | -------- | ---------------------------- | --------------------------------------------- |
| 360 und 390 px | verdeckt | ganz oder fast ganz verdeckt | zuerst verdeckt, nach dem Scrollen erreichbar |
| 767 px         | frei     | grösstenteils verdeckt       | nicht geprüft                                 |
| 1280 px        | frei     | frei                         | frei                                          |

- **Ursache:** Auf dem Gratis-Plan zeigt Netlify das Abzeichen allen Besuchern ([Netlify](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/)). Am 20.12.2026 fehlte es bei Besuchern noch. Der Code rechnet deshalb auf dem Handy nicht mehr damit ([app.css](../src/app.css)).
- **Warum kein Test es meldete:** Das Abzeichen kommt erst von Netlify dazu. Lokal, in der CI und mit axe ist es nicht da. Die erste Live-Prüfung durch Claude Code öffnete die Rangliste über die Adresse, nicht über «Team».
- **Nicht betroffen:** die Workflows A und B auf «Heute» und die geprüften Seiten auf dem Computer.
- **Entscheid:** Das Abzeichen wurde nach einem Versuch in den Netlify-Einstellungen weiter ausgeliefert (geprüft um 20:57 und 21:18). Darum schafft jetzt der Code Platz ([Frage 86](offene-fragen.md)).
- **Korrektur:** Unter beiden Navigationen bleiben auf dem Handy 64 px frei, aber nur solange das Abzeichen auf der Seite ist ([app.css](../src/app.css)). Es bleibt sichtbar und wird nicht versteckt.
- **Neuer Test:** [netlify-abzeichen.spec.js](../tests/e2e/netlify-abzeichen.spec.js) bildet das Abzeichen in Grösse und Lage nach, sechs Tests je Browser. Ohne die Korrektur scheitern auf dem iPhone-Profil fünf davon, mit ihr bestehen alle. Der sechste (Knöpfe einer Einheit) besteht auch ohne sie.
- **Mit dem echten Abzeichen:** Die neuen Regeln wurden nur im eigenen Browser auf die Live-Seite gelegt. «Team» und «Profil» reagierten bei 360 px (Chromium) und 390 px (WebKit).
- **Alle Browsertests (lokal, `fcwbDB_test`, vier Teile gleichzeitig):** 576 Läufe (12 neu), 556 bestanden, 17 übersprungen, 3 fehlgeschlagen. Zweimal `trainer16-live.spec.js` (je Browser einmal): Das Startskript für die vier Teile gab dem Test den falschen Port, die App lehnte die fremde Herkunft richtig mit 403 ab. Einmal `paket29.spec.js` (WebKit): Seitenaufruf unter Last unterbrochen. Mit richtigem Port einzeln wiederholt, ohne zweiten Anlauf: 18 von 18 bestanden. Dazu Lint, svelte-check und 537 Unit-Tests ohne Fehler.
- **Noch offen:** Die Korrektur wirkt live erst nach dem Merge von PR #62 und dem nächsten Production-Build. Danach auf einem echten Handy nachprüfen.

**Lighthouse auf der Live-App:** Accessibility und SEO 100, Best Practices 96 bis 100, Performance je nach Bremse 63 bis 80 oder 72 bis 97 ([Messung 10](lighthouse/README.md#messung-10--veröffentlichte-app-01012027)).

**Nicht live geprüft:** automatische Browsertests laufen absichtlich nicht gegen die Produktionsdaten, sondern in der CI. Seiten hinter der Anmeldung sind live nicht mit Lighthouse gemessen.
