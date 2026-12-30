# Befragung aus Übung 9 und spätere Rückmeldungen des Trainers

Stand 27.12.2026, anonymisiert. Grundlage sind vier Sprachnachrichten von **drei Personen** und die Zusammenfassung in meiner Abgabe zu Übung 9
(15.11.2026). Ein KI-Werkzeug (ChatGPT/Codex) hat die Originalaufnahmen ausgewertet, ich habe die Personen zugeordnet, Claude Code hat die
Ergebnisse hier eingearbeitet ([KI-Logbuch](../ki-einsatz.md)). Alle Aussagen sind **sinngemäss** aus dem Schweizerdeutschen, keine wörtlichen
Zitate. Aufnahmen, Namen und Chats bleiben privat und liegen nicht im Repository.

## Quellen: vier Sprachnachrichten, drei Personen

| Datum      | Person | Rolle                                      | Art der Information        |
| ---------- | ------ | ------------------------------------------ | -------------------------- |
| 13.11.2026 | **B1** | Führungsspieler und Mitglied im Spielerrat | Bedarfserhebung (Übung 9)  |
| 15.11.2026 | **B2** | regulärer Spieler                          | Bedarfserhebung (Übung 9)  |
| 22.11.2026 | **B3** | Trainer der 2. Mannschaft                  | Rückmeldung zum Prototyp 1 |
| 08.12.2026 | **B3** | derselbe Trainer, nicht nochmals gezählt   | Rückmeldung zum Prototyp 2 |

**Am 15.11.2026 gibt es zwei verschiedene Quellen** (geprüft am 30.12.2026 an der Originalabgabe zu Übung 9, Kapitel 2, und von mir bestätigt):

- Die **Sprachnachricht** vom 15.11. stammt vom Spieler **B2**, nicht vom Trainer.
- Die Antworten des **Trainers** (B3) kamen laut Abgabe am selben Tag **per WhatsApp** auf meinen Fragebogen. Belegt sind sie durch meine Zusammenfassung in der Abgabe. Den Chat
  selbst habe ich nicht vorgelegt, und ob es Text oder Ton war, steht dort nicht. Diese Angaben sind unten mit **[Zusammenfassung]** markiert.

Vom Trainer stammen die Sprachnachrichten vom 22.11. und 08.12. Sie kamen erst nach der Bedarfserhebung.

**Informelles Gespräch:** Vor dem 22. November habe ich mit dem Trainer informell über die Projektidee gesprochen (meine Angabe, 29.12.2026). Es gibt keine
Notizen, und es war keine Befragung. Es zählt deshalb nicht als Quelle. Die Personas im README heissen Timo, Reto und Sandro. Das sind frei gewählte Pseudonyme.

**Ergänzt am 29.12.2026 (meine Angaben):** B3 ist der Trainer der 2. Mannschaft und dieselbe Person wie TR-N1 im [Nachtest](nachtest.md) und TR-Z1 im [Abschlusstest](abschlusstest-30.md). TR2 ist der Trainer
der 1. Mannschaft, also eine andere Person. Ob B1 oder B2 später auch unter einem anderen Code (T, F oder N) vorkommen, ist nicht festgehalten. Die Codes
dürfen darum nicht zusammengezählt werden.

## Teil 1: Bedarfserhebung vor der Umsetzung (Übung 9)

### Drei Perspektiven

| Perspektive               | Ausgangslage                                                                                                                             | Bedürfnis                                                                            | Beleg                                         |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------- |
| **B1**, Führungsspieler   | Trainiert in der Pause momentan kaum, plant einen späteren Einstieg. Manche im Team haben aus seiner Sicht eher allgemeine Fitnessziele. | **Gemeinsam:** gemeinsames Ziel, früher Plan, Hinweise, etwas zum Abhaken            | Nachricht 13.11., 00:12–02:57 und 04:41–06:29 |
| **B2**, regulärer Spieler | Trainiert gern allein, am ehesten abends: Joggen, Intervalle, bekannte Stabilisationsübungen. Will wieder fit werden.                    | **Selbstständig:** allein durchführbar, wenig Vorgaben. Beim Joggen kaum Tipps nötig | Nachricht 15.11., 00:04–01:30                 |
| **B3**, Trainer           | Sieht nicht, wer geübt hat. Der Gruppenchat ist mühsam, nicht alle lesen mit.                                                            | **Überblick mit wenig Aufwand:** Nachweis, Übungen nach Position                     | **[Zusammenfassung]** WhatsApp 15.11.         |

**Spannung:** B1 möchte mehr gemeinsame Orientierung, B2 kommt allein gut zurecht. Daraus entstand die Gestaltungsfrage: _Wie gibt die App
Orientierung und lässt trotzdem selbstständiges Training zu?_ Die Antwort ist ein gemeinsamer Wochenrahmen mit freien Möglichkeiten: verschieben,
ersetzen, auslassen, freiwillig ergänzen.

### Weitere Angaben, nur aus der Zusammenfassung

- **B1:** beruflich wenig Zeit; Kommunikation im Team läuft schlecht; jeder soll Stammspieler werden können.
- **B3:** zwei bis drei Einheiten pro Woche genügen; höchstens 5 bis 10 Minuten Aufwand pro Spieler; Pläne per WhatsApp würden nicht eingehalten;
  Nachweis per Pulsband als Idee.

Diese Angaben haben die App beeinflusst. In der Auswertung der Originale kommen sie nicht vor, darum gelten sie als weniger gut belegt.

### Von der Befragung zur Persona

Die drei Proto-Personas stehen in Übung 9, Kapitel 1. Laut Abgabe beruhen sie auf Annahmen, die ich danach mit dem Fragebogen geprüft habe. Die abgegebene Fassung enthält bereits
einzelne Angaben aus den Antworten.

| Persona (Rolle) | Annahme oder Rolle                      | Was die Befragung ergab                                                                                         |
| --------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Spieler         | weiss nicht, was er trainieren soll     | **Nur teilweise bestätigt.** B2 hat vertraute Übungen und trainiert gern allein. Nützlich sind Ablauf und Ziel. |
| Führungsspieler | wünscht sich ein gemeinsames Ziel       | Bestätigt (B1). Neu: Er zweifelt, ob alle mitmachen. Zuerst sind ambitionierte Spieler angesprochen.            |
| Trainer         | hat Wissen, aber keinen passenden Kanal | **[Zusammenfassung]** bestätigt                                                                                 |

## Teil 2: Rückmeldungen des Trainers zum Prototyp (B3)

Zwei kurze Nachrichten derselben Person. Es sind **keine Usability-Tests**: keine Aufgaben, keine Beobachtung, kein SUS. Die gesehene Fassung ist
nicht notiert.

| Runde          | Was der Trainer sagte (sinngemäss)                                                                                            | Was danach geschah                                                                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **22.11.2026** | Guter Eindruck nach dem Durchklicken weniger Seiten. Fragen zur Weiterentwicklung und zu Benachrichtigungen. (00:11–01:05)    | Ab 29.11. entstand die App im Code. Benachrichtigungen blieben ausserhalb des Umfangs. Seit Paket 16 kann der Trainer Erinnerungen vorbereiten, aber nicht versenden. |
| **08.12.2026** | Bedienung wirkt **intuitiv**. Wunsch: beim Einstieg **zwei Positionen oder zwei Trainingsschwerpunkte** wählen. (00:01–00:29) | Der Wunsch ist **teilweise** abgedeckt (siehe unten). Ob die Bedienung im Alltag trägt, soll der [Trainertest](nachtest.md) zeigen.                                   |

**Entwicklung zwischen den Runden:** Am Anfang ging es um die Idee und die nächsten Schritte, gut zwei Wochen später um ein konkretes Detail im
Profil. Die zeitliche Abfolge ist belegt. Dass eine Änderung **wegen** dieser Nachrichten entstand, ist nicht belegt.

### Mehrere Positionen und Schwerpunkte: Stand in der App

| Möglichkeit                                      | Stand                           | Nachweis                                                                                                  |
| ------------------------------------------------ | ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Mehrere Trainingsorte im Profil                  | umgesetzt, **anderes Thema**    | [README 4.1.2](../../README.md#412-trainingspläne-nach-profil-und-position), schon vor dem 08.12.         |
| Schwerpunkt «Gemischt»                           | umgesetzt, schon vor dem 08.12. | [`planung.js`](../../src/lib/planung.js) (`FOKUS_LABEL`)                                                  |
| Schwerpunkt für ein freiwilliges Training wählen | umgesetzt am 21.12.             | [Seite Training](../../src/routes/training/+page.svelte), «Training zusammenstellen»                      |
| Rolle in der Abwehr: Innen, Aussen, Flexibel     | umgesetzt am 22.12.             | [`ProfilFormular.svelte`](../../src/lib/components/ProfilFormular.svelte), nur für «Verteidigung»         |
| **Zwei Positionen im Profil**                    | **zurückgestellt**              | Das Profil speichert genau eine Position ([`validation.js`](../../src/lib/validation.js), `pruefeProfil`) |
| **Zwei Schwerpunkte im Profil**                  | **zurückgestellt**              | Das Profil speichert genau einen Schwerpunkt (gleiche Stelle)                                             |

**Warum zurückgestellt (27.12.2026):** Vor der Abgabe kommen keine neuen Funktionen mehr dazu. Die Änderung ist grösser als ein zweites Feld: Die
Auswahl der Übungen rechnet mit einer Position, der Planvorschlag mit einem Schwerpunkt. Beides müsste neu geregelt und getestet werden.

**Vorschlag für später:** eine Hauptposition und freiwillig eine zweite Position. Die Hauptposition bestimmt den Plan, die zweite ergänzt passende
Übungen. Bei zwei Schwerpunkten wechselt der Plan wochenweise ab. Zuerst mit dem Trainer klären, welche der beiden Varianten er meint.

## Von der Quelle zum Nachweis

| Quelle                           | Erkenntnis                                                    | Abgeleitete Anforderung                                      | Umsetzung                                                                                 | Nachweis                                                                                                     |
| -------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| B1, 13.11.                       | Es fehlen ein gemeinsames Ziel und ein früher Plan            | Teamziel und Wochenplan auf einen Blick                      | ✅ Wochenübersicht mit Teamziel, später Trainingspläne und Teamwoche                      | [US1, US13](../user-stories.md), [README 4.1.2](../../README.md#412-trainingspläne-nach-profil-und-position) |
| B1, 13.11.                       | Ein Plan zum Abhaken würde helfen                             | Erledigtes sichtbar machen und korrigieren können            | ✅ Status, Wochenstand, «Rückgängig» (Workflow A)                                         | [README 2](../../README.md#2-lösungsidee), [`navigation.spec.js`](../../tests/e2e/navigation.spec.js)        |
| B1, 13.11.                       | Einstieg erst später, wenig Training in der Pause             | Kein Druck, flexible Woche                                   | ✅ Auslassen ohne Tadel (Workflow B), verschieben, ersetzen                               | [README 4.1.1](../../README.md#411-motivation-und-eigene-aktivitäten)                                        |
| B1, 13.11.                       | Regelmässige Hinweise und gegenseitige Motivation             | Hinweis des Trainers, freiwilliger Vergleich                 | ⚠️ Hinweis in der App und freiwillige Rangliste (gewählt nach dem Kano). Kein Versand     | [README 4.1.25](../../README.md#4125-ardor-xi--paket-25--freiwillige-rangliste-der-woche-26122026)           |
| B2, 15.11.                       | Trainiert abends, gern allein, mit bekannten Übungen          | Einheiten allein durchführbar, am Handy, mit Ablauf und Ziel | ✅ Detailseite mit Dauer, Ort, Material, Ziel, drei Schritten                             | [US2](../user-stories.md), [README 3.3](../../README.md#33-decide)                                           |
| B2, 15.11.                       | Beim Joggen kaum Tipps nötig                                  | Hilfen anbieten, nicht aufzwingen                            | ✅ Schritte und Bilder nur auf der Detailseite; eigene Aktivität zählt auch               | [README 4.1.1](../../README.md#411-motivation-und-eigene-aktivitäten)                                        |
| B3, 15.11. **[Zusammenfassung]** | Wenig Zeit, will sehen, ob geübt wurde, Übungen nach Position | Vorlagen, Status je Spieler, Auswahl nach Position           | ✅ Trainer-Bereich, Planvorlagen. Pulsband bewusst nicht umgesetzt (Aufwand, Datenschutz) | [README 4.1.2](../../README.md#412-trainingspläne-nach-profil-und-position), [US12](../user-stories.md)      |
| B3, 22.11.                       | Interesse, Fragen zu Benachrichtigungen                       | Spieler an Einheiten und Termine erinnern                    | ⏸ Zurückgestellt: braucht Konten, Einwilligung und einen Versanddienst                    | [README 7, Ausblick](../../README.md#7-anhang-optional)                                                      |
| B3, 08.12.                       | Bedienung wirkt intuitiv                                      | Einfachen Aufbau beibehalten und prüfen                      | ⚠️ Beibehalten, im Nachtest erfüllte dieselbe Person 3 von 3 Aufgaben                     | [Nachtest](nachtest.md)                                                                                      |
| B3, 08.12.                       | Zwei Positionen oder zwei Schwerpunkte wählen                 | Profil mit mehreren Angaben                                  | ⏸ Teilweise abgedeckt, Rest zurückgestellt                                                | [Stand in der App](#mehrere-positionen-und-schwerpunkte-stand-in-der-app)                                    |

✅ umgesetzt · ⚠️ teilweise · ⏸ bewusst zurückgestellt. «Umgesetzt» heisst: Die Funktion passt zur Erkenntnis. Es beweist nicht, dass sie wirkt.

## Potenzial über den FCWB hinaus (Hypothesen)

- **Übertragbar:** Wochenplan, Status, Trainingspläne nach Position und die Rollen Spieler und Trainer sind nicht nur für ein Team gedacht. Auch
  andere Amateurteams haben eine Winterpause ohne gemeinsames Training.
- **Dafür nötig:** mehrere Teams und Vereine, persönliche Konten, eigene Teamnamen, Wappen und Saisondaten, Benachrichtigungen mit Einwilligung.
- **Zweite Position:** in kleinen Kadern mit wechselnden Aufgaben vermutlich besonders nützlich.
- **Nicht belegt:** Andere Vereine habe ich nicht befragt. Vor einer Erweiterung müssten mindestens zwei bis drei weitere Trainer befragt werden.

## Grenzen

- Drei Personen, die ich persönlich kenne, mit unterschiedlichen Fragen. Freundliche Antworten sind möglich.
- Die Ergebnisse zeigen Richtungen, keine Häufigkeiten. Sie belegen keinen allgemeinen Motivationsmangel und keine Wirkung von XP oder Ranglisten.
- Aussagen über künftige Nutzung sind Absichten, kein beobachtetes Verhalten.
- Ein undatierter Chat mit einer Empfehlung zu Testarten ist kein Beleg für einen Test und fliesst nicht ein.

## Abgleich durch mich

- [x] Vier Sprachnachrichten den drei Personen zugeordnet (27.12.2026)
- [ ] Sinngemässe Aussagen beim Anhören gegengeprüft
- [x] Zuordnung vom 15.11.2026 geklärt: Sprachnachricht von B2, WhatsApp-Antwort von B3 (30.12.2026)
- [x] WhatsApp-Chat des Trainers vom 15.11.2026 ist noch vorhanden (meine Angabe, 30.12.2026). Die KI hat ihn nicht gesehen, darum bleibt der Vermerk **[Zusammenfassung]**
- [ ] Fragen ergänzt, wie ich sie tatsächlich gestellt habe
- [x] Keine Namen, Chatverläufe oder Audiodateien im Repository
