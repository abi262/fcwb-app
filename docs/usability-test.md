# Usability-Evaluation – Testplan und Auswertung (SW14, 14.–20.12.2026)

> Vorbereitet am 04.12.2026. Die Tests mit den Spielern führe ich selbst durch; die Resultate trage ich danach
> unten ein und fasse sie in README Kap. 3.5 zusammen. Personen werden anonymisiert (P1–P5).

## 1. Ziele

Ich will prüfen, ob die Spieler der 2. Mannschaft die App **ohne Erklärung** verstehen:

1. Finden sie heraus, was heute bzw. als Nächstes für sie vorgesehen ist?
2. Können sie eine Einheit als erledigt markieren und einen Fehler selbst korrigieren?
3. Können sie eine Einheit bewusst auslassen, ohne sich rechtfertigen zu müssen, und verstehen sie, dass «ausgelassen» nicht als erledigt zählt?
4. Verstehen sie den Wochenstand («x von n erledigt») und den persönlichen Fokus?

5. _(Erweiterung 4.1.2)_ Kann ein Spieler die App beim ersten Öffnen ohne Hilfe für sich einrichten (Spieler wählen, Profil)? Findet sich jemand in der Trainer-Rolle bei den Trainingsplänen zurecht?
6. Wie gebrauchstauglich wirkt die App insgesamt? Gemessen mit dem SUS-Fragebogen (Abschnitt 6.1).

Geprüfte Annahmen aus README Kap. 2: Spieler finden die heutige Einheit ohne Erklärung und können den Status ohne Hilfe ändern und korrigieren; ein persönlicher Wochenstand motiviert ohne Punkte oder Ranglisten; die Spielerauswahl ohne Passwort reicht für den Prototyp; ein Plan nach Profil passt besser als allgemeine Übungen.

## 2. Rahmen

| Punkt             | Plan                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| Teilnehmende      | 3–5 Spieler der 2. Mannschaft (nicht dieselben wie in den Mockup-Kurztests von Übung 10, wenn möglich)           |
| Gerät             | Eigenes Smartphone der Testperson (Browser), alternativ mein Handy                                               |
| Ort / Dauer       | Nach dem Training oder per Videocall mit geteiltem Bildschirm, ca. 15 Min. pro Person                            |
| Methode           | Thinking aloud: Die Person sagt laut, was sie denkt. Ich helfe nur, wenn sie nicht weiterkommt, und notiere das. |
| Getestete Version | Tag `usability-v1` auf GitHub + Link (in README «Getestete Version» eintragen)                                   |
| Rollen            | Ich moderiere und protokolliere; falls möglich zweite Person als Protokollführer                                 |

## 3. Vorbereitung (vor **jeder** Testperson)

- [ ] Daten zurücksetzen: `npm run seed` (alle starten mit demselben Stand: 3 Einheiten, 1 erledigt, Level 2 mit 235 XP, Serie 2 Wochen; «Stürmer Test» ohne Profil, «Verteidiger Test» ohne Plan)
- [ ] Auswahl auf dem Testgerät löschen (Cookies der Seite löschen oder privates Fenster), damit S11 mit «Wer bist du?» beginnt. Für S1–S10 wählt die Person danach den ersten Spieler (bzw. ich wähle ihn vor).
- [ ] Prüfen, welcher Wochentag heute ist: Die gelbe Einheit heisst nur am geplanten Tag «Heute», sonst «Nächste · …» oder «Nachholen · …». Notieren, was die Person sieht.
- [ ] App-Link offen, Bildschirmaufnahme/Notizen bereit, Einverständnis zur Notiz von Zitaten eingeholt
- [ ] Niemand sonst nutzt die App während des Tests (ohne Login und Passwort kann jeder jeden Spieler wählen)

## 4. Einleitung (vorlesen)

> «Danke, dass du mitmachst. Getestet wird die App, nicht du – Fehler helfen mir. Stell dir vor, dein Trainer hat
> dir für die Winterpause diese App gegeben. Sag bitte laut, was du denkst und was du erwartest. Ich helfe erst,
> wenn du gar nicht weiterkommst.»

## 5. Szenarien (ohne Button-Namen)

| Nr.                                      | Szenario (vorlesen)                                                                                                                                                | Erwarteter Weg                                                                                | Erfolgskriterium                                                                           |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| S1                                       | «Du hast heute Abend zehn Minuten Zeit. Finde heraus, was für dich vorgesehen ist.»                                                                                | Gelbe Karte erkennen → antippen → Detail lesen                                                | Öffnet die hervorgehobene Einheit und kann Dauer/Ort/erster Schritt nennen                 |
| S2                                       | «Du hast die Übung gemacht. Halte das in der App fest.»                                                                                                            | Detail → «Als erledigt markieren»                                                             | Status ist «Erledigt», Wochenstand steigt                                                  |
| S3                                       | «Hoppla – du hast dich vertippt, das war gar nicht die richtige Übung. Korrigiere das.»                                                                            | Meldung → «Rückgängig» (oder Detail → «Wieder als offen markieren»)                           | Status wieder «Offen», Wochenstand wie vorher                                              |
| S4                                       | «Du hast heute keine Zeit für die Übung – was machst du?»                                                                                                          | Detail → «(Heute) auslassen»                                                                  | Status «Ausgelassen», ohne Hilfe                                                           |
| S5                                       | «Wie viel hast du diese Woche schon geschafft? Zählt die ausgelassene Übung dazu?»                                                                                 | Wochenstand lesen                                                                             | Nennt «x von 3» und sagt, dass «ausgelassen» nicht zählt                                   |
| S6                                       | «Du willst die ausgelassene Übung morgen doch noch machen. Sorge dafür, dass sie wieder ansteht.»                                                                  | Karte antippen → «Wieder als offen markieren»                                                 | Status wieder «Offen»                                                                      |
| S7 _(optional, Trainer-Sicht)_           | «Stell dir vor, du bist der Trainer und willst für Samstag eine kurze Koordinationsübung eintragen.»                                                               | Trainer-Bereich → Neue Einheit → Formular                                                     | Einheit gespeichert; Fehlermeldungen verstanden                                            |
| S8 _(Erweiterung)_                       | «Am Freitag warst du statt der geplanten Übung zwei Stunden an einem Turnier. Halte das fest.»                                                                     | Einheit Freitag → eigene Aktivität → Formular                                                 | Status «Ersetzt», Wochenstand steigt; erklärt, warum es nur 90 XP gibt                     |
| S9 _(Erweiterung)_                       | «Die Übung vom Montag war dir zu schwer. Sorg dafür, dass dein Trainer das erfährt.»                                                                               | Erledigte Einheit → Feedback (Bewertung, Kommentar) → senden                                  | Feedback gespeichert; im Trainer-Bereich sichtbar                                          |
| S10 _(Erweiterung)_                      | «Wie weit bist du insgesamt? Was passiert, wenn du dich nächste Woche verletzt?»                                                                                   | Level-Karte lesen → Mein Fortschritt → Pause-Woche                                            | Nennt Level und Serie; findet die Pause-Woche ohne Hilfe                                   |
| S11 _(Erweiterung 4.1.2)_                | «Du öffnest die App zum ersten Mal. Du spielst im Sturm, hast kein Gym-Abo und trainierst draussen. Richte die App für dich ein.»                                  | Wer bist du? → «Stürmer Test» → Profil ausfüllen → speichern                                  | Profil gespeichert ohne Hilfe; Fehlermeldungen (falls welche) verstanden                   |
| S12 _(Erweiterung 4.1.2, Trainer-Rolle)_ | «Du bist jetzt der Trainer. Gib dem Verteidiger einen passenden Plan. Er sagt dir, dass er die Übung am Montag nicht machen kann – ersetze sie durch eine andere.» | Trainer-Bereich → Verteidiger → Vorlage zuweisen → Woche anpassen → Übung suchen und ersetzen | Plan zugewiesen und Montag ersetzt ohne Hilfe; nennt, woran er sieht, dass es geklappt hat |

## 6. Protokoll pro Testperson (Vorlage, pro Person kopieren)

**Testperson:** P_ · Datum: ___ · Gerät/Browser: ___ · Angezeigter Tag der gelben Karte: «___»

| Nr. | Weg (was hat die Person getan?) | Erfolg ja/nein | Hilfe nötig ja/nein | Zeit (ca.) | Zitate / Beobachtungen |
| --- | ------------------------------- | -------------- | ------------------- | ---------- | ---------------------- |
| S1  |                                 |                |                     |            |                        |
| S2  |                                 |                |                     |            |                        |
| S3  |                                 |                |                     |            |                        |
| S4  |                                 |                |                     |            |                        |
| S5  |                                 |                |                     |            |                        |
| S6  |                                 |                |                     |            |                        |
| S7  |                                 |                |                     |            |                        |
| S8  |                                 |                |                     |            |                        |
| S9  |                                 |                |                     |            |                        |
| S10 |                                 |                |                     |            |                        |
| S11 |                                 |                |                     |            |                        |
| S12 |                                 |                |                     |            |                        |

**Nachbefragung (2–3 Min.)**

1. Was war einfach, was war unklar?
2. Würdest du die App in der Winterpause nutzen? Warum (nicht)?
3. Was bedeutet für dich «Ausgelassen»? Fühlst du dich dadurch unter Druck gesetzt?
4. Motivieren dich Level, Serie und Abzeichen? Setzt dich etwas davon unter Druck? (Erweiterung 4.1.1)
5. Einschätzung 1–5: «Ich wusste jederzeit, was ich als Nächstes tun muss.» → ___
6. Einschätzung 1–5: «Das Level-System motiviert mich, dranzubleiben.» → ___
7. Passen die Übungen in deinem Plan zu deiner Position und dazu, wo du trainierst? (Erweiterung 4.1.2)
8. Wirkt die App wie eine Fussball-App? Sind die Symbole bei den Einheiten (✓, ▶, ○, ↻) klar? (Gestaltung 4.1.3; bei S1 zusätzlich notieren, ob die Person scrollen musste, um die nächste Einheit zu finden)

### 6.1 SUS-Fragebogen (nach allen Szenarien, auf Papier oder Formular, ca. 2 Min.)

System Usability Scale (SUS) nach Brooke (1996), 10 Standard-Aussagen. Deutsche Fassung von Ruegenhagen und Rummel (SAP, 2013),
entstanden aus einem Crowdsourcing-Projekt von W. Reinhardt (Uni Paderborn), von SAP gemeinfrei zur Verfügung gestellt:
[«System Usability Scale – jetzt auch auf Deutsch»](https://community.sap.com/t5/additional-blog-posts-by-sap/system-usability-scale-jetzt-auch-auf-deutsch/ba-p/13487686).
Vor dem Test den Wortlaut mit der Word-Datei aus diesem Beitrag abgleichen. «System» darf durch «App» ersetzt werden.

Antwort je Aussage: 1 = stimme überhaupt nicht zu … 5 = stimme voll zu.

| Nr. | Aussage                                                                                                        | 1–5 |
| --- | -------------------------------------------------------------------------------------------------------------- | --- |
| 1   | Ich denke, dass ich das System gerne häufig benutzen würde.                                                    |     |
| 2   | Ich fand das System unnötig komplex.                                                                           |     |
| 3   | Ich fand das System einfach zu benutzen.                                                                       |     |
| 4   | Ich glaube, ich würde die Hilfe einer technisch versierten Person benötigen, um das System benutzen zu können. |     |
| 5   | Ich fand, die verschiedenen Funktionen in diesem System waren gut integriert.                                  |     |
| 6   | Ich denke, das System enthielt zu viele Inkonsistenzen.                                                        |     |
| 7   | Ich kann mir vorstellen, dass die meisten Menschen den Umgang mit diesem System sehr schnell lernen.           |     |
| 8   | Ich fand das System sehr umständlich zu nutzen.                                                                |     |
| 9   | Ich fühlte mich bei der Benutzung des Systems sehr sicher.                                                     |     |
| 10  | Ich musste eine Menge lernen, bevor ich anfangen konnte, das System zu verwenden.                              |     |

**Auswertung pro Person:**

- ungerade Aussagen (1, 3, 5, 7, 9): Antwort − 1;
- gerade Aussagen (2, 4, 6, 8, 10): 5 − Antwort;
- Summe der 10 Werte × 2.5 = SUS-Wert von 0 bis 100.

Beispiel: alle Antworten 3 → Summe 20 × 2.5 = 50. Als grobe Orientierung gilt ein Wert um 68 als
durchschnittlich (Sauro 2011). Bei 3–5 Personen nur als Tendenz lesen, nicht als gesicherte Zahl.

## 7. Auswertungsvorlage

### 7.1 Übersicht Erfolg

| Szenario | P1  | P2  | P3  | P4  | P5  | Erfolg ohne Hilfe |
| -------- | --- | --- | --- | --- | --- | ----------------- |
| S1       |     |     |     |     |     | _ / _             |
| S2       |     |     |     |     |     | _ / _             |
| S3       |     |     |     |     |     | _ / _             |
| S4       |     |     |     |     |     | _ / _             |
| S5       |     |     |     |     |     | _ / _             |
| S6       |     |     |     |     |     | _ / _             |
| S7       |     |     |     |     |     | _ / _             |
| S8       |     |     |     |     |     | _ / _             |
| S9       |     |     |     |     |     | _ / _             |
| S10      |     |     |     |     |     | _ / _             |
| S11      |     |     |     |     |     | _ / _             |
| S12      |     |     |     |     |     | _ / _             |
| **SUS**  |     |     |     |     |     | Ø _               |

Legende: ✓ = Erfolg ohne Hilfe · (✓) = Erfolg mit Hilfe · ✗ = nicht gelöst

### 7.2 Befunde

| Nr. | Befund (Beobachtung) | Betroffene (P…) | Schwere (1 = kosmetisch, 2 = stört, 3 = verhindert Aufgabe) | Belegt durch (Zitat / Szenario) | Verbesserung | GitHub-Issue |
| --- | -------------------- | --------------- | ----------------------------------------------------------- | ------------------------------- | ------------ | ------------ |
| B1  |                      |                 |                                                             |                                 |              | #            |
| B2  |                      |                 |                                                             |                                 |              | #            |

### 7.3 Zusammenfassung (für README 3.5)

- **Kennzahlen:** _ von _ Szenarien im Schnitt ohne Hilfe gelöst; Einschätzung «wusste, was zu tun ist»: Ø _ / 5; SUS: Ø _ (Spannweite _–_)
- **Was funktioniert:** …
- **Wichtigste Probleme:** …
- **Abgeleitete Verbesserungen (priorisiert):** …

## 8. Bereits bekannte Punkte (aus meinem Selbsttest vom 30.11., gezielt beobachten)

- Wirkt der Pfeil auf den Karten wie Teil des Status?
- Fehlt das Datum der Woche (z. B. 14.–20.12.)?
- Verwirrt es, dass der persönliche Fokus denselben Titel hat wie eine Einheit?
- «Hallo Abilasan» vs. «Beispielspieler» im Trainer-Bereich: fällt das auf?
