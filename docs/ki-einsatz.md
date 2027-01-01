# KI-Logbuch (Grundlage für README Kapitel 6 «KI-Deklaration»)

Laufend geführt: Was hat die KI gemacht, was habe ich selbst entschieden und geprüft, was lief gut, was nicht.

## Eingesetzte Tools

| Tool / Modell                                                            | Wo eingesetzt              | Wofür                                                                                                      |
| ------------------------------------------------------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Claude (Anthropic), Modell Claude Opus 5.5, Claude-App mit Ordnerzugriff | Übung 11 / Implementierung | Plan, Code, Doku-Entwürfe, Erklärungen                                                                     |
| Claude                                                                   | Übungen 8–10               | Ideen vergleichen, Texte überarbeiten, Flowchart                                                           |
| Figma                                                                    | Übung 10                   | Mockup, **ohne** KI-Funktionen                                                                             |
| Codex (OpenAI), Modell nicht im Bericht angegeben                        | Paket 08.5, 20.12.2026     | Technische Review von `ab0d22b` (Belege)                                                                   |
| Claude Code (Desktop-App), Modell Claude Opus 5.5                        | ab 04.12.2026              | Umsetzung, Tests, Doku-Entwürfe                                                                            |
| Claude Code (Desktop-App), Modell Claude Opus 5.6                        | ab 22.12.2026              | Pakete 22 bis 29, Redesign                                                                                 |
| Codex (OpenAI), Modell nicht ausgewiesen                                 | Pakete 16–18, 27.12.2026   | Review, visuelle Überarbeitung, Vorprüfung für die Abgabe                                                  |
| ChatGPT (OpenAI), Modell nicht ausgewiesen                               | Dezember 2026              | Bilder der fiktiven Figuren und Startbild; am 27.12.2026 sprachliche Hilfe bei Reflexion und Eigenleistung |

## Logbuch

### 29.11.2026 – Plan (Plan-first)

- **Mein Auftrag:** Ausführlicher Prompt mit App-Idee, Mindestumfang aus Übung 11, Regeln (Secrets nie ins Repo, keine Dependencies ohne Rückfrage, Logins mache ich selbst) und Verweisen auf die Kursunterlagen.
- **Was die KI gemacht hat:** Übung 11, Folien SW11, Netlify-Tutorial, Code von Übung 6 und meine Abgaben (Übungen 8–10) gelesen. Plan mit Routen, Komponenten, Datenmodell und Arbeitspaketen vorgeschlagen und drei offene Entscheide gestellt.
- **Was ich entschieden habe:** Plan freigegeben und die drei offenen Entscheide beantwortet (Vorschlag 1 übernommen, Punkt 3 zugestimmt, Arbeiten mit Computersteuerung statt Terminal).

### 29.11.2026 – Umsetzung durch den Agenten

- **Arbeitsteilung:** Der Agent hat den Code nach dem freigegebenen Plan geschrieben. Ich habe die Vorgaben gemacht, die App gestartet, getestet und deployt; Review und Vertiefung der Theorie übernehme ich selbst.
- **Was die KI gemacht hat:**
  - Konfiguration: `package.json` (Versionen wie in Übung 6), `vite.config.js` mit Netlify-Adapter, `netlify.toml`, `src/env.js`, `.env.example`, `.gitignore`.
  - Logik: `src/lib/db.js` (alle MongoDB-Zugriffe), `status.js`, `validation.js`, `meldungen.js`.
  - 7 Komponenten und 5 Seiten (Wochenübersicht, Detail, Trainer-Liste, Erfassen, Bearbeiten) plus Fehlerseite.
  - `scripts/seed.js` mit Beispieldaten, `AGENTS.md`, `CLAUDE.md`, README-Entwurf.
- **Einschränkung:** Der Agent hatte kein Terminal auf meinem PC und konnte den Code nicht selbst ausführen. Das Grundgerüst entstand deshalb nicht mit `npx sv create`, sondern nach dem Muster der Kurslösung (Übung 6). Fehler zeigten sich erst bei meinen Tests und wurden dann gemeinsam behoben.
- **Was ich selbst gemacht/geprüft habe:**
  - [x] `npm install`, `npm run seed`, `npm run dev` über die Setup-Skripte ausgeführt. Fehler: Node.js/Git fehlten, MongoDB-Port im WLAN blockiert (`ETIMEDOUT`), falsches Passwort (`bad auth`); alle gelöst (siehe «Setup, Deployment und Live-Test»).
  - [x] Workflow A durchgespielt (erledigt → Rückgängig → erledigt → «Wieder als offen markieren»): Meldungen korrekt, Zähler 1 → 2 → 1 von 3, nächste Einheit wird aktualisiert.
  - [x] Workflow B durchgespielt (auslassen → Rückgängig; auslassen → Karte antippen → wieder offen): «Stabilität» danach wieder «Offen».
  - [x] Formular mit leeren und falschen Eingaben getestet: leer → «Bitte prüfe die markierten Felder (6)» plus Meldung am Feld; zu kurzer Titel, Dauer 200, ungültiges Ziel → passende Fehler; Eingaben bleiben erhalten; nur Schritt 2 ausgefüllt wird akzeptiert (mind. 1 Schritt).
  - [x] Einheit erfasst: «Testeinheit Koordination» (Samstag, 10 Min., Zuhause) erscheint im Trainer-Bereich und in der Wochenübersicht, Zähler «1 von 4». Bearbeiten-Seite zeigt die Werte richtig vorausgefüllt.
  - [x] `.env` taucht nicht im Repo auf – `.gitignore` geprüft (`.env` und `.env.*` ignoriert, `.env.example` ausgenommen); `.env` erscheint nicht unter Source Control und ist auf GitHub nicht vorhanden (404)
  - [x] Deployt und auf Handy und Computer angeschaut (Befunde siehe «Verbesserungen aus meinem Selbsttest»)
  - [ ] Code gelesen: Welche Stellen verstehe ich noch nicht? (→ im Lernchat nachholen)

### 29.11.2026 – Benchmark und Entscheide

- **Was die KI gemacht hat:** Web-Recherche zu 8 Apps (App Stores, Herstellerseiten), Benchmark-Tabelle und Positionierung für README 3.1, drei Erweiterungsvorschläge.
- **Was ich entschieden habe:** Alle drei Erweiterungen freigegeben (Umsetzung erst nach stabilem Mindestumfang). Abweichung von `npx sv create` akzeptiert, da die Übung dies nur empfiehlt.

### 29.11.2026 – Setup, Deployment und Live-Test

- **Hilfsskripte:** Weil der Agent nicht im Terminal arbeiten konnte, hat er kommentierte Setup-Skripte geschrieben (heute in `scripts/`), die ich selbst starte. Ihre Ausgabe landet in Log-Dateien (nicht im Repo), die der Agent auswerten konnte. Den Connection-String trage ich selbst in `.env` ein.
- **Probleme und Lösungen:**
  - Node.js und Git fehlten, die Installation brauchte Admin-Rechte → portable Versionen ohne Admin-Rechte.
  - `ETIMEDOUT :27017`: Das WLAN blockierte den MongoDB-Port → Test über einen anderen Netzwerkzugang.
  - `bad auth`: Zugangsdaten passten nicht → Datenbank-Passwort in Atlas neu gesetzt.
- **Browser (nach meinem Login):** Der Agent hat Atlas-Einstellungen geprüft, das GitHub-Repo angelegt und das Netlify-Projekt eingerichtet (Build-Einstellungen, Variablenname `DB_URI`). Den geheimen Wert von `DB_URI` habe ich selbst eingetragen.
- **Live-Test durch den Agenten (Handy-Format 375 × 812):** Daten aus MongoDB ✔ · Workflow A ✔ · Workflow B ✔ · leeres Formular → 6 Fehlermeldungen am Feld ✔ · Einheit bearbeiten → Erfolgsmeldung ✔.
- **Was ich selbst geprüft habe:** Atlas, GitHub und Netlify selbst eingeloggt und den Wert von `DB_URI` selbst eingetragen. Live-App am 30.11. auf Handy und Computer angeschaut und Workflow A und B auf dem Handy durchgeklickt (siehe Selbsttest unten).

### 30.11.2026 – Korrekturen nach erstem Review

- **Feedback:** 1) «Heute» stand bei einer Einheit, die für einen anderen Wochentag geplant war. 2) Hilfsskripte lagen im Hauptordner. 3) Mehr kleine Commits, damit der Arbeitsprozess sichtbar ist.
- **Änderungen:** Wochentag wird in Europe/Zurich berechnet; «Heute» nur am geplanten Tag, sonst «Nächste» bzw. «Nachholen». Skripte nach `scripts/` verschoben. Regel «ein Commit pro Arbeitsschritt» in `AGENTS.md`.
- **Lerneffekt:** Die vereinfachende Annahme aus dem Plan («Heute = nächste offene Einheit») hatte ich mitgetragen. Erst der Blick von aussen zeigte, dass sie Nutzende verwirrt.
- **Commit-Historie:** Die Commits `1af8807`, `822f374`, `d9e10d0` und `ae8dc52` enthalten diese Korrekturen, tragen aber wegen eines veralteten Hilfsskripts die Messages früherer Commits. Ich habe die Historie bewusst nicht per Force-Push umgeschrieben und halte die Zuordnung hier fest. Das Skript wurde danach entfernt; seither committe ich selbst in VS Code.

### 30.11.2026 – Zweites Review und 10 Arbeitspakete

- **Vorgehen:** Ich habe Repo, Code und Live-App in einem separaten Claude-Chat gegen die Bewertungsgrundlagen prüfen lassen. Daraus entstanden 10 Arbeitspakete. Der Agent hat jeweils die Änderung umgesetzt und eine Commit-Message vorgeschlagen; **ich habe jedes Paket selbst geprüft und in VS Code committet**.
- **Wichtigste Befunde:** Commit-Historie; Meldung aus der URL konnte dem echten Status widersprechen; englische 404-Seite; «Stark!» auch ohne erledigte Einheiten; «ausgelassen» grün wie ein Erfolg; schwacher Fokusring; keine Löschfunktion; keine Tests.

  | Paket | Commit    | Änderung                                                                   |
  | ----- | --------- | -------------------------------------------------------------------------- |
  | 1     | `900954e` | Alte Hilfsskripte entfernt                                                 |
  | 2     | `ed144c8` | Meldung nur, wenn sie zum aktuellen Status passt                           |
  | 3     | `7d7c5ae` | Deutsche Texte für 404 und Serverfehler                                    |
  | 4     | `6419cbc` | «Stark!» nur, wenn alles erledigt ist (enthält auch eine README-Anpassung) |
  | 5     | `119721b` | Neuer Meldungstyp `info` (grau) nach «ausgelassen»                         |
  | 6     | `4549c57` | Fokusring mit genügend Kontrast (6.3:1, im Header 4.8:1)                   |
  | 7     | `c197729` | Ausgeschriebene Wochentage («Nächste · Mittwoch»)                          |
  | 8     | `a76afa5` | Einheit löschen mit Bestätigungsschritt                                    |
  | 9     | `5e3927b` | Vitest mit 20 Unit-Tests (neue devDependency mit meiner Zustimmung)        |
  | 10    | `30f8229` | Doku: AGENTS.md, README, Logbuch                                           |

- **Prüfungen:** `npm run test` auf meinem PC: 20 Tests bestanden. Löschen live geprüft (Testeinheit erfasst, bestätigt, gelöscht). Deutsche 404-Seite live geprüft.
- **Was ich selbst geprüft habe:** Jedes Paket vor dem Commit in VS Code angeschaut und selbst committet. `npm run test` auf meinem PC: 20 Tests bestanden. Beim Löschen erscheint zuerst die Sicherheitsabfrage.

### 30.11.2026 – Verbesserungen aus meinem Selbsttest

- **Mein Selbsttest (Handy und Computer):** Hinweistext im Trainer-Bereich ohne «löschen»; Löschmeldung liess sich über eine eingetippte URL vortäuschen; auf kleinen Handys lag «Als erledigt markieren» unter dem sichtbaren Bereich; Stern bei den Schritten fehlte; Netlify-Badge verdeckt Buttons.
- **Was der Agent geändert hat:** Hinweistext ergänzt; Löschmeldung nur noch über ein kurzlebiges Cookie der echten Lösch-Aktion (plus Unit-Test, jetzt 21 Tests); Aktionsleiste auf der Detailseite bleibt unten sichtbar, Buttons nebeneinander; Stern bei «Schritte».
- **Commits:** `44cc5c3` (Hinweistext). Die übrigen Änderungen (Formular, Löschmeldung, Detailseite, Doku) sind gemeinsam im Commit `c02a81e` gelandet, weil beim Committen noch alle Dateien vorgemerkt waren; die Message nennt nur den Stern bei den Schritten. Bereits gepusht, deshalb nicht umgeschrieben.
- **Live geprüft durch den Agenten (360 × 640):** Eingetippte Lösch-URL zeigt keine Meldung ✔ · neuer Hinweistext ✔ · Aktionsleiste unten sichtbar ✔.
- **Netlify-Badge:** Netlify zeigt es bei neuen Gratis-Projekten allen Besuchenden; ausblenden geht nur mit bezahltem Plan. Lösung: unten 64 px frei (`--platz-unten` in `app.css`), Commit `8cb771f`.
- **Was ich selbst geprüft habe (Startseite, Formular, Bearbeiten-Seite, Fehlerseite; Handy und Computer; nichts gelöscht oder abgeschickt, damit die Daten unverändert bleiben):**
  - Funktioniert: falsche URL → passende Fehlerseite; Bearbeiten-Seite mit richtig vorausgefüllten Werten; Sicherheitsabfrage vor dem Löschen; Sprache Deutsch (Schweiz); Beschriftungen korrekt den Feldern zugeordnet; keine Fehler in der Browser-Konsole.
  - Gefunden und behoben: Hinweistext ohne «löschen»; Löschmeldung per URL vortäuschbar; Buttons auf kleinem Handy nicht sichtbar; Netlify-Badge verdeckt Buttons und den Link «Zum Trainer-Bereich»; Stern bei Schritt 1 fehlte.
  - Kein Fehler: Pflichtfelder werden nicht vom Browser geprüft – das ist Absicht (`novalidate`, Prüfung auf dem Server mit deutschen Meldungen).
  - Als Verbesserungsvorschläge für die Evaluation festgehalten: Pfeil auf den Karten wirkt wie Teil des Status (besser separat rechts); Datum der Woche fehlt (z. B. 30.11.–06.12.); persönlicher Fokus wiederholt den Titel der nächsten Einheit; «Hallo Abilasan» passt nicht zum «Beispielspieler» im Trainer-Bereich.
  - Workflows A und B, Formular-Fehlermeldungen und Erfassen einer Einheit: funktionieren (Details in der Checkliste oben). `npm run test`: 21 Tests bestanden.
  - Neue Beobachtungen: Nach einem Formularfehler springt der Fokus auf dem Handy nicht zum ersten fehlerhaften Feld (Verbesserungsvorschlag). Während meines Tests wechselte «Antritt und Sprint» auf «Ausgelassen», ohne dass ich sie angetippt hatte – vermutlich hat gleichzeitig jemand anderes die App benutzt. Ohne Login teilen sich alle dieselben Daten: eine bewusste Einschränkung des Prototyps, die ich vor Tests mit `npm run seed` zurücksetze.

### 30.11.2026 – Passwort, Netlify-Credits und Abo

- **Was passiert ist:** Auf einem Screenshot an den Agenten war ein Teil meines Datenbank-Passworts aus der `.env` sichtbar. Der Agent riet mir, das Passwort zu ändern, ohne vorher zu prüfen, ob Netlify noch deployen kann. Nach dem Wechsel zeigte sich: Durch die vielen kleinen Commits hatte das Projekt alle 300 Gratis-Credits des Monats verbraucht (20 Deploys × 15 Credits). Neue Deploys waren bis 6.12. gesperrt, die Live-App hatte aber noch das alte Passwort gespeichert und zeigte deshalb «500 Internal Error» (Netlify-Log: `bad auth`). Ein Zurücksetzen auf das alte Passwort klappte nicht, weil es nicht mehr auffindbar war.
- **Lösung:** Ich habe den Netlify-Plan für einen Monat auf «Personal» erhöht, in Atlas ein neues Passwort gesetzt und es selbst in `.env` und Netlify eingetragen. Nach einem neuen Deploy lief die App wieder. Das Abo habe ich gleich wieder gekündigt (Wechsel zurück auf Free nach Ablauf des Monats).
- **Aufräumen vor der Abgabe:** Testeinheit gelöscht und «Antritt und Sprint» wieder auf «Offen» gesetzt (Ausgangslage: 3 Einheiten, 1 erledigt).
- **Lerneffekt:** Passwörter gehören weder in den Chat noch auf Screenshots, auch nicht teilweise. Vor einer Änderung an Zugangsdaten zuerst prüfen, ob ein Deploy möglich ist. Und: Jeder Push löst auf Netlify einen Build aus, der Credits kostet. Viele kleine Commits sind gut für Git, Doku-Änderungen fasse ich deshalb künftig in einem Commit zusammen.

### 04.12.2026 – Profi-Werkzeuge: Lint, E2E-Tests, CI, Robustheit

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, diesmal **mit Terminal** auf meinem PC (Node.js, Git, npm, Playwright selbst ausgeführt).
- **Mein Auftrag:** Projekt für die finale Abgabe stabil, testbar und dokumentiert machen (ESLint/Prettier, Playwright-E2E mit eigener Test-DB, GitHub Actions, Netlify Deploy Previews, Robustheit/A11y/Lighthouse, Issues pro Arbeitspaket, Doku, Usability-Testplan).
- **Vorgehen:** Plan-first. Der Agent las `AGENTS.md`, README und Logbuch und zeigte einen Plan. Vor dem Umsetzen hat er mir vier Entscheide vorgelegt.
- **Was ich entschieden habe:**
  - Der Agent committet selbst kleine Schritte mit Issue-Nummer. Die Regel in `AGENTS.md` wurde angepasst; ich prüfe und merge den Pull Request.
  - GitHub-CLI installieren, Issues per Befehl.
  - Alles auf dem Branch `chore/profi-tooling` mit **einem** Pull Request, wegen der Netlify-Credits (siehe 30.11.).
  - E2E-Tests in GitHub Actions gegen einen MongoDB-Container statt Atlas, also ohne Secret.
  - Neue devDependencies freigegeben: ESLint, Prettier, svelte-check, Playwright, axe.
- **Was die KI gemacht hat:**
  - ESLint/Prettier via `npx sv add`, `svelte-check`, Scripts `lint`/`format`/`check`; 15 Lint-Befunde behoben bzw. begründet abgeschaltet.
  - Neue Variable `DB_NAME` (Standard `fcwbDB`). Die E2E-Tests setzen `fcwbDB_test` vor **jedem** Test zurück. Schutz: Der Testspieler heisst «Testspieler»; zeigt die App «Hallo Abilasan», bricht der Test vor dem ersten Klick ab. Die Live-Daten bleiben so unberührt.
  - 14 Playwright-Tests (Workflows A–C, Navigation, Fehlerseiten, «Heute»-Label mit festem Wochentag, axe-Barrierefreiheit), je auf iPhone 13 und Desktop.
  - GitHub-Actions-Workflow; `netlify.toml` mit eigener Preview-Datenbank und ohne Build bei reinen Doku-Änderungen.
  - Robustheit: Ladebalken, gesperrte Buttons beim Speichern, Fokus aufs erste fehlerhafte Feld, klarere Leer- und Fehlerzustände, 404 statt 500 bei gelöschten Einheiten.
  - Lighthouse-Messung (`docs/lighthouse/`), Screenshots per Playwright, Usability-Testplan, README/AGENTS.md aktualisiert. `.bat`-Skripte entfernt.
- **Gute Situation:** Die automatischen Tests fanden echte Probleme, die beim Durchklicken nicht auffielen:
  - Die kleine Zeile im blauen Header hatte zu wenig Kontrast (4.2:1, nötig 4.5:1).
  - Auf dem iPhone (WebKit) gehen Eingaben verloren, wenn man tippt, bevor die Seite ganz geladen ist.
- **Schlechte Situation:**
  - Der erste Testlauf hing 3 Minuten, weil Playwright auf die Startseite wartete, die mit der noch leeren Test-DB einen Fehler 503 lieferte. Lösung: Auf das Favicon warten.
  - Der erste Plan sah vor, `DB_NAME` für Deploy Previews in `netlify.toml` zu setzen. Beim Umsetzen fiel auf, dass Netlify diese Werte nur beim Build kennt, nicht zur Laufzeit der Server-Funktion: Die Preview hätte in die **Live-DB** geschrieben. Lösung: `DB_NAME` wird beim Build fest eingebaut. Das hat der Agent im Build-Output nachgeprüft (`fcwbDB` bzw. `fcwbDB_preview`).
- **Was ich selbst geprüft habe:** Bei Netlify selbst eingeloggt (Deploy Previews), den Diff in den Pull Requests #7 und #8 auf GitHub gelesen, das grüne Ergebnis der GitHub Actions (CI) gesehen, die Deploy Preview getestet und beide Pull Requests selbst gemergt.

### 06.12.2026 – Erweiterung «Motivation und eigene Aktivitäten» (README 4.1.1)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal und Websuche.
- **Mein Auftrag:** Level-System (XP, Level, Abzeichen, Wochen-Serie mit Pause), Feedback zur Übung und eigene Aktivität statt der geplanten Übung, begründet mit Nutzerfeedback und Psychologie; Recherche mit Quellen; Tests und Doku.
- **Vorgehen:** Plan-Modus. Der Agent las `AGENTS.md`, README und Logbuch, fragte mich nach vier Entscheiden (siehe unten), recherchierte per Websuche (Selbstbestimmungstheorie, Overjustification, Dark Patterns, Ranglisten, Statos/LifeUp/Duolingo) und legte einen Plan mit Datenmodell, Regeln und Tests zur Freigabe vor.
- **Was die KI gemacht hat:**
  - Recherche zusammengefasst in [motivation-recherche.md](motivation-recherche.md) und daraus Designregeln abgeleitet (XP = Trainingszeit, nie Abzüge, keine Rangliste, Wochen- statt Tages-Serie, Pause-Woche).
  - Logik als reine Funktionen in `src/lib/belohnung.js` (kein Ereignis-Log, damit «Rückgängig» konsistent bleibt), neuer Status «Ersetzt», zwei Formulare mit Server-Validierung, Fortschrittsseite, Rückmeldungen im Trainer-Bereich.
  - 26 neue Unit-Tests (jetzt 51) und 11 neue E2E-Tests (jetzt 25 × iPhone/Desktop), Screenshots, README 2/3.3/3.4/4.1.1, Testplan S8–S10.
- **Gute Situation:** Die Feier beim Levelaufstieg wird aus den Daten berechnet (Level mit vs. ohne die eben erledigte Einheit). Dadurch stimmt sie auch nach dem Neuladen und verschwindet nach «Rückgängig», ohne zusätzlichen Zustand – passend zur Regel aus Übung 10, dass Meldungen zum Stand passen müssen.
- **Schlechte Situation:**
  - Der erste E2E-Lauf fand im Trainer-Bereich einen fehlenden Leerschlag («60 Min.– «Notiz»»): Svelte entfernt Leerzeichen am Rand von `{#if}`-Blöcken. Behoben mit einer kleinen Hilfsfunktion.
  - Auf den ersten Screenshots war die Erfolgsmeldung mit Feier zu schmal und die Feier-Zeile halb durchsichtig (Animation mitten im Ablauf fotografiert). Behoben: Buttons unter den Text, Screenshots mit «Bewegung reduzieren».
  - Auf `main` lagen Commits mit Verweisen auf «#9»/«#10», die es als Issues noch nicht gab; die neuen Issues erhalten diese Nummern.
- **Was ich entschieden habe:** Die Ideen (Level-System, Feedback an den Trainer, eigene Ersatz-Aktivität) habe ich selbst eingebracht. Bewusst nur positive Belohnung, keine Strafen oder Schuldmeldungen (Stand vor dem Usability-Test; kann nach den Resultaten angepasst werden).
- **Was ich selbst geprüft habe:** Deploy Preview auf dem Handy getestet.

### 06.12.2026 – Erweiterung «Trainingspläne nach Profil und Position» (README 4.1.2, Phase 1)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal, Websuche und Browser-Fenster.
- **Mein Auftrag:** Spielerauswahl und Profil, Übungsbibliothek mit Quellen, Planvorlagen über 10 Wochen, automatische Auswahl nach Ort, Niveau und Position, Trainer weist Pläne zu und tauscht Übungen, Gesundheitshinweis; Recherche, Tests, Doku nach Schema, neue Szenarien und SUS für den Usability-Test. Regeln: Issue pro Arbeitspaket, Feature-Branch, kleine Commits, keine neuen Dependencies, Logins mache ich selbst.
- **Vorgehen:** Plan-Modus. Der Agent fragte mich nach Entscheiden: Phase 1 schlank vor dem Test, Spielerauswahl ohne Passwort, erfundene Rollen-Namen im Seed, zuerst PR #13 mergen, mein Profil für den Seed, Planstart ab Zuweisung. Er legte die Liste der Übungen und Vorlagen zur Freigabe vor. Ich legte die Issues #14–#17 an.
- **Was die KI gemacht hat:**
  - Recherche per Websuche (u. a. FIFA 11+, Nordic Hamstring, Copenhagen Adduction, Intervalltraining, Taper, Anforderungen nach Position) in [trainingsplaene-recherche.md](trainingsplaene-recherche.md); Links einzeln geprüft.
  - 25 Übungen und 2 Vorlagen als JSON, Planungslogik in `src/lib/planung.js`, Spielerauswahl per Cookie, Profil-Formular, zwei Trainer-Seiten, Seed mit vier Beispielspielern, rückwärtskompatibel zur Live-Datenbank.
  - 23 neue Unit-Tests (jetzt 78), 7 neue E2E-Tests (jetzt 33 × iPhone/Desktop), Screenshots 13–19, README 2/3.4/4.1.2/5, Testplan S11/S12 mit SUS.
- **Gute Situation:** Die Plan-Einheiten werden erst beim Öffnen der Woche angelegt, mit einem Upsert pro Spieler, Woche und Slot. Dadurch braucht es keinen Hintergrund-Job für den Wochenwechsel, und doppelte Einheiten entstehen auch dann nicht, wenn zwei Seiten gleichzeitig laden.
- **Schlechte Situation:**
  - Ein Unit-Test zeigte, dass «Steigerungsläufe» (für mehrere Positionen) als positionsspezifisch galten und dem Flügel immer zuerst vorgeschlagen wurden. Behoben: Je weniger Positionen eine Übung hat, desto spezifischer ist sie.
  - In der Recherche stand zuerst eine falsche PubMed-Nummer (Harøy 2019) und ein nicht geprüfter FIFA-Link. Beim Nachprüfen gefunden und durch geprüfte Links ersetzt.
  - E2E-Test: «Mittel» passte auch auf «Mittelfeld». Behoben mit exakter Suche.
- **Was ich entschieden habe:** Idee selbst eingebracht; Spielerauswahl ohne Login/Passwort für den Prototyp.
- **Was ich selbst geprüft habe:** Deploy Preview von PR #18 auf dem Handy getestet.

### 06.12.2026 – Gestaltung «Trikot» (README 4.1.3)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal und Playwright für Screenshots.
- **Mein Auftrag:** Die App hochwertiger und sportlicher gestalten, ohne Struktur und Workflows des Mockups zu ändern. Design-Tokens, Header mit Logo, Karten, Status mit Icon und Text, ansprechender Fortschritt, kleine Erfolgsanimation, `prefers-reduced-motion`. Zuerst 2–3 Varianten zeigen, erst nach meiner Wahl umsetzen. Die nächste Einheit soll auf dem Handy beim Öffnen sichtbar sein.
- **Vorgehen:**
  - Der Agent baute drei Varianten der Wochenübersicht als statische Entwürfe («Stadion», «Matchday», «Trikot») und fotografierte sie im iPhone-Format.
  - Ich habe die Empfehlung des Agenten («Trikot») im Dialog übernommen, ohne die Varianten selbst zu vergleichen, das Vereinswappen freigegeben (Zustimmung des Vereins) und Issue #19 angelegt.
  - Gearbeitet wurde auf `feat/design-trikot`, ab dem Stand von PR #18; gepusht wird erst nach dessen Merge.
- **Was die KI gemacht hat:**
  - Design-Tokens in `app.css`; Header mit Streifen und Wappen; Fokus und Wochenstand in einer Karte; neue Komponente `Belohnung`; Einheiten-Karten mit Farbleiste und inline-SVG-Icons; Level-Karte unter den Einheiten.
  - E2E-Test für den Pokal an den neuen Ort angepasst; Screenshots neu, Vorher/Nachher; README 3.4.1, 4.1.1, 4.1.3, Kap. 5, Anhang.
- **Gute Situation:** Die Messung auf den Screenshots belegt den Nutzen. Die nächste Einheit begann vorher bei 723 px, jetzt bei 485 px; der sichtbare Bereich des iPhone 13 ist 664 px hoch.
- **Schlechte Situation:**
  - Beim Verkleinern des Logos schlug das Speichern fehl, das Skript lief trotzdem weiter und löschte die Original-Datei `static/images.jpeg`. Sie war noch nicht in Git, deshalb nicht wiederherstellbar.
  - Das Logo wurde aus der Kopie des Bilds im Chat neu erstellt. Seither bricht das Skript bei jedem Fehler sofort ab.
  - Helle Streifen im Header hätten den Kontrast der weissen Schrift auf etwa 4.2:1 gesenkt (unter AA). Der Agent hat es vor dem Commit nachgerechnet und auf dunkle Streifen gewechselt.
- **Was ich entschieden habe:** Zustimmung des Vereins zum FCWB-Wappen selbst eingeholt.
- **Was ich selbst geprüft habe:** Deploy Preview von PR #20 auf dem Handy getestet; Lighthouse selbst gemessen.

### 08.12.2026 – Usability-Test vorbereiten, User Stories und Kano, Abgabe-Checkliste (README 3.5, 4.2.3)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal und Websuche.
- **Mein Auftrag:** Feature-Freeze bis nach dem Usability-Test. Testplan prüfen und ergänzen (T1–T5, 25–30 Min., Rollen Spieler/Trainer, Kurzversion, Auswertung mit Erfolgs- und Hilfe-Quote, Zeit, SUS mit Einordnung, Schwere der Befunde), Moderationsleitfaden, Einverständniserklärung, Checkliste Testtag, README 3.5 als Gerüst. Als zusätzliche Methode User Stories mit MoSCoW und ein Kano-Fragebogen. Abgabe-Checkliste mit Bewertungsraster und Video-Gliederung. Keine Resultate erfinden.
- **Vorgehen:** Plan-Modus mit meiner Freigabe. Der Agent las die Anforderungen (PDF), den bestehenden Testplan, die README und die E2E-Tests und gab mir vorausgefüllte Links für vier Issues.
- **Was die KI gemacht hat:**
  - [usability-test.md](usability-test.md) ergänzt: Rollen- und Stichproben-Tabelle (inkl. «schon am Mockup-Test dabei?»), Kurzversion, Protokoll mit Erfolg ja/teilweise/nein, Fehler/Umwege und Zeit, Kano-Fragebogen mit Matrix (6.2), Auswertung 7.1–7.5.
  - Neu: [Moderationsleitfaden](usability/moderationsleitfaden.md), [Einverständniserklärung](usability/einverstaendnis.md), [Checkliste Testtag](usability/checkliste-testtag.md), [User Stories](user-stories.md), [Abgabe-Checkliste](abgabe-checkliste.md); README 3.5 (Ziele, Vorgehen, Szenarien als Plan; Resultate 🔲) und 4.2.3.
- **Gute Situation:** Beim Zuordnen der User Stories zu den E2E-Tests fielen drei Lücken auf (Inhalt der Detailseite, Teamziel, nächste Einheit ohne Scrollen). Sie sind dokumentiert statt verschwiegen; neue Tests kommen erst nach dem Feature-Freeze.
- **Schlechte Situation:** Die Grenzwerte der SUS-Adjektiv-Skala nach Bangor et al. (2009) liessen sich nicht im Original prüfen (PDF-Link der Zeitschrift lieferte 404, die gefundene Sekundärquelle nennt keine Zahlen). Der Agent hat deshalb keine Zahlen eingetragen, sondern einen 🔲-Hinweis gesetzt. Die Werte aus Tabelle 3 habe ich danach selbst geliefert; der Agent hat sie mit Quellenangabe übernommen. Ausserdem wollte er im Kriterium zu US6 zuerst behaupten, der E2E-Test prüfe auch die gefälschte Löschmeldung; beim Nachlesen des Tests korrigiert.
- **Was ich entschieden habe:** Tag `usability-v1`: auf meine Bitte vom Agenten gesetzt und gepusht; ich habe den Commit `5a19263` als getestete Version bestimmt.
- **Was ich selbst geprüft habe:** Testunterlagen gelesen (Leitfaden, Einverständnis, Checkliste, User Stories, Kano). PR #25 selbst gemergt.

### 08.12.2026 – Lighthouse und Gesamt-Check der Live-App (Issue #21)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal und Browser-Fenster.
- **Mein Auftrag:** Nach dem Merge von #20 die Live-Datenbank seeden, Lighthouse mobil messen, alle Workflows auf iPhone- und Desktop-Grösse durchspielen, Fehler als Issues melden und beheben, danach nochmals seeden. Seeden der Live-Datenbank habe ich ausdrücklich erlaubt.
- **Vorgehen:** Der Agent legte auf meinen Wunsch die Issues #21–#24 im Browser-Fenster an. Ich mergte #20. Der Seed scheiterte im WLAN (Port 27017 blockiert); ich schaltete den Handy-Hotspot ein.
- **Was die KI gemacht hat:**
  - Lighthouse mobil auf drei Seiten ([Messung 3](lighthouse/README.md)); dafür das Chromium von Playwright verwendet, weil kein Chrome installiert ist.
  - 19 Prüfschritte im Browser-Fenster ([Protokoll](gesamtcheck-2026-12.md)), dabei eine Test-Einheit erfasst und wieder gelöscht, einen Plan zugewiesen und entfernt.
  - Behoben: veraltete Meldung von `npm run seed` («1 Spieler»).
- **Gute Situation:** Die erste Messung der Wochenübersicht ergab nur 82 Punkte. Statt die Zahl zu übernehmen oder am Code zu drehen, wiederholte der Agent die Messung und las den Bericht: Ursache ist der von Netlify eingeblendete Badge, nicht die App. Alle vier Werte stehen in der Doku.
- **Schlechte Situation:** Ein Lighthouse-Lauf brach ohne Werte ab, und der leere Bericht wurde zuerst gespeichert. Beim Auslesen bemerkt, gelöscht und neu gemessen. Ausserdem zeigte erst der Live-Test, dass die Live-Datenbank seit #18 nie neu geseedet worden war; ohne den Seed hätten die Testpersonen nur «Abilasan» ohne Profil gesehen.
- **Was ich entschieden habe:** Seeden der Live-Datenbank erlaubt und den Handy-Hotspot eingeschaltet; den Seed hat der Agent ausgeführt.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 09.12.2026 – Selbstständige Sitzung: Doku, Auswertungsskript, Befunde G1/G3, Abgabe (Issues #22, #24)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal; von einer anderen Claude-Code-Sitzung gestartet, ohne Browser.
- **Mein Auftrag:** Während ich nicht verfügbar war, selbstständig arbeiten. Fragen in [offene-fragen.md](offene-fragen.md) sammeln statt warten, nichts erfinden. Feature-Freeze (`main` bleibt `usability-v1`), nichts mergen, nicht pushen, keine Live-Datenbank, kein Seed, keine neuen Abhängigkeiten. Vor jedem Commit Format, Lint, Check und Tests. Aufgaben:
  - A: Bangor-Quelle, Skizzen in README 3.2, Kap. 6 aktualisieren, Links prüfen, README gegen die Vorlage prüfen.
  - B: Auswertungsskript.
  - C: Befunde G1/G3 vorbereiten.
  - D: ZIP-Skript und Video-Gliederung.
- **Vorgehen:** Für B, C und D legte der Agent je einen Branch ab dem Tag `usability-v1` an, in eigenen Worktree-Ordnern neben dem Projekt. Grund: Das lokale `main` war veraltet, und im Projektordner sollte der Branch nicht gewechselt werden.
- **Was die KI gemacht hat:**
  - _A (`docs/usability-resultate`):_
    - vier Fotos aus der Abgabe Übung 9 unverändert als PNG in `docs/artefakte/` und in README 3.2 eingebunden;
    - README an die Vorlage angepasst (Zusatzpunkte in die vorgegebenen Felder verschoben, «Bezug zur Evaluation» beginnt mit «Nein»);
    - Kap. 6.1/6.2 aus Logbuch und Git-Verlauf ergänzt (6.3 unverändert);
    - 190 relative Links und Bilder samt Ankern geprüft: kein defekter Link;
    - Quellen (SUS, Bangor, Kano) im Anhang.
  - _B (`chore/auswertung-werkzeug`):_ `npm run auswertung` liest `docs/usability/resultate.json` und gibt die Tabellen 7.1–7.3 sowie eine Kennzahlen-Zeile für README 3.5 aus. Dazu 17 Unit-Tests mit erfundenen, klar markierten Beispieldaten.
  - _C (`fix/befunde-g1-g3`):_
    - G1: Default-Actions ohne Query für «Wer bist du?» und «Profil»;
    - G3: Leerzustand «Diese Woche ist noch nichts geplant.»;
    - je ein E2E-Test.
  - _D (`chore/abgabe-vorbereitung`):_ `npm run zip-abgabe` (ZIP per `git archive` ausserhalb des Repos, mit Inhaltsprüfung); Video-Gliederung mit Seed-Zustand, Reihenfolge und Dauer (6:30).
- **Gute Situation:** Beim Prüfen der Vorlage fiel auf, dass «Bezug zur Evaluation» die Frage der Vorlage («Falls nein: «Nein»») nicht beantwortete. Die Lösung von G1 macht die Ursache, die nur vermutet ist (Netlify hängt die Query an), unerheblich: Die Formulare senden gar keine Query mehr.
- **Schlechte Situation:**
  - Die E2E-Tests liefen nicht, weil Atlas aus dem WLAN nicht erreichbar ist. Sie müssen vor dem Push laufen (Frage 11).
  - Zweimal schrieb ein PowerShell-Befehl mit relativem Pfad in den falschen Worktree, weil .NET ein anderes Arbeitsverzeichnis hatte als die Shell. Beide Male bemerkt und mit `git restore` rückgängig gemacht; danach nur noch absolute Pfade.
  - Ein Commit auf Branch C enthielt den neuen Test an der falschen Stelle (Teil-Commit per Patch), weil eine Zeilennummer verschoben war. Beim Kontrollieren bemerkt und noch vor dem Push mit `--amend` korrigiert (nur lokal).
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 16.12.2026 – Usability-Test Runde 1 (Peer-Test) auswerten (README 3.5, Issue #22)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal.
- **Was ich selbst gemacht habe:** Den Peer-Test in der Vorlesung SW14 selbst als Testleiter mit zwei Mitstudierenden durchgeführt, die Protokolle von den Testpersonen ausfüllen lassen und die Fotos geliefert.
- **Mein Auftrag:** Runde 1 in Testplan und README 3.5 eintragen, getrennt von Runde 2 auswerten, Befunde mit Schweregrad vorschlagen und Issue-Entwürfe schreiben. Fehlende Werte leer lassen, nichts erfinden. Die Befunde und die Idee einer Tab-Leiste habe ich vorgegeben; umgesetzt wird nichts (Feature-Freeze).
- **Was die KI gemacht hat:**
  - Meine Angaben mit den Protokollbildern verglichen und in [usability-test.md, Abschnitt 9](usability-test.md#9-runde-1--peer-test-16122026) übertragen (Zitate leicht geglättet);
  - [resultate-runde1.json](usability/resultate-runde1.json) erstellt und mit dem Auswertungsskript ausgewertet;
  - Schweregrade nach der Skala aus der SW14-Übung vorgeschlagen, Beobachtungspunkte für Runde 2 und drei Issue-Entwürfe geschrieben ([offene-fragen.md](offene-fragen.md), Fragen 21–28);
  - README 3.5 nach Runde 1 und Runde 2 gegliedert.
- **Gute Situation:** Das Skript meldete 100 % Erfolg, obwohl eine Person zweimal Hilfe brauchte. Der Agent bemerkte, dass «ja» im Testplan «ohne Hilfe» bedeutet, und weist deshalb beide Werte aus (14 von 14 gelöst, 12 von 14 ohne Hilfe).
- **Schlechte Situation:** nicht festgehalten.
- **Was ich entschieden habe:** Die vorgeschlagenen Schweregrade bestätigt (Trainer-Bereich 3, Einrichten 2, Formulierung 2).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 16.12.2026 – Korrekturen nach Runde 1 und Vorbereitung Runde 2 (README 3.5 und 4.1.4)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal, zuerst im Plan-Modus.
- **Mein Auftrag:** Die drei Befunde aus Runde 1 sowie G1 und G3 vor Runde 2 korrigieren, alles in einem PR. Danach Testplan, Kano-Fragebogen (K7–K9), Aufgabenblatt als PDF und README für Runde 2 vorbereiten. Tab-Leiste, Rangliste, Entdecken, eigener Spieler und Trainingstage nur notieren. Pushen erst nach meinem OK, mergen nur ich.
- **Was die KI gemacht hat:**
  - Plan geschrieben (von mir freigegeben); darin auf einen Widerspruch zwischen meinen zwei Aufträgen hingewiesen (Runde 2 mit `usability-v1` oder `usability-v2`);
  - Korrekturen umgesetzt und mit Unit- und E2E-Tests abgesichert, Screenshots neu erzeugt;
  - Testplan, Moderationsleitfaden, Checkliste und Auswertungsskript angepasst, [Aufgabenblatt für Runde 2](usability/aufgabenblatt-runde2.pdf) erstellt (der QR-Code stammt vom Blatt aus Runde 1; der Agent hat ihn ausgelesen, er enthält die Live-Adresse).
- **Gute Situation:** Beim Anschauen der neuen Screenshots fiel dem Agenten auf, dass die Profilseite breiter war als das Handy. Der Fehler war schon in `usability-v1`, und kein Test hatte ihn bemerkt. Er ist behoben und hat jetzt einen eigenen Test.
- **Schlechte Situation:** Die erste Korrektur dieses Fehlers reichte nicht, «Mittelfeld/Zentrum» ragte noch aus dem Feld. Das sah der Agent erst auf dem nächsten Screenshot. Auch das PDF passte nach einer Änderung zuerst nicht mehr auf die A4-Seiten.
- **Was ich entschieden habe:** Korrekturen vor Runde 2 statt danach, Plan freigegeben.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 18.12.2026 – Runde 2: Reset der Testdaten, T1 und Experten-Review E1 (README 3.4.1 und 3.5)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, mit Terminal, zuerst im Plan-Modus.
- **Was ich selbst gemacht habe:** Den ersten Test von Runde 2 (T1) als Testleiter durchgeführt, die Notizen, SUS- und
  Kano-Antworten geliefert und die schriftliche Zustimmung von T1 eingeholt. Das Experten-Review E1 hat die Testperson selbst geschrieben.
- **Mein Auftrag:** Einen Reset der Testdaten im Trainer-Bereich bauen (Befund aus T1 und E1), T1 und E1 ehrlich dokumentieren,
  Massnahmen nur notieren. Keine Namen, Zitate erst nach Zustimmung, Tag `usability-v2.1` nur mit meinem OK.
- **Was die KI gemacht hat:**
  - Plan geschrieben (von mir freigegeben) und zwei Issues angelegt ([#32](https://github.com/abi262/fcwb-app/issues/32),
    [#33](https://github.com/abi262/fcwb-app/issues/33));
  - die Beispieldaten in ein Server-Modul verschoben, damit Netlify sie mitbündelt; Button «Testdaten zurücksetzen» mit
    Bestätigungsschritt, mit Unit- und E2E-Tests (Branch `feat/testdaten-reset`);
  - T1 in [resultate.json](usability/resultate.json) eingetragen und mit `npm run auswertung` ausgewertet (SUS 77.5, Kano wie von mir
    erwartet), Protokoll, Feedback Grid und Befunde in [usability-test.md, Abschnitt 10.4](usability-test.md#104-durchführung-runde-2);
  - das Review-PDF gelesen und in [Abschnitt 11](usability-test.md#11-experten-review-e1-17122026) zusammengefasst; die Massnahmen in
    [offene-fragen.md, Abschnitt G](offene-fragen.md) notiert.
- **Gute Situation:** Der Agent bemerkte, dass der Dateiname des Review-PDFs einen Namen enthält, obwohl im Dokument selbst keiner steht.
  Ins Repository käme es deshalb nur umbenannt.
- **Schlechte Situation:** In einem Prüfbefehl des Agenten stand versehentlich `npm run seed`. Das hätte die Live-Daten zurückgesetzt,
  während Runde 2 läuft. Die Sicherheitsprüfung von Claude Code hat den Befehl blockiert; der Agent hat ihn danach ohne den Seed
  wiederholt.
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 19.12.2026 – Kabine und Trikot-Show aus Entwurf 04/06 (README 4.1.5, Issue #40)

- **Tool / Modell:** Codex (Entwurf 04/06 «Anpfiff», Trikotbilder und Übergabepaket, ausserhalb des Repositorys); Claude Code
  (Desktop-App), Modell Claude Opus 5.5, für die Übernahme in die App.
- **Was ich selbst gemacht habe:** Das Übergabepaket 06 mit Entwurf, Trikotbildern, Vereinswappen, OFV-Spielplan und Video-Vorgaben
  geliefert und den Plan freigegeben (zuerst Kabine und Trikots, dann Spielplan und Übungsbibliothek).
- **Mein Auftrag:** Die Abläufe aus dem Entwurf in die bestehende App übernehmen, ohne die Testversion von Runde 2 zu verändern;
  lokal testen; kein Push, kein Deploy, keine Live-Daten.
- **Was die KI gemacht hat:**
  - Bilder und Manifest nach static/fcwb/ übernommen, die Rangregeln als reine Funktionen mit Unit-Tests umgesetzt
    ([src/lib/kabine.js](../src/lib/kabine.js));
  - die getrennten Vorschau-Seiten /kabine und /kabine/trikots gebaut, Anlegen serverseitig geprüft, E2E-Tests für iPhone und
    Desktop geschrieben; das neue Wappen im Kopf eingesetzt;
  - festgestellt, dass Quiz und Rückblick aus dem Entwurf in der App fehlen und deshalb höchstens Rang A erreichbar ist
    (README 4.1.5).
- **Gute Situation:** Im Browser-Test fiel auf, dass «Neu freigeschaltet» auch nach einer bewusst tieferen Trikotwahl erschien. Der
  Agent speichert seither den Rang beim Anlegen und zeigt den Hinweis nur nach einem echten Aufstieg.
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 19.12.2026 – OFV-Spielplan und Übungsbibliothek (README 4.1.6 und 4.1.7, Issues #41 und #42)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5; Termine, Tabellenstand und Übungsliste aus meinem Paket 06.
- **Mein Auftrag:** Den offiziellen Spielplan mit Spielwoche und Tabellenstand und eine Übungsbibliothek mit optionalen Videos
  einbauen; Spielplan und Trainingsfreigabe getrennt halten; Videos nur nach Freigabe und wenn die Datei da ist.
- **Was die KI gemacht hat:** Termine und Regeln als reine Funktionen mit Unit-Tests, zwei getrennte Vorschau-Seiten und E2E-Tests.
  Statt die Videodateien beim Bauen zu suchen, prüft die Seite auf dem Server, ob die Datei erreichbar ist; so funktioniert es auch
  auf Netlify.
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 19.12.2026 – Anpfiff-Vorschau nach Paket 06/07 (README 4.1.8–4.1.13, Arbeitspakete P1–P7)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5; Vorlagen aus meinen Paketen 06 und 07 (Entwurf
  «Anpfiff», Regeln für Saisonpunkte, Quiz und Rückblick, Trainingsvideos).
- **Mein Auftrag:** Die App zur vollständigen «Anpfiff»-App ausbauen, auf einem eigenen Branch, ohne die Version von Runde 2
  zu verändern. Zuerst einen Plan zeigen. Nur gegen die Testdatenbank arbeiten, nichts pushen, kein Deploy, keine neuen
  Abhängigkeiten. Testergebnisse, eigene Browserprüfungen und Usability-Ergebnisse getrennt halten.
- **Was die KI gemacht hat:**
  - einen Plan mit sieben Arbeitspaketen und sechs offenen Entscheiden (E1–E6) vorgelegt; nach der Freigabe umgesetzt:
    - P1–P2 Saisonpunkte, Quiz und Rückblick (4.1.8);
    - P3 Teamwoche mit Vorschau und Freigabe (4.1.9);
    - P4 Timer (4.1.10);
    - P5 Spielerkarte (4.1.11);
    - P6 dunkles Design, «Mehr» und Video-Freigaben (4.1.12);
    - P7 Pilotzugänge auf einem eigenen Branch (4.1.13);
  - pro Paket Unit- und E2E-Tests geschrieben, vor jedem Commit format, lint, check und test laufen lassen;
  - die sechs Videodateien nur lokal abgelegt (in `.gitignore`), alle Clips als Entwurf belassen;
  - zwei eigene Browserprüfungen bei 360 px gemacht und festgehalten
    ([browserpruefungen-anpfiff.md](browserpruefungen-anpfiff.md)), Screenshots erstellt, das
    [Aufgabenblatt](aufgabenblatt-anpfiff.md) und den [Bericht](anpfiff-bericht.md) mit offenen Entscheiden geschrieben.
- **Gute Situation:** Ein neuer automatischer Test prüft alle Seiten bei 360 px auf Kontrast und Querscroll. So war
  sichergestellt, dass das dunkle Design überall lesbar bleibt, nicht nur auf den Seiten mit Screenshot.
- **Schwierige Situation:** Im ersten Gesamtlauf scheiterten drei Tests auf dem iPhone-Profil. Ursache war das Timing:
  Eingaben vor dem Laden der Seite gingen verloren, und Absendungen wurden abgebrochen. Der Agent hat die Tests angepasst
  (warten, bis die Seite bereit ist), nicht die App.
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 20.12.2026 – Trainer-Update: Saisonstart, Punkteregel, Clips und Navigation unten (README 4.1.6–4.1.12)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5; Grundlage sind meine Dateien im Ordner
  `07-App-Entwurf/Trainer-Update` (Entscheide aus dem Trainergespräch, Auftrag, Folgetest-Blatt).
- **Mein Auftrag:** Retos neuere Entscheide in der Anpfiff-Vorschau umsetzen: Saisonstart 18.01.2027, «Ausgelassen» ohne
  Statuspunkte und ohne Abzug, Traineransicht, drei Clips, Handyansicht bei 360 px; Navigation am Handy unten; Selbsttest nur
  als Vorschlag; README, KI-Log und Aufgabenblatt nachführen. Zuerst Plan zeigen, nur Testdatenbank, kein Push.
- **Was die KI gemacht hat:**
  - Kalender auf den Start 18.01.2027 umgestellt (Spiele neu in Woche 5, 11 und 12) und die Spiele in den Teamwochen des
    Trainers angezeigt, Woche 11 und 12 als Spielwochen markiert;
  - die Punkteregel geändert: «Ausgelassen» 0 Statuspunkte, nie Abzug; die Fälle «nur ausgelassen», «erledigt und andere
    Einheit ausgelassen», «ausgelassen mit Quiz und Rückblick» und «Pause» als Unit-Tests, zwei davon auch als E2E-Test;
    geprüft, dass keine bestehenden Punkte rückwirkend sinken (der gespeicherte Verlauf enthält keine ausgelassenen Wochen);
  - die drei Clips als fachlich freigegeben eingetragen, mit Test für Vorschaubild und Textanleitung ohne Datei;
  - die Hauptnavigation am Handy fest unten angeordnet, mit Platz für den Home-Indikator, und einen Test geschrieben, dass sie
    die drei Aktionen der Einheit, den Timer und das Seitenende nicht überdeckt;
  - geprüft, dass die Netlify-Vorschau für Besucher ohne Login keinen Netlify-Hinweis enthält;
  - Wappen-Zustimmung und Clip-Freigabe so dokumentiert, wie ich sie berichtet habe; offene Entscheide getrennt aufgeführt.
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 20.12.2026 – Paket 08: Anpfiff-Fertigstellung (README 4.1.13)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5; Grundlage sind meine Dateien im Ordner
  `08-Anpfiff-Fertigstellung` (Auftrag, Entscheide, Abnahme, Teamwochen-Entwurf, `Referenz/Anpfiff.html`).
- **Mein Auftrag:** Die App an den klickbaren Prototyp angleichen, wo es fachlich passt (Pakete A–H), nur Testdatenbank,
  kein Push, kein Deployment, kein Start des Nutzertests. Zuerst Plan zeigen.
- **Was die KI gemacht hat:**
  - A: Gestaltung (Nachtblau, Verläufe, kursive Titel, Navigation unten mit Icons);
  - B: Saisonpläne über 12 Wochen mit Phasen, Pflicht- und freiwilliger Einheit, Positionsideen, Zeit pro Einheit; Teamwochen
    1, 5, 11, 12 als Vorschläge, die der Trainer übernehmen kann (keine automatische Freigabe), Warnungen in der Übersicht;
  - C: Karte «Nächste Aufgabe» mit Terminwahl, «Ersetzt · Privates Turnier · 35 Min.» in der Übersicht, Clips in der
    Einheit, Feedback «Leicht / Passend / Zu schwer»;
  - D: Team-Seite mit 4-3-3 und eigener Position; E: Timer Schritt für Schritt, Trainingstagebuch; F: Verlauf der letzten 4
    Wochen pro Spieler für den Trainer, dabei ein Datenschutzfehler behoben (Trainerseite schickte die ganze Spielerakte des
    ersten Spielers an den Browser); G: Spielerkarte im Profil und Punktezeile;
  - H: Abnahme nach `02-ABNAHME.md` als Tests (Zeitumstellung, Profil mit Platz und Gym, Turnier genau einmal),
    Screenshots 13–20, README 4.1.13, Aufgabenblatt mit Kernaufgaben K1–K4 (O/H/A/N) vorbereitet, nicht durchgeführt;
  - Fehler aus dem eigenen Testlauf behoben (leerer Wochenstand, zu breites Auswahlfeld bei 360 px, Wartezeiten in Tests).
- **Testläufe der KI** (keine Usability-Ergebnisse): Unit 191/191, Lint und Prettier sauber, svelte-check 0 Fehler,
  Build ok, E2E 150 bestanden, 8 übersprungen (Screenshot-Skripte), 0 fehlgeschlagen (iPhone, Desktop, Pilot; 7,1 Min.).
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).
- **Nachtrag Zahlen (20.12.2026, Paket 08.5):** Die 150 bestandenen E2E-Tests gehören zu `329c34e`. Nach dem Fix
  «vergangener Tag, heute vorausgewählt» (`ab0d22b`, ein neuer Test in zwei Browsern) waren es 152 / 8 / 0. Beide
  Zahlen stimmen für ihren Stand ([testbericht-paket-08-5.md, Abschnitt 6](testbericht-paket-08-5.md#6-150-oder-152-bestandene-e2e-tests)).

### 20.12.2026 – Paket 08.5 (a): Technische Review durch Codex

- **Tool / Modell:** Codex (OpenAI) in einer separaten Kopie des Projekts mit eigener lokaler Testdatenbank; das genaue
  Modell steht nicht im Bericht. Keine Änderung am Original-Repository.
- **Mein Auftrag:** Vorschau technisch prüfen und Übergabe für Claude Code vorbereiten (laut Entwurf unten, Wortlaut nicht einzeln
  bestätigt)
- **Was die KI gemacht hat** (nur belegte Tätigkeiten, Belege in
  [tests-paket-08-5/codex-review-08/](tests-paket-08-5/codex-review-08/Review.md)):
  - Playwright-Lauf auf `ab0d22b`: 152 bestanden, 8 übersprungen (Protokoll endet ohne Abschlusszeile).
  - 191 Unit-Tests bestanden, svelte-check 0 Fehler; Zusatztests: 64 Punktekombinationen und 481 Rangwerte bestanden,
    ein Test zur vorgeschlagenen Serienregel scheiterte (Befund **B2**).
  - Messung der ersten Ansicht: Bei 360 × 640 und 375 × 667 verdeckt die Navigation die Aktionen (Befund **B1**);
    Vorlage `03a` für einen Regressionstest.
  - Smoke-Test von acht Seiten, Quellcode-Stichprobe zum Datenschutz (kein Penetrationstest).
  - Bewertung 82/100 nach selbst gewählter Gewichtung: **subjektive KI-Einschätzung**, keine Note, kein SUS, keine
    Freigabe.
  - Arbeitspaket 08.5 für Claude Code vorbereitet (Umsetzung, Tests, Doku-Vorschläge).
- **Entwurf zur Bestätigung** (Vorschlag aus dem Paket, **nicht von mir geschrieben, bitte prüfen oder ersetzen**):
  > «Ich habe das Play-Symbol auf der Trainingskarte als Hinweis auf ein Video verstanden. Die gelbe Hervorhebung passte
  > für mich nicht zum blauen Auftritt. Für die weitere Gestaltung bevorzuge ich die blaue Flamme mit dem Diamanten. Ich
  > habe Codex beauftragt, die Vorschau technisch zu prüfen und eine Übergabe für Claude Code vorzubereiten.»
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 20.12.2026 – Paket 08.5 (b): Umsetzung durch Claude Code (README 4.1.14)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5; Grundlage ist der Ordner `FCWB-Paket-08-5`
  (Auftrag, Tests, Doku-Vorgaben, Codex-Belege). `Referenz-09` nur als Hintergrund, keine alten Prompts ausgeführt.
- **Mein Auftrag:** Befunde B1 und B2 und das Gestaltungsfeedback umsetzen, alle Tests wiederholen und im Browser
  prüfen, Doku nachführen. Entscheide E1–E6 in meiner Freigabe (lokale MongoDB, Serienregel als Vorschlag, keine
  Spielerfigur, K1 umformulieren, KI-Log als Entwurf, kein Push/Merge/Deployment).
- **Was die KI gemacht hat:**
  - Lokale MongoDB 7.0.14 auf `127.0.0.1` mit eigenem Datenordner eingerichtet und gestartet; Schutz `FCWB_NUR_LOKAL`
    in `playwright.config.js` (dabei selbst gefunden: `.env.test` mit BOM wurde nicht gelesen, der Schutz griff).
  - Vorher-Tests: `startansicht` auf Atlas-Test und lokal je 8 bestanden / 4 fehlgeschlagen; B2 auf altem Stand
    reproduziert.
  - P085-01 bis P085-11 umgesetzt (Startkarte, Kopf, Kristall statt Play, Gelb nur für Warnungen, Serienregel hinter
    Schalter, Silbentrennung, Hover nur mit Maus, Aufgabenblatt K1; dazu zwei Befunde aus dem eigenen Zusatztest:
    seitliches Scrollen bei 200 % Text und Tastaturfokus unter der Navigation). Details und Vorher/Nachher im
    [Testbericht](testbericht-paket-08-5.md).
  - 16 neue Unit-Tests, angepasste und neue E2E-Tests, Screenshots vorher/nachher, Kontrastmessung, Analyse der
    Hintergrund-Protokolle.
- **Testläufe der KI** (keine Usability-Ergebnisse): siehe [Testbericht, Abschnitt 3](testbericht-paket-08-5.md#3-testläufe).
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 21.12.2026 – ARDOR XI: Heute, Training, Team (Pakete 10–12, README 4.1.15)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, im Worktree `fcwb-wt-kabine`, Branch
  `feat/ardor-xi` (lokal, nicht gepusht).
- **Mein Auftrag:** Die Entwürfe aus Paket 10, 11 und 12 in die App übernehmen, mit Tests und ZHAW-Doku. Zuerst Plan
  zeigen; kein Push, Merge oder Deployment.
- **Was die KI gemacht hat:**
  - Plan mit Bestandsaufnahme, 11 Widersprüchen zwischen Paketen und Entwürfen und Teilpaketen A0–A7 erstellt; nach
    meiner Freigabe umgesetzt. Rückfragen zu Rollen, Bildern, OVR und Ranglisten gestellt.
  - Basislauf aller E2E-Tests vor den Änderungen ([Log](tests-ardor-xi/e2e-basis.log)), Vorher-Screenshots.
  - Navigation, Trainer-Code, Heute, Training mit Saisonreise und Generator, Team mit Unterreitern und
    Trainer-Werkzeugen umgesetzt; neue reine Funktionen mit Unit-Tests; neue E2E-Tests.
  - Beispielspieler «Abilasan» in «Flügel Test» umbenannt (gleiche ID).
  - Entwürfe für Designentscheide, Testbericht, Aufgabenblatt und offene Fragen geschrieben.
- **Vorschläge der KI, noch nicht bestätigt:** OVR-Formel, Zusatzmission ohne Punkte, Gold nur für Rang SS, Texte der
  Missionen und Positionsrollen.
- **Testläufe der KI** (keine Usability-Ergebnisse): siehe [Testbericht ARDOR XI](testbericht-ardor-xi.md).
- **Was ich entschieden habe:** nicht einzeln festgehalten, ich trage nichts nachträglich ein. Dokumentierte Entscheide: [Entscheidungsregister](entscheide.md) und [offene Fragen](offene-fragen.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 21.12.2026 – ARDOR XI: Profil, Erwachen, Kabine (Pakete 13–15, README 4.1.16)

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, im Worktree `fcwb-wt-kabine`, neuer Branch
  `feat/ardor-xi-13-15` ab `feat/ardor-xi` (lokal, nicht gepusht).
- **Mein Auftrag:** Die Offline-Entwürfe der Pakete 13–15 möglichst originalgetreu übernehmen, mit Tests und
  ZHAW-Doku; personalisierte Bilder nur lokal; nur Beispieldaten und die lokale Testdatenbank; zuerst Plan; kein
  Push, Merge oder Deployment.
- **Was die KI gemacht hat:**
  - Bestandsaufnahme, Plan mit neun Widersprüchen (W1–W9) und Phasen B0–B9; nach meiner Freigabe umgesetzt.
  - Basislauf vor den Änderungen; Build-Schutz für lokale Bilder (ein erster Entwurf löschte fälschlich eine
    Route namens `videos` im Netlify-Ausgabeordner, korrigiert und mit Test abgesichert).
  - Datenmodule, SVG-Figur mit acht Trikots, Siegel, Netzdiagramm, Halteknopf; Seiten Erwachen, Profil (fünf
    Bereiche), Kabine; Verbindungen zu Heute und Team; Schnittstelle für Paket 16 ohne Oberfläche.
  - Verteilungsskript über alle 16'777'216 Antwortkombinationen des Tests.
  - Neue Unit- und E2E-Tests; bestehende Kabinen-Tests an die neuen Trikotnamen angepasst (Begründung im
    [Testbericht](testbericht-ardor-xi-13-15.md)).
  - Entwürfe für Designentscheide, Entwicklungsprozess, Testbericht, Aufgabenblatt, offene Fragen.
- **Was ich im Chat entschieden habe (21.12.2026):** OVR aus Paket 09 bleibt angezeigt; Testauswertung ausgleichen
  und Gleichstand mit eigener Wahl; alter Spielertyp heisst «Trainingsstil» und bleibt erhalten; Plan freigegeben.
- **Vorschläge der KI, noch nicht bestätigt:** Gewichte für Torwart, Verteidigung und Sturm; Zuordnung
  Übungskategorie → Attribut; Phönix-Regel; Rangtitel-Texte; Spitzname-Regeln.
- **Testläufe der KI** (keine Usability-Ergebnisse): siehe [Testbericht 13–15](testbericht-ardor-xi-13-15.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### 21.12.2026 – Codex-Review und Paket 16 Trainerbereich (README 4.1.17)

- **Tool / Modell:** ChatGPT Codex für das Review des Stands `cdc3500`. Claude Code (Desktop-App), Modell Claude
  Opus 5.5, im Worktree `fcwb-wt-kabine` für die Umsetzung. Neuer Branch `feat/ardor-xi-16-quality` ab `cdc3500`
  (lokal, nicht gepusht).
- **Mein Auftrag:**
  - Die acht Codex-Befunde (P1–P8) beheben.
  - Paket 16 nach dem Prototyp `Trainer.html` umsetzen.
  - Dann Gestaltung vergleichen, alle Tests laufen lassen, die Doku nachführen und einen Abschlussbericht mit
    Bewertung schreiben.
  - Kein Push, Merge oder Deployment. Keine neuen Abhängigkeiten. Nur die lokale `fcwbDB_test`.
  - Keine erfundenen Ergebnisse oder Reflexionen.
- **Was ich im Chat entschieden habe:**
  - Zwei Codes mit gleichen Rechten.
  - P0 und P1 vollständig, P2 nur bei stabilem Kern.
  - Wappen lokal bis zur schriftlichen Freigabe; öffentliche Builds mit neutralem SVG-Abzeichen.
  - Trikotbilder lokal.
  - Auch `npm run seed` nur auf die lokale Testdatenbank.
  - Trainerstimme und Helferzusagen auch mit konkurrierenden Anfragen prüfen.
  - Die Ergänzungen 1–10 zum Plan (Abschnitt 2a).
- **Was die KI gemacht hat:**
  - Befunde geprüft und bestätigt, Plan mit Phasen A und B; nach meiner Freigabe umgesetzt in Teilcommits.
  - Phase A: Teamdaten, Texte, Test-DB-Prüfung, modaler Dialog, Build-Schutz mit Hashes, Repo-Prüfung, reine
    Beispieldaten, Fehlerfokus ohne `$effect`.
  - Phase B:
    - Rollen und die gemeinsame Trainerstimme mit Übernahme alter Stimmen.
    - Dashboard, Erinnerungen ohne Versand und Helfereinsätze.
    - Taktiktafel, Live-Modus und Versionen für die Teamwochen.
  - Neue Unit- und E2E-Tests, u. a. mit parallelen Anfragen und zwei Browser-Kontexten. Bestehende Tests nur dort
    angepasst, wo sich das Verhalten gewollt geändert hat (Trikotfotos → SVG; Begründung im
    [Testbericht](testbericht-ardor-xi-16.md)).
  - Dabei selbst gefundene Fehler: doppelte Id auf der Einsatzseite, abgesagte Spieler auf der veröffentlichten Bank,
    horizontales Scrollen bei 360 px auf zwei neuen Seiten, eine durch einen Schreibfehler der KI beschädigte Zeile in
    den offenen Fragen (Punkt 55). Alle korrigiert.
- **Vorschläge der KI, noch nicht bestätigt:**
  - Reihenfolge der Ersatzvorschläge.
  - Regeln des Trainingshinweises (nach der 75. Minute, erste 15 Minuten, mindestens 3 Berichte).
  - Spieldauer für Überschneidungen (60 Minuten vor bis 120 Minuten nach Anpfiff).
  - Dashboard oben auf `/trainer` statt `/trainer/kader`.
- **Codex-Note 86/100:** subjektive technische KI-Einschätzung des Stands vorher, keine menschliche Bewertung.
- **Testläufe der KI** (keine Usability-Ergebnisse): siehe [Testbericht Paket 16](testbericht-ardor-xi-16.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### Codex · lokaler Abschluss Paket 16 (21.12.2026)

- **[TEST]** Vorhandene E2E-Protokolle geprüft, lokale Bilder mit Beispieldaten neu erstellt, Layout mit Entwürfen verglichen und Navigation in zwei Browsern nachgemessen. [Testbericht](testbericht-ardor-xi-16.md).
- **[KI]** Platz für «Aufstellung» nach Textlänge verteilen und im Screenshot-Beispiel zwei Halbzeiten verwenden. Lokal umgesetzt. Keine Freigabe durch Testpersonen abgeleitet.
- **Persönliche Prüfung und Reflexion:** _[von mir auszufüllen]_

### Paket 17 · Visuelle Überarbeitung · 21.12.2026

- **[PL]** Auftrag nach eigenem Durchklicken der Vorschau. Näher an die Entwürfe kommen und vorhandene Motive wiederverwenden.
- **[KI]** ChatGPT erstellte acht fiktive Porträts in einem Bildauftrag. Codex setzte den Porträtausschnitt, das Flammenzeichen, den Hintergrund der Saisonreise, die Vektorfigur, die Teamnavigation und die Tests um. Für den Abschluss war keine weitere Bilderzeugung nötig.
- **[TEST]** [Prüfbericht](testbericht-ardor-xi-17.md) und [Gestaltungsvergleich](designentscheide-17.md). Die Wirkung auf die Motivation ist offen.
- **Meine eigene Prüfung und Bewertung:** _[persönlich ergänzen]_

### Paket 18 · Abschluss mit Claude Code · 21.12.2026

- **Tool / Modell:** Claude Code (Desktop-App), Modell Claude Opus 5.5, im Worktree `fcwb-wt-kabine` auf
  `feat/ardor-xi-16-quality` ab `37229f2`. Nicht gepusht, nicht deployt.
- **[PL] Mein Auftrag (Beispiel-Prompt, gekürzt):** «Übernimm den lokalen Abschluss … Priorität 1: Bestehensvoraussetzungen,
  Kernabläufe, Daten- und Bildschutz sowie widersprüchliche Dokumentation. Priorität 2: mobile Bedienbarkeit … und die acht
  neuen Anime-Ganzkörpergrafiken … Niemals Tests lockern oder Ergebnisse erfinden.» Dazu die Abnahmelisten
  `02-ABNAHME.md` und `03-ZHAW.md` aus dem Übergabepaket. Plan mit 8 Schritten, von mir freigegeben.
- **[KI] Umgesetzt:**
  - Ganzkörper-Illustration in Profil und Enthüllung mit Ersatz durch die Vektorfigur, Kasten «Angelegte Ausstattung»
    und Ausnahme für Torhüter ([Designentscheide 18](designentscheide-18.md)).
  - Selbst gefundene Probleme: Der Bildbogen hat einen hellen Hintergrund und wirkte als grauer Kasten → Rahmen mit
    Randverlauf; die blaue Illustration hätte Torhütern ein falsches Basistrikot gezeigt → Vektorfigur.
  - Tests: neu `paket18.spec.js` (acht Zuordnungen, Wechsel, Ausfall, Torhüter, Laden nur in sichtbaren Ansichten);
    in `ardor-design.spec.js` die Ganzkörperansicht in die Breiten- und Textgrössenprüfung aufgenommen. Zwei bestehende
    Prüfungen angepasst, ohne sie zu lockern: «Figur vorhanden» akzeptiert jetzt SVG **oder** die geladene
    Illustration; vor der Messung wird auf das Ende des Ladens gewartet (sonst unterbrach SvelteKits
    Verlaufsaktualisierung den nächsten Seitenaufruf im Test).
  - Dokumentation: [Nachweismatrix](nachweismatrix.md), README-Kopf mit getrennten Versionen, Kap. 3.5 ohne
    «Runde 2 läuft», Kap. 4.1.19, Kap. 6.1 (Codex und ChatGPT ergänzt), [Issue-Entwürfe](issues/paket-18.md).
- **[TEST]** [Prüfbericht Paket 18](testbericht-ardor-xi-18.md). Keine Usability-Ergebnisse.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### Paket 19 · Endkontrolle mit Claude Code · 21.12.2026

Schema nach dem Entscheidregister (07): Datum · Anlass · Quelle · eigener Entscheid · KI-Werkzeug und Auftrag ·
übernommener oder verworfener Anteil · Prüfung mit Beleg · Konsequenz.

- **Datum:** 21.12.2026, lokal auf `feat/ardor-xi-16-quality` ab `ff06e33`. Nicht gepusht, nicht deployt.
- **Anlass:** Letzter Feinschliff vor der Abgabe; Abnahmeliste `08-Abnahme.md` mit 12 Prüffällen.
- **Quelle:** `Prototyping/FCWB-Paket-19-Endkontrolle/` (00-START, 01-CLAUDE, 07-Entscheide, 08-Abnahme), Screens der
  Pakete 16 und 17, `Prototyping/Projektarbeit/VORLAGE_README.md`.
- **[PL] Eigener Entscheid:** 7-Schritte-Plan freigegeben; persönliche Figur bleibt in der separaten Privatvorschau,
  die Einbindung mit Login wird als Ausblick dokumentiert.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.5. Auftrag: Endkontrolle aller Reiter,
  Abnahme 08, Datenschutz-Stichprobe, README gegen Vorlage, Prozessdoku, Gesamtprüfung, lokaler Commit und ZIP.
- **[KI] Übernommener Anteil:**
  - Profilfragebogen eingeklappt hinter «Trainingsprofil bearbeiten» (Vorschlag aus 07, keine bestätigte
    Nutzeranforderung). Ein bestehender Test erwartete den offenen Fragebogen; er öffnet ihn jetzt zuerst und prüft
    danach unverändert.
  - Trainer-Übersicht: Hauptaktion auf der Terminkarte, Untertitel des Bereichs statt Spielername.
  - README: Selbst gefundener Befund: Kap. 4.1.8–4.1.18 hatten nicht die fünf Pflichtfelder der Vorlage. Laut Vorlage
    gibt es dann keine Punkte. Inhalte in die Pflichtfelder umgeordnet; «Bezug zur Evaluation» nur aus Kap. 3.5
    abgeleitet. Neue Befundübersicht in Kap. 3.5.
  - Entwicklungsprozess Abschnitt 3b, Screenshots aller Hauptreiter.
- **[KI] Verworfen:** Aufgabenliste des Trainers nach Dringlichkeit neu ordnen (bestehende Aufgabenreihenfolge kommt
  aus den Daten; ohne Trainertest kein Anlass); private Porträtvorschau in der App (freie Spielerwahl).
- **[TEST] Prüfung mit Beleg:** [Testbericht Paket 19](testbericht-ardor-xi-19.md). Keine Usability-Ergebnisse.
- **Konsequenz:** Beide Gestaltungsänderungen gehören in den nächsten Test mit Spielern und Trainer.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### Paket 21 · Feinschliff vor der Nutzerevaluation mit Claude Code · 22.12.2026

- **Datum:** 22.12.2026, lokal auf `feat/ardor-xi-16-quality` ab `09e3f9d`. Nicht gepusht, nicht deployt.
- **Anlass:** Nutzertests am 23. und 24.12.2026; stabile Testversion hat Vorrang.
- **Quelle:** `Prototyping/FCWB-Paket-21-Testfreigabe/` (vier Dateien) und zwei schriftliche Aufträge der
  Projektleitung mit sechs Eigenbeobachtungen und der Ergänzung «eigene Demo».
- **[PL] Eigener Entscheid:** Plan mit zehn Schritten freigegeben; eigene Demo mit höchster Priorität; Punkteregeln
  bleiben; personalisierte Bilder bleiben lokal; kein Push ohne Freigabe.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Auftrag: planen, umsetzen, prüfen,
  dokumentieren.
- **[KI] Übernommener Anteil:** Demo mit Zufallsschlüssel, Einführung aus vorhandenen Bausteinen, Abwehrrolle als
  freiwillige Zusatzangabe, Gutschrift nach dem Quiz, eine Trainernavigation, eigene Figur in Kabine und Team-Kopf.
- **[KI] Verworfen:** Wissens-XP für das Quiz (nur Vorschlag), eigene Trainingsregeln je Abwehrrolle, eigenes
  Anmeldefrist-Feld für Helfer.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht Paket 21](testbericht-ardor-xi-21.md). Keine Usability-Ergebnisse.
- **Konsequenz:** Die Testpersonen starten mit einer eigenen Demo; offene Fragen stehen in den
  [Designentscheiden 21](designentscheide-21.md).
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### Startbild für ARDOR XI mit ChatGPT · 22.12.2026

- **Datum:** 22.12.2026 (Zeitstempel der vier Bilddateien).
- **KI-Werkzeug:** ChatGPT mit integrierter OpenAI-Bildgenerierung. Modellversion: in dieser Sitzung nicht eindeutig
  ausgewiesen. Die Herkunftsangaben (C2PA) in allen vier Dateien nennen ChatGPT und eine KI-Erzeugung. Ausgelesen,
  Signatur nicht geprüft.
- **Verwendung:** Konzeption, visuelle Exploration, schrittweise Bildgenerierung und Gestaltung der Startseite.
- **Anlass:** T7 wünschte auf der ersten Seite mehr Anime-Stil.
- **Meine Eingaben (Auswahl, Wortlaut):**
  1. «Kannst du mir schon mal zeigen wie du die neue Startseite im Anime Stil gestalten würdest»
  2. «Mache es mit einem helleren Charakter noch»
  3. «Mehr Anime Stil Blue Lock»
  4. «Dunkle Haare wäre gut im Anime Stil bischen verrückt aber so voller Elan also so motivierender Blick in dem man
     wirklich schon eine Aura spührt das den Spieler schon motiviert»
  5. «Perfekt genau ihn»
- **[KI] Anteil:** ChatGPT übersetzte die Wünsche in ausführliche Bildanweisungen und erzeugte die Varianten A bis D.
- **[PL] Eigener Anteil:** gestalterische Richtung, jede Weiterentwicklung und die Auswahl von Variante D, verbindlich
  und ohne Neugenerierung. Bilder, Ablauf und Begründung:
  [Designentscheide 22](designentscheide-22.md#startbild-vier-varianten-und-auswahl).
- **Inspiration:** Fussball-Anime, insbesondere Blue Lock, und die bestehende Gestaltung von ARDOR XI.
- **[PL] Bestätigung:** Alle vier Figuren sind fiktiv und KI-generiert. Eine Darstellung realer Personen ist nicht
  beabsichtigt.
- **Übernommener Anteil:** Nur der Bildausschnitt mit der Figur D und zwei daraus gewonnene Lichtebenen
  (`static/ardor22/`). Zuschnitt und Lichtebenen erstellte Claude Code. Logo, Texte und Knöpfe sind in der App neu als
  SVG, Text und echte Bedienelemente gebaut.
- **Verworfen:** A, B und C. Sie stehen nur als Vergleichsbild in der Dokumentation, nicht in der App.
- **Grenze:** Die motivierende Wirkung ist beabsichtigt, aber nicht mit Nutzern geprüft.
- **Schutz:** Personalisierte Figuren bleiben getrennt und nur lokal.

### Paket 22 · Rückmeldungen und Einstieg mit Claude Code · 22.12.2026

- **Datum:** 22.12.2026, lokal auf `feat/ardor-xi-16-quality` ab `9b93de2`. Nicht gepusht, nicht deployt. Die laufende
  Testversion `adf7ffd` blieb unverändert.
- **Anlass:** Fünf schriftliche Rückmeldungen (T3, T4, T5, T7, TR2).
- **Quelle:** `Prototyping/FCWB-Paket-22-Feedback/` mit Rückmeldungen, Projektregeln und Startseiten-Entwürfen.
- **[PL] Eigener Entscheid:** Startbild Variante D; Reihenfolge der Bewegung; 9 Fragen als Vorschlag, 12 bleiben
  wählbar; Orientierung nur auf Wunsch; alles nur lokal.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Auftrag: planen, 17 Projekte prüfen,
  umsetzen, prüfen, dokumentieren.
- **[KI] Übernommener Anteil:** Bildebenen für das Licht, Auswahl des einzigen ausgewogenen Satzes mit neun Fragen,
  drei Zeichnungen zum Hüftheben, Seite «Wo finde ich was?», Bezeichnung «Saisonwoche».
- **[KI] Verworfen:** 5 bis 6 Fragen (keine ausgewogene Auswahl möglich), neue Bibliotheken, Glaseffekte, Umbau von
  «Heute» und vom Trainerbereich.
- **Fehler der KI und Korrektur:** Der erste Testlauf nutzte einen Build ohne Namen der Testdatenbank. Er las eine leere
  lokale Datenbank und wurde abgebrochen; Live-Daten waren nicht betroffen. Danach neu gebaut und ganz wiederholt. Zudem ging bei der neuen Auswahl «12 Fragen» ein schneller Tipp vor dem Laden verloren; ein Browser-Test fand den Fehler, er ist behoben und abgesichert.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht Paket 22](testbericht-ardor-xi-22.md). Keine Usability-Ergebnisse.
- **Konsequenz:** Kurze Nachprüfung mit 2–3 Personen; der Trainer prüft die Haltung in den Zeichnungen.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### Trikots, Coach und Spielwelt mit ChatGPT · 22.12.2026

- **Werkzeug:** Bildgenerierung von ChatGPT, Modellversion nicht bekannt.
- **Meine Wünsche [PL]:** epische Anime-Ästhetik ohne überladene Luxusmuster, Wappen auf allen Trikots, SS in Weiss und
  Silber, A in Königsblau und Gold, SSS als Weiterentwicklung von S und SS mit Phönixkopf, Flügel nur im Hintergrund,
  weniger Schwarz, Diamantweiss statt Gold, violette Energie, eisblaue Details, einheitliches Logo.
- **[KI] Anteil:** Entwürfe der acht Stufen, des Coachs und mehrerer Fassungen von SS und SSS.
- **[PL] Eigener Anteil:** Richtung, Rückmeldung nach jeder Fassung und Auswahl. Verlauf:
  [Designentscheide 23](designentscheide-23.md#2-trikots-vom-entwurf-zur-auswahl).
- **Verworfen:** dunkles SS, fünf Zwischenstände von SSS.
- **Grenze:** KI-Bilder können Details verändern, etwa das Wappen. Darum liegt das Original lokal darüber, öffentlich das
  eigene Emblem.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

### Paket 23 · Trainerbereich, Spielwelt und Übungen mit Claude Code · 22.12.2026

- **Datum:** 22.12.2026, lokal auf `feat/ardor-xi-16-quality`. Nicht gepusht, nicht deployt.
- **Anlass:** Rückmeldungen TR2, T5 und T8 sowie meine Durchsicht von Paket 22.
- **[PL] Eigener Entscheid:** Plan mit acht Schritten freigegeben; öffentliche Bilder nur ohne Vereinswappen; SSS in
  Diamantweiss; keine neuen Punkteregeln; alles nur lokal.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Bestandsaufnahme, Plan, Umsetzung,
  Prüfung, Dokumentation.
- **[KI] Übernommener Anteil:** Minutenrechnung, Ämtliplan, fünf Trainerbereiche, Tagesansicht, Karte, zusammengesetzte
  Figuren, Zeichnungen und Texte zu 25 Übungen (Entwurf), Tests.
- **[KI] Verworfen:** neue Abhängigkeit für Bilder, eingebettete Videos, XP für das Quiz.
- **Fehler der KI und Korrektur:**
  - Zwei frühere Testläufe nutzten eine lokale Testdatenbank, die gleichzeitig von einer anderen KI-Sitzung verwendet
    wurde, und setzten sie zurück. Es waren nur Beispieldaten betroffen. Seither hat jede Testgruppe eine eigene
    Datenbank mit eigenem Port.
  - Ein eigenes Hilfsskript sollte den Trainer-Code aus der Testdatei lesen, um Trainerseiten zu fotografieren. Die
    Sicherheitsprüfung lehnte das ab. Es läuft seither ohne Trainerzugang; die Trainerseiten prüfen die vorhandenen Tests.
  - Das neue Logo sprengte bei 200 % Schrift die Breite. Ein Test fand es, es ist behoben.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 23](testbericht-ardor-xi-23.md). Keine Usability-Ergebnisse.
- **Konsequenz:** Nachtest mit Spielern und Trainer; der Trainer prüft die Übungstexte.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

## Sicherheitsprüfung Paket 23 (22.12.2026, lokal)

- **[KI] Aufgabe:** Auf Wunsch der Projektleitung verschiedene Testarten und eine defensive Sicherheitsprüfung der eigenen App auf localhost mit Beispieldaten.
- **[TEST] Befund:** Vier Schwachstellen gefunden (kodierte Adresse umging den Trainer-Schutz; fehlende Schutz-Header; keine Login-Bremse; Open-Redirect über Steuerzeichen) und am selben Tag lokal behoben. Danach 57 Prüfungen ohne Befund. Beleg: [Prüfbericht 23](testbericht-ardor-xi-23.md), Abschnitt 3.
- **Datenempfänger und Freigabe:** keine; nur localhost, nichts gepusht. Der kodierte Zugang betrifft dem Code nach auch die Online-Version; ein Fix dort wartet auf die Push-Freigabe.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

## Redesign «Laser-Cyan», Phasen 1 und 2 (24./25.12.2026, lokal)

- **Datum und Branch:** `docs/redesign-entwurf` ab `eba3f36`. Nicht gepusht, kein Code in `src/`.
- **[PL] Eigener Entscheid:** Basis ARDOR XI auf eigenem Branch; sichtbare Statusmeldungen als erste Pflicht. Am 25.12.2026 zudem
  Rangliste, Reiter, Bonus, Spielertyp, Rangnamen und Teamziel entschieden ([Entscheide](entwurf/README.md#entscheide)).
- **[KI] Verworfen durch meine Entscheide:** Reiter «Entdecken» und «Ich», 50-%-Regel, neue Spielertypen, Teamziel als Zahl,
  «Ersatzspieler» und «Captain» als Rangnamen.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Ist-Zustand prüfen, statische Entwürfe.
- **Plugins:**
  - `frontend-design`: Gestaltungsvorgaben für die HTML-Entwürfe.
  - `playwright`: geladen, startete nicht (Google Chrome fehlt). Stattdessen das Playwright des Projekts.
  - `code-review`: geladen, noch nicht verwendet.
- **[KI] Übernommener Anteil:** [Entwürfe, Kontrasttabelle, Befundliste](entwurf/README.md) und
  [Issue-Entwürfe](issues/redesign-laser-cyan.md). Freigabe steht aus.
- **Fehler der KI und Korrektur:** Die KI las die Variablennamen aus der gesperrten Datei `.env.test` (keine Werte
  ausgegeben) und meldete es danach. Seither setzt sie die Testwerte direkt.
- **[TEST] Prüfung mit Beleg:** Messung der Meldungen und axe-Prüfung im [Entwurf](entwurf/README.md). Getestet gegen eine
  Kopie der lokalen `fcwbDB_test`, Seed nicht ausgeführt. Keine Usability-Ergebnisse.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

## Redesign «Laser-Cyan», Phase 3 (25.12.2026, lokal)

- **[PL] Eigener Entscheid:** Vier Pflicht-Pakete freigegeben (#53–#56). Die Kür ist nicht freigegeben.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Umsetzung, Tests, Vorher/Nachher-Bilder.
- **Plugins:** keines direkt gebraucht; Grundlage ist der Entwurf aus `frontend-design`. Issues mit `gh` angelegt.
- **[KI] Übernommener Anteil:** Branches `feat/redesign-p1-meldungen`, `-p2-aktionen`, `-p4-aktivitaet`, `-p3-farben`.
  Nicht gepusht. Review steht aus.
- **Fehler der KI und Korrektur:** P2 einmal trotz Lint-Fehlern committet, danach behoben. Schreibfehler «Als Erledigt
  markieren» durch einen bestehenden Test gefunden und behoben. `AGENTS.md` kurz geändert, obwohl nur Vorschläge erlaubt sind,
  vor dem Commit zurückgenommen.
- **[TEST] Prüfung mit Beleg:** Lint, Check und 464 Unit-Tests bestanden. Voller E2E-Lauf auf dem Gesamtstand `272c923`
  gegen lokale `fcwbDB_test`: 405 bestanden, 17 übersprungen, 4 Fehler (nur WebKit). Die vier Dateien danach je dreimal
  wiederholt: 52 bestanden, 2 Fehler. Dieselben zwei Tests je achtmal: neuer Stand 0 Fehler, alter Stand `eba3f36` 4 Fehler.
  Ursache sind Wettläufe in den Tests; der Feedback-Test wartet jetzt auf den Seitenwechsel. Kontrast: axe auf 49 Seiten bei
  360 px ohne Befund. Nicht geprüft: echtes Handy, Screenreader.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

## Redesign «Laser-Cyan», Phase 4: Review und Fixes (25.12.2026, lokal)

- **[PL] Eigener Entscheid:** Vier Befunde zur Behebung freigegeben, keine weiteren Änderungen, kein Push, kein PR.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6, Skill `code-review`. Dieselbe KI hat
  geschrieben und geprüft; das ersetzt keine unabhängige Kontrolle.
- **[KI] Übernommener Anteil:** Fixes 1 bis 4 auf `feat/redesign-p1-meldungen` (#53), per Merge in die drei Folge-Branches.
- **Fehler der KI und Korrektur:** Für Befund 2 schlug die KI `data-sveltekit-noscroll` vor. Das gibt es seit SvelteKit 3 nicht
  mehr, der Test blieb rot. Neu: [`data-sveltekit-reset`](https://svelte.dev/docs/kit/link-options#data-sveltekit-reset),
  beschrieben auch in der [Doku zur installierten Version 3.4.1](https://github.com/sveltejs/kit/blob/%40sveltejs/kit%403.4.1/documentation/docs/30-advanced/30-link-options.md#data-sveltekit-reset).
  Dass es `noscroll` ersetzt, steht im [Changelog](https://github.com/sveltejs/kit/blob/%40sveltejs/kit%403.4.1/packages/kit/CHANGELOG.md)
  unter 3.0.0 als «breaking».
- **[TEST] Prüfung mit Beleg:** Tests «Befund 1» bis «Befund 4» in [`meldungen.spec.js`](../tests/e2e/meldungen.spec.js), vorher
  rot, nachher grün. Gesamtstand: Lint, Check und 464 Unit-Tests grün. Volle E2E gegen `fcwbDB_test` (WebKit und Chromium): 419
  bestanden, 17 übersprungen, 2 Zeitüberschreitungen nur in WebKit (`demo`, `profil`), beide einzeln wiederholt je 5 von 5 grün.
- **[TEST] Zwei Trainer-Tests in WebKit:** Eine Eingabe vor dem Aktivieren der Seite (Hydration) geht verloren, der Serverwert kommt
  zurück. Auf dem alten Stand `eba3f36` so nachgestellt: 12 von 12 rot mit denselben Meldungen wie im vollen Lauf. Die
  unveränderten Tests fielen dort nicht von selbst aus (je 0 von 17). Nicht behoben. **Nachtrag 26.12.2026:** in Paket 24 behoben.
- **Was ich selbst geprüft habe:** damals nicht festgehalten ([meine Angabe vom 27.12.2026](#schlusskontrolle-durch-mich-paket-24-und-25)).

## Paket 24: Vollständige Figur und Qualitätskontrolle (26.12.2026, lokal)

- **[PL] Eigener Entscheid:** Rückmeldung «Kopf abgeschnitten» und Auftrag, das ganze Redesign selbstständig zu prüfen. Lokale Commits
  erlaubt, kein Push, kein Merge, keine externen Schreibaktionen.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Playwright des Projekts, lokale MongoDB in eigenen
  Containern. Keine neuen Bilder erzeugt, nur vorhandene zusammengesetzt.
- **[KI] Übernommener Anteil:** Figuren, Korrekturen, Tests und Dokumentation, siehe [Umsetzungsbericht](designentscheide-24.md).
- **Fehler der KI und Korrektur:**
  - Die Figurendateien kamen wegen eines Bedienfehlers in den Commit `e32e868` statt `455cd96`. Dieser hatte auch einen Lint-Fehler,
    behoben in `75571de`. Die Historie bleibt unverändert.
  - Eine neue Trennregel zerriss den Namen auf der Karte. Beim Durchsehen gefunden, behoben, jetzt mit Test.
  - Ein neuer Name für die Etappen brach einen bestehenden Test. Die App wurde angepasst, nicht der Test.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 24](testbericht-ardor-xi-24.md). Kein echtes Handy, kein Screenreader, keine Nutzenden.
- **Was ich selbst geprüft habe:** siehe [Schlusskontrolle](#schlusskontrolle-durch-mich-paket-24-und-25) (27.12.2026).

## Paket 25: Freiwillige Rangliste der Woche (26.12.2026, lokal)

- **[PL] Eigener Entscheid:** Rangliste als Erweiterung gewählt (24.12.2026) und Anforderungen vorgegeben: nur Einheiten aus dem Wochenplan,
  standardmässig aus, keine Gesundheitsdaten, keine Punkte, faire Gleichstände. Kein Push.
- **KI-Werkzeug und Auftrag:** Claude Code (Desktop-App), Modell Claude Opus 5.6. Playwright des Projekts, lokale MongoDB in eigenen
  Containern. Keine neuen Bilder erzeugt.
- **[KI] Übernommener Anteil:** Code, Tests, Texte und Dokumentation. Vorschläge der KI sind: sichtbar nur Platz 1 bis 3, die freiwillige Einheit
  des Saisonplans zählt, die gemeinsame Zahl und der Plan zur Nachprüfung ([Designentscheide 25](designentscheide-25.md)).
- **Fehler der KI und Korrektur:** Im ersten Stand fehlten die Figuren in den Zeilen, weil der Platz keine Höhe hatte, und bei 320 px brach ein
  Name mitten im Wort. Die automatischen Tests bemerkten beides nicht, erst der Blick auf die Screenshots.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 25](testbericht-ardor-xi-25.md). Kein echtes Handy, kein Screenreader, keine Nutzenden.
- **Was ich selbst geprüft habe:** siehe [Schlusskontrolle](#schlusskontrolle-durch-mich-paket-24-und-25) (27.12.2026).

## Paket 26: Abgabe-Audit und Korrekturen (27.12.2026, lokal)

- **[PL] Eigener Auftrag und Entscheide:** Zuerst nur prüfen (Phase 1), danach Korrekturplan freigegeben (Phase 2). Kein Push, kein Merge,
  keine Live-Daten. Entschieden: echte Namen in der Rangliste erst mit persönlicher Anmeldung, die Anzahl Einheiten bleibt die Grundlage,
  die erfundenen Beispielranglisten verschwinden ([Fragen 75 bis 77](offene-fragen.md)).
- **KI-Werkzeuge:** Codex für eine Vorprüfung (Modell nicht ausgewiesen), Claude Code mit Claude Opus 5.6 für Audit, Korrekturen und Tests,
  ChatGPT für die Sprache meiner persönlichen Antworten.
- **[KI] Übernommener Anteil:** Beispielranglisten entfernt, Test ergänzt, README und Nachweise nachgeführt, Drehbuch mit der App abgeglichen,
  Vorschlag für die Veröffentlichung.
- **Nachtrag vom 27.12.2026, auf meinen Auftrag «verbessere alles, was du jetzt schon kannst»:** Kurzfassung im README, kurzes Willkommen beim
  Beispielprofil (Befund F-B1), zeitabhängiger Bewegungstest wartet nun auf den Start der Animationen, 169 Screenshots als WebP statt PNG
  (81 auf 22 MB, gleiche Bildgrösse), Plan und Druckvorlage für den [Nachtest](usability/nachtest.md). Die Skripte für neue Screenshots
  schreiben weiterhin PNG.
- **Fehler der KI und Korrektur:** Beim Entfernen der Ranglisten löschte ein automatisches Ersetzen auch gemeinsame CSS-Regeln anderer
  Listen. Im Diff bemerkt und wiederhergestellt. Im Drehbuch stand, eine andere Aktivität zähle nicht in der Rangliste. Das stimmt nur für
  selbst erstellte Trainings; ersetzt sie eine geplante Einheit, zählt sie. Einen Fehlalarm der Bildprüfung behob die KI zuerst mit einer
  Ausnahme in der Regel. Die Kontrolle in Phase 3 zeigte, dass Bilder in Variablen damit unerkannt blieben. Die strenge Regel gilt wieder.
  Ein Gesamtlauf der E2E-Tests lief teilweise gegen vergessene alte Testserver. Er wurde verworfen und wiederholt.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 26](testbericht-ardor-xi-26.md). Voller E2E-Lauf: 460 bestanden, 17 übersprungen, 1 fehlgeschlagen
  (zeitabhängiger Test, danach mehrfach bestanden). Drehbuch in der lokalen App durchgespielt.
- **Was ich selbst geprüft habe:** Änderungen gelesen und kontrolliert (meine Angabe, 30.12.2026).

## Paket 27: Qualitätskontrolle und Abgabevorbereitung (27.12.2026, lokal)

- **[PL] Eigener Auftrag und Angaben:** Unabhängig prüfen, nur bestätigte Fehler beheben, keine neuen Funktionen, kein Push. Von mir kommen die
  Figma-Originalbilder, der Weg der Befragung in Übung 9 (WhatsApp und Sprachmemos), die organisierten Spieler für den Nachtest und die
  Erlaubnis für das Wappen per Chat. Die Zustimmung zu E1 lasse ich offen.
- **KI-Werkzeuge:** Claude Code mit Claude Opus 5.6, ChatGPT für die Formulierung des Auftrags. Keine neuen Bilder erzeugt.
- **[KI] Übernommener Anteil:** zwei Darstellungskorrekturen im Trainerbereich mit Test, Lighthouse-Messung, [Bildvergleich](vergleich-mockup-app.md),
  [Auswertung der Befragung](usability/befragung-uebung9.md), ergänzter Nachtest, Checklisten.
- **[KI] Auswertung der Sprachnachrichten durch ChatGPT/Codex** (Modell nicht ausgewiesen): vier Originalaufnahmen und zwei PDF ausgewertet, mit
  Zeitangaben und sinngemässen Zusammenfassungen aus dem Schweizerdeutschen. Das Ergebnis liegt ausserhalb des Repositorys.
- **[PL] Zuordnung durch mich:** B1 (13.11.), B2 (15.11.) und B3, derselbe Trainer (22.11. und 08.12.). Vier Nachrichten, drei Personen.
- **[KI] Einarbeitung durch Claude Code:** Bedarfserhebung und Prototyp-Rückmeldungen getrennt,
  [Tabelle von der Quelle bis zum Nachweis](usability/befragung-uebung9.md#von-der-quelle-zum-nachweis), Umsetzungsstand im Code geprüft.
- **Fehler und Korrektur:** Die Dokumentation enthielt Aussagen aus der Befragung als wörtliche Zitate, etwa zu Joggen und Stabilisation. Die
  Auswertung der Originale belegte den Wortlaut nicht. Sie sind jetzt sinngemäss formuliert, und die Aussage «Spieler wissen nicht, was sie
  trainieren sollen» ist auf «teilweise bestätigt» korrigiert.
- **Grenze der KI:** Claude Code hat die Aufnahmen nicht angehört und stützt sich auf die Auswertung von Codex. Den Wappen-Chat hat sie nicht
  gesehen. Die Trainerantwort vom 15.11. hat keinen Originalnachweis. Die Ursache der
  tiefen Performance-Werte konnte sie nur eingrenzen, nicht beweisen.
- **Fehler der KI und Korrektur:** Frühere automatische Prüfungen bemerkten nicht, dass Wörter im Trainerbereich mitten im Wort brachen («Mannsch-aft»).
  Erst die Durchsicht der Bilder zeigte es. Neu prüft das ein Test.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 27](testbericht-ardor-xi-27.md).
- **Was ich selbst geprüft habe:** Änderungen gelesen und kontrolliert (meine Angabe, 30.12.2026).

## KI-gestützte Browserprüfung der Vorschau #59 (28./29.12.2026, lokal)

- **[PL] Eigener Auftrag:** Das PDF der Browserprüfung auswerten, Beobachtung und Rolleneinschätzung trennen, Korrekturplan erstellen. Keine
  Codeänderung, kein Push. Simulierte SUS-Werte und Meinungen nicht in die Evaluation übernehmen.
- **[KI] Browserprüfung:** Eine KI bediente die Vorschau im Browser und beschrieb den Weg aus fünf simulierten Rollen (vier Spieler, ein Trainer).
  Das Werkzeug war Claude Code (meine Angabe, 29.12.2026). Die Modellversion ist nicht festgehalten.
- **[KI] Auswertung durch Claude Code (Claude Opus 5.6):** zehn Seiten gelesen, mit dem Code verglichen, strittige Stellen lokal mit isolierter
  Testdatenbank nachgemessen, Vorschläge bewertet: [Methode, Befunde und Korrekturplan](usability/ki-browserpruefung-preview59.md).
- **Fehler der KI:** Der Willkommenstext aus Paket 26 schob die wichtigsten Knöpfe beim ersten Öffnen aus dem Bild. Der bestehende Test prüfte nur
  einen Spieler ohne diesen Text.
- **Grenze der KI:** Sie zeigt, ob ein Weg funktioniert, nicht, ob Menschen ihn verstehen. Alle vier Spielerrollen beruhen auf demselben Durchlauf. Das
  Dokument benutzt die Codes der echten Testpersonen, darum heissen die Rollen hier KI-1 bis KI-4 und KI-T.
- **Was ich selbst geprüft habe:** Korrekturplan freigegeben (29.12.2026). Die einzelnen Befunde: nicht separat bestätigt (Stand 30.12.2026).

## Nachtest auswerten und K1 bis K4 umsetzen (29.12.2026, lokal)

- **[PL] Eigener Anteil:** Nachtest mit drei Spielern und einem Trainer durchgeführt (N3 später nachgereicht). Aufgabenerfüllung, Geräte und Einverständnis der Spieler
  nachträglich bestätigt. K1 bis K4 freigegeben, sieben Themen für die Auswertung vorgegeben.
- **[KI] Claude Code mit Claude Opus 5.6:** alle drei Testblätter als Bild gelesen, weil Notizen und Markierungen im Textexport fehlen. SUS unabhängig
  nachgerechnet (N1 75, N3 87.5, Ø 81.25), [Ergebnisse](usability/nachtest.md#ergebnisse-29122026) dokumentiert, vier Korrekturen mit Tests umgesetzt.
- **Trennung:** Protokoll, nachträgliche Angabe, Deutung und Simulation stehen getrennt. Kein simulierter Wert ist in der Evaluation.
- **Fehler der KI-Simulation:** Sie nahm an, wer wenig trainiert, meide die Rangliste. N2 sagte das Gegenteil. Die Akzeptanz im Team erwähnte sie nicht.
- **Grenze:** Die KI war beim Test nicht dabei. Die Deutung der kurzen Antworten ist ein Vorschlag.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 28](testbericht-ardor-xi-28.md).
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 30.12.2026).

## Paket 28: Vereinfachung, Evaluation und persönliche Angaben (29.12.2026, lokal)

- **[PL] Auftrag und Entscheid:** Oberfläche vereinfachen, wichtigste Aktionen hervorheben, Orientierung verbessern, Anime-Identität behalten
  ([Wortlaut](designentscheide-28.md#mein-entscheid)). Keine neue Funktion.
- **[PL] Persönliche Angaben:** Personen und Zustimmungen, Ursprung der Idee, Inspiration, Prioritäten, Eigenleistung, Reflexion, Verantwortung und Ausblick. Ich habe
  die offenen Fragen zusammen mit ChatGPT beantwortet, die Inhalte stammen von mir.
- **[KI] Claude Code mit Claude Opus 5.6:** 49 Seiten vorher und nachher fotografiert, acht Änderungen vorgeschlagen und umgesetzt, Tests ergänzt, meine Angaben
  eingeordnet und sprachlich bearbeitet, E1 ohne Bilder und Vornamen abgeschrieben.
- **Korrigiert:** Der erste Entwurf zählte nur zwei Spieler. Eine neue Beschriftung sagte zuerst «Das sieht niemand». Das stimmte nicht ganz, darum heisst sie jetzt
  «Das zeigt die Liste nie». Ein Satz über meine Programmierkenntnisse, den ich nicht gesagt hatte, ist wieder gestrichen.
  Claude Code hatte «Andere Aktivität» auf «Heute» abgeschwächt. Ein bestehender Test meldete es, der Knopf ist wieder gleichwertig.
  Ein neuer Test von Claude Code mass zwei bewegte Knöpfe nacheinander und schlug einmal zu Unrecht an. Er ist korrigiert.
- **Grenze:** Dass die neue Fassung verständlicher ist, ist eine Annahme. Sie ist automatisiert geprüft, nicht mit Menschen.
- **[TEST] Prüfung mit Beleg:** [Prüfbericht 28](testbericht-ardor-xi-28.md).
- **Was ich selbst geprüft habe:** Bildschirme mit ChatGPT einzeln durchgesehen, Reflexion bestätigt (29.12.2026). Änderungen gelesen und kontrolliert (meine Angabe, 30.12.2026).

## Paket 29: Final Design (29.12.2026, lokal)

- **[PL] Auftrag und Entscheid:** Bildschirme von Paket 28 mit ChatGPT durchgesehen, alle Gestaltungsentscheide persönlich freigegeben
  ([Übersicht](designentscheide-29.md#mein-entscheid)). Dazu bestätigt: Reflexion 6.3, Schweregrade R2-1 bis R2-16, Werkzeug der KI-Browserprüfung, Pseudonyme.
- **[KI] Claude Code mit Claude Opus 5.6:** Umsetzung, Tests, Vergleichsbilder, Dokumentation. Mannschaftsbild aus vorhandenen Figuren zusammengesetzt, kein neues KI-Bild.
- **Korrigiert:** Die neue Startseite war bei 320 und 360 px unten abgeschnitten, und «Andere Aktivität erfassen» lag beim ersten Öffnen teilweise unter der
  Navigation. Bestehende Tests haben beides gemeldet. Einige Beschreibungen des Zustands vorher waren ungenau und sind anhand der Bilder berichtigt.
- **Regelverstoss der KI:** Ein eigenes Bildskript schrieb zuerst Beispieldaten in eine leere, neue lokale Testdatenbank, obwohl der Auftrag das ausschloss. Betroffen
  war nur `fcwbDB_test` in einem Wegwerf-Container. Der Teil ist entfernt.
- **Testerwartungen:** An neue Texte und Wege angepasst, weil ich die Texte so entschieden habe. Der Prüfzweck blieb gleich, die Fälle stehen im [Prüfbericht 29](testbericht-ardor-xi-29.md).
- **Was ich selbst geprüft habe:** Änderungen gelesen und kontrolliert (meine Angabe, 30.12.2026).

## Nachweise vervollständigen (29.12.2026, lokal)

- **[PL] Auftrag:** Dokumentationslücken lokal schliessen, 13 Punkte, keine neuen Funktionen, kein Push. Angaben von mir: alle KI-Bilder aus ChatGPT, Wappen vom Präsidenten erlaubt, private Charaktere bleiben lokal.
- **[KI] Claude Code mit Claude Opus 5.6:** Übungsaufträge und Dokumente abgeglichen, [Issue Map](usability/issue-map.md) aus bestehenden Befunden geordnet, README umgebaut, Verzeichnisse und Testvorlagen erstellt,
  Trikotbilder verkleinert und gemessen, 18 Seiten auf Barrierefreiheit geprüft.
- **Fehler der KI:** Ein Hilfsskript hatte in Paket 29 eine Tabellenzeile im README zerstört, das ging so auf GitHub. Eine Zeile der Startseite war mit der Schrift der CI 4 px zu breit, die CI von `327cc43` schlug darum fehl.
  Beides ist lokal behoben. Die frühere Aussage «nicht ausnutzbar» zum Datenbanktreiber war nicht belegt.
- **Nachtrag vom selben Tag, Rechte und Namen:** Meine Bestätigungen zu KI-Bildern und Wappen eingetragen, OpenAI-Bedingungen gelesen, Texte, 404 Bilder, GitHub und Figma auf echte Namen geprüft
  ([Ergebnis](rechte-und-quellen.md#datenschutz-echte-namen)). Die Namen in Figma habe ich danach selbst ersetzt, Claude Code hat die Datei und die Mockup-Bilder verglichen.
- **Weitere Fehler der KI:** Die Aussage, die Vornamen seien in allen Bildern ersetzt, stimmte nicht. Die erste Korrektur der Startseite löste nur die Breite, die CI auf `52f3639` schlug darum erneut fehl.
  Ein neues Hilfsskript löste zudem die eigene Repo-Prüfung aus. Startseite und Skript sind lokal korrigiert.
- **Bewusst nicht ergänzt:** Ergebnisse des Kurztests und des Screenreader-Tests. Dafür gibt es keine Quelle.
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 30.12.2026).

## Schlusskontrolle vor der Abgabe (29.12.2026, lokal)

- **[PL] Auftrag:** Push der fünf Commits bis `c65e903` freigegeben, danach Raster, Übungen, Vorlage und alle Nachweise nochmals prüfen. Keine neuen Funktionen, kein weiterer Push.
- **[KI] Claude Code mit Claude Opus 5.6:** Kapitel, Felder und alle 33 Erweiterungen per Skript mit der Moodle-Vorlage verglichen, SUS-Werte aus den Rohdaten nachgerechnet, Vorschau #59 in zwei Browsern geprüft.
- **Gefunden und ergänzt:** die drei «Wie könnten wir»-Fragen aus meiner Abgabe zu Übung 8 (wörtlich), ein Diagramm zu Workflow C.
- **Fehler der KI:** Die Tabellenzeile in README 6.1 war weiter oben als behoben gemeldet, stand aber noch defekt da. Und die Abgabe zu Übung 8 galt als nicht vorhanden, obwohl sie im Projektordner lag.
- **Was ich selbst geprüft habe:** README Kapitel 3 gelesen (meine Angabe, 30.12.2026).

## Paket 30: Abschlussaudit (30.12.2026, lokal)

- **[PL] Auftrag:** Projekt unabhängig gegen Raster, Vorlage und Übungen prüfen, R2-3, R2-6 und R2-10 beheben, Unterlagen für einen Abschlusstest erstellen. Keine neue Funktionsrunde, kein Push.
- **[KI] Claude Code mit Claude Opus 5.6:** Fünf Review-Agenten mit getrennten Aufträgen (Dozentensicht, Bedienung, Technik, Evaluation, Dokumentation). Sie sind dieselbe Art KI und
  **keine unabhängigen Personen**. Ihre Befunde wurden vor der Umsetzung am Code oder mit einem Test nachgeprüft.
- **Umgesetzt:** [Prüfbericht 30](testbericht-paket-30.md). **Verworfen nach Messung:** kleinere Figurenbilder und eine tiefere Ladepriorität der Trikotkarten, weil sie auf üblichen Handys nichts brachten.
- **Fehler der KI:** Mehrere Aussagen im README waren veraltet (Farbe des Ladebalkens, Zahl der Planvorlagen, elf fehlende Collections, Rolle von `FokusKarte`). In den [offenen Fragen](offene-fragen.md) hatte ein Hilfsskript den Titel von
  Frage 80 zerstört. Beides ist korrigiert.
- **Von den Agenten gefunden und korrigiert:** Der erste Plan für den Abschlusstest liess Auslassen und Korrigieren weg. Dazu mehrere zu günstige oder veraltete Aussagen zur Evaluation.
- **Nicht getan:** kein Test mit Menschen, kein Zugriff auf Live-Daten, keine Änderung auf GitHub.
- **Was ich selbst geprüft habe:** Änderungen gelesen und kontrolliert (meine Angabe, 30.12.2026). Daten und Gründe im Entscheidungsregister bestätigt (30.12.2026).

### Nachtrag vom 30.12.2026

- **[PL] Entscheide und Angaben:** eigene Datenbank `fcwbDB_demo` für die Bewertung, Herkunft der Charaktere, Zuordnung der Sprachnachrichten, Stand der Testpersonen, Freigabe zum Push auf PR #59. Kein Merge, kein Produktionsdeployment.
- **[KI] Claude Code mit Claude Opus 5.6:** Zuordnung vom 15.11. an der Originalabgabe zu Übung 9 geprüft, Einrichtung der Datenbank und eine nur lesende Namensprüfung vorbereitet, Auswertungsregeln auf zwei bis fünf Personen erweitert.
- **Fehler der KI:** Die Unterlagen nannten die Trainerantwort «ohne Original», ohne den Übermittlungsweg aus der Abgabe zu nennen. Und die erste Fassung der Datenbankeinrichtung hätte eine nur halb gefüllte Datenbank für vollständig gehalten.
- **Nicht ausgeführt:** Die Namensprüfung und der erste Produktions-Build. Beides braucht mich.

### Abschlusstest auswerten (30.12.2026, lokal)

- **[PL] Eigene Arbeit:** beide Tests organisiert und durchgeführt, Beobachtungen zusammengefasst, Z-B1 als geringfügig und die Übungsvideos als spätere Erweiterung eingestuft.
- **[KI] Claude Code mit Claude Opus 5.6:** meine Zusammenfassung anonymisiert eingetragen, mit früheren Runden verglichen, Grenzen formuliert und nach fehlenden Angaben gefragt. Die KI war bei keinem Test dabei.
- **Fehler der KI:** Die erste Fassung ging von ausgefüllten Testbögen aus. Es gibt keine, der Test war mündlich. Danach zählte sie «6 von 6» Aufgaben, obwohl nur eine Gesamtangabe vorliegt. Beides nach meinen Rückmeldungen am 30.12.2026 korrigiert.
- **Nicht erfunden:** kein SUS, keine Einzelzeiten, keine Zitate. Der Erfolg der Aufgaben ist meine Gesamtangabe und so gekennzeichnet, der getestete Commit ist abgeleitet.
- **Was ich selbst geprüft habe:** Dokument zum Abschlusstest gelesen (meine Angabe, 30.12.2026).

## Paket 31, Phase 1: Dokumentation vor der Abgabe (30.12.2026, lokal)

- **[PL] Auftrag:** Aussagen zum Abschlusstest berichtigen, alle offenen Markierungen durchgehen, Abgabe vorbereiten. Keine neuen Funktionen, kein Push. Meine Angaben zum Test habe ich nachträglich zusammengefasst.
- **[KI] Claude Code mit Claude Opus 5.6:** Markierungen geprüft. Belegtes eingetragen, nicht mehr Feststellbares als Grenze gekennzeichnet, offene persönliche Fragen gesammelt. [Prüfreihenfolge](pruefreihenfolge.md) geschrieben, Links und Vorlage geprüft.
- **Fehler der KI:** siehe den Eintrag oben: Sie nahm ausgefüllte Testbögen an und schrieb danach zu genaue Aufgabenzahlen. Beides ist berichtigt.
- **Nicht getan:** keine Codeänderung, kein Zugriff auf Live-Daten, keine Änderung auf GitHub.
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 30.12.2026).

## Paket 31C: Schlussprüfung (30.12.2026, lokal)

- **[PL] Auftrag:** Projekt nochmals streng gegen das Raster prüfen, freigegebene lokale Verbesserungen umsetzen. Keine neuen Funktionen, kein Push.
- **[PL] Eigene Angaben:** Zum Abschlusstest habe ich je Aufgabe nachgetragen, was ich erinnere. Dabei zeigte sich, dass Z1 bei C5 eine Erklärung brauchte. Die Angaben hat ChatGPT/Codex mit mir gesammelt.
- **[KI] Claude Code mit Claude Opus 5.6:** Aussagen zum Abschlusstest in README, Auswertung, Rohdaten, Issue Map und Befundketten berichtigt, die [Tabelle der fünf Entscheide](../README.md#von-der-information-zum-entscheid) aus vorhandenen Belegen zusammengestellt, die Abgrenzung in 4.2
  mit den Vorlesungsunterlagen verglichen, Links und Vorlage geprüft. Zwei Review-Agents (dieselbe Art KI, keine unabhängigen Personen) lasen den Code und das README.
- **Dabei gefunden:** Die Anleitung zum lokalen Einrichten führte zu einer leeren App ohne Trainer-Bereich. Sie ist ergänzt, aber nicht auf einem frischen Computer ausprobiert. Dazu drei Fehler im Code: Eine manipulierte Eingabe konnte die Team-Seite für alle lahmlegen, ein Datenbankausfall sah aus wie eine gelöschte Einheit, und die Quelle von vier Übungen war nicht mehr abrufbar.
- **[PL] Entscheid:** Die drei Korrekturen habe ich nach dem Vorschlag der KI freigegeben. Umgesetzt und getestet hat sie Claude Code (`0432188`, [Nachtrag im Prüfbericht](testbericht-paket-30.md#6-nachtrag-paket-31c-30122026)).
- **Fehler der KI:** «Alle Aufgaben ohne Hilfe» stand an vielen Stellen, obwohl nur eine Gesamtangabe vorlag. Und 4.2 stellte Methoden als zusätzlich dar, ohne zu sagen, dass die Vorlesung sie erwähnt. Beides ist berichtigt.
- **Nicht getan:** keine neue Funktion, kein Test mit Menschen, kein Zugriff auf Live-Daten. Der Push auf PR #59 kam nach meiner Freigabe (30.12.2026), kein Merge.
- **Was ich selbst geprüft habe:** Tabelle der fünf Entscheide, Entscheidungsregister, README Kapitel 3 und Abschlusstest gelesen, die Gründe der fünf Entscheide einzeln bestätigt (30.12.2026).
- **[PL] Von mir ergänzt oder entschieden (30.12.2026, auf Fragen der KI):** Auswertungsregeln vor beiden Tests bestätigt, Z1 fragte bei C5 nach, Schwere 2 für Z-B2, Schweregrade N-B1 bis N-B5, Prioritäten US17 bis US32. Den neuen Schlusssatz zur Rangliste in der Reflexion 6.3 hat die KI formuliert, ich habe ihn übernommen. Die Antworten zur grössten Veränderung und zur Überraschung in den Tests sind meine, geklärt mit Rückfragen von ChatGPT (Modell nicht festgehalten) und von mir bestätigt. Claude Code hat sie fast wörtlich eingetragen und die Personen allgemeiner beschrieben.

### Audit und Korrekturen (30.12.2026, lokal)

- **[PL] Auftrag:** Projekt nochmals gegen alle neun Kriterien prüfen, die gefundenen Fehler lokal beheben, meine Antworten zu Protokollbildern, Mockup, Testpersonen, Netlify und Moodle eintragen. Kein Push.
- **[KI] Claude Code mit Claude Opus 5.6:** vier Prüfagenten (dieselbe Art KI, keine unabhängigen Personen), danach zwei Codekorrekturen und die Berichtigung widersprüchlicher Stellen in der Doku. ChatGPT/Codex hat meine Angaben gesammelt und eine Stichprobe gemacht.
- **Dabei gefunden:** Die Planseite eines Spielers schickte dem Browser des Trainers auch private Ziele und Rückblicke, angezeigt wurden sie nicht. Und ein veraltetes Formular konnte eine erledigte Einheit überschreiben. Beides ist behoben und mit Tests belegt ([Nachtrag im Prüfbericht](testbericht-paket-30.md#7-nachtrag-audit-30122026)).
- **Fehler der KI:** Im README stand, private Rückblicke verliessen den Server nicht. Das stimmte für diese eine Seite nicht. Mehrere Stellen beschrieben noch einen alten Stand, zum Beispiel «nicht verlinkt» bei Seiten, die längst verlinkt sind.
- **Zuerst offen gelassen, Lösungsvorschlag vorgelegt:** Beim Wochenwechsel zählten Punkte aus dem Wochenplan nicht weiter, und Spieler- und Traineransicht nannten verschiedene nächste Termine. Danach freigegeben und behoben, siehe [Termine und Wochenwechsel](#termine-und-wochenwechsel-30122026-lokal).
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 30.12.2026).

### Termine und Wochenwechsel (30.12.2026, lokal)

- **[PL] Auftrag:** Beide Lösungsvorschläge freigegeben: gleiche, echte Termine für Spieler und Trainer, und verdiente Punkte sollen über den Montag bleiben. Keine doppelten Punkte, vorher eine Sicherung, danach alle Prüfungen.
- **[KI] Claude Code mit Claude Opus 5.6:** Ursache gefunden, umgesetzt, Tests geschrieben und ausgeführt. Frühere Wochen werden beim Lesen aus den gespeicherten Einheiten abgeleitet, statt sie am Montag umzuschreiben ([Entscheid](entscheide.md), [Nachtrag im Prüfbericht](testbericht-paket-30.md#8-nachtrag-termine-und-wochenwechsel-30122026)).
- **Folge für bestehende Profile:** Wer in früheren Wochen Einheiten aus dem Plan erledigt hat, sieht diese XP und Punkte jetzt wieder. Gespeicherte Daten ändern sich dadurch nicht.
- **Grenze:** Die Saisonwoche eines Profils zählt weiterhin seinen Verlauf, nicht den Kalender.
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 30.12.2026).

### Expertenprüfung und Abgleich mit der Übung (30.12.2026, lokal)

- **[PL] Auftrag:** eine ausdrücklich als KI-gestützt gekennzeichnete Expertenprüfung aus sechs Perspektiven, dazu die Evaluation an den Vorgaben der Übung messen. Keine erfundenen Testergebnisse.
- **[PL] Eigene Angaben:** TR-Z1 war der Trainer der 2. Mannschaft. Den Satz zur Verantwortung nach dem Netlify-Vorfall in [README 6.3](../README.md#63-reflexion) hat die KI vorgeschlagen, ich habe ihn bestätigt. Das bezahlte Netlify-Abo ist nicht mehr aktiv.
- **[KI] Claude Code mit Claude Opus 5.6:** Durchläufe im Browser, neun Befunde mit Nachprüfung ([Bericht](usability/ki-expertenpruefung-30.md)), Abgleich mit der Übung, nachträgliche [Zuordnung der Commits](issues/zuordnung-commits.md).
- **Nicht getan:** kein Befund korrigiert, kein Test mit Menschen, kein Push.
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 30.12.2026).

### Drei Befunde der Expertenprüfung korrigiert (31.12.2026, lokal)

- **[PL] Entscheid:** KE-1, KE-2 und KE-4 korrigieren, die übrigen Befunde bleiben offen.
- **[KI] Claude Code mit Claude Opus 5.6:** Korrekturen und Tests, Doku nachgeführt ([Stand der Korrekturen](usability/ki-expertenpruefung-30.md#stand-der-korrekturen)).
- **Eigener Irrtum der KI:** Zuerst sollte ohne Zeitangabe immer der Trainingsort als Grund stehen. Ein neuer Unit-Test zeigte, dass das bei einem älteren Plan auch falsch wäre. Darum gibt es jetzt einen dritten Text.
- **Nicht getan:** kein Test mit Menschen. Der Push auf PR #59 kam danach mit meiner Freigabe (31.12.2026), kein Merge.
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 31.12.2026).

### Selbsttest mit VoiceOver (mitgeteilt am 01.01.2027)

- **[PL] Durchgeführt:** Ich habe die Vorschau von PR #59 selbst mit VoiceOver auf meinem iPhone bedient, fünf Aufgaben, rund 15 Minuten. Alle bestanden ([Protokoll](usability/screenreader-test.md#ergebnis)).
- **[KI] Claude Code mit Claude Opus 5.6:** Kurzanleitung mit den fünf Aufgaben, Eintrag meiner Angaben in die Dokumentation. Den Test habe ich persönlich durchgeführt.
- **[KI] Codex, in meinem Auftrag (Stand 01.01.2027):** Moodle-Vorgaben nachgesehen, Vornamen in Issue #43 ersetzt, Titel, Beschreibung und Issue-Verknüpfungen von PR #59 nachgeführt. Claude Code hat die PR-Beschreibung danach mit Git und den Prüfberichten verglichen und den abgebrochenen CI-Lauf mit meiner Freigabe neu gestartet.

### Veröffentlichung (01.01.2027)

- **[PL] Durchgeführt:** PR #59 gemergt, Trainer-Codes in Netlify gesetzt, Anmeldung mit beiden Rollen und Workflow C auf der Live-App getestet. Codes sieht keine KI.
- **[KI] Claude Code mit Claude Opus 5.6:** einen Production-Deploy mit meiner Freigabe ausgelöst, Build-Protokoll und Live-App geprüft ([Prüfbericht](testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027)), diese Angaben nachgeführt.
- **[KI] Abschlusskontrolle am gleichen Abend, auf meinen Auftrag:** README gegen die Vorlage verglichen (alle Kapitel und Felder vorhanden, Reihenfolge stimmt), Links geprüft, Lighthouse auf öffentlichen Seiten gemessen, offene Issues und PRs mit `main` verglichen. Nur gelesen, auf GitHub und in der App nichts geändert.
- **Dabei gefunden:** Lighthouse wertete die Performance zu tief, weil der Messcomputer langsam ist. Darum sind beide Messreihen mit Bedingungen dokumentiert, nicht nur die bessere. Auf den Bildern der Live-Seiten sah der Agent ausserdem, dass das Netlify-Abzeichen auf dem Handy «Team» und «Profil» verdeckt. Keine automatische Prüfung hatte das gemeldet, auch seine eigene erste Live-Prüfung nicht ([Frage 86](offene-fragen.md)).
- **[PL] Entscheid, [KI] Umsetzung:** Nach dem Versuch in den Netlify-Einstellungen war das Abzeichen live noch da. Ich gab die CSS-Korrektur frei, Claude Code setzte sie mit sechs neuen Tests um.

### Abgabevideo (01.01.2027)

- **[PL] Eigene Arbeit:** alle 15 Sprachaufnahmen selbst auf Hochdeutsch gesprochen. Im Video gibt es keine KI-Stimme.
- **[KI] Codex (OpenAI, Modell nicht festgehalten):** Bildschirme der lokal laufenden App mit Beispieldaten im Browser aufgenommen und per Skript zum Video zusammengesetzt. Scrollen und Tippmarkierung sind dabei ergänzt. Dazu Schnitt, Abgleich von Bild und Ton, Lautstärke und weniger Störgeräusche.
- **Nicht festgehalten:** welche Sätze des Sprechtexts von mir und welche von der KI stammen. Ausgangspunkt war das [Drehbuch](abgabe-checkliste.md#video-drehbuch-stand-30122026) mit Satzvorschlägen von Claude Code.
- **[KI] Gegenprüfung durch Claude Code (Claude Opus 5.6):** Datei ganz dekodiert, Standbilder alle 4 Sekunden und die Abläufe mit den Vorgaben verglichen ([Ergebnis](abgabe-checkliste.md#geprüftes-video)). Den Ton konnte der Agent nur messen, nicht anhören.
- Das Video wird auf Moodle abgegeben und liegt nicht im Repository.

### Paket 32: letzte Prüfung und Vorbereitung der Abgabe (31.12.2026, lokal)

- **[PL] Auftrag:** Projekt nochmals wie ein strenger Dozent gegen Raster und Übungen prüfen, Eigenleistung und Rückmeldungen nachvollziehbarer darstellen, Veröffentlichung, Video und Abgabe vorbereiten. Keine neuen Funktionen, kein Push.
- **[PL] Eigene Angaben:** Den mit KI erstellten Code habe ich über das ganze Projekt überwiegend selbst gelesen und geprüft, am gründlichsten wichtige Komponenten und Funktionen. Eine vollständige Code-Review war das nicht. Zum sichtbaren Spielertyp haben mich auch die Rückmeldungen zur Übersichtlichkeit geführt. Die Berechtigungen in Atlas sind geprüft, das Guthaben bei Netlify habe ich nachgesehen.
- **[KI] Claude Code mit Claude Opus 5.6:** drei weitere Beispiele in der [Tabelle der Entscheide](../README.md#von-der-information-zum-entscheid) und fünf Zeilen im [Register](entscheide.md), alle aus vorhandenen Designentscheiden. Dazu [fünf Themen über alle Quellen](usability/befundketten.md#fünf-themen-über-alle-quellen), ein neues Bild von «Heute» und Berichtigungen.
- **[KI] Gegenprüfung:** Ein zweiter Claude-Agent ohne Kenntnis der bisherigen Einschätzung las Vorgaben, README und Belege. Er ist dieselbe Art KI, also keine unabhängige Person. Er fand acht Stellen, die zu weit gingen oder veraltet waren, zum Beispiel eine zu breite Deutung der Aussage von N3 und eine falsche Zahl zu den ersten Unit-Tests. Alle acht sind an der Quelle nachgeprüft und berichtigt.
- **Dabei gefunden:** Im README stand noch, die Erkenntnis zum Netlify-Vorfall sei nicht bestätigt, obwohl ich sie am 30.12. bestätigt hatte. Und das Hauptbild zeigte den Trainertipp aus der Zeit vor der Korrektur KE-2.
- **Nicht getan:** nichts an der App geändert, kein Test mit Menschen.
- **Was ich selbst geprüft habe:** nicht separat bestätigt (Stand 31.12.2026).

## Schlusskontrolle durch mich (Paket 24 und 25)

Bestätigt am 27.12.2026. Gilt für die Version mit Paket 24 und 25 (App-Code `c67034e`, Vorschau #59), nicht für frühere Stände.

- **Geräte:** Windows-Computer und eigenes iPhone. Andere Geräte haben andere Testpersonen benutzt. Browser und Uhrzeit habe ich nicht notiert.
- **Selbst durchgeklickt:** Spielerauswahl und Einführung · Training erledigen, auslassen und rückgängig machen · Persönlichkeitstest,
  Charaktere, Trikots und Spielerkarte · Trainingsplanung und Trainerbereich · Aufstellung und Spielbericht · freiwillige Rangliste ·
  Navigation · Saisonreise.
- **Eindruck:** Die aktuelle Version gefällt mir, besonders die Traineransicht.
- **Code:** Einzelne wichtige Komponenten und Funktionen gelesen und mich bei Problemen damit befasst. Keine vollständige Code-Review. (Angabe vom 27.12. für diese Version. Meine spätere Angabe zum ganzen Projekt steht bei Paket 32.)
- **Frühere Felder oben:** Wo «Was ich selbst geprüft habe» leer ist, habe ich es damals nicht festgehalten. Ich trage nichts nachträglich ein.

## Reflexion

Meine Reflexion (Mehrwert, was gut und was weniger gut funktioniert hat, Grenzen, Risiken, Learnings, nächstes Mal) steht in [README Kapitel 6.3](../README.md#63-reflexion).
