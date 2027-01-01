# Entwicklungsprozess: vom Trainingstagebuch zu ARDOR XI

Begonnen am 21.12.2026, danach je Paket ergänzt. Grundlage: mein Entscheidungsprotokoll (liegt ausserhalb des Repositorys und ist darum für Dritte nicht prüfbar), README
Kapitel 1–4 und die Commits. Die wichtigsten Entscheide mit öffentlichen Belegen: [Entscheidungsregister](entscheide.md). Wo eine Angabe fehlt, steht «offen».

**Kennzeichnung jeder Aussage** (strikt getrennt):

| Kürzel     | Bedeutung                                                                   |
| ---------- | --------------------------------------------------------------------------- |
| **[PL]**   | Entscheid der Projektleitung                                                |
| **[TR]**   | Entscheid oder Rückmeldung des Trainers (über die Projektleitung berichtet) |
| **[KI]**   | Vorschlag einer KI (Claude, Codex), nicht bestätigt                         |
| **[TEST]** | Technischer Test (automatisiert oder Browserprüfung), kein Nutzertest       |
| **[UX]**   | Tatsächliches Ergebnis eines Usability-Tests                                |
| **[HYP]**  | Offene Hypothese, noch nicht geprüft                                        |

## 1. Die Stationen

| #   | Station                                | Was entstand                                                                                                                     | Gewählt                                                                                                                           | Verworfen oder zurückgestellt                                                                                                                                           | Quelle                                                                 |
| --- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | **Trainingstagebuch**                  | Ausgangsidee: festhalten, was man zwischen den Teamtrainings macht.                                                              | Daraus wurde die Wochenübersicht mit Status pro Einheit (Workflow A/B).                                                           | Ein freies Tagebuch ohne Plan: In der Befragung (Übung 9) fehlten einem Spieler ein gemeinsames Ziel und ein Plan ([1a](#1a-informationsbeschaffung-und-ihr-einfluss)). | [PL] Auftrag 21.12.2026; README Kap. 1                                 |
| 2   | **Life-Reset-Inspiration**             | Tagesmissionen, Fortschritt und Level aus einer Lifestyle-App (Screenshot der Projektleitung) auf eine Fussballwoche übertragen. | Ruhe bleibt möglich, ein verpasster Tag erzwingt kein Nachholtraining.                                                            | Streaks mit Strafe, Druck zum Nachholen.                                                                                                                                | [PL] Entscheidungsprotokoll «Inspiration»                              |
| 3   | **Trainingsübersicht**                 | Wochenübersicht, Detailseite, Trainer-Erfassung, Trainingspläne, XP und Level, Saisonpunkte (Pakete 01–08.5).                    | «Ausgelassen» gibt 0 Punkte ohne Abzug und ohne Lob.                                                                              | Belohnung fürs Auslassen, Abzug fürs Auslassen.                                                                                                                         | [TR] 20.12.2026; README 4.1.1–4.1.14                                   |
| 4   | **ARDOR-XI-Konzept**                   | Arbeitstitel, blaues Stadionlicht, Kristalle, vier Bereiche Heute, Training, Team, Profil (Pakete 09–12).                        | Vier Bereiche, Trainer-Code, OVR als markierte Simulation, Bilder nur lokal.                                                      | Fünf Reiter; offener Trainer-Bereich; Fitness-Ranglisten. Ob vier Reiter besser funktionieren: offen.                                                                   | [PL] 21.12.2026; README 4.1.15                                         |
| 5   | **Personalisierte Anime-Figuren**      | Porträts und Ganzkörperbilder der Projektleitung und des Captains als Stimmungsreferenz (lokal).                                 | Öffentlich nur gezeichnete SVG-Figuren; personalisierte Bilder bleiben lokal und sind git-ignoriert und aus jedem Build entfernt. | Originalfotos, HTML mit eingebetteten Bildern im Repo, Foto-zu-Anime im Prototyp.                                                                                       | [PL] Auftrag 21.12.2026                                                |
| 6   | **Persönlichkeitstest «Das Erwachen»** | 12 Fragen, 10 Typen, Haupt- und Nebentyp, Figur, Pakt, Enthüllung (Paket 14).                                                    | Ausgleich auf je 4 Gelegenheiten, Gleichstand mit eigener Wahl; der alte 4er-Typ heisst jetzt «Trainingsstil».                    | Auswertung nach Listenposition (bevorzugte Aether/Agni); Fingerabdruck oder Unterschrift beim Pakt.                                                                     | [PL] Entscheide W2, W3; [KI] Auswertungsregel                          |
| 7   | **Gamification und Kabine**            | Acht Trikotstufen E–SSS, Auren, Sammlung, Freischaltung (Paket 15).                                                              | Trikotwahl und Rang getrennt; Teammeldung nur freiwillig; Sondereditionen nur als Vorschau, bis der Trainer vergibt.              | Währung, Überraschungskristalle, Shop, Torwartserie, simulierte Erfolge.                                                                                                | [PL] Entscheidungsprotokoll «15 · Kabine»                              |
| 8   | **Ganzkörper-Illustration**            | Acht fiktive Anime-Ganzkörperfiguren im Basistrikot für Profil › Ganzkörper und Enthüllung (Paket 18).                           | Illustration nur dort; echte Ausrüstung als Vektorfigur mit Text daneben; Torhüter behalten die Vektorfigur.                      | Vektorfigur überall ersetzen; Figur im kleinen Wochenkopf; weitere Bilderzeugung.                                                                                       | [PL] Auftrag 21.12.2026; [designentscheide-18](designentscheide-18.md) |

## 1a. Informationsbeschaffung und ihr Einfluss

Ergänzt am 27.12.2026. Die Rückmeldungen des Trainers der 2. Mannschaft (B3, im Nachtest TR-N1, im Abschlusstest TR-Z1) zählen als **eine** Person. TR2 ist der Trainer der 1. Mannschaft. Details und Nachweise:
[Befragung und Rückmeldungen](usability/befragung-uebung9.md#von-der-quelle-zum-nachweis).

| Zeitpunkt  | Quelle                                                                  | Neue Information                                                                                           | Einfluss auf das Produkt                                                                       |
| ---------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 13.–15.11. | Befragung: B1, B2 (Original), B3 (WhatsApp, Zusammenfassung in Übung 9) | Gemeinsames Ziel gegen selbstständiges Training                                                            | Wochenrahmen mit Teamziel, Einheiten allein machbar, auslassen ohne Tadel                      |
| 22.11.     | **[TR]** B3 zum Prototyp                                                | Guter erster Eindruck, Frage nach Benachrichtigungen                                                       | Benachrichtigungen zurückgestellt, Umsetzung im Code ab 29.11.                                 |
| 08.12.     | **[TR]** B3 zum Prototyp                                                | Bedienung intuitiv, Wunsch nach zwei Positionen/Schwerpunkten                                              | Teilweise abgedeckt, Rest zurückgestellt                                                       |
| 16.–20.12. | **[UX]** Runde 1 und 2                                                  | Einstiege schwer zu finden                                                                                 | Link im Kopf, Knopf «Andere Aktivität»                                                         |
| 23./24.12. | **[UX]** Folgetest mit fünf Spielern                                    | Rangliste begeistert, Zweck beim Start unklar                                                              | Freiwillige Rangliste (Paket 25), kurzes Willkommen                                            |
| 28.12.     | **[KI]** Browserprüfung mit simulierten Rollen                          | Knöpfe beim ersten Öffnen verdeckt, drei weitere Stellen                                                   | Vier kleine Korrekturen (K1 bis K4), umgesetzt nach dem Nachtest                               |
| 29.12.     | **[UX]** Nachtest mit drei Spielern und einem Trainer (B3)              | Rangliste spornt an und kann belasten; unklar, «was für was ist»; Chat bleibt nötig; alle müssen mitmachen | Freiwilligkeit bestätigt, eigener Status zuoberst, Oberfläche vereinfacht; keine neue Funktion |
| Dezember   | Informelles Gespräch mit einem Stürmer (kein Test)                      | Grosses Interesse, möchte die App kennenlernen und nutzen                                                  | Keine Änderung, als Interesse festgehalten                                                     |

**Muster:** Die Fragen wurden mit jeder Runde konkreter: zuerst das Bedürfnis, dann der Eindruck, dann einzelne Abläufe. Die Abfolge ist belegt.
Dass eine Änderung wegen einer der beiden Trainer-Nachrichten entstand, ist nicht belegt.

## 2. Entscheide dieser Runde (Pakete 13–15)

| Datum      | Thema                                                     | Alternativen                                          | Entscheid                                                                                      | Kennz.                       |
| ---------- | --------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------- |
| 21.12.2026 | OVR: Paket 09 (Aktivität) oder Paket 13 (sechs Attribute) | 09 bleibt · 13 ersetzt · beide gleichwertig           | Paket 09 bleibt angezeigter Wert; Paket 13 als «Entwicklungsprofil (Simulation)» und Vergleich | [PL]                         |
| 21.12.2026 | Verzerrte Testauswertung                                  | Entwurf lassen · ausgleichen · nur Gleichstand ändern | Ausgleichen (je Typ 4 Gelegenheiten) und Gleichstand: Szenarien → Skalenstärke → eigene Wahl   | [PL] auf [KI]-Vorschlag      |
| 21.12.2026 | Alter Spielertyp (Paket 06)                               | ersetzen · umbenennen                                 | Umbenennen in «Trainingsstil», Daten bleiben                                                   | [PL]                         |
| 21.12.2026 | Trikotnamen                                               | Manifest 04/06 · Paket 15                             | Paket-15-Namen, Grenzen und Rang-IDs unverändert                                               | [PL] Auftrag                 |
| 21.12.2026 | Gewichte TW, IV, ST                                       | leer lassen · gleich verteilen · Vorschlag            | Vorschlag, sichtbar markiert                                                                   | [KI], Bestätigung [TR] offen |
| 21.12.2026 | Attributquellen                                           | Fitnesscheck · Trainerfeedback · Trainingsaktivität   | Nur Trainingsaktivität (Kategorie → Attribut, +1 je Woche, max. +12)                           | [KI], Bestätigung [TR] offen |
| 21.12.2026 | Sondereditionen                                           | simulieren · Vorschau · Trainer vergibt               | Vorschau mit Bedingung; nur Captain über die vorbereitete Trainer-Schnittstelle                | [KI] auf Auftrag [PL]        |

## 3. Was belegt ist und was nicht

- **[TEST]** Alle automatisierten Tests und Browserprüfungen: siehe [Testbericht 13–15](testbericht-ardor-xi-13-15.md).
- **[UX]** Zu den Paketen 13–15 gibt es **noch kein Usability-Ergebnis**. Das Aufgabenblatt für den nächsten Test:
  [aufgabenblatt-ardor-xi-13-15.md](aufgabenblatt-ardor-xi-13-15.md).
- **[HYP]** Ein Charakter mit Aura und Pakt motiviert zu regelmässigem Training, ohne Druck aufzubauen.
- **[HYP]** 3–5 Minuten reichen für das Erwachen; die Auswertung wird verstanden und nicht als Diagnose gelesen.
- **[HYP]** Getrennte Werte (XP, Saisonpunkte, OVR, Trophäen) verwirren nicht.
- **[HYP]** Die freiwillige Teammeldung eines Aufstiegs wird geschätzt und nicht als Vergleich erlebt.

## 3a. Paket 16: Trainerbereich und Codex-Review (21.12.2026, Branch `feat/ardor-xi-16-quality`)

- **Ausgangsprobleme [PL]:** Aus der eigenen Erfahrung als Co-Trainer: wiederholtes Nachfragen nach Zusagen,
  unterbesetzte Helfereinsätze im Chat, Zusagen, die untergehen, kurzfristige Ausfälle und häufig wechselnde
  Positionen. Das ist eine Erfahrung, keine geprüfte Ursache und keine Bewertung bestehender Vereinslösungen.
- **[HYP]** Klare Aufgaben, Ersatzvorschläge auf der Stammposition und eine verbindlich freigegebene Woche erleichtern
  die Organisation. Prüfung: [Aufgabenblatt Trainertest](aufgabenblatt-ardor-xi-16.md).
- **Berechtigungen früher und neu:**

  | Stand             | Trainer-Bereich                                  | Trainerstimme          | Freigaben               |
  | ----------------- | ------------------------------------------------ | ---------------------- | ----------------------- |
  | bis Paket 08      | offen, ohne Login                                | –                      | ohne Angabe, wer        |
  | Pakete 10–15      | ein Trainer-Code, signiertes Cookie              | eine Stimme `trainer`  | ohne Angabe, wer        |
  | Paket 16 **[PL]** | zwei Codes (Trainer, Co-Trainer), gleiche Rechte | eine gemeinsame Stimme | mit `von` und Versionen |

- **Entscheide dieser Runde:**

  | Thema              | Alternativen                                      | Entscheid                                                     | Kennz. |
  | ------------------ | ------------------------------------------------- | ------------------------------------------------------------- | ------ |
  | Rollen             | ein Code · zwei Codes · persönliche Konten        | zwei Codes mit gleichen Rechten                               | [PL]   |
  | Umfang             | alles · P0 + P1 · P0 + P1 + Teile P2              | P0 und P1 vollständig, P2 nur bei stabilem Kern               | [PL]   |
  | Wappen             | öffentlich lassen · lokal und neutrales Abzeichen | lokal bis zur schriftlichen Freigabe; neutrales SVG-Abzeichen | [PL]   |
  | Trikotbilder       | öffentlich lassen · lokal und SVG-Figur           | lokal, Rechte ungeklärt                                       | [PL]   |
  | Testdatenbank      | Ausnahme für `npm run seed` · keine Ausnahme      | auch `npm run seed` nur auf die lokale `fcwbDB_test`          | [PL]   |
  | Erinnerungen       | Versand · vorbereiten und markieren               | nur vorbereiten und markieren, kein Versand                   | [PL]   |
  | Ort des Dashboards | `/trainer/kader` neu · oben auf `/trainer`        | oben auf `/trainer`, Adressen unverändert                     | [KI]   |

- **Verworfen oder zurückgestellt:** Demo-Rollenumschalter des Prototyps (ersetzt durch Code-Anmeldung), simulierte
  Antworten (ersetzt durch echte Formulare), Druckfenster und Exporte (offen), automatische Benachrichtigungen,
  Vereinsleitung und weitere Teams (P3).
- **Grenzen:** Wer einen Code kennt, gilt als diese Rolle. Die Spielerwahl ist frei (keine persönlichen Konten).
  Spielminuten und Trainingshinweise nur mit ausreichend bestätigten Daten.
- **Abgrenzung zur Vereinslösung:** Die App ersetzt keine Vereinssoftware; sie bündelt nur die Abläufe dieses Teams.
- **[TEST]** Ergebnisse: [Testbericht Paket 16](testbericht-ardor-xi-16.md). **[UX]** Noch kein Trainertest.
- Codex-Review des Stands `cdc3500`: acht Befunde (P1–P8), alle umgesetzt (Testbericht, Abschnitt 1). Die Codex-Note
  86/100 ist eine **subjektive technische KI-Einschätzung**, keine Bewertung durch Menschen.

## 3b. Paket 19: Endkontrolle (21.12.2026, lokal, nicht gepusht)

Grundlage ist das Entscheidregister der Projektleitung (`Prototyping/FCWB-Paket-19-Endkontrolle/07-Entscheide.md`,
ausserhalb des Repos). Es ist laut eigenem Vermerk noch mit den Originalnotizen abzugleichen.

- **Informationssuche (getrennt nach Herkunft):**
  - **[PL]** Erfahrung als Co-Trainer: häufiges Nachfragen in SpielerPlus und im Chat, zu wenige Helfer, wechselnde
    Positionen. Konsequenz: Aufgebot, Rückmeldungen, freie Plätze und Wochenziel sichtbar machen. Grenze: Wirkung mit
    dem Trainer noch nicht geprüft.
  - **[PL]** Inspiration: Life Reset für Fortschritt (Station 2), Sport-Anime als Stilreferenz, ARDOR XI mit Kristall,
    Flamme, geometrischen Linien, Nachtblau und Eisblau. Belegt durch App-Store-Screenshot und Entwürfe; **keine
    Marktanalyse**.
  - **[PL]** Eigenes Feedback ab Paket 08.5: Gelb unpassend, Dreieck wie Videostart, «Heute» soll direkt zur nächsten
    Aktion führen, Navigation mobil unten. Kein Spielerzitat.
  - **[TR]** laut Projektbericht: Start 18.01.2027, 4-3-3, positionsbezogene Fitness, Schwächen, Regeneration,
    Auslassen neutral ohne Statuspunkte. Gesprächsnotizen sind noch zu prüfen.
  - **[UX]** Frühere Runde: T2 übersah den Einstieg zur Ersatzaktivität (zu Hause, ohne Live-Beobachtung). T1 und E1
    sind dieselbe Person in zwei Rollen. Erneuter Erfolg offen.
- **Gestaltungsalternativen:**

  | Thema                | Alternativen                                                             | Gewählt                                                                                                  | Kennz.                                       |
  | -------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
  | Profilfragebogen     | immer offen · eigene Seite · eingeklappt                                 | eingeklappt hinter «Trainingsprofil bearbeiten», offen beim ersten Start, bei Fehlern und per Direktlink | [KI]-Vorschlag, im Plan von [PL] freigegeben |
  | Trainer-Dashboard    | Aufgaben nach Dringlichkeit neu ordnen · Hauptaktion auf die Terminkarte | Hauptaktion auf die Terminkarte wie im Prototyp `Trainer.html`; Aufgabenliste bleibt                     | [KI]                                         |
  | Persönliches Porträt | in der App bei Profilzuordnung · separate Privatvorschau                 | separate Privatvorschau, weil die Spielerwahl frei ist und keine eindeutige private Zuordnung besteht    | [PL]                                         |

- **Umsetzung:** [profil/+page.svelte](../src/routes/profil/+page.svelte) (`<details>` mit Tastaturbedienung),
  [trainer/+page.svelte](../src/routes/trainer/+page.svelte) (Terminkarte, Untertitel des Bereichs statt Spielername).
  Ausserdem README Kap. 4.1.8–4.1.18 exakt nach dem Schema der Vorlage und eine Befundübersicht in Kap. 3.5.
- **[TEST] Wirkung, soweit belegt:** E2E-Tests für eingeklappt, Tastatur, Fehlerfall und Direktlink
  ([profil.spec.js](../tests/e2e/profil.spec.js)); axe und 360 px für alle Seiten
  ([design.spec.js](../tests/e2e/design.spec.js)); Screenshots aller Hauptreiter in
  [screenshots/ardor-xi-19](screenshots/ardor-xi-19). Ergebnisse: [Testbericht Paket 19](testbericht-ardor-xi-19.md).
- **[UX]** Zu Paket 19 gibt es **kein Ergebnis mit Menschen**. Beide Änderungen sind keine bestätigten
  Nutzeranforderungen.
- **Ausblick [PL]:** Die eigene Figur bleibt vorerst in der separaten Privatvorschau ausserhalb der App. Erst mit
  persönlichen Zugängen (Login pro Spieler) liesse sich ein Porträt eindeutig einer Person zuordnen und freiwillig in
  der App anzeigen, weiterhin ohne Upload, Export und Teamansicht.

## 3c. Paket 21: Feinschliff vor der Nutzerevaluation (22.12.2026, lokal, nicht gepusht)

- **[PL] Auslöser:** Sechs Eigenbeobachtungen beim Durchklicken und die Erkenntnis, dass sich Testpersonen mit
  gemeinsamen Beispielspielern gegenseitig beeinflussen.
- **[PL] Entscheid:** Eigene Demo zuerst, danach Trainerbereich, Positionen, Quiz, Figuren und Einführung.
- **Umsetzung und Nachweis:** Tabelle «Vom Befund zum Nachweis» in den [Designentscheiden 21](designentscheide-21.md),
  Ergebnisse im [Prüfbericht](testbericht-ardor-xi-21.md).
- **[UX]** Noch kein Ergebnis mit Menschen. Die Nutzertests folgen am 23. und 24.12.2026.

## 3d. Paket 22: Rückmeldungen und Einstieg (22.12.2026, lokal, nicht gepusht)

- **[UX] Auslöser:** Fünf schriftliche Rückmeldungen. Mehrfach genannt: zu viele Fragen (T4, T7) und unklare Wege
  (T3, T7). «Heute» wurde als übersichtlich gelobt (T4).
- **[PL] Gestaltung in vier Schritten:** erster Ansatz (A), andere Figur (B), deutlicher Anime-Stil (C), mehr Ausdruck
  und Aura (D). Ich gab die Richtung vor, ChatGPT erzeugte die Bilder
  ([Ablauf](designentscheide-22.md#startbild-vier-varianten-und-auswahl)).
- **[PL] Entscheid:** Startseite nach Variante D, Kurzfassung mit neun Fragen, ein Übungsmuster in Bildern. «Heute»
  bleibt, wie es ist.
- **Umsetzung und Nachweis:** [Designentscheide 22](designentscheide-22.md), [Prüfbericht](testbericht-ardor-xi-22.md).
- **[UX]** Die Wirkung ist noch nicht mit Menschen geprüft.

## 3e. Paket 28: einfachere Oberfläche (29.12.2026, auf PR #59, CI bestanden)

- **Auslöser:** [UX] N3 weiss nicht ganz, was angezeigt wird und «was für was ist». [PL] Beim eigenen Benutzen fiel mir dasselbe auf.
- **[PL] Persönliche Produktentscheidung des Projektverantwortlichen:** vereinfachen, wichtigste Aktionen hervorheben, Orientierung verbessern, visuelle
  Identität behalten ([Wortlaut](designentscheide-28.md#mein-entscheid)).
- **[KI]** Claude Code hat die einzelnen Änderungen vorgeschlagen und umgesetzt.
- **[TEST]** [Prüfbericht 28](testbericht-ardor-xi-28.md). **[UX]** Erste Rückmeldungen: [Kapitel 3h](#3h-abschlusstest-mit-paket-30-30122026).

## 3f. Paket 29: Final Design (29.12.2026, auf PR #59)

- **Auslöser:** [UX] N3, F1 und F5 zur Orientierung. [PL] Durchsicht aller Bildschirme von Paket 28 mit ChatGPT.
- **[PL] Entscheid:** eine Hauptaktion pro Bildschirm, ein sichtbarer Spielertyp, Trainerbereich nach Aufgaben geordnet ([Designentscheide 29](designentscheide-29.md)).
- **[KI]** Claude Code hat umgesetzt und geprüft. **[TEST]** [Prüfbericht 29](testbericht-ardor-xi-29.md).
- **[UX]** Erste Rückmeldungen: [Kapitel 3h](#3h-abschlusstest-mit-paket-30-30122026).

## 3g. Nachweise vervollständigen (29.12.2026, lokal)

Vor der Abgabe habe ich keine neuen Funktionen mehr verlangt, sondern geprüft, ob alle Anforderungen belegt sind.

- **Gefunden:** Die Issue Map aus SW14 fehlte, Projektorganisation, Expertenreview und KI-Workflow waren nicht nach Schema beschrieben, die Personas standen nur in der Übungsabgabe.
- **Ergänzt:** [Issue Map](usability/issue-map.md) (nachträglich), README 4.2.4 bis 4.2.6, [Personas](personas.md), [Übungsabgleich](uebungsabgleich.md).
- **Berichtigt:** eine unbelegte Aussage zum [Datenbanktreiber](sicherheit-datenbanktreiber.md) und eine defekte Tabellenzeile im README (Kapitel 6.1, tatsächlich erst bei der Schlusskontrolle behoben).
- **An der App nur zwei Dinge:** kleinere Trikotbilder und eine Zeile auf der Startseite, die auf sehr schmalen Handys zu breit war. Die CI hatte das gemeldet, lokal war es wegen einer anderen Schrift nicht sichtbar.
- **Offen geblieben:** ein Test mit Menschen, der [Screenreader-Test](usability/screenreader-test.md) und die Befunde R2-3, R2-6, R2-10 und R2-15. _Nachtrag 30.12.2026: R2-3, R2-6 und R2-10 sind mit Paket 30 umgesetzt, der Test heisst jetzt [Abschlusstest](usability/abschlusstest-30.md). Nachtrag 01.01.2027: Den Screenreader-Test habe ich als [Selbsttest mit VoiceOver](usability/screenreader-test.md#ergebnis) gemacht._

## 3h. Abschlusstest mit Paket 30 (30.12.2026)

- **[PL]** Ich habe den Test mit einem Spieler (Z1) und dem Trainer der 2. Mannschaft (TR-Z1) selbst durchgeführt. Die Regeln für die Auswertung habe ich am 30.12.2026 bestätigt.
- **Art:** mündliche, aufgabenbasierte Usability-Evaluation mit qualitativer Nachbefragung. Aus Zeitgründen gibt es keine ausgefüllten Testbögen, die Ergebnisse habe ich nachträglich zusammengefasst.
- **[UX]** Der Trainer löste seine vier Aufgaben laut meiner Erinnerung ohne Hilfe. Z1 erledigte und korrigierte selbstständig, brauchte aber eine Erklärung, um zu verstehen, was andere von ihm sehen. Er nennt die App übersichtlich und verständlich, auch der Haupttyp war zuerst unklar. _Berichtigt am 30.12.2026, vorher stand hier «alle Aufgaben ohne Hilfe»._ Der Trainer wünscht sich später Übungsvideos ([Ergebnisse](usability/abschlusstest-30.md#ergebnisse)).
- **Der rote Faden:** Orientierung fehlte in Runde 1 (P1), im Folgetest (F1, F5) und im Nachtest (N3). Daraus entstand der Entscheid, zu vereinfachen statt auszubauen. Der erste neue Spieler danach nennt dieses Problem nicht mehr. Das ist ein
  Einzelfall und kein Beweis.
- **[PL] Entscheid:** keine neuen Funktionen vor der Abgabe, Übungsvideos kommen in den Ausblick. Die Erklärung zum Haupttyp bleibt unverändert, weil sie genügte.
- **Was ich beim nächsten Mal anders machen würde (Vorschlag der KI, von mir bestätigt am 30.12.2026):** die Ergebnisse pro Aufgabe sofort notieren und den SUS vor dem Gespräch ausfüllen lassen. Ohne Protokoll fehlen Umwege, Zeiten und SUS.

## 3i. Veröffentlichung (01.01.2027)

- **[PL]** PR #59 gemergt, beide Trainer-Anmeldungen und Workflow C auf der Live-App selbst geprüft.
- **[TEST]** Claude Code prüfte die Spieleransicht live mit einer eigenen Demo-Kopie, danach sieben öffentliche Seiten mit Lighthouse ([Messung 10](lighthouse/README.md#messung-10--veröffentlichte-app-01012027)).
- **Zwei Schritte statt einem:** Der Co-Trainer-Code war zuerst gleich wie der Trainer-Code, und die App ignoriert einen gleichen Code absichtlich. Nach der Änderung brauchte es einen zweiten Build, weil geänderte Werte bei Netlify erst mit einem neuen Deploy gelten.
- **Seither eine Korrektur an der App:** Das Abzeichen von Netlify verdeckte auf dem Handy «Team» und «Profil». Die Navigation lässt jetzt Platz dafür ([Frage 86](offene-fragen.md), [Befund L-1](testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027)). Sonst nur Dokumentation.
- **Abgabevideo:** selbst gesprochen, mit Codex aufgenommen und geschnitten ([KI-Logbuch](ki-einsatz.md#abgabevideo-01012027)).

## 4. Persönliche Reflexion (für die Projektleitung)

Die Antworten stammen von mir (27., 29. und 30.12.2026), sprachlich mit KI bearbeitet. Ausführlich:
[README 6.3](../README.md#63-reflexion).

- **Was hat sich vom Trainingstagebuch bis ARDOR XI für mich am stärksten verändert?** Zuerst wollte ich nur eine einfache App, die funktioniert. Durch Interviews,
  Tests und Gespräche konnte ich viel mehr eigene Ideen entwickeln und umsetzen, als ich erwartet hätte.
- **Was würde ich heute anders machen?** Früher mehr Informationen sammeln und regelmässig kurz testen. Dann wären die grossen Designänderungen gegen Ende
  kleiner geworden. Verbrauch, Kosten und Nutzungslimits kläre ich am Anfang.
- **Wo hat die KI geholfen?** Beim Programmieren, bei Ideen, Bildern, Tests und Dokumentation.
- **Was habe ich korrigiert?** Die Trikotentwürfe mehrmals. Überladene Varianten mit zu viel Gold habe ich abgelehnt.
- **Welche Alternative habe ich verworfen?** Für SSS die goldenen Fassungen zugunsten von Diamantweiss
  ([Verlauf](designentscheide-23.md)).
- **Was nehme ich aus dem [Nachtest](usability/nachtest.md#erkenntnisse) mit?** Die App hat viele sinnvolle Funktionen, aber nicht alle wissen, wo sie
  anfangen sollen. Darum habe ich die Oberfläche vereinfachen lassen.
- **Was hat mich in den Tests überrascht?** Das positive Feedback. Ich dachte anfangs, dass die meisten keine Lust hätten, die App auszuprobieren. Das Interesse aus dem
  Verein kam informell, ausserhalb der Usability-Tests, und ist keine Zusage.
