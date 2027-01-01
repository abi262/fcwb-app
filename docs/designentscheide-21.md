# Designentscheide Paket 21 · Feinschliff vor der Nutzerevaluation (22.12.2026)

Herkunft: **[PL]** Entscheid oder Eigenbeobachtung der Projektleitung · **[KI]** Vorschlag von Claude Code · **[TEST]**
technischer Nachweis · **[UX]** Ergebnis mit Menschen · **[HYP]** Annahme, die noch zu prüfen ist.

## Eigenbeobachtungen der Projektleitung

Ich habe die App vor den Testtagen selbst durchgeklickt. Das sind **Eigenbeobachtungen [PL]**, keine Ergebnisse mit
externen Testpersonen:

1. Die App hat insgesamt eine sehr gute Form.
2. Der Einstieg über bereits vorhandene Beispielspieler wirkt unvollständig.
3. Die Unterscheidung zwischen Innen- und Aussenverteidigung fehlt.
4. Nach dem Quiz ist die Belohnung nicht erkennbar.
5. Trikots und Figuren sind teilweise nicht einheitlich.
6. Der Trainerbereich braucht eine letzte Bedienprüfung.

Dazu kommt eine **technische Erkenntnis [PL]**: Alle Testpersonen teilten sich dieselben Beispielspieler. Die Einträge
der ersten Person hätten den Test der zweiten beeinflusst.

## Vom Befund zum Nachweis

| Ausgangslage                                          | Beobachtung                                                 | Entscheid                                                                                                        | Umsetzung                                                                                                                                                        | Technischer Nachweis [TEST]                                                     | Offene Nutzerprüfung [UX]                                        |
| ----------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Fünf gemeinsame Beispielspieler                       | Technische Erkenntnis [PL]: Testpersonen überschreiben sich | [PL] Eigene, getrennte Demo pro Person mit höchster Priorität. [KI] Zufallsschlüssel im Cookie statt Konto       | [`demo.js`](../src/lib/server/demo.js), [`/demo`](../src/routes/demo/+page.server.js), Prüfung in [`spieler.js`](../src/lib/server/spieler.js)                   | [demo.spec.js](../tests/e2e/demo.spec.js) mit zwei unabhängigen Browsern        | Finden Testpersonen «Demo fortsetzen»?                           |
| Einstieg direkt in der Namensliste                    | Eigenbeobachtung 2                                          | [PL] Kurze, überspringbare Einführung. [KI] Sechs Schritte aus vorhandenen Bausteinen                            | [`/einfuehrung`](../src/routes/einfuehrung/+page.svelte)                                                                                                         | Alle Schritte, Pause, Fortsetzen und Überspringen in demo.spec.js               | Hilft die Einführung oder hält sie auf?                          |
| Nur «Verteidigung»                                    | Eigenbeobachtung 3                                          | [PL] Rollen unterscheiden. [KI] Freiwillige Zusatzangabe statt neuer Position, damit alte Profile gültig bleiben | `unterrolle` in [`validation.js`](../src/lib/validation.js) und [`planung.js`](../src/lib/planung.js); Reihenfolge der Ersatzvorschläge                          | [paket21.test.js](../src/lib/paket21.test.js)                                   | Passt «Innen / Aussen / Flexibel» für Spieler und Trainer?       |
| Meldung «Quiz gespeichert.»                           | Eigenbeobachtung 4                                          | [PL] Belohnung sofort zeigen, Regeln unverändert                                                                 | Karte «Wochenquiz abgeschlossen!» mit Gutschrift, altem und neuem Stand                                                                                          | Erscheint einmal, nicht beim Neuladen (demo.spec.js)                            | Können Testpersonen sagen, was sich nach dem Quiz verändert hat? |
| Trikots auf fremder Figur, Team-Kopf mit fester Figur | Eigenbeobachtung 5                                          | [PL] Eine Figur überall. [KI] Die eigene Figur in Kabine, Trikot-Show und Team-Kopf; Stufenübersicht im Profil   | [`TrikotKarte`](../src/lib/components/TrikotKarte.svelte), [`AppHeader`](../src/lib/components/AppHeader.svelte), [`/profil`](../src/routes/profil/+page.svelte) | Bestehende Tests zu Kabine, Figuren und Design                                  | Woran erkennen Testpersonen, was ihre Figur gerade trägt?        |
| Zwei Navigationen gleichzeitig im Trainerbereich      | Eigenbeobachtung 6                                          | [PL] Eine klare Trainernavigation mit Weg zurück und Abmelden                                                    | [`TrainerNavigation`](../src/lib/components/TrainerNavigation.svelte) im Layout; Übersicht mit nächstem Spiel, aktueller Woche und freien Helferplätzen          | Genau ein aktiver Punkt je Seite (demo.spec.js), Rollenprüfung in rolle.spec.js | Trainertest T1–T6 aus Paket 20                                   |

## Eigene Demo: Entscheide im Detail

- **Trennung:** Jede Demo ist ein eigener Spieler mit eigenen Einheiten. Training, Quiz, XP, Saisonpunkte, Figur, Ziele
  und Ausrüstung hängen nur daran.
- **Kein Konto:** Der Schlüssel ist zufällig (256 Bit), liegt nur in einem für Skripte unsichtbaren Cookie, und die
  Datenbank speichert nur die Prüfsumme. Ohne passenden Schlüssel öffnet sich eine Demo nicht, auch nicht mit der ID.
- **Team bewusst gemeinsam:** In der Demo ist das Team nur zum Ansehen. Sonst sähen andere die Antworten einer Demo.
  Demos erscheinen nie im Kader oder beim Trainer.
- **Ablauf:** 7 Tage, höchstens 60 Demos gleichzeitig. Abgelaufene werden beim nächsten Start gelöscht.
- **Live-App:** In der Live-Datenbank gibt es keine Demos. Dort bleibt der Einstieg wie bisher.
- **Netlify:** Ein neuer Vorschau-Build setzt die Vorschau-Datenbank zurück und löscht alle Demos. Deshalb an den
  Testtagen nicht bauen ([Anleitung](anleitung-trainerzugang.md)).

## Verworfen oder nur als Ausblick

- **Wissens-XP für das Quiz [KI, Vorschlag]:** Nicht umgesetzt. XP bleiben an Trainingsminuten gebunden.
- **Eigenes Anmeldefrist-Feld für Helfereinsätze [Ausblick]:** Heute zeigt die App nur die Tage bis zum Einsatz.
- **Persönliche Figur pro Spieler [PL, Ausblick]:** Erst mit persönlichen Konten. Bis dahin bleiben personalisierte
  Bilder nur lokal und ausserhalb des Repositorys.
- **Trainingsregeln oder Gewichte je Abwehrrolle:** Nicht umgesetzt, weil keine fachliche Vorgabe des Trainers vorliegt.
- **Vereinsleitung, weitere Teams, echte Benachrichtigungen [Ausblick]:** Zu gross für dieses Paket.

## Annahmen für die Testtage [HYP]

- Eine kurze Einführung hilft beim ersten Einstieg, darf aber die Lösung der Testaufgabe K1 nicht verraten. Darum
  starten die Testpersonen mit einem Beispielprofil, die Einführung kommt höchstens danach.
- Die sichtbare Gutschrift macht den Zusammenhang zwischen Quiz und nächstem Trikot verständlicher.
