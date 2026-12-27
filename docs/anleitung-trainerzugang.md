# Trainerzugang in der Netlify-Vorschau einrichten

Diese Schritte macht nur die Projektleitung selbst im eigenen Netlify-Konto. Kein Code gehört in den Chat, ins
Repository, in Screenshots oder in die Testunterlagen.

## Was die App prüft

| Punkt             | Verhalten                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------- |
| `TRAINER_CODE`    | Pflicht, mindestens 8 Zeichen. Fehlt er, bleibt der Trainer-Bereich geschlossen.            |
| `CO_TRAINER_CODE` | Freiwillig, muss anders sein als der Trainer-Code. Gleiche Rechte, eigene Bezeichnung.      |
| Prüfung           | Auf dem Server bei jeder Seite und jeder Aktion unter `/trainer`.                           |
| Sitzung           | Signiertes Cookie, 12 Stunden. Wer den Code ändert, beendet alle Sitzungen mit diesem Code. |
| Abmelden          | Oben im Trainer-Bereich, neben «Zur Spieleransicht».                                        |

## Einrichten (vor dem Push)

1. Zwei verschiedene, zufällige Codes erzeugen, am besten im Passwortmanager (je 16 Zeichen oder mehr).
2. In Netlify das Projekt öffnen: **Project configuration → Environment variables → Add a variable**.
3. Schlüssel `TRAINER_CODE` eintragen und **Contains secret values** wählen, damit der Wert danach nicht mehr lesbar
   ist.
4. Werte **pro Deploy-Kontext** setzen und nur **Deploy Previews** ausfüllen. «Production» leer lassen, dann ändert
   sich an der Live-App nichts.
5. Bei Bedarf dasselbe für `CO_TRAINER_CODE`.
6. Erst danach pushen. Eine Variable wirkt erst mit einem **neuen Build**. Wurde schon gebaut: unter **Deploys** die
   Vorschau öffnen und **Retry deploy → Retry without cache** wählen. Startet der Build nicht, weil sich keine
   App-Datei geändert hat (Regel `ignore` in `netlify.toml`), braucht es einen Commit mit einer App-Änderung.

Je nach Netlify-Konto heissen einzelne Knöpfe etwas anders. Die Werte in `netlify.toml` helfen hier nicht: Sie gelten
nur beim Build und nicht für die laufende App.

### Wenn «nicht eingerichtet» stehen bleibt

Die App liest die Codes richtig (geprüft im [Prüfbericht 21](testbericht-ardor-xi-21.md)). Dann liegt es an einem dieser
Punkte:

1. Falsches Projekt: Es muss `fcwb-rueckrunde` sein, nicht die Team-Einstellungen.
2. Name nicht genau `TRAINER_CODE` (Grossbuchstaben, Unterstrich, kein Leerzeichen).
3. Wert nur bei «Production» oder «Branch deploys». Nötig ist **Deploy Previews**.
4. Code kürzer als 8 Zeichen.
5. Danach nicht neu gebaut. Änderungen wirken erst mit einem neuen Deploy.
6. Nur bei Pro oder Enterprise: Scope **Functions** fehlt. In anderen Konten gelten automatisch alle Scopes.

## Kontrolle nach dem Build (2 Minuten)

- [ ] Vorschau-Adresse des Pull Requests öffnen, **nicht** die Live-Adresse.
- [ ] `/trainer` ohne Anmeldung führt zur Anmeldung.
- [ ] Falscher Code: Fehlermeldung. Richtiger Code: Übersicht mit «Angemeldet als Trainer».
- [ ] «Abmelden» und `/trainer` nochmals öffnen: wieder die Anmeldung.
- [ ] Meldung «Der Trainer-Code ist auf diesem Server nicht eingerichtet»: Kontext oder Länge prüfen, neu bauen.

## Für die Abgabe auf der Live-App

Für die Live-App müssen die Codes auch im Kontext **Production** stehen. Reihenfolge und Datenbank:
[Veröffentlichung der Abgabeversion](abgabe-checkliste.md#veröffentlichung-der-abgabeversion).

## Zugang für Dozierende und Testpersonen

- Den Code persönlich oder über den vorgesehenen Abgabekanal weitergeben, nie im README oder in einer Datei im
  Repository.
- Für die Spieleraufgaben braucht niemand einen Code.
- Nach der Bewertung die Codes ändern oder die Variablen löschen und neu bauen.

## An den Testtagen beachten

- **Keinen Pull Request neu bauen**, auch keinen anderen. Jeder Vorschau-Build setzt die gemeinsame
  Vorschau-Datenbank zurück. Dann sind alle laufenden Demos weg.
- Alle Vorschauen teilen dieselbe Datenbank. Eine eigene Demo ist davon getrennt, Trainer- und Teamdaten nicht.
- Vor einem Trainertest: «Testdaten zurücksetzen» im Trainer-Bereich. Laufende eigene Demos bleiben dabei stehen.

Quellen: Netlify Docs, [Environment variables](https://docs.netlify.com/build/environment-variables/overview/) und
[Get started](https://docs.netlify.com/build/environment-variables/get-started/), gelesen am 22.12.2026.
