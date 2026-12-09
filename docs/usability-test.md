# Usability-Evaluation – Testplan und Auswertung (SW14, 14.–20.12.2026)

> Vorbereitet am 04.12.2026, ergänzt am 08.12.2026 (Rollen, Kurzversion, Auswertung, Kano). Die Tests mit den
> Spielern führe ich selbst durch; die Resultate trage ich danach unten ein und fasse sie in README Kap. 3.5 zusammen.
> Personen werden anonymisiert (**T1–T5**), Namen kommen nicht ins Repository.
>
> Begleitende Unterlagen (zum Ausdrucken): [Moderationsleitfaden](usability/moderationsleitfaden.md) ·
> [Einverständniserklärung](usability/einverstaendnis.md) · [Checkliste Testtag](usability/checkliste-testtag.md)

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
| Teilnehmende      | 3–5 Spieler der 2. Mannschaft mit verschiedenen Positionen, dazu wenn möglich der Trainer (siehe Rollen unten)   |
| Gerät             | Eigenes Smartphone der Testperson (Browser), alternativ mein Handy                                               |
| Ort / Dauer       | Nach dem Training oder per Videocall mit geteiltem Bildschirm, **25–30 Min.** pro Person (inkl. SUS und Kano)    |
| Methode           | Thinking aloud: Die Person sagt laut, was sie denkt. Ich helfe nur, wenn sie nicht weiterkommt, und notiere das. |
| Getestete Version | Tag `usability-v1` auf GitHub + Link (in README «Getestete Version» eintragen)                                   |
| Moderation        | Ich moderiere und protokolliere; falls möglich zweite Person als Protokollführer                                 |

**Rollen und Szenarien**

| Rolle                                                           | Szenarien     | Fragebogen                           |
| --------------------------------------------------------------- | ------------- | ------------------------------------ |
| Spieler (2. Mannschaft, verschiedene Positionen, eigenes Handy) | S1–S6, S8–S11 | Nachbefragung, SUS (6.1), Kano (6.2) |
| Trainer                                                         | S7, S12       | Nachbefragung 1, 2, 8; SUS (6.1)     |

**Kurzversion** (wenn weniger als 25 Min. zur Verfügung stehen): S1, S2, S4, S6, S8, S11 + SUS. In der Auswertung
wird markiert, wer die Kurzversion gemacht hat; nicht gespielte Szenarien zählen nicht als «nicht gelöst».

**Stichprobe (nach dem Test ausfüllen, ohne Namen)**

| Testperson | Rolle | Position | Gerät/Browser | Schon am Mockup-Test (Übung 10) dabei? | Version (lang/kurz) |
| ---------- | ----- | -------- | ------------- | -------------------------------------- | ------------------- |
| T1         |       |          |               | ja / nein                              |                     |
| T2         |       |          |               | ja / nein                              |                     |
| T3         |       |          |               | ja / nein                              |                     |
| T4         |       |          |               | ja / nein                              |                     |
| T5         |       |          |               | ja / nein                              |                     |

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
durchschnittlich (Sauro 2011). Zusätzlich ordne ich den Mittelwert mit der Adjektiv-Skala und den Akzeptanzbereichen
von Bangor, Kortum und Miller (2009, _Journal of Usability Studies_ 4(3), S. 114–123, Tabelle 3, S. 118) ein.
🔲 Die Grenzwerte trage ich erst ein, wenn ich sie im Original geprüft habe: Am 08.12.2026 war das PDF auf
uxpajournal.org nicht erreichbar (HTTP 404), und ich übernehme keine Zahlen aus zweiter Hand. Bei 3–5 Personen
lese ich den SUS nur als Tendenz, nicht als gesicherte Zahl.

### 6.2 Kano-Fragebogen (nur Spieler, nach dem SUS, ca. 4 Min.)

Ziel: herausfinden, welche Funktion als Nächstes den grössten Nutzen bringt. **Die Erweiterung nach dem Test wähle
ich nach diesem Ergebnis** (zuerst Begeisterungs- oder Leistungsmerkmale mit vielen Nennungen; Basismerkmale, die
noch fehlen, gehen vor). Methode nach Kano (1984), Auswertung nach Berger et al. (1993).

Zu jeder Funktion zwei Fragen: **funktional** («Wie fändest du es, wenn die App … hat?») und **dysfunktional**
(«Wie fändest du es, wenn die App … _nicht_ hat?»). Die Funktion kurz in eigenen Worten erklären; bei Funktionen, die
es schon gibt, auf den eben gesehenen Bildschirm zeigen.

Antworten (für beide Fragen gleich): **1** Das würde mich freuen · **2** Das setze ich voraus · **3** Das ist mir
egal · **4** Das nehme ich in Kauf · **5** Das würde mich stören

| Nr. | Funktion                                                                       | Gibt es schon? | funktional 1–5 | dysfunktional 1–5 |
| --- | ------------------------------------------------------------------------------ | -------------- | -------------- | ----------------- |
| K1  | Level-System (XP, Level, Serie, Abzeichen)                                     | ja (4.1.1)     |                |                   |
| K2  | Trainingspläne nach Position und Trainingsort                                  | ja (4.1.2)     |                |                   |
| K3  | Feedback an den Trainer zu einer Übung                                         | ja (4.1.1)     |                |                   |
| K4  | Ersatz-Aktivität eintragen (z. B. Turnier statt geplanter Übung)               | ja (4.1.1)     |                |                   |
| K5  | Taktik-Tipps pro Position (kurze Erklärungen, was die Position im Spiel macht) | nein           |                |                   |
| K6  | Wochenrückblick (am Ende der Woche: was erledigt, was ausgelassen, Tipp)       | nein           |                |                   |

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

Einordnung des Mittelwerts: Vergleich mit 68 (Sauro 2011): 🔲 · Adjektiv und Akzeptanzbereich nach Bangor et al.
(2009): 🔲 (erst nach Prüfung der Quelle, siehe 6.1)

### 7.3 Kano-Ergebnis

| Funktion             | A   | O   | M   | I   | R   | Q   | Kategorie | Folgerung |
| -------------------- | --- | --- | --- | --- | --- | --- | --------- | --------- |
| K1 Level-System      |     |     |     |     |     |     |           |           |
| K2 Pläne n. Position |     |     |     |     |     |     |           |           |
| K3 Feedback          |     |     |     |     |     |     |           |           |
| K4 Ersatz-Aktivität  |     |     |     |     |     |     |           |           |
| K5 Taktik-Tipps      |     |     |     |     |     |     |           |           |
| K6 Wochenrückblick   |     |     |     |     |     |     |           |           |

Gewählte Erweiterung nach dem Test (mit Begründung aus dieser Tabelle): 🔲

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
