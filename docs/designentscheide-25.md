# Paket 25 · Freiwillige Rangliste der Woche: Entscheidweg und Umsetzung (26.12.2026, lokal)

Branch `feat/paket-25-rangliste`, aufgebaut auf Paket 24, nicht gepusht. Prüfergebnisse: [Prüfbericht 25](testbericht-ardor-xi-25.md).

## 1. Vom Entscheid dagegen zur Umsetzung

| Wann                  | Was                                                                                                                                                                   | Beleg                                                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Übung 9/10, Recherche | **Keine Ranglisten.** Sie motivieren oft die Besten und demotivieren tiefer Platzierte. Das passt nicht zum Wunsch, dass jeder Stammspieler werden kann (sinngemäss). | [Recherche 2.6](motivation-recherche.md#26-ranglisten), [User Story W2](user-stories.md), [README 4.1.1](../README.md)               |
| 16.12.2026            | Kano-Frage K7 aufgenommen, ausdrücklich auch, um eine Rückweisung zu erkennen                                                                                         | [Kano-Fragebogen](usability-test.md)                                                                                                 |
| 21.12.2026            | ARDOR XI zeigt Ranglisten nur mit erfundenen Spielern                                                                                                                 | [README 4.1.15](../README.md)                                                                                                        |
| Runde 2               | T1: Begeisterung (n = 1). T2 beantwortete die Gegenfragen nicht, deshalb keine Kategorie                                                                              | [Tabelle 7.3](usability-test.md#73-kano-ergebnis)                                                                                    |
| 23./24.12.2026        | Folgetest, n = 5: 3 × Begeisterung, 1 × Leistung, 1 × indifferent, 0 × Rückweisung. Einziges klares Begeisterungsmerkmal                                              | [Abschnitt 12.4](usability-test.md#124-kano)                                                                                         |
| 24.12.2026            | **Produktentscheid der Projektleitung:** Die Rangliste ist die gewählte Erweiterung. Der frühere Entscheid ist geändert, seine Begründung bleibt sichtbar             | [README 4.2.3](../README.md#423-zusätzliche-methoden-user-stories-moscow-und-kano-modell)                                            |
| 25.12.2026            | Regeln festgelegt: Einheiten aus dem Wochenplan, Teilnahme standardmässig aus                                                                                         | [Entwurf, Abschnitt 7](entwurf/README.md)                                                                                            |
| 26.12.2026            | Auftrag zu Paket 25 und Umsetzung                                                                                                                                     | [`rangliste.js`](../src/lib/rangliste.js), [Seite](../src/routes/team/rangliste/+page.svelte)                                        |
| 29.12.2026            | Nachtest mit Menschen: Rangliste als Aufgabe A6 und in der Nachbefragung                                                                                              | [Nachtest](usability/nachtest.md#ergebnisse-29122026), [früherer Plan](usability-test.md#13-nachprüfung-der-rangliste-plan-26122026) |

**Wie stark ist der Beleg?** Fünf Personen sind nur eine Tendenz. F4 gab bei allen Funktionen dasselbe Antwortpaar; das betrifft hier die eine
Nennung «Leistung». Der Fragebogen nannte zwei Dinge in einer Frage: «Rangliste / Team-Wettbewerb (wer hat diese Woche am meisten trainiert?)». Welcher Teil gefiel, lässt sich darum nicht trennen. Gebaut ist bewusst etwas Milderes. Ob die Begeisterung auch
dafür gilt, ist **nicht belegt**.

## 2. Regeln und ihre Gründe

| Regel                                                                          | Grund                                                                       |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Jede geschaffte Einheit aus dem Wochenplan zählt 1                             | Auftrag. Dranbleiben zählt, nicht Dauer oder Leistung                       |
| «Erledigt» und «ersetzt» zählen gleich                                         | Wie überall in der App: Wer ein Turnier spielt statt zu üben, hat trainiert |
| Selbst eingetragenes Zusatztraining zählt nicht                                | Niemand soll für einen Platz mehr trainieren als geplant                    |
| Die freiwillige Einheit des Saisonplans zählt                                  | Sie steht im Wochenplan. In einer Spielwoche ist sie die einzige Einheit    |
| Gleich viele Einheiten, gleicher Platz (1, 1, 3), darin alphabetisch           | Nachvollziehbar, ohne versteckte zweite Regel                               |
| Sichtbar sind die Plätze 1 bis 3. Einen Platz ab 4 sieht nur die Person selbst | Niemand wird als Letzter gezeigt                                            |
| Ohne geschaffte Einheit kein Eintrag                                           | Null, Pause und Nichtteilnahme sehen für andere gleich aus                  |
| Eine Pause ändert nichts und wird nie erwähnt                                  | Sie wäre ein Hinweis auf eine Verletzung                                    |
| Neustart jeden Montag, Schweizer Zeit                                          | Ein schlechter Lauf bleibt nicht hängen                                     |
| Keine XP, keine Saisonpunkte, keine Trikots für einen Platz                    | Auftrag. Wer nicht mitmacht, verliert nichts                                |

## 3. Darstellung

Das Teamziel und die gemeinsame Zahl stehen vor den Plätzen. Alle Zeilen sind gleich gross, ohne Podest, Rot oder Medaille. Die eigene Zeile ist
mit Farbe **und** dem Text «Das bist du» markiert. Figuren, Kristall und Farben stammen aus der bestehenden Spielwelt. Die Spielstatistik aus
bestätigten Spielberichten bleibt unverändert im Reiter Statistik.

## 4. Grenze der freiwilligen Teilnahme

Es gibt kein Login. Wer die App öffnet, kann jeden Beispielspieler wählen und damit auch dessen Teilnahme ein- oder ausschalten.

- **Was die App sicherstellt:** Standard aus. Der Server sendet keine Daten von Spielern, die nicht mitmachen. Geändert wird nur der gewählte
  Spieler, eine fremde ID im Formular wirkt nicht. Der Zustand ist sichtbar und mit einem Klick umkehrbar.
- **Was sie nicht kann:** beweisen, **wer** zugestimmt hat. Die Einwilligung ist im Prototyp eine Einstellung, kein Nachweis.
- **Was trotzdem ablesbar bleibt:** Die gemeinsame Zahl umfasst auch Plätze ab 4. Machen nur wenige mit, lässt sich daraus deren Summe
  ausrechnen, aber kein Name.
- **Folge:** Nur Beispieldaten. Mit echten Namen erst nach einem Login ([Frage 75](offene-fragen.md), am 27.12.2026 so entschieden).

## 5. Bekannte Grenzen

- Pläne haben verschieden viele Einheiten. Wer weniger geplant hat, kann weniger sammeln. Die Seite sagt das offen. Eine Alternative wäre der
  Anteil des eigenen Plans ([Frage 76](offene-fragen.md), am 27.12.2026 so entschieden: die Anzahl bleibt).
- Von Hand geplante Einheiten haben keine Woche. Hier zählt der Tag, an dem sie als geschafft markiert wurden.
- Die Angaben sind Selbstauskunft, wie in der ganzen App.
