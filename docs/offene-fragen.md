# Offene Fragen an mich (Projektinhaber)

Gesammelt vom KI-Agenten in der selbstständigen Sitzung vom 09.12.2026, während ich nicht verfügbar war; Fragen 21–28 kamen am 16.12.2026 nach dem Peer-Test dazu. Pro Frage: Kontext, Vorschlag des Agenten. Der Agent hat nichts davon selbst entschieden; wo er schon etwas vorbereitet hat, steht das dabei. Erledigte Fragen streiche ich durch oder lösche sie.

## A) README und Dokumentation (Branch `docs/usability-resultate`)

1. **Kap. 6: Wer hat PR #13 und #18 gemergt?**
   - Kontext: Im Logbuch steht nur, dass ich die Deploy Previews getestet habe. #7, #8, #20 und #25 habe ich nachweislich selbst gemergt.
   - Vorschlag: Wenn ja, in README 6.1 «#13 und #18 🔲» durch «sowie #13 und #18» ersetzen.
2. **Kap. 6.2: Code der Erweiterungen selbst gelesen?**
   - Kontext: Im Logbuch vom 29.11. ist «Code gelesen» noch nicht abgehakt. In README 6.2 «Prüfung & Überarbeitung» steht dazu ein 🔲.
   - Vorschlag: Ehrlich festhalten, welche Teile ich gelesen habe (z. B. `belohnung.js`, `planung.js`), oder das 🔲 streichen.
3. **Kap. 6 insgesamt freigeben.**
   - Kontext: Der Agent hat 6.1 und 6.2 aus Logbuch und Git-Verlauf ergänzt (Tabelle «Anteil der KI / Mein Anteil» pro Erweiterung, Handlungsspielraum, Eingriffe, Sitzung vom 09.12.). 6.3 ist unverändert.
   - Vorschlag: Lesen und Formulierungen anpassen; 6.3 nach dem Test um die Erfahrungen ab 04.12. ergänzen (Agent mit Terminal, Plan-Modus, Issues/PRs).
4. **Skizzen-Fotos (Kap. 3.2): Vornamen der Mitstudierenden sichtbar.** _Entschieden am 29.12.2026 (ich): Vornamen auf drei Fotos überdeckt, Originale nur lokal._
   - Kontext: Auf den Fotos aus Übung 9 stehen die Vornamen der Personen, die beim Dot-Voting Punkte gegeben haben. Der Auftrag lautete, den Inhalt der Abgabe nicht zu verändern; deshalb sind die Fotos unverändert.
   - Vorschlag: Entweder so lassen (Vornamen, eigene Abgabe) oder die zwei Stellen überdecken; das kann der Agent mit dem bestehenden Skript machen.
5. **Template-Abweichung: eigenes Unterkapitel 3.4.3 «Setup, Tests und Qualitätssicherung».**
   - Kontext: Die Vorlage hat unter 3.4 nur 3.4.1 und 3.4.2. Sie verlangt, Reihenfolge, Nummerierung und Benennung der vorgegebenen Kapitel beizubehalten; ein zusätzliches Unterkapitel ändert keines davon.
   - Vorschlag: Lassen (gut auffindbar für die Dozierenden). Alternative: als Absatz «Setup und Tests» ans Ende von 3.4.2.
6. **Template-Abweichung: Hinweis-Kästen der Vorlage fehlen teilweise.**
   - Kontext: Die Hinweise in Kap. 4 («Hinweis zur Bewertung», «Verbindliche Struktur», «Erforderliche Nachweise») und Kap. 6 stehen nicht im README, andere Hinweise (Zugriff, 3.5, Anhang) schon. Es sind Anleitungen für die Studierenden, keine Felder.
   - Vorschlag: So lassen. Falls einheitlich gewünscht: alle Hinweise aus der Vorlage übernehmen oder alle entfernen.
7. **«Bezug zur Evaluation» mit «Nein» beginnen.**
   - Kontext: Die Vorlage verlangt «Andernfalls: «Nein»». Der Agent hat bei 4.1.1–4.2.3 «Nein, vor der Evaluation umgesetzt.» vorangestellt; der geplante Test-Bezug steht weiterhin danach.
   - Vorschlag: Nach dem Test ergänzen, z. B. «Nein (vor der Evaluation umgesetzt). In der Evaluation: …». Falls eine Erweiterung nach dem Test aus einem Befund entsteht, dort «Ja» mit Issue.
8. **Mockup-Screenshots (Kap. 3.3) fehlen noch.**
   - Kontext: Feld «Mockup» verlangt Screenshots mit Beschreibung; im README steht 🔲. Die Figma-Datei kann der Agent nicht ohne Login exportieren.
   - Vorschlag: 6 Screens aus Figma als PNG exportieren und in `docs/artefakte/mockup-*.png` ablegen; der Agent bindet sie mit Beschreibung ein.

## B) Auswertungsskript (Branch `chore/auswertung-werkzeug`)

9. **Vitest-Konfiguration erweitert.**
   - Kontext: Die Tests des Skripts liegen in `scripts/auswertung.test.js`. Damit `npm run test` sie findet, sucht Vitest jetzt auch in `scripts/**/*.test.js`. Es gibt keine neue Abhängigkeit; die Unit-Tests steigen von 78 auf 95.
   - Vorschlag: So übernehmen. Alternative: die Logik nach `src/lib/` verschieben (dann bleibt die Konfiguration gleich, aber Test-Werkzeug liegt im App-Code).
10. **Vorlage `docs/usability/resultate.json` hat 5 Plätze (T1–T5).**
    - Kontext: Bei mehr oder weniger Testpersonen Einträge kopieren bzw. löschen. Der Trainer lässt `kano` leer; das Skript zählt nur vollständige Antworten.
    - Vorschlag: Nach dem Test die Protokolle übertragen, `npm run auswertung` ausführen und die Tabellen in `docs/usability-test.md` (Abschnitt 7) einfügen. Folgerungen, Befunde und Zusammenfassung schreibe ich selbst.

## C) Befunde G1 und G3 (Branch `fix/befunde-g1-g3`, erst nach dem Test mergen)

11. ~~**E2E-Tests sind nicht gelaufen.**~~ Erledigt am 16.12.2026: Auf `fix/korrekturen-runde1` liefen alle E2E-Tests lokal gegen `fcwbDB_test`, inkl. der neuen Tests für G1 und G3.
    - Kontext: Atlas ist aus dem WLAN nicht erreichbar (Port 27017, bekannt seit dem Setup). Gelaufen sind Lint, Check, Unit-Tests und Build. Die geänderten bzw. neuen E2E-Tests in `tests/e2e/profil.spec.js` sind ungeprüft.
    - Vorschlag: Vor dem Push mit Hotspot `npm run test:e2e` ausführen, oder den PR öffnen und die CI (MongoDB-Container) prüfen lassen.
12. **G1: Ursache «Netlify hängt die Query an» ist eine Vermutung.**
    - Kontext: Belegt ist nur, dass live `Location: /?/waehlen` kam und nur Weiterleitungen ohne eigene Query betroffen waren. Der Fix wirkt unabhängig von der Ursache: Die beiden Formulare senden jetzt ohne Query (Default-Actions auf `/wer-bist-du` und `/profil`), also kann nichts angehängt werden.
    - Vorschlag: In der Deploy Preview des PRs prüfen, dass nach «Wer bist du?» und «Profil speichern» kein `?/…` in der Adresse steht.
13. ~~**G3: Wortlaut und ob überhaupt mergen.**~~ Entschieden am 16.12.2026: G1 und G3 kommen mit den Korrekturen nach Runde 1 in `usability-v2`.
    - Kontext: Neu steht im Wochenstand «Diese Woche ist noch nichts geplant.» statt «0 von 0 Einheiten erledigt» (ohne Balken). Der Hinweis unter den Einheiten nennt zusätzlich den Trainingsplan. Laut Auftrag hängt die Umsetzung vom Testbefund S11 ab.
    - Vorschlag: Nur mergen, wenn S11 zeigt, dass «0 von 0» verwirrt, oder wenn ich es so will. Sonst den G3-Commit (`0fe7e55`) weglassen und nur G1 mergen.
14. ~~**Issue-Entwürfe G1 und G3.**~~ Erledigt am 16.12.2026: angelegt als [#29](https://github.com/abi262/fcwb-app/issues/29). Die Commits verweisen vorerst auf «G1/G3 from #21».
    - _Issue «G1: Aktion bleibt nach Weiterleitung in der Adresse»_: Nach «Wer bist du?» und «Profil speichern» steht live `/?/waehlen` bzw. `/?/speichern` in der Adresse (Gesamt-Check vom 08.12., Schwere gering). Lösung auf `fix/befunde-g1-g3`: Default-Actions ohne Query, E2E-Test in `profil.spec.js`. Merge nach dem Usability-Test.
    - _Issue «G3: Verständlicher Leerzustand statt «0 von 0 Einheiten erledigt»»_: Spieler ohne Plan und ohne Einheiten sehen «0 von 0». Vorschlag auf `fix/befunde-g1-g3`: «Diese Woche ist noch nichts geplant.», E2E-Test. Umsetzung abhängig vom Testbefund S11.
    - Vorschlag: Beide Issues anlegen; im PR «Closes #…» schreiben.

## D) Abgabe (Branch `chore/abgabe-vorbereitung`)

15. **ZIP: Zielordner und Inhalt.**
    - Kontext: `npm run zip-abgabe` legt die ZIP-Datei in `..\abgabe\` neben dem Projektordner ab. Die Lighthouse-Berichte (HTML, ca. 4 MB) bleiben als Nachweise drin; mit dem Stand `usability-v1` ist die ZIP-Datei ca. 8 MB gross.
    - Vorschlag: So lassen. Falls Moodle nur Dateien unter 8 MB annimmt, melde ich es; dann kann der Agent die alten Lighthouse-Berichte vom 04.12. im Skript ausschliessen.
16. **Video: Aufnahmetag und Seed.**
    - Kontext: Nur an einem Mittwoch heisst die gelbe Karte «Heute», und die Mittwochs-Einheit löst den Levelaufstieg aus. Vor und nach der Aufnahme muss die Live-Datenbank geseedet werden (nur mit Hotspot).
    - Vorschlag: An einem Mittwoch aufnehmen (z. B. 23.12. oder 06.01.); Seed mache ich selbst oder erlaube ihn dem Agenten ausdrücklich.
17. **Checkliste nach dem Merge angleichen.**
    - Kontext: In `docs/abgabe-checkliste.md` stehen «Fotos der Skizzen» und «KI-Deklaration aktualisieren» noch als offen. Erledigt sind beide auf `docs/usability-resultate`, die Checkliste liegt aber auf `chore/abgabe-vorbereitung`.
    - Vorschlag: Nach dem Merge beider Branches die zwei Zeilen auf ✅ bzw. ⚠️ (Kap. 6 von mir zu bestätigen) setzen.

## Allgemein

18. **Lokales `main` ist veraltet.**
    - Kontext: Lokal zeigt `main` auf `d8e186f` (06.12.), auf GitHub auf `5a19263` (= Tag `usability-v1`). Die neuen Branches B, C und D hat der Agent deshalb ab `usability-v1` angelegt, nicht ab dem lokalen `main`.
    - Vorschlag: Bei Gelegenheit `git switch main` und `git pull` (nach dem Test, ohne Eile).
19. **Drei Worktree-Ordner neben dem Projekt.**
    - Kontext: Damit die Branches parallel bearbeitet werden konnten, ohne im Projektordner den Branch zu wechseln, liegen sie in `..\fcwb-wt-auswertung`, `..\fcwb-wt-befunde` und `..\fcwb-wt-abgabe`. Jeder hat einen Link `node_modules` auf das `node_modules` des Projekts.
    - Vorschlag: Nach dem Merge aufräumen. **Zuerst den Link entfernen** (sonst könnte das Löschen das echte `node_modules` treffen): `cmd /c rmdir ..\fcwb-wt-befunde\node_modules`, danach `git worktree remove --force ..\fcwb-wt-befunde`. Dasselbe für die anderen zwei Ordner.
20. ~~**Reihenfolge Push und Merge nach dem Test.**~~ Überholt seit 16.12.2026: Punkte 1–3 kommen zusammen mit den Korrekturen nach Runde 1 in **einem** PR (`fix/korrekturen-runde1`). Offen bleibt nur Punkt 4.
    - Vorschlag (je ein PR, jeweils CI und Deploy Preview prüfen):
      1. `docs/usability-resultate`, zusammen mit den eingetragenen Testresultaten.
      2. `chore/auswertung-werkzeug`, oder schon vorher, falls ich das Skript für die Auswertung auf `main` brauche; lokal läuft es auch direkt im Worktree.
      3. `fix/befunde-g1-g3`, nach Entscheid zu Frage 13 und mit grünen E2E-Tests.
      4. `chore/abgabe-vorbereitung`, zuletzt, dann die Checkliste angleichen (Frage 17).

      Pushen möglichst gebündelt: Doku-PRs lösen keinen Netlify-Build aus, PR 2 und 3 schon.

## E) Usability-Test Runde 1 (Peer-Test 16.12.2026)

21. ~~**Schweregrade bestätigen.**~~ Erledigt am 16.12.2026: Trainer-Bereich 3, Einrichten 2, Formulierung 2 bestätigt.
    - Kontext: In [usability-test.md, Abschnitt 9.5](usability-test.md#95-befunde-runde-1) stehen Vorschläge des Agenten nach der SW14-Skala (0–4): Trainer-Bereich 3, Einrichten 2, Formulierung 2.
22. **Erfolgsquote: 100 % oder 86 %?**
    - Kontext: P1 hat S11 und S12 als «geschafft: ja» **und** «Hilfe: ja» eingetragen. Laut Testplan (Abschnitt 6) bedeutet «ja» aber «ohne Hilfe»; mit Hilfe wäre es «teilweise».
    - Vorbereitet: Die Rohwerte sind unverändert. Die Auswertung nennt beide Zahlen (14 von 14 gelöst, 12 von 14 ohne Hilfe), im README steht 86 % als Kennzahl.
    - Vorschlag: So lassen und in Runde 2 «teilweise» ankreuzen, sobald jemand Hilfe brauchte.
23. **Dauer und Zeiten von P1 passen nicht genau zusammen.**
    - Kontext: Ca. 2 Min. pro Aufgabe ergeben bei 7 Aufgaben ca. 14 Min., die Angabe zur Gesamtdauer ist ca. 12 Min. Beides sind grobe Schätzungen.
    - Vorschlag: So lassen; beides ist im Dokument als Angabe bzw. Schätzung markiert und wird nicht ausgewertet.
24. **Fehlende Angaben zum Ablauf.**
    - Kontext: Nicht bekannt sind das Gerät, die Art der Hilfe bei S11 und S12, ob vor jeder Person geseedet wurde und der Gesamteindruck (Feld leer).
    - Vorschlag: Falls ich mich sicher erinnere, in Abschnitt 9.1 bzw. 9.2 ergänzen; sonst «nicht notiert» lassen. Am wichtigsten ist, wobei P1 bei S11 Hilfe brauchte.
25. ~~**Protokollbilder: Herkunft und Beschriftung.**~~ Beantwortet am 30.12.2026: Ich habe die Protokolle selbst erhoben und aufgenommen. Was belegt ist und was nicht, steht in [Abschnitt 9.2](usability-test.md#92-protokolle).
    - Kontext: Die zwei PNG sind Bilder des digital ausgefüllten Protokolls. Bei P2 ist ein Name unkenntlich gemacht. In den Metadaten steht, dass die Dateien über Claude ausgegeben und möglicherweise bearbeitet wurden. Auf dem Bild von P2 steht zudem die Überschrift «Protokoll Testperson 1», bei P1 fehlt der Kopf.
    - Vorschlag: Die unbearbeiteten Originale privat aufbewahren (nicht im Repo), falls jemand die Nachweise prüfen will. Kurz bestätigen, dass ausser dem Namen nichts geändert wurde und P1/P2 richtig zugeordnet sind.
26. ~~**Issue-Entwürfe für die Befunde ab «mittel».**~~ Erledigt am 16.12.2026: angelegt als [#26](https://github.com/abi262/fcwb-app/issues/26), [#27](https://github.com/abi262/fcwb-app/issues/27) und [#28](https://github.com/abi262/fcwb-app/issues/28), umgesetzt auf `fix/korrekturen-runde1` (R1-1 als Link in der Kopfzeile, R1-3 als «Andere Aktivität»).
    - _Issue «R1-1: Trainer-Bereich ist schwer zu finden»_
      - Beobachtung: Peer-Test 16.12.2026, S12. P1 brauchte Hilfe («musste zuerst schauen, wie ich auf die Trainersicht komme») und nennt es als einzigen unklaren Punkt. P2 löste die Aufgabe ohne Hilfe in 1 Min.
      - Heute: Link «Zum Trainer-Bereich» ganz unten auf der Wochenübersicht und auf «Wer bist du?».
      - Schwere: 3. Mögliche Lösung: Tab-Leiste unten mit «Mein Plan», «Fortschritt», «Trainer»; Alternative: Link in der Kopfzeile.
      - Erledigt, wenn: Der Trainer-Bereich ist auf dem Handy ohne Scrollen erreichbar; E2E-Test vorhanden. Entscheid nach Runde 2.
    - _Issue «R1-2: Orientierung beim ersten Einrichten der App»_
      - Beobachtung: Peer-Test 16.12.2026, S11. P1 brauchte Hilfe («wusste am Anfang nicht, wo was ist, aber nachher war es klar»). P2 ohne Hilfe in 1 Min.
      - Schwere: 2. Offen: an welcher Stelle es stockt (Spieler wechseln, Spieler wählen oder Profil). In Runde 2 als echten Erststart beobachten.
      - Erledigt, wenn: Die Ursache ist bekannt und behoben, oder Runde 2 zeigt kein Problem (dann mit Begründung schliessen).
    - _Issue «R1-3: «Stattdessen etwas anderes gemacht?» kürzer formulieren»_
      - Beobachtung: Peer-Test 16.12.2026, S8. P2 fand den Text zu lang und brauchte dort am längsten (1.5 Min.). P1 ohne Probleme.
      - Schwere: 2. Mögliche Texte: «Andere Aktivität eintragen» oder «Etwas anderes gemacht». «Ausfallgrund» passt nur teilweise, weil die Aktivität zählt und kein Grund verlangt wird.
      - Erledigt, wenn: Der neue Text steht auf der Detailseite und der Ersatz-Seite, die E2E-Tests sind angepasst.
    - Vorschlag: Alle drei Issues jetzt anlegen, umsetzen erst nach Runde 2.
27. ~~**Tab-Leiste und Ideen: Entscheid nach Runde 2.**~~ Bestätigt am 16.12.2026, Details in Abschnitt F.
    - Kontext: Eine Tab-Leiste würde R1-1 lösen, ist aber eine grössere Änderung an der Navigation und weicht vom Referenz-Mockup ab (README 3.4.1). Bei vielen Spielern ohne Trainer-Rolle wäre ein Reiter «Trainer» zudem überflüssig. Die Ideen «Trainingstage frei wählen» und «eigenen Spieler anlegen» sind nicht Teil des Kano-Fragebogens.
    - Vorschlag: Nach Runde 2 zusammen mit dem Kano-Ergebnis entscheiden, was als Erweiterung umgesetzt wird.
28. ~~**Eigene Datendatei pro Runde.**~~ Erledigt: `resultate.json` (Runde 2, mit K1–K9) und das Skript sind auf `fix/korrekturen-runde1`.
    - Kontext: Runde 1 liegt in `docs/usability/resultate-runde1.json`. Die Vorlage `resultate.json` liegt auf `chore/auswertung-werkzeug` und bleibt für Runde 2 (T1–T5). So gibt es beim Mergen keinen Konflikt, und die Runden werden nicht vermischt. Das Skript ist auf diesem Branch noch nicht vorhanden; der Befehl in 9.3 funktioniert im Projekt erst nach dem Merge.
    - Vorschlag: So lassen.

**Bezug zu Frage 13 (G3):** Runde 1 liefert keinen Hinweis, ob «0 von 0 Einheiten erledigt» verwirrt; niemand hat es erwähnt. Ich habe den Leerzustand trotzdem in `usability-v2` übernommen; Runde 2 beobachtet bei S11, ob er verstanden wird.

## F) Nach Runde 2 (16.12.2026)

Nicht in `usability-v2`, Start erst, wenn Runde 2 fertig ist. K7–K9 im Kano-Fragebogen helfen beim Entscheid.

29. **Reiter unten (Woche, Entdecken, Team, Ich), Kano K9.**
    - Kontext: Weicht vom Referenz-Mockup ab. Unten liegen schon das fixe Netlify-Badge (64 px frei) und die fixe Aktionsleiste auf der Detailseite.
    - Vorschlag: Zuerst einen Entwurf für das Zusammenspiel der drei Elemente, dann umsetzen.
30. **Rangliste / Team-Wettbewerb, Kano K7.**
    - Kontext: Widerspricht dem bisherigen Entscheid «keine Ranglisten» (README 4.1.1, [user-stories.md](user-stories.md) W2, Annahme in Kap. 2).
    - Vorschlag: Nur mit neuer Begründung und Schutzregeln umsetzen; bei mehrheitlich «Rückweisung» weglassen.
31. **Entdecken / Bonus-Training selbst auswählen, Kano K8.**
    - Vorschlag: Nach Kano-Ergebnis priorisieren.
32. **Eigenen Spieler anlegen** (Idee von P2) und **Trainingstage frei wählen** (Idee von P1).
    - Vorschlag: In Runde 2 kurz nachfragen ([usability-test.md, Abschnitt 10.2](usability-test.md#102-gezielt-beobachten)), dann entscheiden.
33. **Runde 2: mehr als fünf Personen.**
    - Kontext: Vorbereitet sind Protokolle für T1–T5 und eines für den Trainer. Testen fünf Spieler **und** der Trainer, braucht der Trainer den Code T6.
    - Vorschlag: In `resultate.json` einen Eintrag kopieren; das PDF gilt für eine Person und wird einfach nochmals gedruckt.

## G) Runde 2: T1 und Experten-Review E1 (18.12.2026)

Massnahmen aus E1, T1 und Runde 1, notiert für den Plan nach «Runde 2 fertig» (Nummern = Befunde in E1,
[usability-test.md, Abschnitt 11](usability-test.md#11-experten-review-e1-17122026)). Nichts davon ist umgesetzt, ausser dem Reset der
Testdaten ([#32](https://github.com/abi262/fcwb-app/issues/32)).

- **Hoch:** #4/#8/#21 Meldungen fix oben oder unten, nie vom Badge verdeckt · #20 Woche zeigt die echte Aktivität («Privates Turnier ·
  120 Min. statt Ausdauerlauf») · #21 nach einer anderen Aktivität kein «Wie war die Übung?» · #30 Trainer: Einheiten unter «Diese
  Woche» anklickbar mit «Ersetzen» und vorgewähltem Tag.
- **Mittel:** #1 Text auf «Wer bist du?» je nach Profil · #3 Trainer-Zugang dezenter mit PIN · #5 Fokus als Trainer-Fokus kennzeichnen ·
  #6 Warnung, wenn der Ort nicht zum Profil passt · #9 «Verpasst am Mo – heute nachholen?» mit eigener Farbe · #10 XP-Abzug in der
  Meldung, Levelaufstieg nur beim ersten Mal feiern · #11 «Andere Aktivität» gleichwertig · #12 Auslassen mit optionalem Grund · #15
  Feedback direkt nach «Erledigt» · #16 «Spiel / Turnier» zusammenlegen oder erklären · #19 Absenden-Button fixiert · #26 Meldung nach
  dem Speichern des Profils · #27 Untertitel im Trainer-Kopf · #28 Einzeleinheiten pro Spieler · #32 «Was willst du ändern?» vor die
  Übungssuche · #33 passende Übungen oben, nach Kategorie.
- **Niedrig:** #2 Position bei der Spielerauswahl · #13 Abstand unter der fixen Leiste · #17 «Was genau?» nur bei «Etwas anderes» ·
  #18 Dauer-Chips 30/60/90/120 · #24 Pause mit Bestätigung und Info an den Trainer · #25 Profil mit echten Schritten oder ohne
  Nummern · #34 Filter umbenennen und auf Ort, Niveau und Position anwenden.
- **Übergreifend:** ein Muster für alle Rückmeldungen; Glossar «Einheit = geplant, Aktivität = selbst eingetragen»; Statusfarben immer
  mit Icon und Text; Kontrast grauer Metatexte prüfen; Hinweis-Badge pro Spieler für den Trainer.

Offene Entscheide (mit mir):

34. **Trainer-Zugang dezenter und mit PIN (#3) gegen Befund R1-1 «Trainer-Bereich schwer zu finden».**
    - Kontext: In Runde 1 fand P1 den Trainer-Bereich erst mit Hilfe; seit `usability-v2` steht er oben im Kopf, und T1 fand ihn sofort.
      E1 möchte ihn weniger prominent, weil Spieler sonst Pläne anderer ändern können.
    - Vorschlag: Nach Runde 2 entscheiden; eine PIN schützt, ohne den Link zu verstecken.
35. **Tab-Leiste (Frage 29).**
    - Kontext: T1 hat K9 «egal» angekreuzt, E1 empfiehlt sie, und Runde 1 fand den Trainer-Bereich schwer.
    - Vorschlag: Mit den Kano-Antworten aller Spieler entscheiden.
36. **Netlify-Badge (#4).**
    - Kontext: Das Badge zeigt Netlify im Gratis-Plan allen Besuchenden; ausblenden geht nur mit einem bezahlten Plan (README 3.4.1).
      Unten sind schon 64 px frei, die Meldungen auf der Wochenübersicht liegen aber unter der Liste.
    - Vorschlag: Meldungen oben anzeigen (#8), dann stört das Badge nicht mehr.
37. **Review-PDF von E1 ins Repository?**
    - Kontext: Das PDF enthält keinen Namen, aber der Dateiname schon. Abgelegt würde es nur umbenannt als
      `docs/usability/rohdaten/experten-review-E1.pdf`.
    - Vorschlag: Nur mit schriftlicher Zustimmung von E1; sonst reicht die Zusammenfassung.

## H) Paket 08.5 (20.12.2026)

Gesammelt von Claude Code bei der Umsetzung von Paket 08.5 ([Testbericht](testbericht-paket-08-5.md)). Nichts davon ist
entschieden.

38. **Serienregel bestätigen (P085-04).**
    - Kontext: Umgesetzt als Vorschlag (Entscheid E2): Bei Saisonplänen zählt die Woche, wenn die Pflichteinheit erledigt
      oder ersetzt ist. Schalter `SERIENREGEL_VORSCHLAG` in `src/lib/belohnung.js`.
    - Vorschlag: Dem Trainer zur Bestätigung vorlegen; bei Ablehnung den Schalter auf `false` setzen (alte Regel mind. 2).
39. **Wochen ohne Pflicht.**
    - Kontext: In Spielwochen mit nur einer freiwilligen Einheit gilt die Woche als neutral (beendet die Serie nicht und
      zählt nicht). Das folgt dem Plan, ist aber eine Annahme.
    - Vorschlag: Mit Frage 38 zusammen bestätigen.
40. **Issue für Paket 08.5.**
    - Kontext: Die GitHub-CLI ist nicht angemeldet, die Commits tragen «issue pending».
    - Vorschlag: Issue «Paket 08.5: Startansicht, Kristall, Serienregel» anlegen und die Nummer im PR nennen.
41. **Lokale Test-MongoDB als Standard?**
    - Kontext: Die E2E-Tests liefen bisher gegen `fcwbDB_test` auf dem Atlas-Cluster der Live-Datenbank. Seit 08.5 läuft
      lokal eine eigene MongoDB (Entscheid E1), geschützt durch `FCWB_NUR_LOKAL=1` in `.env.test`.
    - Vorschlag: So beibehalten und im README 3.4.3 als Standard beschreiben (ist ergänzt).

## I) ARDOR XI (21.12.2026)

42. **OVR-Formel, Zusatzmission und Gold-Regel bestätigen.**
    - Kontext: Vorerst als Vorschlag umgesetzt (dein Entscheid vom 21.12.). Schalter `OVR_VORSCHLAG` in
      `src/lib/ovr.js`; Mission ohne Punkte in `src/lib/mission.js`; Gold nur für Rang SS (`rahmenFarbe`).
    - Vorschlag: Dem Trainer vorlegen; bei Ablehnung OVR ausblenden (`OVR_VORSCHLAG = false`).
43. **Trainer-Code für eine spätere Netlify-Vorschau.**
    - Kontext: Ohne `TRAINER_CODE` (mindestens 8 Zeichen) ist der Trainer-Bereich gesperrt und die Anmeldung meldet
      «nicht eingerichtet». Der Code gehört nie ins Repository.
    - Vorschlag: Vor einem Push den Code selbst im Netlify-UI als Umgebungsvariable setzen.
44. **Historische Dokumente mit «Abilasan» als Beispielspieler.**
    - Kontext: README und Seed nennen jetzt «Flügel Test». Testprotokolle, Aufgabenblätter und das Logbuch von Runde 1
      und 2 beschreiben den damaligen Stand und sind unverändert.
    - Vorschlag: So lassen (sie dokumentieren die getestete Version). Live zeigt die App erst nach deinem `npm run seed`
      den neuen Namen.
45. **Issues A0–A7.**
    - Kontext: Die GitHub-CLI ist nicht angemeldet; Entwürfe in `docs/issues/ardor-xi.md`, Commits mit «issue pending».
    - Vorschlag: Issues anlegen und die Nummern im PR nennen.
46. **Rückmeldungen neben SpielerPlus.**
    - Kontext: Paket 09 sah SpielerPlus als verbindlich vor. In der App steht deshalb «Vorschau: Verbindlich bleibt
      SpielerPlus».
    - Vorschlag: Mit dem Trainer klären, ob die App später SpielerPlus ersetzen oder nur ergänzen soll.

## J) ARDOR XI · Pakete 13–15 (21.12.2026)

47. **Gewichte für Torwart, Verteidigung und Sturm.**
    - Kontext: Paket 13 nennt Gewichte nur für Flügel und Mittelfeld; die übrigen sind ein KI-Vorschlag und in der App
      als «Vorschlag» markiert (src/lib/entwicklung.js).
    - Vorschlag: Mit dem Trainer bestätigen oder anpassen.
48. **Zuordnung Übungskategorie → Attribut.**
    - Kontext: Ausdauer → Ausdauer; Antritt → Tempo, Agilität; Kraft/Rumpf → Kraft, Stabilität; Prävention →
      Stabilität, Reaktion (KI-Vorschlag).
    - Vorschlag: Mit dem Trainer prüfen.
49. **Wer vergibt Captain und weitere Sondereditionen?**
    - Kontext: Nur Captain ist über die Schnittstelle für Paket 16 vergebbar; alle anderen bleiben Vorschau.
    - Vorschlag: Im Trainerbereich (Paket 16) entscheiden.
50. **Wie oft braucht es die eigene Wahl bei Gleichstand?**
    - Kontext: Rechnerisch in 15.56 % (Haupttyp) bzw. 22.05 % (Nebentyp) aller Kombinationen; echte Antworten sind
      nicht gleich verteilt.
    - Vorschlag: Im Usability-Test beobachten (Aufgabenblatt P5).
51. **Enter vor dem vollständigen Laden besiegelt den Pakt per Klick.**
    - Kontext: Bevor JavaScript geladen ist, sendet der Knopf ohne Halten («klick»); das ist die gewollte Alternative
      ohne JavaScript, wird aber als «klick» statt «tastatur» gespeichert.
    - Vorschlag: So lassen; die Art des Siegels hat keine Folgen.
52. **OVR beim Saisonwechsel.**
    - Kontext: Übertrag von OVR und Attributen ist offen (saisonUebergang() nennt ihn als offen).
    - Vorschlag: Vor der nächsten Saison mit dem Trainer entscheiden.
53. **Bildrechte für eine spätere Veröffentlichung.** _Geklärt am 29.12.2026 (ich): siehe Fragen 56 und 70. Personalisierte Figuren bleiben ausschliesslich lokal._
    - Kontext: Personalisierte Figuren, Logo, Karte und Wappen sind lokal; öffentlich nur gezeichnete SVG-Figuren.
    - Vorschlag: Vor einer Veröffentlichung Freigaben einzeln schriftlich festhalten.
54. **Issues für die Pakete 13–15.**
    - Kontext: Commits tragen «issue pending», weil die GitHub-CLI nicht angemeldet ist.
    - Vorschlag: Issues anlegen und im PR nennen.
55. **Übungsclips in einem Build.**
    - Kontext: Die Clips liegen im git-ignorierten Ordner static/videos/. Seit dem Build-Schutz (Pakete 13–15)
      fehlt dieser Ordner in jedem Build von `npm run build`; die App zeigt dort deshalb überall «Video folgt.».
      Mit `npm run dev` erscheinen die Clips lokal weiterhin. Auf Netlify war das schon vorher so (Ordner nicht im
      Repo). Seit Paket 16 kopiert der Build nur eine öffentliche Kopie von static/ ohne lokale Ordner.
    - Vorschlag: Erst wenn Trainer und gefilmte Person die Veröffentlichung freigeben, die Clips in einen öffentlichen
      Ordner verschieben und `videos` aus scripts/build-schutz.js streichen.
    - (Text am 21.12.2026 repariert: Eine frühere Fassung enthielt durch einen Schreibfehler der KI Steuerzeichen.)

## Paket 16 · Trainerbereich und Codex-Review (21.12.2026)

56. **Schriftliche Freigabe für das Vereinswappen.** _Geklärt am 29.12.2026 (ich): Die Zustimmung des Präsidenten umfasst die öffentliche App, die angepassten Wappen auf den Trikots und die Veröffentlichung im GitHub-Repository._
    - Kontext: Laut Projektleitung hat der Präsident der App mündlich zugestimmt. Ob das auch die öffentliche
      Verwendung im Repository und auf Netlify abdeckt, ist nicht schriftlich bestätigt. Deshalb liegt das Wappen
      seit Paket 16 nur lokal (static/lokal/fcwb/); öffentliche Builds zeigen ein neutrales SVG-Abzeichen «FCWB».
      Die Git-Historie enthält die früheren Fassungen weiterhin (bewusst nicht umgeschrieben).
    - **Nachtrag 27.12.2026 (meine Angabe):** Der Präsident hat mir die Nutzung per Chat erlaubt. Der Chat bleibt privat, die KI hat ihn nicht
      gesehen. Noch zu klären ist der Umfang: öffentliche Website, öffentliches Repository mit Verlauf und alten Screenshots (Frage 59),
      veränderte Darstellung auf den Trikots E und D, Dauer nach der Abgabe.
    - Vorschlag: kurz nachfragen: «Gilt deine Erlaubnis auch für die öffentliche Website, das öffentliche GitHub-Repository mit den bisherigen
      Bildern und das leicht veränderte Wappen auf den Trikots, auch nach der Abgabe?» Bis dahin bleibt das neutrale Abzeichen.
57. **Rechte an den Trikotbildern.** _Geklärt am 29.12.2026 (ich): eigenes ChatGPT-Konto, eigene Vorlagen, angepasstes Wappen vom Präsidenten erlaubt._
    - Kontext: Acht Trikot- und zwei Torwartbilder (KI-generiert, Herkunft nicht dokumentiert) liegen seit Paket 16
      nur lokal; öffentlich zeichnet die App die Trikots als SVG-Figur.
    - Vorschlag: Herkunft und Nutzungsrechte klären, erst dann wieder öffentlich verwenden.
58. **CO_TRAINER_CODE in Netlify.**
    - Kontext: Ohne gesetzten Code gibt es nur den Trainer. Setzen kann ihn nur die Projektleitung.
    - Vorschlag: Vor dem Trainertest in Netlify (und lokal in .env) einen eigenen Code setzen, nicht denselben wie
      TRAINER_CODE.
59. **Lighthouse-Berichte und ältere Screenshots mit dem Wappen.** _Geklärt am 29.12.2026 (ich): durch Frage 56 abgedeckt, die Dateien bleiben._
    - Kontext: Die Berichte in docs/lighthouse/ enthalten Bildschirmfotos mit dem Wappen als eingebettete Bilder.
      `npm run pruefe:repo` meldet sie als dokumentierte Ausnahme, bricht aber nicht ab. Auch die Screenshots in
      docs/screenshots/ (runde1, vorher, anpfiff, paket-08-5, ardor-xi) zeigen das Wappen im Kopf. Die Screenshots
      der Pakete 13–15 sind seit Paket 16 neu aufgenommen (JPEG, neutrales Abzeichen); die alten PNG liegen lokal
      ausserhalb des Repos.
    - Vorschlag: Mit Punkt 56 entscheiden; bei fehlender Freigabe Berichte und Screenshots neu erzeugen.
60. **Fachliche Freigabe der Trainingsvorlagen und Ersatzvorschläge.**
    - Kontext: Vorschläge der Teamwochen sind als «KI-Vorlage, fachlich nicht freigegeben» markiert. Die Reihenfolge
      der Ersatzvorschläge (Stammposition vor positionsfremd vor eingesetzt) ist ein KI-Vorschlag.
    - Vorschlag: Im Trainertest mit dem Trainer prüfen.
61. **Nicht umgesetzt aus Paket 16 (P2/P3).**
    - Zusätzliche Planungsfelder (Intensität, Spieleranzahl, Material, Aufbau, Coaching, einfacher/schwerer) und
      kombinierbare Philosophien; eigene Formation, Laufwege; Spielerentwicklung und gezieltes Feedback (B8);
      Druck-CSS, CSV- und PNG-Export (B9); echte Benachrichtigungen, persönliche Zugänge, weitere Teams.
    - Vorschlag: Nach dem Trainertest priorisieren.
62. **Issues für Paket 16.**
    - Kontext: Commits tragen «issue pending». Branch `feat/ardor-xi-16-quality` ist lokal, nicht gepusht.
    - Vorschlag: Issues anlegen und im PR nennen.
63. **Abwehrrollen (Paket 21).**
    - Kontext: «Innen», «Aussen» und «Flexibel» ordnen nur die Ersatzvorschläge. Trainingsregeln je Rolle fehlen.
    - Vorschlag: Mit dem Trainer klären, ob sich das Training unterscheiden soll.
64. **Wissens-XP für das Quiz (Paket 21).**
    - Kontext: Das Quiz gibt 10 Saisonpunkte, aber keine XP. XP bleiben an Trainingsminuten gebunden.
    - Vorschlag: Erst nach den Nutzertests entscheiden.
65. **Anmeldefrist für Helfereinsätze (Paket 21).**
    - Kontext: Die App zeigt nur die Tage bis zum Einsatz, keine eigene Frist.
    - Vorschlag: Im Trainertest fragen, ob eine Frist nötig ist.
66. **Weitere Übungen in Bildern (Paket 22).**
    - Kontext: Hüftheben ist das Muster. Der Trainer hat die Haltung noch nicht geprüft.
    - Vorschlag: Nach seiner Prüfung zwei bis drei weitere Übungen wählen, die TR2 nennt.
67. **Neun Fragen als Voreinstellung (Paket 22).**
    - Kontext: Neun Fragen sind vorausgewählt und etwas weniger gleichmässig als zwölf.
    - Vorschlag: Nach der Nachprüfung entscheiden, ob es dabei bleibt.
68. **Übungstexte und Zeichnungen (Paket 23).**
    - Kontext: Aufbau, Fehler und Varianten zu 25 Übungen sind ein KI-Entwurf. Zwei Videoquellen sind geöffnet, aber
      nicht fachlich geprüft.
    - Vorschlag: Der Trainer prüft zuerst die acht Übungen mit Zeichnung.
69. **Trainingseinheit mit Phasen planen (Paket 23).**
    - Kontext: Eine Einheit mit Einleitung, Hauptteil und Ausklang lässt sich nicht als Ganzes planen.
    - Vorschlag: Im Trainertest fragen, ob das fehlt, bevor etwas gebaut wird.
70. **Nutzungsrechte der KI-Bilder (Paket 23).** _Geklärt am 29.12.2026 (ich): alle KI-Bilder mit meinem eigenen ChatGPT-Konto, Vorlagen nur eigene Beschreibungen und eigenes Bildmaterial. [Rechteverzeichnis](rechte-und-quellen.md)._
    - Kontext: Trikots, Coach, Karte und Logo sind ohne Vereinswappen zur Veröffentlichung vorbereitet.
    - Vorschlag: Ich bestätige die Rechte vor dem Push schriftlich.
71. **MongoDB-Treiber aktualisieren (Paket 23, Sicherheit).** _Nachtrag 29.12.2026: Die Aussage «ohne SRV» unten war nicht belegt. Neue [Bewertung mit Möglichkeiten](sicherheit-datenbanktreiber.md). Offen: Womit beginnt `DB_URI` in Netlify?_
    - Kontext: `npm audit` meldet eine kritische Lücke im Treiber `mongodb` 6.22 (SRV- und OIDC-Umleitung). Hier
      nicht ausnutzbar, weil die Verbindung ein fester Adress-String ohne SRV und OIDC ist. Der Fix ist ein grosser
      Versionssprung auf 8.0 (neue Abhängigkeit, mögliche Anpassungen).
    - Vorschlag: Vor der Abgabe prüfen, ob der Sprung auf 8.0 ohne Aufwand geht; sonst das Restrisiko dokumentieren.
72. **Content-Security-Policy ohne «unsafe-inline» (Paket 23, Sicherheit).**
    - Kontext: Die gesetzte CSP erlaubt noch Inline-Skripte, weil SvelteKit sein Start-Skript inline einfügt. Mit
      «nonce» liesse sich das schliessen.
    - Vorschlag: Nach der Abgabe prüfen, ob sich die CSP auf nonce umstellen lässt, ohne die App zu brechen.

73. **Rangliste aus dem Wochenplan umsetzen?** ✅ Entschieden und umgesetzt am 26.12.2026 als Paket 25 ([README 4.1.25](../README.md)).
    - Kontext: Nach dem Kano ist sie die gewählte Erweiterung, in der App stehen aber nur Beispieldaten. Die Regeln sind entschieden.
    - Vorschlag: ja, als eigenes kleines Paket vor dem Video. Sonst im README bei «noch nicht umgesetzt» belassen.
74. **Levelnamen Junior bis Clubikone umsetzen (Paket 24)?**
    - Kontext: Entschieden am 25.12.2026. Ein Kommentar in `src/lib/belohnung.js` begründet die heutigen Namen: Sie sollen nicht wie ein
      Entscheid über die Aufstellung wirken. «Stammspieler» könnte genau das tun.
    - Vorschlag: vor der Umsetzung kurz mit dem Trainer klären.
75. **Rangliste mit echten Namen (Paket 25)?** _Entschieden am 27.12.2026 (ich): Echte Namen erst, wenn sich jede Person persönlich anmelden kann. Bis dahin nur Beispieldaten._
    - Kontext: Ohne Login beweist die Einstellung nicht, wer zugestimmt hat.
    - Vorschlag: nein, erst mit Login.
76. **Zahl oder Anteil in der Rangliste (Paket 25)?** _Entschieden am 27.12.2026 (ich): Die Anzahl geschaffter Einheiten bleibt. Dass Pläne mit verschiedenem Umfang nur eingeschränkt vergleichbar sind, steht als bekannte Grenze in README 4.1.25._
    - Kontext: Gezählt wird die Anzahl, wie beauftragt. Wer weniger Einheiten im Plan hat, kann weniger sammeln.
    - Vorschlag: Anzahl behalten, weil sie leicht zu verstehen ist, und in der Nachprüfung fragen, ob es fair wirkt.
77. **Erfundene Ranglisten im Reiter Statistik behalten (Paket 25)?** _Entschieden am 27.12.2026 (ich): Entfernt. Die freiwillige Rangliste der Woche und die Spielstatistik aus bestätigten Berichten bleiben._
    - Kontext: Saisonpunkte, Entwicklung, OVR und Konstanz sind weiter als Beispiel beschriftet. Neben der echten Liste könnten sie verwirren.
    - Vorschlag: vor dem Video entfernen. Nicht selbst entfernt, weil nicht beauftragt.
78. **Namen der Personas (Paket 27, Datenschutz).** _Entschieden am 29.12.2026 (ich): Pseudonyme Timo, Reto und Sandro. In Texten, Beispieldaten und Screenshots des Repositorys ersetzt. Figma-Mockup am 29.12.2026 von mir ersetzt und nachgeprüft. Skizzenfotos am selben Tag überdeckt. Offen: ein Issue und die Live-Datenbank ([Stand](rechte-und-quellen.md#datenschutz-echte-namen)). Der Git-Verlauf wird nicht umgeschrieben._
    - Kontext: Die Proto-Personas trugen ursprünglich echte Vornamen. Diese standen im README, im Mockup und in der App. Aussagen eines Mitspielers sind seit Paket 27 ohne Namen formuliert, die neue Auswertung nutzt B1 bis B3.
    - Vorschlag: Die drei Personen kurz um Erlaubnis bitten. Sonst vor der Abgabe erfundene Namen verwenden.
79. **Umfang der Zustimmung zum Expertenbericht E1.** _Geklärt am 29.12.2026 (ich): Anonymisierte Veröffentlichung erlaubt. [Abschrift ohne Bilder und Metadaten](usability/experten-review-E1.md) aufgenommen._
    - Kontext: Das PDF liegt nicht im Repository, nur die Auswertung ohne Namen ([Abschnitt 11](usability-test.md#11-experten-review-e1-17122026)).
    - Vorschlag: Ohne schriftliche Zustimmung bleibt es so. Für die Bewertung genügt die Auswertung.
80. **Originalnachweis der Trainerantwort vom 15.11.2026.** _Ergänzt am 29.12.2026 (ich): Vor dem 22. November gab es ein informelles Gespräch über die Projektidee. Ein Original der Antwort vom 15.11. ist es nicht, der Vermerk «Zusammenfassung» bleibt. Geklärt am 30.12.2026: Die Sprachnachricht vom 15.11. stammt vom Spieler B2. Die Trainerantwort kam laut Übung 9 per WhatsApp. Der Chat ist noch vorhanden (meine Angabe, 30.12.2026), er bleibt privat. Damit erledigt._
    - Kontext: Die vier Sprachnachrichten sind zugeordnet (B1, B2, zweimal B3). Die Antwort des Trainers aus Übung 9 steht nur in meiner Zusammenfassung.
    - Vorschlag: im Chat suchen. Sonst bleibt der Vermerk «Zusammenfassung» ([Befragung](usability/befragung-uebung9.md)).
81. **Zwei Positionen oder zwei Schwerpunkte im Profil?** _Zurückgestellt (27.12.2026): keine neuen Funktionen vor der Abgabe._
    - Kontext: Wunsch des Trainers vom 08.12.2026. Heute sind nur die Trainingsorte mehrfach wählbar.
    - Vorschlag: im Trainertest nachfragen, welche Variante gemeint ist, danach Hauptposition plus freiwillige zweite Position.
82. **Korrekturen aus der KI-Browserprüfung vor dem Nachtest umsetzen?** _Entschieden am 29.12.2026 (ich): K1 bis K4 umgesetzt, nach dem Nachtest._
    - Kontext: Vier kleine Änderungen (Einstieg, Rangliste, Aufstellung, Formular) sind geplant, nichts ist umgesetzt
      ([Korrekturplan](usability/ki-browserpruefung-preview59.md#korrekturplan)).
    - Vorschlag: ja, vor der ersten Testperson, mit einem gemeinsamen Push. K5 (XP und Saisonpunkte) erst nach dem Nachtest entscheiden.
83. **Rangliste nach dem Nachtest so behalten?** _Entschieden am 29.12.2026 (ich): ja, freiwillig und am Anfang aus._
    - Kontext: N2 motiviert sie, N1 fühlt sich ohne Fortschritt «nicht so gut» ([Erkenntnisse](usability/nachtest.md#erkenntnisse)). Dem Wortlaut nach ist die
      Entscheidregel nicht erfüllt.
    - Vorschlag: behalten, freiwillig und am Anfang aus. Keine weitere Funktion vor der Abgabe.
84. **Fehlende Angaben zum Nachtest.** _Geklärt am 29.12.2026 (ich): TR-N1 ist B3, alle vier sind mit der anonymen Verwendung einverstanden. Offen bleibt nur die getestete Version._
    - Kontext: Einverständnis des Trainers, getestete Version (vermutlich `2a0eea1`) und ob TR-N1 derselbe Trainer ist wie B3 aus Übung 9.
    - Vorschlag: alle drei kurz bestätigen. Stimmt der Trainer nicht zu, werden seine Aussagen entfernt.
85. **Fehlende Angaben zum Abschlusstest.** _Geklärt am 30.12.2026 (ich): Testtag 30.12.2026, beide einverstanden, mündlich durchgeführt. Berichtigt am 30.12.2026: Der Trainer brauchte keine Hilfe, Z1 bei der Sichtbarkeit (C5) eine Erklärung._
    - Nicht erhoben oder nicht dokumentiert sind Zeiten, SUS und einzelne Teilergebnisse ([Liste](usability/abschlusstest-30.md#was-nicht-erhoben-wurde)). Sie bleiben eine Grenze.
86. **Netlify-Abzeichen verdeckt «Team» und «Profil» auf dem Handy (L-1, 01.01.2027).** _Entschieden am 01.01.2027 (ich): Weg 2, umgesetzt in PR #62. Weg 1 zeigte live keine Wirkung, das Abzeichen wurde weiter ausgeliefert._
    - Kontext: Nur auf der Live-App und nur unter 768 px Breite ([Prüfbericht](testbericht-paket-30.md#10-nachtrag-veröffentlichung-01012027)). Früherer Entscheid von mir: das Abzeichen nicht verstecken, sondern Platz schaffen.
    - Weg 1: in Netlify unter Project configuration › General › «Powered by Netlify badge» ausschalten. Kostenlos und ohne neuen Build, laut Netlify aber nur bei Teams möglich, die vor dem 30.10.2026 erstellt wurden.
    - Weg 2: auf dem Handy 64 px Platz unter beiden Navigationen schaffen. Kleine CSS-Änderung an drei Stellen, braucht CI und einen Production-Build. Im Browser an der Live-Seite ausprobiert, nicht gespeichert: «Team» und «Profil» waren bei 320 bis 767 px frei.
    - Weg 3: bezahlter Netlify-Plan. Kostet Geld.
    - Vorschlag: zuerst Weg 1 versuchen, sonst Weg 2. Bleibt es, den Hinweis ins README und in den Moodle-Text aufnehmen.
