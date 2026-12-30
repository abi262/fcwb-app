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
