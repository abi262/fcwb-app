# Paket 28 · Einfachere Oberfläche und Orientierung (29.12.2026, lokal)

Herkunft: **[PL]** persönlicher Entscheid von mir · **[UX]** echte Rückmeldung einer Testperson · **[EIGEN]** eigene Beobachtung beim Benutzen ·
**[KI]** Vorschlag von Claude Code (28./29.12.2026). Verglichen ist der vermutlich getestete Stand `2a0eea1` mit dem Stand nach Paket 28, gleiche Beispieldaten,
390 px Breite.

## Mein Entscheid

**Persönliche Produktentscheidung des Projektverantwortlichen (29.12.2026, Wortlaut):**

> «Die App bietet mittlerweile viele sinnvolle Funktionen. Gleichzeitig ist für neue Nutzer teilweise unklar, wo sie anfangen sollen und welche Funktion welchem
> Zweck dient. Deshalb möchte ich die Benutzeroberfläche vereinfachen, die wichtigsten Aktionen hervorheben und die Orientierung verbessern. Die bestehende visuelle
> Identität und die motivierenden Anime-Elemente sollen erhalten bleiben.»

**Worauf er sich stützt:** meine eigene Nutzung der App und die Aussage von N3 im [Nachtest](usability/nachtest.md#erkenntnisse), der «noch wissen» muss, «was für was
ist». Ähnliches kam früher von F1, F5, T3 und T7. **Wer was beigetragen hat:** Die Richtung ist mein Entscheid. Welche Seite wie geändert wird, hat Claude Code
vorgeschlagen und umgesetzt. Nicht angetastet: Farben, Logo, Figuren, vier Hauptbereiche, Berechnungen, Rechte, Datenbank.

## Verbesserungen im Einzelnen

### V1 Start: Zweck und beide Wege

|                                |                                                                                                                                  |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Der Satz unter dem Titel sagte nicht, wofür die App da ist. Der Unterschied der beiden Knöpfe stand erst darunter in einer Liste |
| **Quelle des Befunds**         | [UX] F1, F5 (Zweck unklar), [EIGEN]                                                                                              |
| **Nutzerbedürfnis**            | Vor dem ersten Tippen wissen, was die App tut und was danach passiert                                                            |
| **Gestaltungsentscheidung**    | Ein Satz zum Zweck, unter jedem Knopf eine kurze Zeile. Die Liste entfällt                                                       |
| **Umsetzung im Code**          | [`wer-bist-du`](../src/routes/wer-bist-du/+page.svelte)                                                                          |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md). Beide Knöpfe sind bei 360 × 640 ohne Scrollen sichtbar      |
| **Verbleibende Einschränkung** | Ob neue Nutzer es besser verstehen, ist nicht getestet                                                                           |

![Startseite: vorher Werbesatz und Knöpfe ohne Erklärung, nachher Zweck in einem Satz und eine Zeile unter jedem Knopf](screenshots/ardor-xi-28/01-start.webp)

### V2 Heute: Material sofort sichtbar

|                                |                                                                                                                                                                                                                                                                                               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Das Material stand unter Termin und Begründung                                                                                                                                                                                                                                                |
| **Quelle des Befunds**         | [EIGEN], [KI]                                                                                                                                                                                                                                                                                 |
| **Nutzerbedürfnis**            | Auf einen Blick wissen, ob ich die Einheit jetzt machen kann                                                                                                                                                                                                                                  |
| **Gestaltungsentscheidung**    | Dauer, Ort und Material in einer Zeile. **Verworfen:** «Andere Aktivität» als schwächeren Knopf darstellen. Claude Code hatte das umgesetzt, ein bestehender Test hat es gemeldet. In Runde 2 und im Review E1 war genau dieser Weg schwer zu finden, darum bleiben beide Knöpfe gleichwertig |
| **Umsetzung im Code**          | [`NaechsteAufgabe.svelte`](../src/lib/components/NaechsteAufgabe.svelte)                                                                                                                                                                                                                      |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md)                                                                                                                                                                                                                           |
| **Verbleibende Einschränkung** | Zwei gleich starke Knöpfe sind ein bewusster Kompromiss                                                                                                                                                                                                                                       |

![Heute: vorher Material weit unten, nachher in der Zeile mit Dauer und Ort](screenshots/ardor-xi-28/02-heute.webp)

### V3 Training: zuerst die eigene Woche

|                                |                                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| **Ausgangssituation**          | Zuoberst stand die Saisonreise des Teams, der Generator lag offen dazwischen                                             |
| **Quelle des Befunds**         | [UX] N3 (Zuordnung der Funktionen), [EIGEN]                                                                              |
| **Nutzerbedürfnis**            | Den eigenen Plan sofort finden                                                                                           |
| **Gestaltungsentscheidung**    | «Diese Woche» zuerst, die Saisonreise heisst zusätzlich «Weg des Teams». Generator und Challenges öffnen sich auf Wunsch |
| **Umsetzung im Code**          | [`training`](../src/routes/training/+page.svelte)                                                                        |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md), auch mit Tastatur                                   |
| **Verbleibende Einschränkung** | Wer den Generator oft nutzt, tippt einmal mehr                                                                           |

![Training: vorher Saisonreise zuoberst und offener Generator, nachher die eigene Woche zuerst](screenshots/ardor-xi-28/03-training.webp)

### V4 Team: zuerst die Termine

|                                |                                                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Das Spielsystem nahm den ganzen ersten Bildschirm ein                                                      |
| **Quelle des Befunds**         | [EIGEN], [KI]                                                                                              |
| **Nutzerbedürfnis**            | Nächstes Spiel und Teamtraining sofort sehen                                                               |
| **Gestaltungsentscheidung**    | Spiel, Teamtraining mit Rückmeldung, Rangliste mit eigenem Status, Informationen, zuletzt System und Rolle |
| **Umsetzung im Code**          | [`team`](../src/routes/team/+page.svelte)                                                                  |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md)                                        |
| **Verbleibende Einschränkung** | Die Reihenfolge beruht auf meiner Einschätzung, nicht auf einem Kartensortieren                            |

![Team: vorher das Spielsystem zuoberst, nachher Spiel und Teamtraining](screenshots/ardor-xi-28/04-team.webp)

### V5 Rangliste: was andere sehen

|                                |                                                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Der eigene Status stand unter den Plätzen, die Sichtbarkeit war in einem Absatz versteckt                                    |
| **Quelle des Befunds**         | [UX] N3: «weiss nicht ganz was alles angezeigt wird»; [UX] N1 fühlt sich ohne Fortschritt «nicht so gut»                     |
| **Nutzerbedürfnis**            | Wissen, was die Liste zeigt und was privat bleibt                                                                            |
| **Gestaltungsentscheidung**    | Eigener Status zuoberst (K2). «Das sehen andere» und «Das zeigt die Liste nie» getrennt. Freiwillig und am Anfang aus bleibt |
| **Umsetzung im Code**          | [`rangliste`](../src/routes/team/rangliste/+page.svelte)                                                                     |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md)                                                          |
| **Verbleibende Einschränkung** | Die Liste kann bei einer schlechten Woche weiterhin belasten                                                                 |

![Rangliste: vorher Status unter den Plätzen, nachher zuoberst mit klarer Trennung der Sichtbarkeit](screenshots/ardor-xi-28/05-rangliste.webp)

### V6 Profil und Hilfe: Zahlen erklärt

|                                |                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | XP, Level, Saisonpunkte, Rang und OVR standen nebeneinander, die Erklärungen waren verteilt                         |
| **Quelle des Befunds**         | [UX] N3 («was für was ist»), T3 und T7, [KI] KI-Browserprüfung (nur Hinweis)                                        |
| **Nutzerbedürfnis**            | Die Zahlen auseinanderhalten                                                                                        |
| **Gestaltungsentscheidung**    | Eine gemeinsame Erklärung, offen in der Hilfe und eingeklappt im Profil. Die Regeln bleiben gleich                  |
| **Umsetzung im Code**          | [`ZahlenErklaert.svelte`](../src/lib/components/ZahlenErklaert.svelte), [`hilfe`](../src/routes/hilfe/+page.svelte) |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md)                                                 |
| **Verbleibende Einschränkung** | Fünf verschiedene Zahlen bleiben viel. Weniger Zahlen wären ein grösserer Eingriff                                  |

![Hilfe: nachher mit dem Abschnitt «Was bedeuten die Zahlen?»](screenshots/ardor-xi-28/07-hilfe.webp)

### V7 Trainer: eine Hauptaktion in der Planung

|                                |                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Zwei gefüllte Knöpfe konkurrierten in der Planung. In der Mannschaft lag bei jedem Spieler eine offene Tabelle      |
| **Quelle des Befunds**         | [EIGEN], [KI]. TR-N1 hat das nicht bemängelt                                                                        |
| **Nutzerbedürfnis**            | Schnell planen und die Mannschaft überblicken                                                                       |
| **Gestaltungsentscheidung**    | Nur «Neue Einheit erfassen» ist gefüllt, Teamwochen und Übungsvideos sind Zeilen. «Verlauf» öffnet sich pro Spieler |
| **Umsetzung im Code**          | [`trainer`](../src/routes/trainer/+page.svelte)                                                                     |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md)                                                 |
| **Verbleibende Einschränkung** | Für die Woche eines Spielers braucht es einen Tipp mehr                                                             |

![Planung: vorher zwei gefüllte Knöpfe, nachher einer](screenshots/ardor-xi-28/08-trainer-planung.webp)

![Mannschaft: vorher offene Tabellen, nachher Verlauf zum Aufklappen](screenshots/ardor-xi-28/09-trainer-mannschaft.webp)

### V8 Trainerformular: weniger auf einmal

|                                |                                                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Ausgangssituation**          | Freiwillige Felder standen zwischen den Pflichtfeldern. Der Name des Spielers fehlte                       |
| **Quelle des Befunds**         | [KI] KI-Browserprüfung (K4), [EIGEN]                                                                       |
| **Nutzerbedürfnis**            | Einheit schnell erfassen und wissen, für wen                                                               |
| **Gestaltungsentscheidung**    | Der Spieler steht zuoberst. Material und Hinweis öffnen sich auf Wunsch, bei Inhalt oder Fehler von selbst |
| **Umsetzung im Code**          | [`EinheitFormular.svelte`](../src/lib/components/EinheitFormular.svelte)                                   |
| **Technische Nachprüfung**     | Tests bestanden, siehe [Prüfbericht 28](testbericht-ardor-xi-28.md)                                        |
| **Verbleibende Einschränkung** | Das Material könnte öfter vergessen gehen                                                                  |

![Formular: nachher mit Spielername und eingeklappten freiwilligen Feldern](screenshots/ardor-xi-28/10-formular.webp)

Dazu gehören die vier Korrekturen K1 bis K4 aus der [KI-Browserprüfung](usability/ki-browserpruefung-preview59.md): Willkommen gekürzt, Status in der Rangliste zuoberst,
direkter Weg zum Aufgebot, Name im Trainerformular.

## Was wir daraus schliessen dürfen

- **Gleiche Rangliste, verschiedene Wirkung:** N2 und N3 motiviert sie, N1 fühlt sich ohne Fortschritt «nicht so gut». Die Änderung erklärt die Liste besser, hebt diesen
  Unterschied aber nicht auf. Darum bleibt die Teilnahme freiwillig.
- **Kleine Grundlage:** drei Spieler, ein Trainer, zwei SUS, keine Zeiten, ein telefonischer Test.
- **Nicht belegt:** dass die neue Fassung verständlicher ist. Dafür bräuchte es einen weiteren Test, am besten mit jemandem, der die App nicht kennt.

## Persönliche Gestaltungsentscheide im ganzen Projekt

Angaben von mir (29.12.2026), abgeglichen mit den dokumentierten Entscheiden. Daten der Bildaufträge sind nicht festgehalten.

| Thema          | Meine Idee oder mein Entscheid                                                  | Beitrag der KI                               | Umgesetzt                                     |
| -------------- | ------------------------------------------------------------------------------- | -------------------------------------------- | --------------------------------------------- |
| Identität      | Eigenständige Anime-Welt, angeregt durch Blue Lock und eigene Vorlieben         | Bilder mit ChatGPT, Code mit Claude Code     | [Entwicklungsprozess](entwicklungsprozess.md) |
| Startcharakter | Dunkle Haare, dynamische Ausstrahlung, blaue Aura                               | Bild mit ChatGPT                             | Startseite (V1)                               |
| Trikots        | Entwürfe mehrmals überarbeitet, überladene Varianten mit zu viel Gold abgelehnt | Varianten                                    | [Designentscheide 23](designentscheide-23.md) |
| Rang SSS       | Diamantweisses Design gewählt                                                   | Varianten                                    | [Designentscheide 23](designentscheide-23.md) |
| Navigation     | Vier Hauptbereiche behalten                                                     | Alternativen vorgeschlagen                   | Heute, Training, Team, Profil                 |
| Einstiegstest  | Verkürzt, weil Spielern die Fragen zu viel waren                                | Vorschlag und Umsetzung                      | [Entwicklungsprozess](entwicklungsprozess.md) |
| Rangliste      | Zuerst ausgeschlossen, nach dem Kano gebaut, freiwillig                         | Regeln vorgeschlagen, Umsetzung              | [Designentscheide 25](designentscheide-25.md) |
| Oberfläche     | Vereinfacht nach eigener Nutzung und Nachtest                                   | Konkrete Änderungen vorgeschlagen, Umsetzung | V1 bis V8                                     |
