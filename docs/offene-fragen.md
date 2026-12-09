# Offene Fragen an mich (Projektinhaber)

Gesammelt vom KI-Agenten in der selbstständigen Sitzung vom 09.12.2026, während ich nicht verfügbar war. Pro Frage: Kontext, Vorschlag des Agenten. Der Agent hat nichts davon selbst entschieden; wo er schon etwas vorbereitet hat, steht das dabei. Erledigte Fragen streiche ich durch oder lösche sie.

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
4. **Skizzen-Fotos (Kap. 3.2): Vornamen der Mitstudierenden sichtbar.**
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
