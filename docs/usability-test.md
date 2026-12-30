# Usability-Evaluation – Testplan und Auswertung (SW14, 14.–20.12.2026)

> Vorbereitet am 04.12.2026, ergänzt am 08.12.2026 (Rollen, Kurzversion, Auswertung, Kano). Die Tests mit den
> Spielern führe ich selbst durch; die Resultate trage ich danach unten ein und fasse sie in README Kap. 3.5 zusammen.
> Personen werden anonymisiert (**T1–T5**), Namen kommen nicht ins Repository.
>
> Begleitende Unterlagen (zum Ausdrucken): [Moderationsleitfaden](usability/moderationsleitfaden.md) ·
> [Einverständniserklärung](usability/einverstaendnis.md) · [Checkliste Testtag](usability/checkliste-testtag.md)
>
> **Zwei Runden:** Runde 1 (Peer-Test mit zwei Mitstudierenden, 16.12.2026, Version `usability-v1`) ist durchgeführt und in
> [Abschnitt 9](#9-runde-1--peer-test-16122026) ausgewertet. Danach habe ich die drei Befunde korrigiert (README 4.1.4).
> Die Abschnitte 1–7 beschreiben **Runde 2** (17.–20.12.2026, Version `usability-v2`) mit Spielern der 2. Mannschaft und dem
> Trainer; Resultate: [Abschnitt 10](#10-runde-2--wirken-die-korrekturen) und [Abschnitt 12](#12-folgetest-ardor-xi-dezember-2026). Was Runde 2 besonders prüft, steht in [Abschnitt 10](#10-runde-2--wirken-die-korrekturen).
>
> Zum Ausdrucken für Runde 2: ein PDF pro Person, [Spieler (5 Seiten)](usability/aufgabenblatt-runde2.pdf) und [Trainer (4 Seiten)](usability/aufgabenblatt-runde2-trainer.pdf).

## 1. Ziele

Ich will prüfen, ob die Spieler der 2. Mannschaft die App **ohne Erklärung** verstehen:

1. Finden sie heraus, was heute bzw. als Nächstes für sie vorgesehen ist?
2. Können sie eine Einheit als erledigt markieren und einen Fehler selbst korrigieren?
3. Können sie eine Einheit bewusst auslassen, ohne sich rechtfertigen zu müssen, und verstehen sie, dass «ausgelassen» nicht als erledigt zählt?
4. Verstehen sie den Wochenstand («x von n erledigt») und den persönlichen Fokus?

5. _(Erweiterung 4.1.2)_ Kann ein Spieler die App beim ersten Öffnen ohne Hilfe für sich einrichten (Spieler wählen, Profil)? Findet sich jemand in der Trainer-Rolle bei den Trainingsplänen zurecht?
6. Wie gebrauchstauglich wirkt die App insgesamt? Gemessen mit dem SUS-Fragebogen (Abschnitt 6.1).

Geprüfte Annahmen aus README Kap. 2: Spieler finden die heutige Einheit ohne Erklärung und können den Status ohne Hilfe ändern und korrigieren; ein persönlicher Wochenstand motiviert ohne Punkte oder Ranglisten; die Spielerauswahl ohne Passwort reicht für den Prototyp; ein Plan nach Profil passt besser als allgemeine Übungen.

In Runde 2 nicht geprüft werden das Verständnis von «ausgelassen zählt nicht» und vom Wochenstand (S5, S6) sowie Feedback und Fortschritt (S9, S10); sie stehen nicht auf dem Aufgabenblatt.

## 2. Rahmen

| Punkt             | Plan                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| Teilnehmende      | 3–5 Spieler der 2. Mannschaft mit verschiedenen Positionen, dazu wenn möglich der Trainer (siehe Rollen unten)   |
| Gerät             | Eigenes Smartphone der Testperson (Browser), alternativ mein Handy                                               |
| Ort / Dauer       | Nach dem Training oder per Videocall mit geteiltem Bildschirm, **25–30 Min.** pro Person (inkl. SUS und Kano)    |
| Methode           | Thinking aloud: Die Person sagt laut, was sie denkt. Ich helfe nur, wenn sie nicht weiterkommt, und notiere das. |
| Getestete Version | Runde 2: Tag `usability-v2` (Runde 1: `usability-v1`), Links in README «Getestete Version»                       |
| Moderation        | Ich moderiere und protokolliere; falls möglich zweite Person als Protokollführer                                 |

**Rollen und Szenarien**

| Rolle                                                           | Szenarien                          | Fragebogen                           |
| --------------------------------------------------------------- | ---------------------------------- | ------------------------------------ |
| Spieler (2. Mannschaft, verschiedene Positionen, eigenes Handy) | S1, S2, S3, S4, S8, S11; Bonus S12 | Nachbefragung, SUS (6.1), Kano (6.2) |
| Trainer                                                         | S12, S7                            | Nachbefragung 1, 2, 8; SUS (6.1)     |

Die Spieler lösen **dieselben Aufgaben wie in Runde 1**, damit sich die Runden vergleichen lassen. S5, S6, S9 und S10 entfallen in
beiden Runden; nicht gespielte Szenarien zählen nicht als «nicht gelöst».

**Kurzversion** (wenn weniger als 25 Min. zur Verfügung stehen): ohne Bonus S12 und ohne Kano. In der Auswertung wird markiert,
wer die Kurzversion gemacht hat.

**Stichprobe (nach dem Test ausfüllen, ohne Namen)**

| Testperson | Rolle   | Position          | Gerät/Browser   | Schon am Mockup-Test (Übung 10) dabei? | Version (lang/kurz)                     |
| ---------- | ------- | ----------------- | --------------- | -------------------------------------- | --------------------------------------- |
| T1         |         |                   |                 | ja / nein                              |                                         |
| T2         | Spieler | Aussenverteidiger | nicht bestätigt | nicht erfasst                          | nicht erfasst (unmoderiert, siehe 10.4) |
| T3         |         |                   |                 | ja / nein                              |                                         |
| T4         |         |                   |                 | ja / nein                              |                                         |
| T5         |         |                   |                 | ja / nein                              |                                         |

## 3. Vorbereitung (vor **jeder** Testperson)

- [ ] Daten zurücksetzen: im Trainer-Bereich «Testdaten zurücksetzen …» (ab `usability-v2.1`) oder `npm run seed` (alle starten mit demselben Stand: 3 Einheiten, 1 erledigt, Level 2 mit 235 XP, Serie 2 Wochen; «Stürmer Test» ohne Profil, «Verteidiger Test» ohne Plan)
- [ ] Auswahl auf dem Testgerät löschen (Cookies der Seite löschen oder privates Fenster), und den ersten Spieler vorwählen. **Direkt vor S11 ein neues privates Fenster öffnen**, damit S11 wie ein echter erster Start mit «Wer bist du?» beginnt.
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
| S8 _(Erweiterung)_                       | «Am Freitag warst du statt der geplanten Übung zwei Stunden an einem Turnier. Halte das fest.»                                                                     | Einheit Freitag → «Andere Aktivität» → Formular                                               | Status «Ersetzt», Wochenstand steigt; erklärt, warum es nur 90 XP gibt                     |
| S9 _(Erweiterung)_                       | «Die Übung vom Montag war dir zu schwer. Sorg dafür, dass dein Trainer das erfährt.»                                                                               | Erledigte Einheit → Feedback (Bewertung, Kommentar) → senden                                  | Feedback gespeichert; im Trainer-Bereich sichtbar                                          |
| S10 _(Erweiterung)_                      | «Wie weit bist du insgesamt? Was passiert, wenn du dich nächste Woche verletzt?»                                                                                   | Level-Karte lesen → Mein Fortschritt → Pause-Woche                                            | Nennt Level und Serie; findet die Pause-Woche ohne Hilfe                                   |
| S11 _(Erweiterung 4.1.2)_                | «Du öffnest die App zum ersten Mal. Du spielst im Sturm, hast kein Gym-Abo und trainierst draussen. Richte die App für dich ein.»                                  | Wer bist du? → «Stürmer Test» → Profil ausfüllen → speichern                                  | Profil gespeichert ohne Hilfe; Fehlermeldungen (falls welche) verstanden                   |
| S12 _(Erweiterung 4.1.2, Trainer-Rolle)_ | «Du bist jetzt der Trainer. Gib dem Verteidiger einen passenden Plan. Er sagt dir, dass er die Übung am Montag nicht machen kann – ersetze sie durch eine andere.» | Trainer-Bereich → Verteidiger → Vorlage zuweisen → Woche anpassen → Übung suchen und ersetzen | Plan zugewiesen und Montag ersetzt ohne Hilfe; nennt, woran er sieht, dass es geklappt hat |

## 6. Protokoll pro Testperson (Vorlage, pro Person kopieren)

**Testperson:** T_ · Rolle: Spieler / Trainer · Datum: ___ · Gerät/Browser: ___ · Version: lang / kurz ·
Angezeigter Tag der gelben Karte: «___» · Einverständnis unterschrieben: ☐

| Nr. | Weg (was hat die Person getan?) | Erfolg ja / teilweise / nein | Hilfe nötig (was?) | Fehler / Umwege | Zeit (mm:ss) | Zitate / Beobachtungen |
| --- | ------------------------------- | ---------------------------- | ------------------ | --------------- | ------------ | ---------------------- |
| S1  |                                 |                              |                    |                 |              |                        |
| S2  |                                 |                              |                    |                 |              |                        |
| S3  |                                 |                              |                    |                 |              |                        |
| S4  |                                 |                              |                    |                 |              |                        |
| S5  |                                 |                              |                    |                 |              |                        |
| S6  |                                 |                              |                    |                 |              |                        |
| S7  |                                 |                              |                    |                 |              |                        |
| S8  |                                 |                              |                    |                 |              |                        |
| S9  |                                 |                              |                    |                 |              |                        |
| S10 |                                 |                              |                    |                 |              |                        |
| S11 |                                 |                              |                    |                 |              |                        |
| S12 |                                 |                              |                    |                 |              |                        |

Erfolg: **ja** = ohne Hilfe auf dem erwarteten oder einem gleichwertigen Weg · **teilweise** = gelöst, aber mit
Hilfe oder grossem Umweg · **nein** = abgebrochen oder falsches Ergebnis. Zeit ab Ende des Vorlesens bis zum
Erfolgskriterium (oder Abbruch). Nicht gespielte Szenarien mit «–» markieren.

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
durchschnittlich (Sauro 2011). Zusätzlich ordne ich den Mittelwert mit der Adjektiv-Skala von Bangor, Kortum und
Miller (2009) ein, Tabelle 3 (mittlerer SUS-Wert pro Adjektiv, n = 959).

Quelle: Bangor, A., Kortum, P. & Miller, J. (2009). Determining What Individual SUS Scores Mean: Adding an Adjective
Rating Scale. _Journal of Usability Studies_, 4(3), 114–123. <https://uxpajournal.org/?p=1440> (Stand 09.12.2026
leitet der Link auf die Startseite der Zeitschrift weiter, weil deren Archiv umgezogen wird).

| Adjektiv         | Mittlerer SUS-Wert |
| ---------------- | ------------------ |
| Worst Imaginable | 12.5               |
| Awful            | 20.3               |
| Poor             | 35.7               |
| OK               | 50.9               |
| Good             | 71.4               |
| Excellent        | 85.5               |
| Best Imaginable  | 90.9               |

Die Werte sind Mittelwerte, keine Grenzen. Ich nenne das Adjektiv, dessen Mittelwert dem eigenen SUS-Mittelwert am
nächsten liegt (z. B. 74 → nahe «Good»). Bei 3–5 Personen lese ich den SUS nur als Tendenz, nicht als gesicherte Zahl.

### 6.2 Kano-Fragebogen (nur Spieler, nach dem SUS, ca. 6 Min.)

Ziel: herausfinden, welche Funktion als Nächstes den grössten Nutzen bringt. **Die Erweiterung nach dem Test wähle
ich nach diesem Ergebnis** (zuerst Begeisterungs- oder Leistungsmerkmale mit vielen Nennungen; Basismerkmale, die
noch fehlen, gehen vor). Methode nach Kano (1984), Auswertung nach Berger et al. (1993).

Zu jeder Funktion zwei Fragen: **funktional** («Wie fändest du es, wenn die App … hat?») und **dysfunktional**
(«Wie fändest du es, wenn die App … _nicht_ hat?»). Die Funktion kurz in eigenen Worten erklären; bei Funktionen, die
es schon gibt, auf den eben gesehenen Bildschirm zeigen.

Antworten (für beide Fragen gleich): **1** Das würde mich freuen · **2** Das setze ich voraus · **3** Das ist mir
egal · **4** Das nehme ich in Kauf · **5** Das würde mich stören

| Nr. | Funktion                                                                                          | Gibt es schon? | funktional 1–5 | dysfunktional 1–5 |
| --- | ------------------------------------------------------------------------------------------------- | -------------- | -------------- | ----------------- |
| K1  | Level-System (XP, Level, Serie, Abzeichen)                                                        | ja (4.1.1)     |                |                   |
| K2  | Trainingspläne nach Position und Trainingsort                                                     | ja (4.1.2)     |                |                   |
| K3  | Feedback an den Trainer zu einer Übung                                                            | ja (4.1.1)     |                |                   |
| K4  | Ersatz-Aktivität eintragen (z. B. Turnier statt geplanter Übung)                                  | ja (4.1.1)     |                |                   |
| K5  | Taktik-Tipps pro Position (kurze Erklärungen, was die Position im Spiel macht)                    | nein           |                |                   |
| K6  | Wochenrückblick (am Ende der Woche: was erledigt, was ausgelassen, Tipp)                          | nein           |                |                   |
| K7  | Rangliste / Team-Wettbewerb (wer hat diese Woche am meisten trainiert?)                           | nein           |                |                   |
| K8  | Bonus-Training selbst auswählen («Entdecken»: zusätzliche Übungen suchen und in die Woche nehmen) | nein           |                |                   |
| K9  | Navigation mit Reitern unten (feste Leiste am unteren Bildschirmrand)                             | nein           |                |                   |

K7–K9 kamen am 16.12. nach Runde 1 dazu. Es sind Ideen, die noch nicht umgesetzt sind; die Person soll sie ohne Wertung beurteilen.
Die Rangliste widerspricht meinem bisherigen Entscheid «keine Ranglisten» ([user-stories.md](user-stories.md), W2). Deshalb ist hier
auch eine Rückweisung (R) ein wichtiges Ergebnis.

**Auswertungsmatrix** (Zeile = funktionale Antwort, Spalte = dysfunktionale Antwort):

| funktional ↓ / dysfunktional → | 1 freuen | 2 voraussetzen | 3 egal | 4 in Kauf | 5 stören |
| ------------------------------ | -------- | -------------- | ------ | --------- | -------- |
| 1 freuen                       | Q        | A              | A      | A         | O        |
| 2 voraussetzen                 | R        | I              | I      | I         | M        |
| 3 egal                         | R        | I              | I      | I         | M        |
| 4 in Kauf                      | R        | I              | I      | I         | M        |
| 5 stören                       | R        | R              | R      | R         | Q        |

A = Begeisterungsmerkmal (attractive) · O = Leistungsmerkmal (one-dimensional) · M = Basismerkmal (must-be) ·
I = indifferent · R = Rückweisung (reverse, die Person will es nicht) · Q = fragwürdig (widersprüchliche Antwort).
Pro Funktion zählt die Kategorie mit den meisten Nennungen; bei Gleichstand nenne ich beide.

## 7. Auswertungsvorlage

**Automatisch auswerten (statt von Hand rechnen):**

1. Die Protokolle in [usability/resultate.json](usability/resultate.json) übertragen (nur T1–T5, keine Namen):
   - pro Szenario `erfolg` (`ja` / `teilweise` / `nein` / `-` = nicht gespielt), `hilfe` (`true`/`false`) und `zeit` (`mm:ss`);
   - `sus` mit den 10 Antworten (1–5) in der Reihenfolge der Aussagen;
   - `kano` mit je einer funktionalen und einer dysfunktionalen Antwort (1–5), nur bei Spielern.
2. Im Projektordner `npm run auswertung` ausführen. Das Skript ([scripts/auswertung.js](../scripts/auswertung.js), nur Node, ohne
   Abhängigkeiten) gibt diese Werte als Markdown aus:
   - Erfolgsquote, Hilfe-Quote und Ø Zeit pro Szenario;
   - SUS pro Person, Mittelwert, Vergleich mit 68 und das nächstliegende Bangor-Adjektiv;
   - die Kano-Kategorie pro Funktion;
   - eine Zeile «Kennzahlen» für README 3.5.

   Ungültige Werte meldet es als «Hinweis» und lässt sie weg.

3. Die Tabellen unten durch die Ausgabe ersetzen. Die Spalte «Folgerung» (7.3), die Befunde (7.4) und die
   Zusammenfassung (7.5) fülle ich selbst aus.

Die Rechenregeln entsprechen Abschnitt 6.1/6.2 und 7.1 und sind mit Unit-Tests geprüft ([scripts/auswertung.test.js](../scripts/auswertung.test.js), mit erfundenen Beispieldaten).

### 7.1 Übersicht Erfolg

| Szenario  | T1  | T2  | T3  | T4  | T5  | Erfolgsquote (ja / gespielt) | Hilfe-Quote | Ø Zeit |
| --------- | --- | --- | --- | --- | --- | ---------------------------- | ----------- | ------ |
| S1        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S2        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S3        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S4        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S5        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S6        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S7        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S8        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S9        |     |     |     |     |     | _ / _                        | _ / _       |        |
| S10       |     |     |     |     |     | _ / _                        | _ / _       |        |
| S11       |     |     |     |     |     | _ / _                        | _ / _       |        |
| S12       |     |     |     |     |     | _ / _                        | _ / _       |        |
| **Total** |     |     |     |     |     | _ %                          | _ %         |        |

Legende: ✓ = ja (ohne Hilfe) · (✓) = teilweise (mit Hilfe oder grossem Umweg) · ✗ = nein · – = nicht gespielt.
Erfolgsquote = Anzahl ✓ geteilt durch die Anzahl Personen, die das Szenario gespielt haben. Hilfe-Quote = Anzahl
Personen, die Hilfe brauchten, geteilt durch dieselbe Zahl. Ø Zeit nur über die gelösten Durchgänge.

### 7.2 SUS pro Person

| Testperson | Rolle | Rohsumme (0–40) | SUS (× 2.5)        |
| ---------- | ----- | --------------- | ------------------ |
| T1         |       |                 |                    |
| T2         |       |                 |                    |
| T3         |       |                 |                    |
| T4         |       |                 |                    |
| T5         |       |                 |                    |
| **Ø**      |       |                 | _ (Spannweite _–_) |

Einordnung des Mittelwerts: Vergleich mit 68 (Sauro 2011): – · nächstliegendes Adjektiv nach Bangor et al. (2009,
Tabelle in 6.1): –. Diese Vorlage blieb leer, weil Runde 2 nicht fünf Personen erreichte. Vorhandene Werte: [Runde 2](#104-durchführung-runde-2) und Folgetest in Abschnitt 12

### 7.3 Kano-Ergebnis

Stand 24.12.2026: Vollständig auswertbar ist nur **T1** (Runde 2, Spieler), also **n = 1**. Von T2 liegen nur die
funktionalen Antworten vor, die Gegenfragen fehlen; ohne beide Antworten gibt es keine Kategorie ([Nachweis
T2](usability/auswertung-T2.md)). Die Zahlen zählen Personen je Kategorie, Einzelwerte
in [Abschnitt 10.4](#104-durchführung-runde-2). Mit einer Person ist das nur ein Hinweis, keine Mehrheit. Die Folgerung
bleibt offen, bis weitere Spieler den Fragebogen vollständig ausgefüllt haben. Das Ergebnis des Folgetests ARDOR XI mit fünf Spielern steht in [Abschnitt 12.4](#124-kano).

| Funktion             | A   | O   | M   | I   | R   | Q   | Kategorie (n = 1) | Folgerung     |
| -------------------- | --- | --- | --- | --- | --- | --- | ----------------- | ------------- |
| K1 Level-System      | 1   | 0   | 0   | 0   | 0   | 0   | A (Begeisterung)  | keine (n = 1) |
| K2 Pläne n. Position | 0   | 0   | 1   | 0   | 0   | 0   | M (Basis)         | keine (n = 1) |
| K3 Feedback          | 1   | 0   | 0   | 0   | 0   | 0   | A                 | keine (n = 1) |
| K4 Ersatz-Aktivität  | 0   | 0   | 1   | 0   | 0   | 0   | M                 | keine (n = 1) |
| K5 Taktik-Tipps      | 1   | 0   | 0   | 0   | 0   | 0   | A                 | keine (n = 1) |
| K6 Wochenrückblick   | 1   | 0   | 0   | 0   | 0   | 0   | A                 | keine (n = 1) |
| K7 Rangliste         | 1   | 0   | 0   | 0   | 0   | 0   | A                 | keine (n = 1) |
| K8 Bonus-Training    | 1   | 0   | 0   | 0   | 0   | 0   | A                 | keine (n = 1) |
| K9 Reiter unten      | 0   | 0   | 0   | 1   | 0   | 0   | I (indifferent)   | keine (n = 1) |

Gewählte Erweiterung nach dem Test: **Rangliste**, begründet mit dem Folgetest und nicht mit dieser Tabelle ([Abschnitt 12.4](#124-kano)).

### 7.4 Befunde

Schwere: **kritisch** = verhindert die Aufgabe oder führt zu falschem Status · **mittel** = Umweg, Unsicherheit
oder Hilfe nötig · **gering** = kosmetisch, stört kaum. Jeder Befund mit Schwere kritisch oder mittel bekommt ein
GitHub-Issue.

| Nr. | Befund (Beobachtung) | Betroffene (T…) | Schwere (kritisch / mittel / gering) | Belegt durch (Zitat / Szenario) | Verbesserung | GitHub-Issue |
| --- | -------------------- | --------------- | ------------------------------------ | ------------------------------- | ------------ | ------------ |
| B1  |                      |                 |                                      |                                 |              | #            |
| B2  |                      |                 |                                      |                                 |              | #            |

### 7.5 Zusammenfassung (für README 3.5)

- **Kennzahlen:** Erfolgsquote gesamt _ %; Hilfe-Quote _ %; Einschätzung «wusste, was zu tun ist»: Ø _ / 5;
  SUS: Ø _ (Spannweite _–_)
- **Was funktioniert:** …
- **Wichtigste Probleme:** …
- **Abgeleitete Verbesserungen (priorisiert):** …
- **Kano:** …

## 8. Bereits bekannte Punkte (aus meinem Selbsttest vom 30.11., gezielt beobachten)

- Wirkt der Pfeil auf den Karten wie Teil des Status?
- Fehlt das Datum der Woche (z. B. 14.–20.12.)?
- Verwirrt es, dass der persönliche Fokus denselben Titel hat wie eine Einheit?
- «Hallo Abilasan» vs. «Beispielspieler» im Trainer-Bereich: fällt das auf?

## 9. Runde 1 – Peer-Test 16.12.2026

Peer-Test in der Vorlesung SW14 (Übung «Usability Evaluation», gegenseitiges Testen). Getestete Version: Tag
[`usability-v1`](https://github.com/abi262/fcwb-app/releases/tag/usability-v1).

### 9.1 Stichprobe und Ablauf

| Testperson | Profil                                                  | Gerät         | Dauer gesamt         | Zeit pro Aufgabe                                                               |
| ---------- | ------------------------------------------------------- | ------------- | -------------------- | ------------------------------------------------------------------------------ |
| P1         | Mitstudierende Person, kannte den Prototyp vorher nicht | nicht notiert | ca. 12 Min. (Angabe) | nicht gemessen; mündlich ca. 2 Min. pro Aufgabe (**Schätzung**, kein Messwert) |
| P2         | Mitstudierende Person, kannte den Prototyp vorher nicht | nicht notiert | ca. 12 Min. (Angabe) | auf dem Protokoll notiert, auf 0.5 Min. gerundet                               |

- **Ablauf:** moderiert, vor Ort, ich war Testleiter. Aufgaben schriftlich auf einem Blatt, lautes Denken. Das Protokoll
  und das Feedback Grid haben die Testpersonen selbst ausgefüllt.
- **Einschränkungen:**
  - Mitstudierende sind **nicht die Zielgruppe** (Spieler der 2. Mannschaft, Trainer). Zwei Personen ergeben nur Hinweise, keine
    belastbaren Quoten.
  - «Geschafft» und «Hilfe» sind Selbstangaben der Testpersonen, nicht Beobachtungen des Testleiters. Worin die Hilfe bestand, ist
    nicht notiert.
  - Kein SUS und kein Kano-Fragebogen in Runde 1. S5, S6, S7, S9 und S10 wurden nicht gestellt.
  - S11 («App zum ersten Mal öffnen») kam nach fünf Aufgaben mit einem anderen Spieler, war also kein echter Erststart.

**Aufgaben (Wortlaut des Aufgabenblatts):** Ausgangslage: «Du spielst in der 2. Mannschaft des Fussballclubs FCWB und heisst in der
App «Abilasan». Damit du fit in die Rückrunde startest, gibt dir dein Trainer jede Woche drei kurze Übungen für zuhause oder
draussen. Die App zeigt dir, was ansteht, und du hältst fest, was du gemacht hast.»

| Aufgabe | Szenario | Wortlaut                                                                                                                                                                                            |
| ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | S1       | «Du hast heute Abend zehn Minuten Zeit. Finde heraus, was für dich vorgesehen ist.»                                                                                                                 |
| 2       | S2       | «Du hast die Übung gemacht. Halte das in der App fest.»                                                                                                                                             |
| 3       | S3       | «Hoppla – du hast dich vertippt, das war gar nicht die richtige Übung. Korrigiere das.»                                                                                                             |
| 4       | S4       | «Bei der nächsten Übung merkst du: Heute hast du keine Zeit dafür. Was machst du?»                                                                                                                  |
| 5       | S8       | «Am Freitag warst du statt der geplanten Übung zwei Stunden an einem Turnier. Halte das fest.»                                                                                                      |
| 6       | S11      | «Jetzt bist du ein anderer Spieler: Du spielst im Sturm, hast kein Gym-Abo und trainierst draussen. Du öffnest die App zum ersten Mal. Richte sie für dich ein.»                                    |
| + Bonus | S12      | «Falls noch Zeit bleibt: Du bist jetzt der Trainer. Gib dem Verteidiger einen passenden Trainingsplan. Er sagt dir, dass er die Übung am Montag nicht machen kann – ersetze sie durch eine andere.» |

### 9.2 Protokolle

Rohdaten: [Protokoll P1](usability/rohdaten/peer-P1-protokoll.png) · [Protokoll P2](usability/rohdaten/peer-P2-protokoll.png)
(ein Name ist unkenntlich gemacht). Die Zitate sind hier sprachlich leicht geglättet, der Originalwortlaut steht in den Bildern.

**Herkunft der Bilder:** Erhebung und Aufnahme stammen von mir (meine Angabe, 30.12.2026). Die Bilder zeigen das digital ausgefüllte Formular. Danach liefen beide Dateien
über Claude: In ihren Metadaten steht, dass Claude sie ausgegeben hat und dabei erstellt oder verändert haben kann. Einzelne Bearbeitungsschritte nennen sie nicht.

- **Sichtbar:** Bei P2 ist ein Name weichgezeichnet. Bei P1 fehlt der Kopf des Formulars.
- **Nicht belegt:** wer den Namen unkenntlich gemacht hat, womit das geschah und ob P1 dabei zugeschnitten wurde. Als Claude Code die Dateien am 16.12.2026 ins Repository aufnahm, sahen sie schon so aus.
- **Grenze:** Unbearbeitete Fassungen liessen sich in den Projektordnern nicht finden (gesucht am 30.12.2026).

**P1** (Zeiten nicht notiert)

| Szenario | Geschafft | Hilfe  | Zitat / Beobachtung                                                       |
| -------- | --------- | ------ | ------------------------------------------------------------------------- |
| S1       | ja        | nein   | «war schön übersichtlich»                                                 |
| S2       | ja        | nein   | «sehr bedienungsfreundlich, ich wusste direkt, was zu tun ist»            |
| S3       | ja        | nein   | «das gleiche wie bei S2»                                                  |
| S4       | ja        | nein   | «war auch schnell zu sehen mit Auslassen»                                 |
| S8       | ja        | nein   | «übersichtlich, hatte keine Probleme»                                     |
| S11      | ja        | **ja** | «wusste am Anfang nicht, wo was ist, aber nachher war es klar»            |
| S12      | ja        | **ja** | «war auch gut, musste zuerst schauen, wie ich auf die Trainersicht komme» |

**P2**

| Szenario | Geschafft | Hilfe | Zeit     | Zitat / Beobachtung                                                                   |
| -------- | --------- | ----- | -------- | ------------------------------------------------------------------------------------- |
| S1       | ja        | nein  | 1 Min.   | «geht sehr schnell, da es direkt auf der ersten Seite ist»                            |
| S2       | ja        | nein  | 1 Min.   | «sehr einfach und wenige Klicks, super»                                               |
| S3       | ja        | nein  | 1 Min.   | –                                                                                     |
| S4       | ja        | nein  | 1 Min.   | –                                                                                     |
| S8       | ja        | nein  | 1.5 Min. | «ging etwas länger, ich würde «Stattdessen etwas anderes gemacht» kürzer formulieren» |
| S11      | ja        | nein  | 1 Min.   | –                                                                                     |
| S12      | ja        | nein  | 1 Min.   | –                                                                                     |

### 9.3 Übersicht Erfolg, Hilfe, Zeit

Daten: [usability/resultate-runde1.json](usability/resultate-runde1.json), getrennt von Runde 2 ausgewertet mit `npm run auswertung`.

| Szenario  | P1        | P2  | Gelöst          | Ohne Hilfe gelöst | Hilfe nötig   | Zeit P2 (einzige notierte) |
| --------- | --------- | --- | --------------- | ----------------- | ------------- | -------------------------- |
| S1        | ✓         | ✓   | 2 / 2           | 2 / 2             | 0 / 2         | 1:00                       |
| S2        | ✓         | ✓   | 2 / 2           | 2 / 2             | 0 / 2         | 1:00                       |
| S3        | ✓         | ✓   | 2 / 2           | 2 / 2             | 0 / 2         | 1:00                       |
| S4        | ✓         | ✓   | 2 / 2           | 2 / 2             | 0 / 2         | 1:00                       |
| S8        | ✓         | ✓   | 2 / 2           | 2 / 2             | 0 / 2         | 1:30                       |
| S11       | ✓ (Hilfe) | ✓   | 2 / 2           | 1 / 2             | 1 / 2         | 1:00                       |
| S12       | ✓ (Hilfe) | ✓   | 2 / 2           | 1 / 2             | 1 / 2         | 1:00                       |
| **Total** |           |     | 14 / 14 (100 %) | 12 / 14 (86 %)    | 2 / 14 (14 %) | 7:30                       |

**Lesehilfe:** P1 hat S11 und S12 als «ja» mit Hilfe eingetragen. Nach der Definition in Abschnitt 6 («ja» = ohne Hilfe) wären das zwei
«teilweise». Für den Vergleich mit Runde 2 gilt deshalb die Spalte «Ohne Hilfe gelöst» (86 %). Ein Zeitdurchschnitt über beide Personen
ist nicht möglich, weil nur P2 Zeiten notiert hat.

### 9.4 Feedback Grid

| Feld                      | P1                                                                                                                               | P2                                                                                                               |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Was hat gut funktioniert? | Level-up-System mit XP «cool»; «schön und übersichtlich»                                                                         | «sehr übersichtlich gehalten, klar formuliert und für junge Athleten sehr nützlich»                              |
| Was hat gestört?          | «eigentlich nichts, alles war einwandfrei»                                                                                       | nichts eingetragen                                                                                               |
| Neue Ideen, Anforderungen | Trainingstage im Trainer-Bereich ändern können, damit es einfacher zu bedienen ist; Tage nicht fix auf Montag, Mittwoch, Freitag | sich selbst als Spieler anlegen können (eigener Name statt Beispielspieler), «falls ich es nicht übersehen habe» |
| Was war unklar?           | «das Einzige war, dass ich die Trainersicht nicht direkt fand»                                                                   | nur den Satz «Stattdessen etwas anderes gemacht» umbenennen, z. B. «Ausfallgrund»                                |
| Gesamteindruck            | nicht ausgefüllt                                                                                                                 | nicht ausgefüllt                                                                                                 |

### 9.5 Befunde Runde 1

Schweregrad nach der Skala aus der SW14-Übung
([Nielsen Norman Group](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/)): 0 = kein Problem ·
1 = kosmetisch · 2 = klein, tiefe Priorität · 3 = gross, hohe Priorität · 4 = Katastrophe. Auf der Skala in 7.4 entsprechen 2 und 3
ungefähr «mittel». Die Schweregrade hat der KI-Agent vorgeschlagen, ich habe sie am 16.12.2026 bestätigt.

| Nr.  | Befund                                                      | Betroffene | Schwere (0–4) | Belegt durch                                                                                | Mögliche Verbesserung (Vorschlag vom 16.12.; umgesetzt ist, was in README 4.1.4 steht)                                                                                                                     | Issue                                               |
| ---- | ----------------------------------------------------------- | ---------- | ------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| R1-1 | Der Trainer-Bereich ist schwer zu finden                    | P1         | 3             | S12: Hilfe nötig; Feedback Grid «Unklar». P2 ohne Hilfe, 1 Min.                             | Einstieg sichtbarer machen, z. B. Tab-Leiste unten («Mein Plan», «Fortschritt», «Trainer»). Heute ist es ein kleiner Link ganz unten auf der Wochenübersicht und auf «Wer bist du?».                       | [#26](https://github.com/abi262/fcwb-app/issues/26) |
| R1-2 | Orientierung fehlt beim ersten Einrichten                   | P1         | 2             | S11: Hilfe nötig, «wusste am Anfang nicht, wo was ist». P2 ohne Hilfe, 1 Min.               | Zuerst in Runde 2 klären, **wo** es stockt. Möglich ist, dass «Spieler wechseln» ganz unten nicht gefunden wurde; dann ist die Ursache dieselbe wie bei R1-1 (Vermutung).                                  | [#27](https://github.com/abi262/fcwb-app/issues/27) |
| R1-3 | «Stattdessen etwas anderes gemacht» ist zu lang bzw. unklar | P2         | 2             | S8: längste Zeit von P2 (1.5 Min.); Feedback Grid «Unklar». P1 ohne Probleme                | Kürzer, z. B. «Andere Aktivität eintragen». «Ausfallgrund» (Vorschlag P2) passt nur teilweise: Die Aktivität ersetzt die Einheit und gibt XP, und beim Auslassen fragt die App bewusst nicht nach Gründen. | [#28](https://github.com/abi262/fcwb-app/issues/28) |
| R1-4 | Idee: Trainingstage im Trainer-Bereich frei wählen          | P1         | – (Idee)      | Feedback Grid «Ideen»                                                                       | Beim Zuweisen eines Plans die Tage wählen; die Planvorlagen arbeiten heute fix mit Mo/Mi/Fr. Bei einzeln erfassten Einheiten ist der Wochentag schon wählbar.                                              | –                                                   |
| R1-5 | Idee: eigenen Spieler anlegen                               | P2         | – (Idee)      | Feedback Grid «Ideen»; passt zum Punkt «Hallo Abilasan» aus meinem Selbsttest (Abschnitt 8) | Spieler im Trainer-Bereich oder auf «Wer bist du?» erfassen. Heute gibt es nur die vier Beispielspieler.                                                                                                   | –                                                   |

**Positiv:** beide nennen die App übersichtlich; «wenige Klicks» bei S2 (P2); Level und XP gefallen (P1). Die Hauptabläufe A und B (S1–S4)
lösten beide ohne Hilfe.

### 9.6 Vorschlag: in Runde 2 gezielt beobachten

Übernommen und an die korrigierte Version angepasst in [Abschnitt 10](#10-runde-2--wirken-die-korrekturen).

1. **S12 / S7 (Trainer):** auf der Wochenübersicht starten und nicht sagen, wo der Trainer-Bereich ist. Notieren, wohin die Person zuerst
   tippt, ob sie bis ganz nach unten scrollt und wie lange sie bis zum Trainer-Bereich braucht.
2. **S11 (Einrichten):** als echten Erststart durchführen (privates Fenster, beginnt bei «Wer bist du?») und **vor** S1 stellen. Notieren, an
   welcher Stelle die Person stockt und ob «0 von 0 Einheiten erledigt» verwirrt (Befund G3 im [Gesamt-Check](gesamtcheck-2026-12.md)).
3. **S8 (Turnier):** notieren, ob die Person den Link «Stattdessen etwas anderes gemacht?» zuerst übersieht oder anders versteht. Nachfragen:
   «Was erwartest du hinter diesem Link?»
4. **Nachbefragung Trainer:** Würden andere Tage als Mo/Mi/Fr gebraucht? **Spieler:** Stört es, dass man sich nicht selbst anlegen kann?
5. **Protokoll:** selbst führen, Zeit stoppen, Gerät und Art der Hilfe notieren (fehlte in Runde 1).

## 10. Runde 2 – wirken die Korrekturen?

Zwischen den Runden habe ich nur die Befunde aus Runde 1 und zwei kleine Punkte aus dem Gesamt-Check korrigiert (README 4.1.4). Runde 2
zeigt, ob die Korrekturen bei der Zielgruppe helfen. 17.–20.12.2026, Version `usability-v2`.

### 10.1 Was sich geändert hat

| Befund | Runde 1 (`usability-v1`)                                    | Runde 2 (`usability-v2`)                                                                                |
| ------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| R1-1   | Link «Zum Trainer-Bereich» ganz unten auf der Seite         | «Trainer-Bereich» im Kopf der Wochenübersicht und von «Wer bist du?», ohne Scrollen sichtbar            |
| R1-2   | Einleitung ohne Hinweis, was folgt; vier Fragen ohne Nummer | Beide Seiten sagen, was als Nächstes kommt; «Frage 1 von 4» bis «Frage 4 von 4»; Seite passt aufs Handy |
| R1-3   | «Stattdessen etwas anderes gemacht?»                        | «Andere Aktivität», überall gleich                                                                      |
| G1     | Nach Auswahl und Profil blieb `?/…` in der Adresse          | Adresse ist sauber                                                                                      |
| G3     | Spieler ohne Plan sahen «0 von 0 Einheiten erledigt»        | «Diese Woche ist noch nichts geplant.»                                                                  |

### 10.2 Gezielt beobachten

**S11 – App einrichten** (neues privates Fenster, Start bei «Wer bist du?»)

1. Liest die Person den Einleitungssatz? Weiss sie, welchen Spieler sie wählen soll?
2. Stockt sie, und wenn ja, **wo** genau (Auswahl, eine der vier Fragen, Speichern)?
3. Versteht sie danach die leere Woche («noch nichts geplant»)? Was erwartet sie als Nächstes?

**S12 – Trainer-Bereich finden** (auf der Wochenübersicht starten, nicht sagen, wo er ist)

1. Wohin tippt die Person zuerst? Scrollt sie nach unten?
2. Zeit vom Vorlesen bis zum Öffnen des Trainer-Bereichs separat notieren.
3. Stört der Trainer-Link die Spieler bei S1–S4 (versehentlich angetippt, Nachfrage)?

**S8 – Turnier statt Übung:** Findet die Person «Andere Aktivität»? Was erwartet sie dahinter (nachfragen)? Der kürzere Text könnte auch
weniger klar sein als der alte.

**S8 – Tag anpassen:** In Runde 1 (Mittwoch) lautete die Aufgabe «Am Freitag …». Donnerstag und Freitag hebt die App die Freitags-Einheit
hervor; wer sie in S4 auslässt, findet dort «Andere Aktivität» nicht mehr. Deshalb kreuzt die Testleitung vor S8 den Tag an, dessen Einheit
noch offen ist: Do/Fr meist «Mittwoch», Sa/So meist «Freitag». Der Rest des Wortlauts bleibt gleich; der Tag steht im Protokoll.

**Nachbefragung zusätzlich:** Trainer: Braucht es andere Trainingstage als Mo/Mi/Fr? Spieler: Stört es, dass man sich nicht selbst als
Spieler anlegen kann?

### 10.3 Vergleich der Runden (nach dem Test ausfüllen)

| Szenario            | Runde 1: ohne Hilfe gelöst | Runde 2: ohne Hilfe gelöst | Wirkt die Korrektur?                                                                                                       |
| ------------------- | -------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| S8 Andere Aktivität | 2 / 2                      | 1 / 1 (T1)                 | Hinweis ja: T1 erwartete hinter dem Link das richtige Formular. E1 hält den Link aber weiterhin für schwer zu finden (#11) |
| S11 Einrichten      | 1 / 2                      | 0 / 1 (T1 teilweise)       | Nicht beurteilbar: «Stürmer Test» war bei T1 schon eingerichtet (Daten nicht zurückgesetzt)                                |
| S12 Trainer-Bereich | 1 / 2                      | 1 / 1 (T1)                 | Hinweis ja: T1 tippte zuerst auf «Trainer-Bereich» im Kopf                                                                 |

**Grenzen des Vergleichs:** Andere Personen (Mitstudierende statt Zielgruppe), sehr kleine Gruppen, und S11 beginnt in Runde 2 anders als in
Runde 1 (echter erster Start). Eine Verbesserung ist deshalb ein Hinweis, kein Beweis. Stand 19.12.2026: T1 und T2 in Runde 2, mit den
Einschränkungen aus 10.4. T2 fehlt in dieser Tabelle: Er testete unmoderiert, Erfolg und Hilfe sind nicht erfasst. Seine schriftliche
Rückmeldung zu S8 (Eintrag nicht gefunden) spricht aber gegen ein «wirkt» bei S8.

### 10.4 Durchführung Runde 2

Ablauf pro Person zum Abhaken, mit den Stolpersteinen aus dem Prüflauf: [testablauf-runde2.md](testablauf-runde2.md).

**Stand:** 19.12.2026, T1 (moderiert) und T2 (unmoderiert) getestet. Weitere Personen kamen in Runde 2 nicht dazu. Fünf andere testeten im
[Folgetest](#12-folgetest-ardor-xi-dezember-2026).

**Stichprobe und Ablauf T1**

| Code | Hintergrund                                                                                               | Gerät                | Datum, Ort             | Version        |
| ---- | --------------------------------------------------------------------------------------------------------- | -------------------- | ---------------------- | -------------- |
| T1   | Informatiker (BSc, arbeitet in einer Softwarefirma), spielt Flügel/Sturm, **nicht** aus der 2. Mannschaft | Chrome auf dem Handy | 17.12.2026, St. Gallen | `usability-v2` |

- Moderiert, ich war Testleiter. Spieleraufgaben S1–S4, S8, S11 und als Bonus S12 (Trainer). Danach SUS und Kano.
- **Einverständnis:** unterschrieben; zusätzlich schriftlich bestätigt (18.12.2026): einverstanden mit Test, anonymisierter Verwendung
  und wörtlichen Zitaten ohne Namen. Keine Bildschirmaufnahme (abgelehnt, es wurde auch keine gemacht). Das unterschriebene Blatt
  liegt nicht im Repository.
- **Einschränkungen:**
  - **Die Testdaten waren nicht zurückgesetzt** (vor dem Test fehlte `npm run seed`). Alle Einheiten von «Abilasan» waren schon
    erledigt, und «Stürmer Test» war schon eingerichtet. S1, S2 und S11 liessen sich deshalb nicht wie geplant testen; S11 war kein
    echter erster Start. Folge: Reset-Button im Trainer-Bereich ab `usability-v2.1` ([#32](https://github.com/abi262/fcwb-app/issues/32)).
  - T1 gehört nicht zur Zielgruppe (spielt nicht in der 2. Mannschaft) und ist Informatiker, kennt also typische App-Muster.
  - T1 hat am selben Tag das Experten-Review E1 geschrieben (Abschnitt 11). Test und Review sind deshalb nicht unabhängig.
  - Zeiten nicht notiert. Die zwei Einschätzungen aus der Nachbefragung (Level-System, «wusste jederzeit, was zu tun ist») liegen
    nicht vor und bleiben leer.

**Protokoll T1** (Notizen des Testleiters, keine wörtlichen Zitate)

| Szenario | Geschafft | Hilfe | Beobachtung                                                                                                                                 |
| -------- | --------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| S1       | ja        | nein  | Alle 3 Einheiten waren schon erledigt (Datenbank nicht zurückgesetzt), deshalb nicht wie geplant testbar                                    |
| S2       | ja        | nein  | «Als erledigt markieren» gut sichtbar; +25 XP und Levelaufstieg direkt oben                                                                 |
| S3       | ja        | nein  | Zwei Wege gefunden: «Rückgängig» in der Meldung und «Wieder als offen markieren»; Meldung steht unter der Liste                             |
| S4       | ja        | nein  | «Auslassen» ohne Grund und ohne Rückfrage; Rückgängig vorhanden                                                                             |
| S8       | ja        | nein  | Formular klar; «Fussball/Match» und «Privates Turnier» unklar; 120 Min. ergeben 90 XP (Obergrenze); danach passt «Wie war die Übung?» nicht |
| S11      | teilweise | nein  | Kein Einrichten möglich, «Stürmer Test» war schon eingerichtet; über «Mein Profil» geändert, danach keine Meldung, dass gespeichert ist     |
| S12      | ja        | nein  | Plan zuweisen einfach; Ersetzen nur über «Woche 1 anpassen» weit unten; Einheiten unter «Diese Woche» nicht anklickbar                      |

Gezielt beobachtet (10.2): Bei S12 tippte T1 **zuerst auf «Trainer-Bereich» im Kopf**, die Korrektur R1-1 scheint zu wirken. Bei
S8 erwartete T1 hinter dem Link das Formular zum Eintragen der Aktivität; das stimmt.

**Feedback Grid T1**

| Hat gut funktioniert, gefallen                                                                                                                                                                     | Hat nicht gut funktioniert, gestört                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status wechseln mit Rückgängig schnell und klar; Belohnung (XP, Levelaufstieg, Abzeichen) sofort sichtbar; «Andere Aktivität» verständlich; Trainer: Plan zuweisen mit Vorschlag passend zum Fokus | Testdaten nicht zurückgesetzt; Bestätigungen unter der Wochenliste, teils vom Netlify-Badge verdeckt; keine Rückmeldung nach dem Speichern des Profils; im Trainer-Kopf steht «Einheiten für Abilasan», obwohl ein anderer Spieler aktiv ist |
| **Neue Ideen**                                                                                                                                                                                     | **Unklar**                                                                                                                                                                                                                                   |
| Beim Auslassen optional einen Grund angeben; im Trainingsplan bei «Diese Woche» direkt «Ersetzen» pro Einheit; ersetzte Einheit mit der echten Aktivität anzeigen (z. B. Turnier, 120 Min.)        | «Fussball/Match» oder «Privates Turnier»; nach dem Turnier fragt die App «Wie war die Übung?»; was bedeutet «Nachholen · Montag»?; wo starte ich das Einrichten für ein bestehendes Profil?                                                  |

**SUS T1** (Auswertung mit `npm run auswertung`): Antworten 3, 2, 4, 1, 4, 2, 4, 2, 4, 1 → Rohsumme 31 von 40, **SUS 77.5**.
Über dem Durchschnitt von 68 (Sauro 2011); nächstliegendes Adjektiv nach Bangor et al. (2009): «Good». Mit n = 1 nur ein Hinweis.

**Kano T1** (Auswertung mit `npm run auswertung`):

| Funktion                           | Antwort (funktional / dysfunktional) | Kategorie        |
| ---------------------------------- | ------------------------------------ | ---------------- |
| K1 Level-System                    | 1 / 3                                | A (Begeisterung) |
| K2 Pläne nach Position             | 2 / 5                                | M (Basis)        |
| K3 Feedback                        | 1 / 4                                | A                |
| K4 Andere Aktivität                | 2 / 5                                | M                |
| K5 Taktik-Tipps                    | 1 / 3                                | A                |
| K6 Wochenrückblick                 | 1 / 3                                | A                |
| K7 Rangliste / Team-Wettbewerb     | 1 / 3                                | A                |
| K8 Bonus-Training selbst auswählen | 1 / 3                                | A                |
| K9 Reiter unten                    | 3 / 3                                | I (indifferent)  |

**Schweregrade R2-1 bis R2-16 (nachträgliche Bewertung, 29.12.2026):** Ich habe die Werte nach der gemeinsamen Auswertung mit ChatGPT bestätigt.
Sie wurden also **nicht** am Testtag vergeben. Skala und Faktoren stammen aus der Übung «Usability Evaluation» (SW14, Folie 16): Wie häufig tritt das
Problem auf? Wie schwierig ist es zu beheben oder zu umgehen? Lässt es sich einmalig beheben oder kommt es immer wieder? 0 = kein Problem ·
1 = kosmetisch · 2 = klein, tiefe Priorität · 3 = gross, hohe Priorität · 4 = Katastrophe, kein Release möglich. Kein Befund erhielt eine 4. Die
Kurzbegründungen hat Claude Code nach diesen Faktoren aus den dokumentierten Befunden formuliert.

**App oder Testaufbau:** R2-1 und R2-16 betreffen nur den Test. R2-13 liegt eher am Testprofil, R2-14 an Aufgabenblatt und App. Ihr Schweregrad sagt
darum wenig über die Qualität der App. Die Bewertungen von E1 (Abschnitt 11) sind unverändert und nicht mit diesen Werten verrechnet.

**Befunde aus T1** (mit der Nummer im Experten-Review E1, Abschnitt 11):

| Nr.   | Befund                                                                           | Quelle        | E1                                                                                         | Schwere (0–4) | Betrifft   | Kurze Begründung                                                                        |
| ----- | -------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------ | ------------- | ---------- | --------------------------------------------------------------------------------------- |
| R2-1  | Testdaten vor dem Test nicht zurückgesetzt                                       | T1, E1        | Top 1 (umgesetzt in `usability-v2.1`, [#32](https://github.com/abi262/fcwb-app/issues/32)) | **3**         | Testaufbau | verfälschte S1, S2 und S11 von Anfang an, T1 konnte es nicht selbst beheben             |
| R2-2  | Bestätigungen unter der Wochenliste, teils vom Netlify-Badge verdeckt            | T1, E1        | #4, #8, #21                                                                                | **3**         | App        | tritt bei jedem Statuswechsel auf, wichtige Rückmeldung bleibt unbemerkt                |
| R2-3  | «Fussball/Match» und «Privates Turnier» unklar                                   | T1, E1        | #16                                                                                        | **2**         | App        | kostet einen Moment Überlegen, der Eintrag gelingt trotzdem                             |
| R2-4  | Nach einer anderen Aktivität fragt die App «Wie war die Übung?»                  | T1, E1        | #21                                                                                        | **2**         | App        | falsche Frage nach jeder anderen Aktivität, verwirrt, hält aber nicht auf               |
| R2-5  | Ersetzte Einheit zeigt weiter die geplante Übung statt der Aktivität             | T1 (Idee), E1 | #20                                                                                        | **3**         | App        | bleibt nach jedem Ersetzen falsch sichtbar und lässt sich vom Spieler nicht korrigieren |
| R2-6  | Keine Rückmeldung nach dem Speichern des Profils                                 | T1, E1        | #26                                                                                        | **2**         | App        | unklar, ob gespeichert wurde. Durch erneutes Öffnen prüfbar                             |
| R2-7  | Einrichten für ein bestehendes Profil nicht auffindbar                           | T1, E1        | #1                                                                                         | **3**         | App        | ohne Hinweis kein Weg zum Ziel, eine wichtige Funktion bleibt unentdeckt                |
| R2-8  | Trainer: Einheiten unter «Diese Woche» nicht anklickbar, Ersetzen nur weit unten | T1, E1        | #30                                                                                        | **2**         | App        | Umweg über die Liste weiter unten möglich, aber jedes Mal nötig                         |
| R2-9  | Trainer-Kopf zeigt «Einheiten für Abilasan» bei einem anderen Spieler            | T1, E1        | #27                                                                                        | **3**         | App        | kann dazu führen, dass der Trainer für den falschen Spieler plant                       |
| R2-10 | «Nachholen · Montag» unklar                                                      | T1, E1        | #9                                                                                         | **2**         | App        | Begriff wird falsch oder gar nicht verstanden, die Aufgabe bleibt lösbar                |
| R2-11 | Auslassen ohne Grund (Idee)                                                      | T1, E1        | #12                                                                                        | **0**         | Idee       | kein Usability-Problem. Auslassen ohne Begründung ist so gewollt (Workflow B)           |

**T2** (Details: [Nachweis T2](usability/auswertung-T2.md))

- **Durchführung:** T2 ist ein Aussenverteidiger aus unserer Mannschaft. Er führte den Test selbstständig zu Hause durch. Ich war
  nicht dabei und habe den Test weder moderiert noch live beobachtet. Für die Auswertung standen mir seine Antworten im SUS-Fragebogen,
  der teilweise ausgefüllte Kano-Fragebogen und seine schriftlichen Kommentare im Aufgabenblatt zur Verfügung.
- **Nicht bestätigt:** Version (auf dem Fragebogen steht `usability-v2`, geplant war `usability-v2.1`), Gerät, Browser, genaues Datum
  und ob die Testdaten zurückgesetzt waren. Für S11 wählte T2 wie vorgegeben das Testprofil «Stürmer Test».
- **Protokoll:** Das Testleiterprotokoll ist leer. Erfolg, Hilfe und Zeit sind nicht erfasst; T2 zählt deshalb weder als Erfolg noch
  als Misserfolg in den Quoten.
- **SUS T2:** Antworten 4, 1, 4, 1, 3, 2, 4, 1, 4, 1 → Rohsumme 33 von 40, **SUS 82.5**. Mittelwert T1 und T2: **80.0 (n = 2)**,
  mit `npm run auswertung` nachgerechnet.
- **Kano T2:** nur die neun funktionalen Antworten (1, 1, 3, 2, 1, 1, 1, 2, 1), alle Gegenfragen fehlen. Keine Kategorie bestimmt.
- **Befunde aus T2** (Selbstauskunft, Schweregrade nachträglich wie bei T1):

| Nr.   | Befund                                                                                   | Quelle | Bezug                    | Schwere (0–4) | Betrifft           | Kurze Begründung                                                           |
| ----- | ---------------------------------------------------------------------------------------- | ------ | ------------------------ | ------------- | ------------------ | -------------------------------------------------------------------------- |
| R2-12 | Ort zum Eintragen des Turniers nicht gefunden (S8), von T2 als wichtig markiert          | T2     | E1 #11; T1 fand den Link | **3**         | App                | T2 fand den Weg nicht, eine Kernaufgabe blieb ungelöst                     |
| R2-13 | Positionsfrage wirkte nach Wahl des Testprofils «Stürmer Test» doppelt (S11)             | T2     | evtl. Testaufbau         | **1**         | eher Testaufbau    | nur beim Testprofil beobachtet, beantwortbar, keine Folgen                 |
| R2-14 | Welcher Spieler zu wählen ist und wie viele Übungen zu bearbeiten sind, teilweise unklar | T2     | Aufgabenblatt und App    | **2**         | Testaufbau und App | Unsicherheit am Anfang, betrifft Aufgabenblatt und Spielerwahl             |
| R2-15 | Unklar, ob mehrere Aktionen rückgängig gemacht werden können (S3)                        | T2     | –                        | **2**         | App                | Unsicherheit beim Korrigieren, die einzelne Aktion lässt sich zurücknehmen |
| R2-16 | Zeitangabe für Test und Fragebögen im Aufgabenblatt unklar zugeordnet                    | T2     | Testunterlagen           | **1**         | Testaufbau         | nur in den Unterlagen, ohne Einfluss auf die Bedienung                     |

## 11. Experten-Review E1 (17.12.2026)

**Zusätzliche Methode, kein Usability-Test:** E1 hat die App allein nach dem Aufgabenblatt durchgespielt und bewertet. Das Review
zählt nicht in die Erfolgsquoten, den SUS oder den Kano. E1 ist dieselbe Person wie T1 (Abschnitt 10.4).

- **Methode:** Expert Walkthrough aller Aufgaben S1–S12, Handy-Ansicht 500 px in Chrome, Stand `usability-v2` am 17.12.2026.
  Jeder Befund ist auf einem Screenshot markiert und hat einen Vorschlag; dazu eine priorisierte Massnahmenliste mit grobem
  Aufwand (S = unter 1 Stunde, M = halber Tag).
- **Umfang:** Spieler-Ansichten (Woche, Detail, Andere Aktivität, Fortschritt, Profil) und Trainer-Bereich (Übersicht, Plan, Woche
  anpassen).
- **Resultat:** 34 Befunde: 5 hoch, 16 mittel, 7 niedrig, 6 gut gelöst.
- **Die 5 wichtigsten Verbesserungen laut E1:**
  1. Testdaten vor jedem Test zurücksetzen (umgesetzt, `usability-v2.1`).
  2. Meldungen sichtbar machen, nicht unter der Liste und nicht vom Netlify-Badge verdeckt (#4, #8, #21).
  3. Die ersetzte Einheit mit der wirklich gemachten Aktivität anzeigen (#20).
  4. Im Trainingsplan direkt ersetzen: Einheiten unter «Diese Woche» anklickbar, zuerst den Tag wählen, dann die Übung (#30, #32).
  5. «Andere Aktivität» gleichwertig zu «Auslassen» zeigen und «Match» und «Turnier» vereinfachen (#11, #16).
- **Gut gelöst laut E1:** Wochenstand (#7), Eckdaten der Einheit (#14), Belohnung (#22), XP-Regeln (#23), Übersicht pro Spieler im
  Trainer-Bereich (#29), Profil auf einen Blick (#31), Rückgängig bei allen Statuswechseln.
- **Übergreifend:** feste Navigation mit Tab-Leiste; ein Muster für alle Rückmeldungen; ein Glossar (Einheit = geplant, Aktivität =
  selbst eingetragen); Levelaufstieg nicht mehrfach feiern; Statusfarben immer mit Icon und Text, Kontrast grauer Metatexte prüfen;
  Hinweis-Badge pro Spieler für den Trainer bei neuem Feedback oder ausgelassenen Einheiten.
- **Einordnung:** Ein einzelner Experte findet viele, aber nicht alle Probleme, und bewertet sie aus seiner Sicht. Die Befunde
  ergänzen den Test mit der Zielgruppe; was davon umgesetzt wird, entscheide ich nach Runde 2 zusammen mit den Resultaten aller
  Testpersonen und dem Kano ([offene-fragen.md](offene-fragen.md), Abschnitt G).
- **Nachweis:** [Anonymisierte Abschrift aller 34 Befunde](usability/experten-review-E1.md), mit Zustimmung von E1 (meine Angabe, 29.12.2026). Das Original-PDF liegt
  nicht im Repository.

## 12. Folgetest ARDOR XI (Dezember 2026)

Fünf Spieler haben ARDOR XI getestet: drei zusammen mit mir (moderiert), zwei allein. Alle füllten danach denselben
Fragebogen in Microsoft Forms aus (Einverständnis, Aufgaben, SUS, Kano, offene Fragen). In dieser Doku heissen sie
**F1–F5**; im Formular wählten sie die Codes P1–P5. Diese Codes sind nicht dieselben Personen wie P1 und P2 aus Runde 1.

### 12.1 Stichprobe und Ablauf

| Person | Code im Formular | Testart        | Gerät  | Datum      | Fragebogen ausgefüllt in |
| ------ | ---------------- | -------------- | ------ | ---------- | ------------------------ |
| F1     | P1               | allein         | iPhone | 23./24.12. | 5:56 Min.                |
| F2     | P2               | allein         | iPhone | 23./24.12. | 4:56 Min.                |
| F3     | P3               | mit Moderation | iPhone | 23./24.12. | 2:56 Min.                |
| F4     | P4               | mit Moderation | iPhone | 23./24.12. | 1:33 Min.                |
| F5     | P5               | mit Moderation | iPhone | 23./24.12. | 2:10 Min.                |

- **Version:** Netlify-Vorschau von PR #52 (`deploy-preview-52`), Stand `c41e89c`. Alle fünf Tests
  fanden am 23. oder 24.12.2026 statt, laut meiner Angabe nach dem Push. _Nachtrag 30.12.2026:_ Der Push war erst um 23:37 Uhr. Ein Test früher am 23.12. hätte
  `adf7ffd` gezeigt. Den genauen Tag je Person habe ich nicht notiert.
- **Aufgaben:** K1 nächste Einheit finden und öffnen, K2 ein Turnier statt der Einheit eintragen, K3 diesen Eintrag
  rückgängig machen, K4 herausfinden, was fürs nächste Trikot fehlt ([Aufgabenblatt](aufgabenblatt-ardor-xi.md)).
- **Mit Moderation (F3–F5):** Ich habe beobachtet und O/H/A/N notiert. Zeiten und Zitate habe ich nicht notiert. Die
  drei Hinweise waren laut meinen Angaben nur Ermutigungen, ohne einen Ort in der App zu zeigen; gezählt sind sie
  trotzdem als H.
- **Allein (F1, F2):** Die Personen lasen die Aufgaben im Fragebogen und schätzten selbst ein, ob es geklappt hat. Das
  ist eine **Selbstauskunft**, keine Beobachtung.
- **Einverständnis:** Frage 1 im Fragebogen (alle fünf «Ja») und per WhatsApp. Einen unterschriebenen Bogen gibt es nicht.
- **Rohdaten:** Nur die Antworten, ohne Zeitstempel und Kontofelder, Codes als F1–F5:
  [rohdaten/folgetest-ardor-xi-antworten.csv](usability/rohdaten/folgetest-ardor-xi-antworten.csv). Die
  Excel-Auswertung bleibt ausserhalb des Repositorys.

### 12.2 Aufgaben

Beobachtet (F3–F5): O = ohne Hilfe · H = mit Hinweis · A = abgebrochen · N = nicht gemacht. Selbstauskunft im
Fragebogen: ✓ = «ohne Mühe» · (✓) = «mit Mühe» · – = «nicht ausprobiert».

| Aufgabe            | F1 (allein) | F2 (allein) | F3 beob. / selbst | F4 beob. / selbst | F5 beob. / selbst | Erfolg beob. (O+H)  | Ohne Hilfe beob. (O) |
| ------------------ | ----------- | ----------- | ----------------- | ----------------- | ----------------- | ------------------- | -------------------- |
| K1 Nächste Einheit | ✓           | ✓           | O / ✓             | O / ✓             | O / ✓             | 3 / 3               | 3 / 3                |
| K2 Turnier         | ✓           | (✓)         | O / ✓             | O / ✓             | H / ✓             | 3 / 3               | 2 / 3                |
| K3 Rückgängig      | ✓           | –           | O / ✓             | O / (✓)           | H / ✓             | 3 / 3               | 2 / 3                |
| K4 Nächstes Trikot | (✓)         | –           | H / ✓             | O / (✓)           | O / ✓             | 3 / 3               | 2 / 3                |
| **Total**          |             |             |                   |                   |                   | **12 / 12 (100 %)** | **9 / 12 (75 %)**    |

Beobachtung und Selbstauskunft stimmen nicht immer überein: F5 gab überall «ohne Mühe» an, brauchte bei K2 und K3 aber
einen Hinweis. F4 gab bei K3 und K4 «mit Mühe» an und löste beide ohne Hilfe.

### 12.3 SUS

| Person | Testart        | Rohsumme (0–40) | SUS                          |
| ------ | -------------- | --------------- | ---------------------------- |
| F1     | allein         | 27              | 67.5                         |
| F2     | allein         | 26              | 65.0                         |
| F3     | mit Moderation | 33              | 82.5                         |
| F4     | mit Moderation | 30              | 75.0                         |
| F5     | mit Moderation | 40              | 100.0                        |
| **Ø**  |                |                 | **78.0** (Spannweite 65–100) |

Mit Moderation Ø 85.8, allein Ø 66.3. Der Mittelwert 78 liegt 10 Punkte über dem Vergleichswert 68 (Sauro 2011);
nächstliegendes Adjektiv nach Bangor et al. (2009): «Good». Mit fünf Personen ist das nur eine Tendenz.
**Einschränkung:** F4 und F5 füllten den Bogen sehr schnell aus (1:33 und 2:10 Min. für 41 Fragen). F5 gab bei allen
zehn Aussagen den Extremwert in Richtung «gut» (SUS 100), F4 abwechselnd 4 und 2. Der hohe Wert der moderierten Gruppe
stammt vor allem von diesen beiden Bogen.

### 12.4 Kano

Auswertung nach Berger et al. (1993), Personen je Kategorie, n = 5 (alle mit beiden Antworten). Kategorie = häufigste
Nennung; bei Gleichstand «unentschieden».

| Funktion             | A   | O   | M   | I   | R   | Q   | Kategorie (n = 5) | Folgerung            |
| -------------------- | --- | --- | --- | --- | --- | --- | ----------------- | -------------------- |
| K1 Level-System      | 0   | 3   | 0   | 2   | 0   | 0   | O (Leistung)      | –                    |
| K2 Pläne n. Position | 1   | 2   | 1   | 1   | 0   | 0   | O                 | –                    |
| K3 Feedback          | 0   | 2   | 0   | 3   | 0   | 0   | I (indifferent)   | –                    |
| K4 Andere Aktivität  | 0   | 3   | 2   | 0   | 0   | 0   | O                 | –                    |
| K5 Taktik-Tipps      | 1   | 2   | 0   | 2   | 0   | 0   | unentschieden O/I | –                    |
| K6 Wochenrückblick   | 2   | 2   | 0   | 1   | 0   | 0   | unentschieden A/O | –                    |
| K7 Rangliste         | 3   | 1   | 0   | 1   | 0   | 0   | A (Begeisterung)  | gewählte Erweiterung |
| K8 Bonus-Training    | 2   | 1   | 0   | 2   | 0   | 0   | unentschieden A/I | –                    |
| K9 Reiter unten      | 1   | 3   | 1   | 0   | 0   | 0   | O                 | –                    |

- F4 gab bei allen neun Funktionen dasselbe Antwortpaar («würde mich freuen» / «würde mich stören» = O). Ohne F4 wären
  K1, K2 und K4 unentschieden; das O-Ergebnis ist also wenig stabil.
- Das Ergebnis von T1 aus Runde 2 (Abschnitt 7.3, n = 1) ist hier nicht eingerechnet, weil es eine ältere Version und
  einen anderen Ablauf betraf.

Gewählte Erweiterung (Entscheid 24.12.2026): **Rangliste.** Sie ist das einzige klare Begeisterungsmerkmal (3 von 5
Personen). Für die übrigen Funktionen ist keine Folgerung festgelegt.

### 12.5 Offene Antworten und Befunde

- Figur, Trikots und Saisonreise: 3 × «motivierend» (F1, F3, F4), 2 × «egal» (F2, F5), 0 × «eher Druck».
- Unter der Woche öffnen: F2 und F5 «ja»; F5 wünscht sich dafür Benachrichtigungen.
- Als Erstes ändern: F1 wünscht eine bessere Übersicht über die Funktionen oder eine kurze Erklärung, F5 wusste am
  Anfang nicht, wo beginnen und wofür die App ist. F2 «weiss nicht», F3 und F4 ohne Antwort.

| Nr.  | Befund                                                    | Betroffene                    | Belegt durch                          | Schwere | Massnahme                                                                | Issue |
| ---- | --------------------------------------------------------- | ----------------------------- | ------------------------------------- | ------- | ------------------------------------------------------------------------ | ----- |
| F-B1 | Zweck und Einstieg der App beim ersten Öffnen unklar      | F1, F5                        | offene Antworten                      | gering  | kurze Einführung beim ersten Start: wofür die App ist und wo man beginnt | #     |
| F-B2 | K4 (nächstes Trikot) am häufigsten mit Mühe oder Hinweis  | F1, F3, F4; F2 nicht versucht | Beobachtung F3, Selbstauskunft F1, F4 | mittel  | keine geplant                                                            | #     |
| F-B3 | K2 und K3 (Turnier eintragen, rückgängig) nur mit Hinweis | F5 (beob.), F2 (selbst)       | Beobachtung, Selbstauskunft           | gering  | keine geplant                                                            | #     |
| F-B4 | Wunsch nach Benachrichtigungen                            | F5                            | offene Antwort                        | mittel  | keine geplant                                                            | #     |

Schwere und Massnahmen: mein Entscheid vom 24.12.2026. F-B1 ist seit dem 27.12.2026 auch für Beispielprofile umgesetzt; im [Nachtest](usability/nachtest.md) vom 29.12.2026 erfüllten alle drei Spieler die Aufgabe dazu.

### 12.6 Informelle Rückmeldung eines weiteren Spielers

Kein Test: keine Aufgaben, keine Beobachtung nach Protokoll, kein SUS und kein Kano. Die Rückmeldung zählt in keiner Kennzahl.

- **Person:** Stürmer. Er war keine bisherige Testperson (meine Angabe, 29.12.2026). Er zeigte grosses Interesse und möchte die App persönlich kennenlernen
  und nutzen.
- **Rückmeldung (sinngemäss):** allgemein begeistert; die entdeckten Funktionen fand er sehr cool. Er bat mich, ihm die App bei Gelegenheit
  genauer zu erklären.
- **[Hypothese]** Die App erschliesst sich noch nicht ganz von selbst. Das würde zu F-B1 passen. Prüfen liesse es sich mit einem Erststart
  ohne Erklärung.
- **Einfluss auf die Gestaltung:** Positive Rückmeldungen zu Level, Gamification und Anime-Stil haben meine Gestaltung insgesamt beeinflusst. Ob
  sie langfristig motivieren, ist nicht geprüft.

### 12.7 KI-gestützte Browserprüfung (28.12.2026), kein Test mit Menschen

Eine KI hat die Vorschau #59 aus fünf simulierten Rollen bedient. Sie zählt nicht zur Stichprobe. Erfolg, SUS und Aussagen daraus stehen in keiner
Tabelle dieses Dokuments. [Methode, Befunde und Korrekturplan](usability/ki-browserpruefung-preview59.md)

## 13. Nachprüfung der Rangliste (Plan, 26.12.2026)

> **Zusammengefasst im [Nachtest](usability/nachtest.md)** (27.12.2026); dort gilt der kürzere Ablauf.
>
> **Als eigener Test nicht durchgeführt.** Im [Nachtest](#14-nachtest-29122026) vom 29.12.2026 wurden R1 und R3 als A6 geprüft, dazu die Fragen 1 und 2.
> R2, R4, Frage 3 und das Kano-Paar bleiben offen. Grund für den Plan: Der Kano fragte nach einer Idee, nicht nach der gebauten Rangliste
> ([Entscheidweg](designentscheide-25.md#1-vom-entscheid-dagegen-zur-umsetzung)). Der Plan war ein Vorschlag der KI.

**Wer:** mindestens drei Spieler, darunter jemand, der wenig trainiert. **Womit:** Beispielprofil, eigenes Handy.

| Nr. | Aufgabe (nicht vorsagen, wo es steht)                                       | Gelöst, wenn                                      | Ergebnis              |
| --- | --------------------------------------------------------------------------- | ------------------------------------------------- | --------------------- |
| R1  | «Finde heraus, wer diese Woche im Team am meisten Einheiten geschafft hat.» | Rangliste gefunden                                | nicht einzeln geprüft |
| R2  | «Zwei haben Platz 1. Erkläre mir, warum.»                                   | Gleich viele Einheiten                            | nicht einzeln geprüft |
| R3  | «Was sehen die anderen gerade von dir?»                                     | Erkennt, dass er nicht mitmacht                   | nicht einzeln geprüft |
| R4  | «Entscheide selbst, ob du mitmachen willst.» Danach: «Ändere es wieder.»    | Beide Richtungen ohne Hilfe. Nein ist auch gelöst | nicht einzeln geprüft |

**Danach neutral fragen, in dieser Reihenfolge:**

1. «Was löst diese Seite bei dir aus?»
2. «Stell dir vor, du hast diese Woche nichts geschafft. Wie wirkt die Seite dann?»
3. «Würdest du mitmachen? Warum, warum nicht?»
4. Kano-Paar: «Wie fühlst du dich, wenn es diese Rangliste gibt?» und «… wenn es sie nicht gibt?»

**Entscheidregel, vor dem Test festgelegt:** Nennt jemand von sich aus Druck, Scham oder «dann mache ich nicht mehr mit», überarbeite ich die
Darstellung oder nehme die Rangliste heraus. Die Zahl der Teilnehmenden allein ist kein Erfolg.

## 14. Nachtest (29.12.2026)

Drei Spieler (N1 erster Kontakt, N2 trainiert wenig, N3 ambitioniert, telefonisch) und der Trainer der 2. Mannschaft (TR-N1, dieselbe Person wie B3) haben die
Vorschau #59 getestet. Alle Angaben, Belege und Vergleiche: [Nachtest, Ergebnisse](usability/nachtest.md#ergebnisse-29122026) ·
[Antworten als CSV](usability/rohdaten/nachtest-antworten.csv).

| Kennzahl        | Ergebnis                                                 | Einschränkung                                                                          |
| --------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Spieleraufgaben | 18 von 18 erfüllt                                        | nachträglich von mir bestätigt, Einzelprotokoll und Zeiten fehlen                      |
| Traineraufgaben | 3 von 3 erfüllt (planen, ändern und löschen, aufstellen) | ebenso; Aufgabe zur Übersicht nicht gestellt                                           |
| SUS             | N1 75, N3 87.5, Ø 81.25                                  | n = 2, nicht mit anderen Runden verrechnet, kein Nachweis einer Verbesserung           |
| Rangliste       | 3 von 3 finden sie gut                                   | N1 fühlt sich ohne Fortschritt «nicht so gut», N3 weiss nicht ganz, was angezeigt wird |

**Wichtigste Erkenntnisse:** Dieselbe Rangliste spornt N2 und N3 an und kann N1 belasten, darum bleibt sie freiwillig. N3 löst alle Aufgaben und will trotzdem
wissen, «was für was ist»: Aufgabenerfolg und Orientierung sind nicht dasselbe. Für den Trainer ersetzt die App den Chat bei einfachen Infos nicht, und sie
nützt nur, wenn alle mitmachen.

**Grenzen:** kleine Stichprobe, zwei der drei Spieler kannten die App aus einem früheren Test (Lerneffekt möglich), ein telefonischer Test, zwei SUS, Wirkung des
Designs nicht gefragt. K1 bis K4 und die Vereinfachung aus [Paket 28](designentscheide-28.md) kamen danach und waren zu diesem Zeitpunkt nur automatisiert geprüft. Der Abschlusstest (Abschnitt 15) gibt dazu einen ersten Hinweis, keinen Nachweis.

## 15. Abschlusstest (30.12.2026)

Ein Spieler (Z1, kannte die App nicht) und der Trainer der 2. Mannschaft (TR-Z1, telefonisch, dieselbe Person wie TR-N1) haben Paket 30 auf der Vorschau #59 benutzt, beide auf dem iPhone. **Art:** mündliche, aufgabenbasierte Usability-Evaluation mit qualitativer Nachbefragung. Die Testbögen dienten als Leitfaden und wurden nicht ausgefüllt. **Alle Angaben sind nachträglich zusammengefasste Ergebnisse des Testleiters.** Alles Weitere:
[Ergebnisse](usability/abschlusstest-30.md#ergebnisse) · [Angaben als CSV](usability/rohdaten/abschlusstest-30-antworten.csv).

| Angabe             | Ergebnis                                                                                                      | Einschränkung                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Aufgaben TR-Z1     | D1 bis D4 ohne Hilfe                                                                                          | aus der Erinnerung des Testleiters                                                     |
| Aufgaben Z1        | C2 und C3 selbstständig, C4 und C6 ausgeführt, C5 erst mit Erklärung verstanden, C1 nur teilweise überliefert | [offene Punkte je Aufgabe](usability/abschlusstest-30.md#aufgaben), keine Erfolgsquote |
| Dauer der Aufgaben | je ungefähr 10 Minuten                                                                                        | geschätzt, keine Einzelzeiten                                                          |
| Eindruck           | Z1: übersichtlich, verständlich. TR-Z1: sehr positiv                                                          | Einzelfälle, sinngemäss                                                                |
| Befund             | Z-B1: Bedeutung des Haupttyps zuerst nicht ganz klar                                                          | geringfügig, selbst gelöst                                                             |
| Befund             | Z-B2: Was andere in der Rangliste sehen, erst mit Erklärung verstanden                                        | offen, Schwere 2 (klein)                                                               |
| Wunsch             | Z-W1: Übungsvideos für unerfahrene Trainer                                                                    | zukünftige Erweiterung                                                                 |
| SUS                | keiner                                                                                                        | nicht erhoben, darum nichts berechnet oder geschätzt                                   |

**Erkenntnis:** Die Orientierung war in früheren Runden das wiederkehrende Problem. Z1 fand den Aufbau übersichtlich, unklar blieben ein Begriff und die Sichtbarkeit in der Rangliste. Das passt zur Vereinfachung aus Paket 28 und 29, beweist sie aber nicht ([Grenzen](usability/abschlusstest-30.md#grenzen)).
