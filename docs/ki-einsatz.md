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
- **Lösung:** Der Agent hat zwei kommentierte Skripte geschrieben (`1_setup.bat`, `2_git_push.bat`; ursprünglich im Hauptordner, seit 30.11. in `scripts/`), die ich per Doppelklick starte. Den Connection-String gebe ich selbst ein (er landet nur in `.env`). Die Skripte schreiben ihre Ausgabe in Log-Dateien (`setup-log.txt`, `git-log.txt`, nicht im Repo), die der Agent lesen und auswerten kann. `2_git_push.bat` bricht ab, falls `.env` im Repo landen würde.
- **Was ich daraus mitnehme:** 🔲

### 29.11.2026 – Setup, Deployment und Live-Test

- **Probleme und wie sie gelöst wurden (Agent und ich gemeinsam):**
  - Auf meinem Laptop fehlten Node.js und Git. Die normale Installation scheiterte an der Windows-Admin-Abfrage. Der Agent hat das Skript auf portable Versionen umgestellt (ohne Admin-Rechte).
  - Das Einfügen des Connection-Strings ins Konsolenfenster klappte nicht. Lösung: `.env` mit dem Editor bearbeiten. Der Agent darf `.env` aus Sicherheitsgründen nicht selbst schreiben.
  - `ETIMEDOUT :27017`: Das WLAN am Arbeitsplatz blockiert den MongoDB-Port. Lösung: Handy-Hotspot.
  - `bad auth`: falsches Passwort in `.env`. Ich habe das Passwort in Atlas neu generiert und eingetragen.
  - Ich hatte den Connection-String mit Passwort versehentlich in den Chat kopiert. Der Agent hat ihn nicht verwendet und mir geraten, das Passwort zu ändern – habe ich gemacht.
- **Was der Agent im Browser gemacht hat (nach meinem Login):** Atlas-Einstellungen geprüft (Network Access, DB-User), GitHub-Repo angelegt, Netlify-Projekt eingerichtet (Name, Build-Einstellungen, Variablenname `DB_URI`). Den Wert von `DB_URI` habe ich selbst eingetragen.
- **Live-Test durch den Agenten (Handy-Format 375 × 812):** Wochenübersicht lädt Daten aus MongoDB ✔ · Workflow A: erledigt → Meldung → Rückgängig ✔ · Workflow B: auslassen → Stand bleibt → über Detail «Wieder als offen markieren» ✔ · Formular leer abschicken → 6 Fehlermeldungen am Feld ✔ · Einheit bearbeiten und speichern → Erfolgsmeldung ✔.
- **Beobachtung:** Die Netlify-Werkzeugleiste (nur für eingeloggte Netlify-Nutzer sichtbar) verdeckte einen Button. Für normale Nutzer kein Problem.
- **Was ich selbst geprüft habe:** 🔲 _[App auf dem eigenen Handy öffnen und Workflow A/B durchklicken]_

### 30.11.2026 – Korrekturen nach Review

- **Review-Feedback (von mir, mit Hilfe eines zweiten Claude-Chats):** 1) «Heute» stand bei einer Einheit, die für Mittwoch geplant war, obwohl Montag war. 2) Die .bat-Hilfsskripte lagen unaufgeräumt im Hauptordner. 3) Mehr kleine Commits, damit der Arbeitsprozess sichtbar ist.
- **Was der Agent geändert hat:** Wochentag wird in Europe/Zurich berechnet; «Heute» nur am geplanten Tag, sonst «Nächste · Mi» bzw. «Nachholen · Mo»; Button «Heute auslassen» nur am geplanten Tag. Skripte nach `scripts/` verschoben. Regel «ein Commit pro Arbeitsschritt» in `AGENTS.md` ergänzt.
- **Lerneffekt:** Die vereinfachende Annahme aus dem Plan («Heute = nächste offene Einheit», damit die Demo an jedem Tag gleich aussieht) war ein Fehler des Agenten, den ich mitgetragen habe. Erst der Blick von aussen hat gezeigt, dass das Nutzende verwirrt. → Gutes Beispiel für die Reflexion «nicht gut funktioniert».

- **Panne beim Committen:** Ich habe versehentlich das alte Skript `2_git_push.bat` im Hauptordner gestartet statt `scripts/2_commit_und_push.bat`. Dadurch tragen die Commits `1af8807`, `822f374`, `d9e10d0` und `ae8dc52` die Messages der ersten Commits, obwohl sie die Korrekturen vom 30.11. enthalten (Skripte nach `scripts/`, Wochentag-Logik, Anzeige «Heute/Nächste/Nachholen», Doku). Ich habe die Git-Historie bewusst nicht mit einem Force-Push umgeschrieben (Risiko), sondern halte die Zuordnung hier fest. Danach wurden die alten Skripte aus dem Hauptordner entfernt, damit das nicht nochmals passiert.

### 30.11.2026 – Review durch einen zweiten Claude-Chat und 10 Arbeitspakete

- **Vorgehen:** Ich habe den Stand (Repo, Code, Live-App) in einem separaten Claude-Chat gegen die Bewertungsgrundlagen prüfen lassen. Das Review ergab eine Einschätzung, eine Liste mit Befunden (🔴/🟠/🟢) und einen Auftrag mit 10 Arbeitspaketen, den ich hier dem Entwickler-Agenten gegeben habe. Regel ab jetzt: Der Agent ändert die Dateien und schlägt pro Paket eine Commit-Message vor; **ich committe jedes Paket selbst in VS Code** und gebe erst danach das nächste frei.
- **Wichtigste Befunde des Reviews:** irreführende Commit-Historie (per Skript, teils falsche Messages); leere Selbstprüfung im KI-Logbuch; Meldung aus der URL konnte dem echten Status widersprechen; englische 404-Seite; «Stark!» auch bei nur ausgelassenen Einheiten; «ausgelassen» grün wie ein Erfolg; Fokusring kaum sichtbar (Kontrast 1.55:1); keine Löschfunktion; keine Tests; Skripte unaufgeräumt im Hauptordner.
- **Umsetzung (je ein Commit):**

  | Paket | Commit | Änderung |
  |---|---|---|
  | 1 | `900954e` | Alte Skripte aus dem Hauptordner gelöscht, keine fest eingetragenen Commit-Messages mehr |
  | 2 | `ed144c8` | Meldung nur, wenn sie zum aktuellen Status passt |
  | 3 | `7d7c5ae` | Deutsche Texte für 404 und Serverfehler |
  | 4 | `6419cbc` | «Stark!» nur, wenn alles erledigt ist; sonst neutral |
  | 5 | `119721b` | Neuer Meldungstyp `info` (grau, ohne ✓) nach «ausgelassen» |
  | 6 | `4549c57` | Fokusring dunkelblau (6.3:1), im Header weiss (4.8:1) |
  | 7 | `c197729` | Ausgeschriebene Wochentage («Nächste · Mittwoch») |
  | 8 | `a76afa5` | Einheit löschen mit Bestätigungsschritt (Action `loeschen`) |
  | 9 | `5e3927b` | Vitest eingerichtet, 20 Unit-Tests (Vitest als neue devDependency mit meiner Zustimmung) |
  | 10 | (dieser Commit) | Doku: AGENTS.md, README, dieses Logbuch |

- **Prüfungen durch den Agenten:** Tests vorab im Agenten-Workspace mit einem Vitest-Ersatz laufen lassen, danach auf meinem PC mit echtem Vitest: «Tests 20 passed». Nach Paket 8 live getestet: Testeinheit erfasst → Bestätigung → gelöscht → Datenbank wieder bei 3 Einheiten. Deutsche 404-Seite live geprüft. Nach jedem Schreiben hat der Agent kontrolliert, ob die Datei auf meinem PC wirklich angekommen ist.
- **Pannen (ehrlich festgehalten):**
  - Beim ersten Commit-Versuch in VS Code entstand ein Commit mit der Platzhalter-Message «Message». Er war noch nicht gepusht; ich habe ihn mit «Undo Last Commit» rückgängig gemacht und korrekt neu committet.
  - Die README-Änderung zur Commit-Praxis ist versehentlich im Commit `6419cbc` (Paket 4) mitgekommen.
  - Einmal kam eine Datei-Änderung des Agenten nicht an, weil VS Code die Datei offen hatte; der Agent hat es durch Nachprüfen bemerkt und die Datei erneut geschrieben. Seither schliesse ich die Tabs vor einer Änderung.
  - VS Code fand das portable Git zuerst nicht: `git.path` wirkt nur in den Benutzer-Einstellungen, nicht in den Workspace-Einstellungen (Fehler des Agenten in der ersten Anleitung).
- **Was ich selbst geprüft habe:** 🔲 _[selbst ausfüllen]_

## Situationen für die Reflexion

### Gut funktioniert
🔲 _[Beispiel ausformulieren, z. B.: Fehlersuche über Log-Dateien – der Agent konnte jeden Fehler (fehlendes Node, blockierter Port, falsches Passwort) aus dem Log erkennen und eine Lösung vorschlagen. Oder: Plan-first mit den Kursunterlagen als Kontext – der Agent hat sich am Stil von Übung 6 orientiert und die Learnings aus den Mockup-Tests (Aktionen direkt unter dem Inhalt, ausgelassene Einheit wieder öffnen) umgesetzt.]_

### Nicht gut funktioniert / Grenzen
🔲 _[Z. B.: Die Computersteuerung durfte weder ins Terminal tippen noch Installer bestätigen – ich musste mehr selbst machen als geplant, und das Setup dauerte ca. 1,5 h statt 30 Min. Grenze: Der Agent konnte den Code nicht selbst ausführen; Fehler kamen erst bei meinem Test ans Licht.]_

### Was ich nächstes Mal anders machen würde
🔲
