# KI-Logbuch (Grundlage für README Kapitel 6 «KI-Deklaration»)

Laufend ergänzen: Was hat die KI gemacht, was habe ich selbst gemacht/geprüft, was lief gut, was nicht.
Am Schluss lässt sich das kaum noch rekonstruieren.

## Eingesetzte Tools

| Tool / Modell | Wo eingesetzt | Wofür |
|---|---|---|
| Claude (Anthropic), Modell Claude Opus 5.5, Claude-App mit Ordnerzugriff | Übung 11 / Implementierung | Plan, Code, Doku-Entwürfe, Erklärungen |
| ChatGPT, Claude | Übungen 8–10 | Ideen vergleichen, Texte überarbeiten, Flowchart |
| Figma | Übung 10 | Mockup, **ohne** KI-Funktionen |

## Logbuch

### 29.11.2026 – Plan (Plan-first)

- **Mein Auftrag:** Ausführlicher Prompt mit App-Idee, Mindestumfang aus Übung 11, Regeln (Secrets nie ins Repo, keine Dependencies ohne Rückfrage, Logins mache ich selbst) und Verweisen auf die Kursunterlagen.
- **Was die KI gemacht hat:** Übung 11, Folien SW11, Netlify-Tutorial, Code von Übung 6 und meine Abgaben (Übungen 8–10) gelesen. Plan mit Routen, Komponenten, Datenmodell und Arbeitspaketen vorgeschlagen und drei offene Entscheide gestellt.
- **Was ich entschieden habe:** Plan freigegeben. Entscheid «Heute = nächste offene Einheit» übernommen. 🔲 _[bestätigen/anpassen]_

### 29.11.2026 – Umsetzung durch den Agenten

- **Ausgangslage:** Wegen zwei Nachtschichten hatte ich bis zur Abgabe kaum Zeit. Ich habe den Agenten deshalb gebeten, das Projekt komplett nach dem Plan zu erstellen; Review, Tests und das Nachholen der Theorie mache ich selbst.
- **Was die KI gemacht hat:**
  - Projektdateien direkt in meinen Ordner geschrieben: `package.json` (Versionen wie in Übung 6), `vite.config.js` mit Netlify-Adapter, `netlify.toml`, `src/env.js`, `.env.example`, `.gitignore`.
  - `src/lib/db.js` (alle MongoDB-Zugriffe), `status.js`, `validation.js`, `meldungen.js`.
  - 7 Komponenten und 5 Seiten (Wochenübersicht, Detail, Trainer-Liste, Erfassen, Bearbeiten) plus Fehlerseite.
  - `scripts/seed.js` mit Beispieldaten, `AGENTS.md`, `CLAUDE.md`, README-Entwurf (Kapitel 1–3, 5–7).
- **Einschränkung:** Der Agent hatte **kein Terminal** auf meinem PC und keinen Internetzugang für `npm install`. Er konnte den Code also **nicht selbst starten oder bauen**. Das Grundgerüst entstand deshalb nicht mit `npx sv create`, sondern die Dateien wurden nach dem Muster der Kurslösung (Übung 6) von Hand erstellt.
- **Was ich selbst gemacht/geprüft habe:** 🔲
  - [ ] `npm install`, `npm run seed`, `npm run dev` ausgeführt – Fehler? Welche?
  - [ ] Workflow A durchgespielt (erledigt → Rückgängig → erledigt → «Wieder als offen markieren»)
  - [ ] Workflow B durchgespielt (auslassen → Rückgängig; auslassen → Karte antippen → wieder offen)
  - [ ] Formular mit leeren und falschen Eingaben getestet (z. B. Dauer 200)
  - [ ] Einheit erfasst und bearbeitet, erscheint in der Wochenübersicht
  - [ ] `.env` taucht in `git status` **nicht** auf
  - [ ] Deployt und auf dem Handy getestet
  - [ ] Code gelesen: Welche Stellen verstehe ich noch nicht? (→ im Lernchat nachholen)

### 29.11.2026 – Benchmark und Entscheide

- **Was die KI gemacht hat:** Web-Recherche zu 8 Apps (App Stores, Herstellerseiten), Benchmark-Tabelle und Positionierung für README 3.1, drei Erweiterungsvorschläge.
- **Was ich entschieden habe:** Alle drei Erweiterungen freigegeben (Umsetzung erst nach stabilem Mindestumfang). Projekt liegt in `Ptototypin_projekt/fcwb-app`. Abweichung von `npx sv create` akzeptiert, weil die Übung dies nur empfiehlt. Terminal-Schritte führt der Agent per Computersteuerung aus; Logins mache ich selbst.

### 29.11.2026 – Grenze der Computersteuerung

- **Situation:** Ich wollte, dass der Agent `npm` und `git` per Computersteuerung im VS-Code-Terminal ausführt. Die Computersteuerung erlaubt in Terminals und IDEs aber nur Klicks, kein Tippen (Sicherheitsgrenze).
- **Lösung:** Der Agent hat zwei kommentierte Skripte geschrieben (`1_setup.bat`, `2_git_push.bat`), die ich per Doppelklick starte. Den Connection-String gebe ich selbst ein (er landet nur in `.env`). Die Skripte schreiben ihre Ausgabe in Log-Dateien (`setup-log.txt`, `git-log.txt`, nicht im Repo), die der Agent lesen und auswerten kann. `2_git_push.bat` bricht ab, falls `.env` im Repo landen würde.
- **Was ich daraus mitnehme:** 🔲

## Situationen für die Reflexion

### Gut funktioniert
🔲 _[Beispiel ausformulieren, z. B.: Plan-first mit den Kursunterlagen als Kontext – der Agent hat sich am Stil von Übung 6 orientiert und die Learnings aus den Mockup-Tests (Aktionen direkt unter dem Inhalt, ausgelassene Einheit wieder öffnen) umgesetzt.]_

### Nicht gut funktioniert / Grenzen
🔲 _[Konkret festhalten, was beim ersten Start nicht lief und wie ich reagiert habe. Grenze: Der Agent konnte den Code nicht selbst ausführen; Fehler kamen erst bei meinem Test ans Licht.]_

### Was ich nächstes Mal anders machen würde
🔲
