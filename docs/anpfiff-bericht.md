# Bericht · Anpfiff-Vorschau: Widersprüche und offene Entscheide

Stand 19.12.2026. Geschrieben vom KI-Assistenten (Claude Code) nach den Arbeitspaketen P1–P7. Die Liste ist
priorisiert: **1 = vor jeder Nutzung mit echten Spielern klären**, 2 = vor dem nächsten Test, 3 = später.
Entscheiden muss der Projektinhaber, bei fachlichen Punkten mit dem Trainer. Der Assistent hat diese Punkte bewusst
nicht entschieden (Entscheid E6: offene Punkte dokumentieren, nicht umsetzen).

## Was geprüft ist und was nicht

| Art                        | Stand                                                                                                                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Automatisierte Tests       | Gesamtlauf 19.12.2026 auf `feat/anpfiff-vorschau`: 166 Unit-Tests, 132 E2E-Tests (iPhone und Desktop) bestanden, 8 Screenshot-Skripte übersprungen. Auf `feat/pilot-zugaenge` zusätzlich 8 Unit- und 5 E2E-Tests. |
| Eigene Browserprüfungen    | B1 (Andere Aktivität bei 360 px) und B2 (Video-Freigabe bei 360 px), beide bestanden: [browserpruefungen-anpfiff.md](browserpruefungen-anpfiff.md)                                                                |
| Usability mit Testpersonen | **Keine.** Die Vorschau wurde noch mit niemandem getestet. Vorlage: [aufgabenblatt-anpfiff.md](aufgabenblatt-anpfiff.md)                                                                                          |
| Netlify / Live             | Nicht geprüft: nichts gepusht, kein Deploy, keine Live-Datenbank verwendet.                                                                                                                                       |

## Priorität 1 · vor jeder Nutzung mit echten Spielern

1. **Wer sieht welche Spielerdaten?** Im Prototyp wählt man seinen Namen ohne Passwort. Jede Person kann also die
   Einträge, die Spielerkarte und die Kabine der anderen öffnen und ändern. Für einen Pilot gibt es die Pilotzugänge
   (README 4.1.13, Branch `feat/pilot-zugaenge`, Issue #43). Offen sind folgende Entscheide:
   - Sieht der Trainer alles, auch Spielerkarte und Rückblick?
   - Sieht die Mannschaft etwas, z. B. Trikots?
   - Wo liegen die Daten? MongoDB Atlas: Region und Vertrag.
   - Wie lange bleiben die Daten nach der Rückrunde?
   - Muss eine Einwilligung eingeholt werden?
2. **Vorläufiger Trainingsstart Dienstag, 12.01.2027.** Davon hängen ab: die Saisonwoche (1–12), die Teamwoche auf der
   Startseite und die Wochennummern im Spielplan (Trainingsspiel Woche 6, erstes Meisterschaftsspiel Woche 12). Ist der
   Start anders, verschiebt sich alles. Den Start und die 12 Wochenschwerpunkte (4-3-3, Dienstag/Donnerstag) muss der
   Trainer bestätigen.
3. **Freigaben von Videos und Wappen.** Die drei Clips sind Entwürfe. Aaron gibt sie einzeln frei, das ist technisch
   umgesetzt. Die Dateien liegen nur lokal und nicht im Repository (E3). Offen ist:
   - Dürfen die Clips öffentlich ins Repository und auf Netlify?
   - Die freigegebene Wappendatei des Vereins (SVG oder transparentes PNG) fehlt noch.
4. **Bildrechte an Trikots und Figuren.** Die acht Trikotbilder und die Wappen-Illustration auf E/D sind KI-generiert
   (Paket 06). Ihre Rechte sind vor einer Veröffentlichung zu klären. Die Figurenbilder aus Paket 06 sind deshalb gar
   nicht übernommen, die Spielerkarte zeigt Monogramme.

## Priorität 2 · vor dem nächsten Test

5. **Widerspruch Paket 07 ↔ bisherige Regel «Ausgelassen wird nie belohnt».** Paket 07 gibt 20 Saisonpunkte für einen
   erfassten Wochenstatus, auch für «Ausgelassen». Umgesetzt ist es so:
   - Die Punkte gibt es für ehrliches Erfassen.
   - «Ausgelassen» zählt weiterhin nicht als erledigt und wird nicht gelobt: sachliche Meldung, keine Animation.
   - AGENTS.md ist angepasst.

   Bestätigen sollte das der Trainer. Frage 3 der Nachbefragung im Aufgabenblatt prüft, wie Spieler das verstehen.

6. **Punktegrenzen der Trikots (E bis SSS)** sind Designvorschläge aus Paket 06/07 und nicht mit dem Trainer
   abgestimmt. Zu prüfen ist, ob Rang und Punkte zu Zusatzeinheiten verleiten (Nachbefragung, Frage 2).
7. **Navigation oben statt unten (Abweichung von Paket 06).** Eine untere Leiste würde vom Netlify-Hinweis unten rechts
   verdeckt und läge über der Aktionsleiste der Einheitsseite. Ob das stört, zeigt erst der Test.
8. **Getestete Version für den Folgetest festlegen.** Wählbar sind: lokal, Deploy Preview der Vorschau, oder zusammen
   mit den Pilotzugängen. Mit den Pilotzugängen ändert sich der Einstieg (Anmelden statt Namen wählen).

## Priorität 3 · später

9. In der Wochenübersicht steht beim ersetzten Tag nur «Ersetzt», nicht «Privates Turnier» (B1). Die Art sieht man auf
   der Detailseite.
10. Im dunklen Modus von Chromium erscheint das Auswahlfeld «Typ selbst wählen» der Spielerkarte grau statt dunkelblau.
    Es ist lesbar und axe meldet keinen Fehler, der Unterschied ist nur kosmetisch.
11. Pilotzugänge: Ein Trainer-Zugang lässt sich in der App noch nicht entfernen. Auf Netlify müsste `FCWB_ZUGANG` in
    den Site-Einstellungen gesetzt werden, nicht in netlify.toml. Beides ist nicht ausprobiert.

## Ablauf und Repository

- **Issues:** `gh` war nicht angemeldet (E2). Die Commits der Vorschau tragen «(issue pending)». Für jedes Arbeitspaket
  ist nach `gh auth login` ein Issue anzulegen. P7 verweist auf das bestehende Issue #43.
- **Branches, nichts gepusht:**
  - `feat/anpfiff-vorschau` baut auf `feat/uebungsbibliothek` (PR #48) auf.
  - `feat/pilot-zugaenge` baut auf der Vorschau auf.
  - Der lokale Tag `runde2-abgabe` (E5) zeigt auf `7a0683f`. Er ist nicht gepusht.
- **Offene PRs #44–#48:** Nach dem Merge von #45 entsteht in #46 der erwartete Konflikt in `docs/ki-einsatz.md`
  (E1). Lösung: beide Einträge behalten, Merge auf dem Kabine-Branch, kein Force-Push. Später gibt es denselben
  Konflikt in #48 und in der Vorschau, weil alle neue Einträge an dieselbe Stelle anfügen.
- **PR #37** (`feat/seed-spieler`) bleibt bis nach Runde 2 offen.
