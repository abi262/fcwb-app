# Gesamt-Check der Live-App vor dem Usability-Test (08.12.2026)

> Issue #21. Geprüft auf [fcwb-rueckrunde.netlify.app](https://fcwb-rueckrunde.netlify.app) nach dem Merge von #20
> (Gestaltung «Trikot»), Stand `main` = `66ea2cf`. Durchgeführt vom KI-Agenten im Browser-Fenster der Claude-App
> (Chromium), nicht auf einem echten Handy. Heute ist Dienstag; die Mittwochs-Einheit heisst deshalb «Nächste ·
> Mittwoch».

## Ablauf

1. **Seed vorher:** `npm run seed` auf `fcwbDB`. Im WLAN blockiert das Netz den Datenbank-Port 27017
   (`ETIMEDOUT`); über den Handy-Hotspot klappte es. Vor dem Seed gab es live nur «Abilasan» ohne Profil (die
   Datenbank war seit #18 nicht neu geseedet), danach die vier Beispielspieler.
2. **Check** mit iPhone-13-Grösse (390 × 664 px), zusätzlich 320 × 568 px (kleines Handy) und 1280 × 800 px (Desktop).
3. **Lighthouse** mobil: [docs/lighthouse, Messung 3](lighthouse/README.md).
4. **Seed nachher**, damit die Live-App für den Test sauber startet.

## Protokoll

| Nr. | Schritt                                                                                                  | Grösse | Ergebnis                                                                                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | «Wer bist du?» → Abilasan → Wochenübersicht                                                              | 390    | ok: Fokus mit Tipp, «1 von 3», gelbe Karte «Nächste · Mittwoch» sichtbar ohne Scrollen, Icons und Status-Text                                                  |
| 2   | Workflow A: Mittwoch öffnen (Dauer, Ort, Material, Ziel, 3 Schritte, Hinweis) → erledigt                 | 390    | ok: «2 von 3», Pokal «+15 XP», «Wow, du bist aufgestiegen! Jetzt Level 3», Abzeichen «3 Wochen in Serie»                                                       |
| 3   | «Rückgängig» in der Meldung                                                                              | 390    | ok: wieder «Offen», «1 von 3», wieder Level 2                                                                                                                  |
| 4   | Nochmals erledigt → «Feedback geben» → leer senden → «Zu schwer» + Kommentar                             | 390    | ok: Fehlermeldung «Bitte wähle, wie die Übung für dich war.», danach «Danke! Dein Feedback … ist beim Trainer.»                                                |
| 5   | Workflow B: Freitag (heute nicht geplant) → «Auslassen»                                                  | 390    | ok: Button heisst «Auslassen», graue Info-Meldung mit «Rückgängig», Wochenstand bleibt, XP bleiben (+40)                                                       |
| 6   | Freitag → «Wieder als offen markieren»                                                                   | 390    | ok: «ist wieder offen»                                                                                                                                         |
| 7   | Eigene Aktivität: leer senden → «Privates Turnier», 120 Min.                                             | 390    | ok: zwei Fehlermeldungen mit Fokus aufs erste Feld; danach «Ersetzt», «3 von 3», «+90 XP» (Obergrenze), «Stark! Du hast alle Einheiten dieser Woche erledigt.» |
| 8   | Mein Fortschritt: XP, 6 Abzeichen, Pause-Woche eintragen                                                 | 390    | ok: 340 XP (235 + 15 + 90), «Pause ist eingetragen …», Button wechselt zu «Pause beenden»                                                                      |
| 9   | Spieler wechseln → «Stürmer Test» → Profil leer speichern → ausfüllen (Sturm, Draussen, Mittel, Antritt) | 390    | ok: vier Fehlermeldungen, Fokus auf «Position»; danach eigene Woche (ohne Plan, Hinweis «noch keine Einheiten geplant»)                                        |
| 10  | Trainer-Bereich: Liste der Spieler mit Plan/Stand, Einheiten mit Feedback und Ersatz                     | 390    | ok: «Feedback: Zu schwer – «Test Gesamt-Check»», «Stattdessen: Privates Turnier, 120 Min.»                                                                     |
| 11  | Workflow C: neue Einheit leer (Dauer 999) → gültig erfassen → bearbeiten (Dauer 20) → löschen            | 390    | ok: sechs Fehlermeldungen, Dauer 999 bleibt stehen; Erfolgsmeldungen; Löschen erst nach «Ja, endgültig löschen»; Meldung verschwindet beim Neuladen            |
| 12  | «Verteidiger Test»: Plan zuweisen (Vorschlag «Antritt und Schnelligkeit», ab dieser Woche)               | 390    | ok: «Woche 1 von 10 · Grundlage», alle 10 Wochen mit Datum                                                                                                     |
| 13  | Woche 1 anpassen: Suche «Nordic» → Montag ersetzen                                                       | 390    | ok: «(1 Treffer)», «Woche 1 ist angepasst», «Montag: Nordic Hamstring»                                                                                         |
| 14  | Als Verteidiger: Wochenübersicht                                                                         | 390    | ok: Planwoche, Nordic Hamstring am Montag, Gym-Übung (Profil mit Gym)                                                                                          |
| 15  | Als Torwart: Woche 4 von 10, Plan-Übung öffnen                                                           | 390    | ok: nur Übungen für Zuhause, «Basierend auf: White et al. 2018» mit Link, Gesundheitshinweis                                                                   |
| 16  | Plan entfernen                                                                                           | 390    | ok: zuerst «Plan wirklich entfernen?», danach «ist entfernt», Formular «Plan zuweisen» wieder da                                                               |
| 17  | Unbekannte Adresse, ungültige Einheit-ID                                                                 | 390    | ok: deutsche Fehlerseite (404) mit «Zur Wochenübersicht»                                                                                                       |
| 18  | Wochenübersicht und Trainer-Seite                                                                        | 320    | ok: kein waagrechtes Scrollen (Seitenbreite 320 px)                                                                                                            |
| 19  | Wochenübersicht und Trainer-Bereich                                                                      | 1280   | ok: Inhalt zentriert (max. 520 px), kein waagrechtes Scrollen                                                                                                  |

## Befunde

| Nr. | Befund                                                                                                                                                                                                                                                                                                                                                                  | Schwere | Massnahme                                                                                                                                |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| G1  | Nach Formularen, die ohne eigene Meldung weiterleiten (Spieler wählen, Profil speichern), bleibt `?/waehlen` bzw. `?/speichern` in der Adresse (z. B. `/?/waehlen`). Der Server antwortet live mit `Location: /?/waehlen`, obwohl der Code auf `/` umleitet; Netlify hängt offenbar die ursprüngliche Query an. Funktional ohne Folgen (Neuladen ist ein normales GET). | gering  | Kein Fix im Feature-Freeze. Fix vorbereitet auf Branch `fix/befunde-g1-g3` (Default-Actions ohne Query), Merge erst nach dem Test        |
| G2  | `npm run seed` meldete «1 Spieler», obwohl seit 4.1.2 vier Spieler, 25 Übungen und 2 Planvorlagen angelegt werden.                                                                                                                                                                                                                                                      | gering  | Behoben in `scripts/seed.js` (#21): Meldung zählt jetzt alles                                                                            |
| G3  | Spieler ohne Plan und ohne Einheiten sehen «0 von 0 Einheiten erledigt».                                                                                                                                                                                                                                                                                                | gering  | Kein Fehler; im Usability-Test bei S11 beobachten. Leerzustand vorbereitet auf Branch `fix/befunde-g1-g3`, Merge abhängig vom Befund S11 |
| G4  | Lighthouse-Performance der Wochenübersicht schwankt (82–100), verursacht durch den von Netlify eingeblendeten Badge und den Kaltstart.                                                                                                                                                                                                                                  | gering  | Keine Massnahme (gehört nicht zur App), Details in [Messung 3](lighthouse/README.md)                                                     |

**Ergebnis:** Alle Workflows (A, B, C, Profil, Spielerauswahl, Ersatz, Feedback, Fortschritt/Pause, Plan zuweisen,
ersetzen, entfernen, Fehlerseite) funktionieren auf der Live-App. Es gibt keinen Fehler, der den Usability-Test
gefährdet. Nicht geprüft: echte Geräte (iPhone/Android), Safari; das deckt der Usability-Test auf den Handys der
Testpersonen ab (die E2E-Tests laufen zusätzlich mit WebKit im iPhone-13-Format).
