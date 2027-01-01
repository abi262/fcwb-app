# Paket 29 · Final Design, User Experience und Produktqualität (29.12.2026, lokal)

Herkunft: **[PL]** persönlicher Entscheid von mir · **[UX]** echte Rückmeldung einer Testperson · **[EIGEN]** eigene Beobachtung beim Benutzen ·
**[KI]** Vorschlag oder Umsetzung durch eine KI. Verglichen ist Paket 28 (`45a05ce`) mit Paket 29, gleiche Beispieldaten, 390 px Breite.

## Mein Entscheid

Ich habe die Bildschirme und Funktionsbereiche von Paket 28 zusammen mit ChatGPT einzeln durchgesehen und **alle Gestaltungsentscheide unten persönlich
freigegeben**. Umgesetzt und technisch geprüft hat sie Claude Code. **Ziel:** Ein neuer Spieler soll in wenigen Sekunden erkennen, wofür die App da ist
und was er als Nächstes tun kann.

**Meine Grundsätze:** zuerst das Handy · eine Hauptaktion pro Bildschirm, wo sinnvoll · kurze Texte · Zusätzliches auf Wunsch · Laser-Cyan und Anime-Figuren
bleiben · dezente Bewegung, die sich ausschalten lässt.

**So ist zu unterscheiden:**

| Ebene                           | Stand                                                                                                                                                                                                                                           |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Beobachtet bei echten Personen  | Runde 1, Runde 2, Folgetest und [Nachtest](usability/nachtest.md#ergebnisse-29122026), alle mit **früheren** Fassungen                                                                                                                          |
| KI-gestützte Prüfung            | [Browserprüfung vom 28.12.2026](usability/ki-browserpruefung-preview59.md), kein Nutzertest                                                                                                                                                     |
| Persönlicher Entscheid          | diese Seite                                                                                                                                                                                                                                     |
| Umgesetzt und technisch geprüft | [Prüfbericht 29](testbericht-ardor-xi-29.md)                                                                                                                                                                                                    |
| **Offen**                       | Zwei Personen haben die Fassung im [Abschlusstest](usability/abschlusstest-30.md#ergebnisse) benutzt. Z1 nennt sie übersichtlich, brauchte bei der Sichtbarkeit in der Rangliste aber eine Erklärung. Einzelfälle, die Wirkung ist nicht belegt |

## Verbesserungen im Einzelnen

### V1 Start: Zweck, zwei Wege, Trainerzugang

|                                |                                                                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ausgangssituation**          | Die Knöpfe hiessen «Eigene Demo starten» und «Beispielprofil wählen». Der Trainerzugang war ein Textlink                                                                             |
| **Quelle des Befunds**         | [UX] F1 und F5 (Zweck unklar, Folgetest), [EIGEN]                                                                                                                                    |
| **Nutzerbedürfnis**            | Vor dem ersten Tippen wissen, wofür die App ist und was danach passiert                                                                                                              |
| **Gestaltungsentscheidung**    | [PL] Neue Texte und Knopfnamen, Trainerzugang als Knopf mit Taktiksymbol, «Studienprototyp · Beispieldaten» gut sichtbar                                                             |
| **Umsetzung im Code**          | [`wer-bist-du`](../src/routes/wer-bist-du/+page.svelte)                                                                                                                              |
| **Technische Nachprüfung**     | Alles ohne Scrollen sichtbar bei 320 × 568, 360 × 640 und 390 × 844. Der erste Testlauf fand hier einen echten Mangel: Bei 320 und 360 px war ein Teil abgeschnitten. Er ist behoben |
| **Verbleibende Einschränkung** | Auf sehr kleinen Handys (Höhe bis 600 px) fehlen der zweite Satz und die Zeilen in den Knöpfen                                                                                       |

![Start: vorher «Eigene Demo starten» und «Beispielprofil wählen», nachher «Meine Reise starten», «App direkt ausprobieren» und ein eigener Knopf für den Trainer](screenshots/ardor-xi-29/01-start.webp)

### V2 Heute: eine Hauptaktion

|                                |                                                                                                                                                                                                                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ausgangssituation**          | Zwei gleich starke Knöpfe, Level und Ziel standen doppelt da                                                                                                                                                                                                                                           |
| **Quelle des Befunds**         | [UX] N3 («was für was ist», Nachtest), [EIGEN]                                                                                                                                                                                                                                                         |
| **Nutzerbedürfnis**            | Sofort sehen, was jetzt dran ist                                                                                                                                                                                                                                                                       |
| **Gestaltungsentscheidung**    | [PL] «Training starten» ist die Hauptaktion über die ganze Breite, «Andere Aktivität erfassen» steht direkt darunter. Der Tipp des Trainers steht in der Karte, «Warum diese Einheit?» öffnet sich auf Wunsch. **Bewusste Abweichung von Paket 28**, siehe [unten](#bewusste-abweichungen-und-risiken) |
| **Umsetzung im Code**          | [`NaechsteAufgabe.svelte`](../src/lib/components/NaechsteAufgabe.svelte), [`Spielerkarte.svelte`](../src/lib/components/Spielerkarte.svelte)                                                                                                                                                           |
| **Technische Nachprüfung**     | Beide Knöpfe sind in acht Bildschirmgrössen beim ersten Blick frei, auch mit breiter Schrift ([`startansicht.spec.js`](../tests/e2e/startansicht.spec.js))                                                                                                                                             |
| **Verbleibende Einschränkung** | Ob «Andere Aktivität erfassen» weiterhin gefunden wird, ist nicht einzeln belegt: Z1 trug im [Abschlusstest](usability/abschlusstest-30.md#ergebnisse) eine andere Aktivität ein (C4), ob er zögerte, ist nicht festgehalten                                                                           |

![Heute: vorher zwei gleich starke Knöpfe, nachher «Training starten» als Hauptaktion und «Andere Aktivität erfassen» darunter](screenshots/ardor-xi-29/02-heute.webp)

### V3 Heute: Wochenvorschau und nächste Belohnung

|                                |                                                                                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ausgangssituation**          | Die nächste Freischaltung war eine kleine Zeile in der Aufgabenkarte, ohne Bild                                                                                                            |
| **Quelle des Befunds**         | [UX] F-B2 (unklar, was zum nächsten Trikot fehlt, Folgetest)                                                                                                                               |
| **Nutzerbedürfnis**            | Wissen, worauf man hinarbeitet                                                                                                                                                             |
| **Gestaltungsentscheidung**    | [PL] «Noch 40 Saisonpunkte bis «Kristallherz»» mit Bild des Trikots. Die Wochentage waren schon antippbar, neu tragen künftige Tage «Vorschau», und der Streifen steht auch auf «Training» |
| **Umsetzung im Code**          | [`NaechsteBelohnung.svelte`](../src/lib/components/NaechsteBelohnung.svelte), [`Wochenstreifen.svelte`](../src/lib/components/Wochenstreifen.svelte)                                       |
| **Technische Nachprüfung**     | Ein Test prüft, dass das Antippen weder den heutigen Tag noch einen Status ändert ([`paket29.spec.js`](../tests/e2e/paket29.spec.js))                                                      |
| **Verbleibende Einschränkung** | Die Zahl kommt aus den Saisonpunkten, die Berechnung ist unverändert                                                                                                                       |

![Heute, weiter unten: Wochenstreifen und nächste Belohnung mit Trikotbild](screenshots/ardor-xi-29/03-woche.webp)

### V4 Training: Wochenplan, Saisonreise, vier Karten

|                                |                                                                                                                                                                |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Die Woche war eine lange Liste, die Saisonreise eine Karte ohne Bild                                                                                           |
| **Quelle des Befunds**         | [UX] N3, [EIGEN]                                                                                                                                               |
| **Nutzerbedürfnis**            | Plan, zusätzliches Training und erledigte Aktivität auseinanderhalten                                                                                          |
| **Gestaltungsentscheidung**    | [PL] Fortschritt über dem Plan, Saisonreise mit Bild und Etappe, vier Karten. Ein Formular erscheint erst nach der Auswahl. Ein Satz erklärt die drei Begriffe |
| **Umsetzung im Code**          | [`training`](../src/routes/training/+page.svelte)                                                                                                              |
| **Technische Nachprüfung**     | [`paket29.spec.js`](../tests/e2e/paket29.spec.js), [`saisonreise.spec.js`](../tests/e2e/saisonreise.spec.js)                                                   |
| **Verbleibende Einschränkung** | Wer oft ein Training erstellt, tippt einmal mehr                                                                                                               |

![Training: vorher die Woche als lange Liste, nachher Wochenstand, Saisonreise mit Bild und vier Auswahlkarten](screenshots/ardor-xi-29/04-training.webp)

### V5 Team: Mannschaftsbild, Spielplakat, kurze Rückmeldung

|                                |                                                                                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Uhrzeit und Grund standen immer da, leere Bereiche brauchten viel Platz                                                                                                                     |
| **Quelle des Befunds**         | [EIGEN], [KI]                                                                                                                                                                               |
| **Nutzerbedürfnis**            | Nächstes Spiel sehen und schnell antworten                                                                                                                                                  |
| **Gestaltungsentscheidung**    | [PL] Mannschaftsbild aus den freigegebenen fiktiven Figuren, Wappen, neutrales Gegnersymbol. Uhrzeit nur bei «Verspätet», Grund nur bei «Abwesend»                                          |
| **Umsetzung im Code**          | [`team`](../src/routes/team/+page.svelte), [`SpielPlakat.svelte`](../src/lib/components/SpielPlakat.svelte), [`RueckmeldeFormular.svelte`](../src/lib/components/RueckmeldeFormular.svelte) |
| **Technische Nachprüfung**     | [`paket29.spec.js`](../tests/e2e/paket29.spec.js). Den Grund sieht nur der Trainer ([`team-spieltag.spec.js`](../tests/e2e/team-spieltag.spec.js))                                          |
| **Verbleibende Einschränkung** | Verbindlich bleibt SpielerPlus, der Hinweis steht weiterhin da                                                                                                                              |

![Team: vorher Listen, nachher Mannschaftsbild, Spielplakat und vier Antworten](screenshots/ardor-xi-29/05-team.webp)

### V6 Rangliste: Regel in Klartext

|                                |                                                                                                                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ausgangssituation**          | «Du machst nicht mit» stand doppelt da, die Zählweise erst weiter unten                                                                                                                                |
| **Quelle des Befunds**         | [UX] Nachtest: N2 und N3 motiviert, N1 «nicht so gut» ohne Fortschritt                                                                                                                                 |
| **Nutzerbedürfnis**            | Mitmachen können, ohne sich blossgestellt zu fühlen                                                                                                                                                    |
| **Gestaltungsentscheidung**    | [PL] Teamziel bleibt zuoberst, die Regel steht in vier kurzen Sätzen, eigener Status vor den Plätzen, Gold, Silber und Bronze dezent, gleicher Platz als «Geteilter Platz». Plätze ab 4 erscheinen nie |
| **Umsetzung im Code**          | [`rangliste`](../src/routes/team/rangliste/+page.svelte)                                                                                                                                               |
| **Technische Nachprüfung**     | [`rangliste.spec.js`](../tests/e2e/rangliste.spec.js): standardmässig aus, Gleichstand, nur Plätze 1 bis 3                                                                                             |
| **Verbleibende Einschränkung** | Für Personen wie N1 ist die Wirkung weiterhin offen                                                                                                                                                    |

![Rangliste: vorher der eigene Status doppelt und die Zählweise erst unten, nachher Regel in Klartext und «Teilnahme verwalten»](screenshots/ardor-xi-29/06-rangliste.webp)

### V7 Profil: Karte, acht Trikots, drei Gruppen

|                                |                                                                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ausgangssituation**          | Trikots waren nur Buchstaben mit Schloss, die Links hatten andere Gruppen                                                                                    |
| **Quelle des Befunds**         | [UX] N3, F-B2, [EIGEN]                                                                                                                                       |
| **Nutzerbedürfnis**            | Funktionen dort finden, wo man sie erwartet                                                                                                                  |
| **Gestaltungsentscheidung**    | [PL] Rahmen in der Farbe des Rangs, acht Trikots als Bilder, gesperrte dunkel, aber erkennbar. Gruppen «Meine Entwicklung», «Meine Sammlung», «Mein Account» |
| **Umsetzung im Code**          | [`profil`](../src/routes/profil/+page.svelte), [`ProfilKarte.svelte`](../src/lib/components/ProfilKarte.svelte)                                              |
| **Technische Nachprüfung**     | [`paket29.spec.js`](../tests/e2e/paket29.spec.js), [`profil13.spec.js`](../tests/e2e/profil13.spec.js)                                                       |
| **Verbleibende Einschränkung** | Die Gruppen sind mein Entscheid, kein Kartensortieren                                                                                                        |

![Profil: vorher Trikots als Buchstaben, nachher als Bilder, dazu drei Gruppen](screenshots/ardor-xi-29/07-profil.webp)

### V8 Erwachen: ein sichtbarer Spielertyp

|                                |                                                                                                                                                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Das Ergebnis nannte Haupt- und Nebentyp. Bei Gleichstand musste man unter Umständen zweimal wählen                                                                                                                                  |
| **Quelle des Befunds**         | [EIGEN], [KI]                                                                                                                                                                                                                       |
| **Nutzerbedürfnis**            | Ein klares Ergebnis, das man sich merken kann                                                                                                                                                                                       |
| **Gestaltungsentscheidung**    | [PL] Nur der Haupttyp ist sichtbar. Der Nebentyp färbt die Aura. Bei Gleichstand entscheidet eine feste Regel: der nächste gleich starke Typ in der festen Reihenfolge nach dem Haupttyp. Beim Haupttyp wählt weiterhin der Spieler |
| **Umsetzung im Code**          | [`erwachen.js`](../src/lib/erwachen.js), [`charaktere.js`](../src/lib/charaktere.js)                                                                                                                                                |
| **Technische Nachprüfung**     | Unit-Tests für die Regel, [`erwachen.spec.js`](../tests/e2e/erwachen.spec.js). Gespeicherte Figuren bleiben, auch ein früher unterbrochener Test lässt sich beenden                                                                 |
| **Verbleibende Einschränkung** | Die zweite Neigung ist nur noch unter «Mehr zu deiner Aura» erwähnt                                                                                                                                                                 |

_Nachtrag 31.12.2026 (meine Angabe): Auch die Rückmeldungen zur Übersichtlichkeit haben mich zu diesem Entscheid geführt. Ein einzelner Testbefund zum Nebentyp liegt nicht vor. Im [Abschlusstest](usability/abschlusstest-30.md#befunde) war Z1 der Begriff zuerst nicht ganz klar, die Erklärung in der App genügte (Z-B1)._

![Erwachen: vorher «Zwei Kräfte», nachher «Welcher Spielertyp steckt in dir?»](screenshots/ardor-xi-29/08-erwachen.webp)

### V9 Kabine: Figur gross, nächster Rang klar

|                                |                                                                                                                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Der Text verdeckte die Figur unten, die Gesamtpunkte standen vor dem nächsten Rang                                                                                         |
| **Quelle des Befunds**         | [UX] F-B2                                                                                                                                                                  |
| **Nutzerbedürfnis**            | Den nächsten Schritt sehen                                                                                                                                                 |
| **Gestaltungsentscheidung**    | [PL] Figur gross im Stadionlicht, darunter Rang, Trikot, fehlende Punkte und Balken. Gesamtpunkte klein. Bei neuer Freischaltung «Jetzt anlegen» oder «Später», nur einmal |
| **Umsetzung im Code**          | [`kabine`](../src/routes/kabine/+page.svelte), [`Freischaltung.svelte`](../src/lib/components/Freischaltung.svelte)                                                        |
| **Technische Nachprüfung**     | [`kabine15.spec.js`](../tests/e2e/kabine15.spec.js), [`dialog-a11y.spec.js`](../tests/e2e/dialog-a11y.spec.js)                                                             |
| **Verbleibende Einschränkung** | Die Trikotbilder sind unverändert                                                                                                                                          |

![Kabine: vorher Text über der Figur und Gesamtpunkte zuerst, nachher freie Figur und nächster Rang](screenshots/ardor-xi-29/09-kabine.webp)

### V10 Trainer: Übersicht mit vier Schnellzugriffen

|                                |                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Für häufige Aufgaben musste man zuerst den richtigen Bereich finden                                                   |
| **Quelle des Befunds**         | [EIGEN], [KI]                                                                                                         |
| **Nutzerbedürfnis**            | Mit einem Tipp zur häufigsten Aufgabe                                                                                 |
| **Gestaltungsentscheidung**    | [PL] Trainerfigur und nächstes Spiel bleiben. Neu sind die Begrüssung, vier Schnellzugriffe und der Wochenschwerpunkt |
| **Umsetzung im Code**          | [`trainer`](../src/routes/trainer/+page.svelte)                                                                       |
| **Technische Nachprüfung**     | [`paket29.spec.js`](../tests/e2e/paket29.spec.js), [`design.spec.js`](../tests/e2e/design.spec.js)                    |
| **Verbleibende Einschränkung** | TR-N1 hat die frühere Übersicht getestet, nicht diese                                                                 |

![Trainer-Übersicht: nachher mit Begrüssung und vier Schnellzugriffen](screenshots/ardor-xi-29/10-trainer.webp)

### V11 Mannschaft: Spielerkarten, Suche, Filter

|                                |                                                                                                                                                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Bei Spielern mit einzelnen Einheiten stand «Kein Trainingsplan»                                                                                          |
| **Quelle des Befunds**         | [EIGEN]                                                                                                                                                  |
| **Nutzerbedürfnis**            | Schnell sehen, wer was macht                                                                                                                             |
| **Gestaltungsentscheidung**    | [PL] Karten mit Figur, Position, Fortschritt, Verlauf zum Aufklappen, Suche und Positionsfilter. Neu steht «Einzelne Einheiten, noch kein Trainingsplan» |
| **Umsetzung im Code**          | [`trainer`](../src/routes/trainer/+page.svelte)                                                                                                          |
| **Technische Nachprüfung**     | [`paket29.spec.js`](../tests/e2e/paket29.spec.js)                                                                                                        |
| **Verbleibende Einschränkung** | Suche und Filter sind erst bei einem ganzen Kader nützlich                                                                                               |

![Mannschaft: vorher Liste, nachher Karten mit Bild, Position und Fortschritt](screenshots/ardor-xi-29/11-mannschaft.webp)

### V12 Aufstellung: Spielfeld mit Figuren

|                                |                                                                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Schlichtes Feld nur mit Text                                                                                                       |
| **Quelle des Befunds**         | [EIGEN]                                                                                                                            |
| **Nutzerbedürfnis**            | Lücken und Absagen auf einen Blick sehen                                                                                           |
| **Gestaltungsentscheidung**    | [PL] Rasen mit Linien, Figuren mit Position und Name, freie Plätze gestrichelt, Bank darunter, Entwurf und veröffentlicht getrennt |
| **Umsetzung im Code**          | [`Spielfeld.svelte`](../src/lib/components/Spielfeld.svelte), [`aufstellung`](../src/routes/trainer/aufstellung/+page.svelte)      |
| **Technische Nachprüfung**     | [`trainer16-aufstellung.spec.js`](../tests/e2e/trainer16-aufstellung.spec.js)                                                      |
| **Verbleibende Einschränkung** | Lange Namen werden auf dem Feld gekürzt                                                                                            |

![Aufstellung: vorher schlichtes Feld, nachher Rasen, Figuren, offene Positionen und Bank](screenshots/ardor-xi-29/12-aufstellung.webp)

### V13 Live und Spielbericht

|                                |                                                                                                                                                                                          |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Kleine Auswahlfelder, Bericht als langes Formular                                                                                                                                        |
| **Quelle des Befunds**         | [EIGEN], [KI]                                                                                                                                                                            |
| **Nutzerbedürfnis**            | Am Spielfeldrand schnell und ohne Fehler erfassen                                                                                                                                        |
| **Gestaltungsentscheidung**    | [PL] Spielstand gross, sechs grosse Knöpfe, Korrektur direkt beim Ereignis, Bericht in sechs Abschnitten. Der Spieltag ist nach vor, während und nach dem Spiel geordnet                 |
| **Umsetzung im Code**          | [`live`](../src/routes/trainer/live/+page.svelte), [`trainer/team`](../src/routes/trainer/team/+page.svelte)                                                                             |
| **Technische Nachprüfung**     | [`trainer16-live.spec.js`](../tests/e2e/trainer16-live.spec.js), [`paket23-spiel-aemtli.spec.js`](../tests/e2e/paket23-spiel-aemtli.spec.js). Die Berechnung der Minuten ist unverändert |
| **Verbleibende Einschränkung** | Nie an einem echten Spiel benutzt                                                                                                                                                        |

![Live: vorher kleine Auswahlfelder, nachher sechs Knöpfe mit Symbol und grosser Spielstand](screenshots/ardor-xi-29/13-live.webp)

### Weitere kleine Änderungen

- **Statistik:** Der Hinweis «Vorbereitet: Später kann die Auswertung automatisch aus den Spielberichten entstehen» war veraltet und ist ersetzt. Die Auswertung
  entsteht bereits aus bestätigten Berichten. Persönliche Werte und Mannschaft sind getrennt.
- **Übungsbibliothek:** Ziel, Material, Dauer und Ablauf auf einen Blick, Filter nach Art und Ort. Keine neuen Medien.
- **Begriffe:** XP, Level, OVR, Saisonpunkte und Rang sind an einem Ort kurz erklärt ([`Begriffe.svelte`](../src/lib/components/Begriffe.svelte)).
- **Zurück:** Unterseiten haben oben einen Link zum übergeordneten Bereich.

## Bewusste Abweichungen und Risiken

1. **Eine Hauptaktion statt zwei gleicher Knöpfe.** T2 und E1 fanden den Eintrag für eine andere Aktivität früher nicht. Darum blieben die Knöpfe in Paket 28
   gleich stark. Ich habe mich jetzt trotzdem für eine klare Hauptaktion entschieden. Der zweite Knopf bleibt gleich breit, ohne Scrollen sichtbar und direkt
   darunter. **Risiko:** Er könnte wieder übersehen werden. Aufgabe C4 im Abschlusstest sollte genau das prüfen. Z1 trug die Aktivität ein, ob er dabei zögerte, ist nicht festgehalten.
2. **Wappen in der App.** Der Präsident des FCWB hat die Nutzung auch für die öffentliche App erlaubt (meine Angabe, 29.12.2026). Es ist kein Vektorbild, die Datei ist auf 204 × 238 px
   verkleinert. Gegner haben ein neutrales Symbol.
3. **Mannschaftsbild.** Es ist aus sieben vorhandenen, freigegebenen Figuren zusammengesetzt ([Skript](../scripts/ardor29-bilder.mjs)). Es wurde kein neues Bild erzeugt.

## Nicht umgesetzt, für eine spätere Vereinsversion

- Ergebnisse in Echtzeit auf mehreren Geräten
- eigenes Mannschaftsbild als Illustration aus einem Guss
- Wappen der Gegner (keine Erlaubnis)
