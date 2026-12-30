# Designentscheide Paket 22 · Rückmeldungen und Einstieg (22.12.2026, lokal)

Herkunft: **[Feedback]** schriftliche Rückmeldung · **[PL]** Entscheid der Projektleitung · **[KI]** Vorschlag von Claude
Code · **[Test]** technisch geprüft. Die Rückmeldungen sind Selbstauskünfte. Es gibt daraus keine SUS-Werte und keine
Erfolgsquoten. Ob die Änderungen Menschen helfen, ist **noch nicht geprüft**.

## Vom Befund zur offenen Nachprüfung

| Quelle [Feedback]                                    | Hypothese [KI]                                                                         | Entscheid                                                                                | Änderung                                                                                                                                                               | Nachweis [Test]                                                                                           | Offene Nachprüfung mit Menschen                                   |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| T7: erste Seite mit mehr Anime-Stil                  | Die erste Seite zeigte nur Text und viele ähnliche Knöpfe                              | [PL] Variante D, genau dieser Charakter, keine Neugenerierung                            | [`/wer-bist-du`](../src/routes/wer-bist-du/+page.svelte), [`Startbild`](../src/lib/components/Startbild.svelte), [`ArdorLogo`](../src/lib/components/ArdorLogo.svelte) | [paket22.spec.js](../tests/e2e/paket22.spec.js), [Bildvergleich](testbericht-ardor-xi-22.md#3-startseite) | Finden Personen den Start ohne Hilfe? Wie wirkt die Seite?        |
| T3, T7: unklar, was wo zu finden ist                 | Vier Bereiche ohne Erklärung; die genaue Stelle ist nicht bekannt                      | [PL] Orientierung nur auf Wunsch, damit Testaufgaben nichts verraten                     | Seite [`/hilfe`](../src/routes/hilfe/+page.svelte) «Wo finde ich was?», Links am Ende von «Heute», in «Profil» und «Mehr»                                              | Öffnet nie von selbst, alle Ziele erreichbar (paket22.spec.js)                                            | T3 und T7 fragen, an welcher Stelle sie nicht weiterwussten       |
| Eigene Durchsicht: 10 oder 12 Wochen?                | Zwei richtige Zeiträume tragen fast denselben Namen                                    | [PL] Bezeichnung klären, keine Zahl ändern                                               | «Dein Trainingsplan: Woche 1 von 10» und «Saisonwoche 1 von 12», je ein erklärender Satz                                                                               | trainingsplan.spec.js, wochenabschluss.spec.js, naechste-aufgabe.spec.js                                  | Kann eine Person den Unterschied in eigenen Worten sagen?         |
| T4: Test zu lang · T7: zu viele Fragen (Teil unklar) | Der Umfang ist zu gross und vorher nicht wählbar                                       | [PL] 9 Fragen als Vorschlag, solange die Zuteilung ausgewogen bleibt; 12 bleiben wählbar | Auswahl 9 oder 12, Fortschritt «Frage 4 von 9», «Später», «Weiter bei Frage n»; [`erwachen.js`](../src/lib/erwachen.js), [`charaktere.js`](../src/lib/charaktere.js)   | Alle 262 144 Kombinationen gerechnet, Unit- und Browser-Tests                                             | Sind 9 Fragen in Ordnung? Fühlt sich der Typ passend an?          |
| TR2: Übungen visuell erklären                        | Die drei Clips fehlen absichtlich in jedem Build ([offene Frage 55](offene-fragen.md)) | [PL] Erst ein Muster: Hüftheben in drei Zeichnungen                                      | [`Hueftheben`](../src/lib/components/Hueftheben.svelte) bei der Einheit, im Timer, in der Bibliothek und beim Trainer                                                  | Sichtbar an allen vier Orten, bei 320 px, axe (paket22.spec.js)                                           | Trainer prüft die Haltung; 2–3 Personen erklären die Übung selbst |
| T5: Sicherungen und Designwerkzeuge                  | –                                                                                      | [PL] Sicherung vor und nach dem Umbau; 17 Projekte prüfen, nichts installieren           | Zwei geprüfte Git-Bündel ausserhalb des Repositorys; Auswahl unten                                                                                                     | Wiederherstellung geprüft                                                                                 | –                                                                 |
| T4: «Heute» ist übersichtlich                        | Bewährtes nicht umbauen                                                                | [PL] Reihenfolge und Inhalt von «Heute» bleiben                                          | Nur Bezeichnungen und ein Link am Seitenende                                                                                                                           | startansicht.spec.js unverändert                                                                          | –                                                                 |

Nicht geändert: Punkte, XP, OVR, Ränge, Belohnungen (T3 ausserhalb der Zielgruppe und T7 widersprechen sich),
Trainerbereich (die Aufgaben T1–T6 sind noch nicht ausgewertet) und die laufende Testversion.

## Startseite: Entscheide im Detail

- **Bild [PL]:** Variante D, mit der Bildgenerierung von ChatGPT erstellt. Die App nutzt nur den Bildausschnitt ohne
  eingebrannte Texte und Knöpfe. Er wurde zugeschnitten und verkleinert, nicht neu gezeichnet.
- **Licht [KI]:** Zwei weitere Ebenen enthalten nur die cyanfarbenen Stellen desselben Bildes. So kann das Licht
  aufleuchten, ohne Gesicht, Haare oder Pose zu verändern.
- **Ablauf [PL]:** Logo und Augenlicht, Lichtimpuls, Aura, Slogan, dazu sechs Lichtpunkte. Alles läuft einmal und endet
  nach höchstens 5 Sekunden. Bei «Bewegung reduzieren» oder ausgeschalteter Bewegung ist die Seite sofort ruhig.
- **Knöpfe [PL]:** «Eigene Demo starten» und «Beispielprofil wählen». Gibt es schon eine Demo, steht «Demo fortsetzen»
  zuerst. Eine neue Demo warnt weiterhin, dass die alte gelöscht wird.

### Startbild: vier Varianten und Auswahl

![Startseitenvarianten A bis D nebeneinander, D ist gewählt](screenshots/ardor-xi-22/08-varianten-a-bis-d.webp)

Alle vier Entwürfe entstanden am 22.12.2026 schrittweise im Dialog mit ChatGPT (integrierte OpenAI-Bildgenerierung).
Logo, Slogan, Knöpfe, Stadion und Alpen sind überall gleich. Unterschiedlich sind Figur und Zeichenstil.

**Vom Feedback zum Entscheid**

| Schritt           | Eingabe der Projektleitung (Wortlaut)                                                                                                                                             | Ergebnis                                                                             | Entscheid [PL]           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------ |
| Anlass [Feedback] | –                                                                                                                                                                                 | T7 wünscht auf der ersten Seite mehr Anime-Stil                                      | Startseite neu gestalten |
| Variante A        | «Kannst du mir schon mal zeigen wie du die neue Startseite im Anime Stil gestalten würdest»                                                                                       | Erster gestalterischer Ansatz: halb-realistische Figur, Blick zur Seite, ruhige Pose | Weiter ausprobieren      |
| Variante B        | «Mache es mit einem helleren Charakter noch»                                                                                                                                      | Alternative Charaktergestaltung, sonst wie A                                         | Mehr Anime-Stil verlangt |
| Variante C        | «Mehr Anime Stil Blue Lock»                                                                                                                                                       | Stärker ausgeprägter Anime-Stil: harte Schatten, leuchtende Augen, Lichtschweif      | Mehr Ausdruck verlangt   |
| **Variante D**    | «Dunkle Haare wäre gut im Anime Stil bischen verrückt aber so voller Elan also so motivierender Blick in dem man wirklich schon eine Aura spührt das den Spieler schon motiviert» | Finale Auswahl: direkter Blick, Grinsen, Antritt nach vorne, eisblaue Aura           | «Perfekt genau ihn»      |

Die Eingaben sind eine Auswahl aus dem Chat. Ihre Zuordnung zu A bis D ergibt sich aus Reihenfolge und Inhalt. Die KI
hat die Wünsche in ausführliche Bildanweisungen übersetzt. Richtung und Auswahl bestimmte die Projektleitung.

**Inspiration:** Fussball-Anime, insbesondere Blue Lock, und die bestehende Gestaltung von ARDOR XI mit Kristall, Flamme,
geometrischen Formen und Eisblau. Die festgehaltenen Eingaben verlangen einen Stil, keine bestimmte Figur aus der Serie.

**Persönliche Begründung [PL]** (von der Projektleitung am 22.12.2026 bestätigt):

> «Ich habe mich für Variante D entschieden, weil der direkte Blick, das selbstbewusste Grinsen und die dynamische
> Körperhaltung für mich den Ehrgeiz und die Motivation eines Fussballspielers besonders gut verkörpern. Während
> Variante C bereits einen überzeugenden Anime-Stil hatte, vermittelt Variante D für mich stärker das Gefühl, selbst
> aktiv werden und über die eigenen Grenzen hinauswachsen zu wollen. Genau diese emotionale Wirkung möchte ich mit
> ARDOR XI erreichen.»

**Beabsichtigt oder nachgewiesen?**

| Aussage                                                   | Status                                                           |
| --------------------------------------------------------- | ---------------------------------------------------------------- |
| Die Seite zeigt mehr Anime-Stil als vorher                | Sichtbar im Vergleich; ob es T7 so meinte, ist nicht nachgefragt |
| Das Bild soll Ehrgeiz wecken und zum Mitmachen motivieren | **Beabsichtigte** Wirkung der Projektleitung                     |
| Das Bild motiviert Spieler tatsächlich                    | **Nicht nachgewiesen.** Kein Nutzertest mit Variante D           |

Zum Prüfen eignen sich die offenen Fragen «Wie wirkt die erste Seite auf dich?» und «Worauf hättest du jetzt Lust?».
Sie nennen die gewünschte Wirkung nicht.

**Fiktive Figuren [PL]:** Die Projektleitung bestätigt: Alle vier Figuren A bis D sind fiktiv und KI-generiert. Eine
Darstellung realer Personen ist nicht beabsichtigt. In der App ist nur D. Personalisierte Figuren sind davon getrennt;
sie bleiben lokal und sind weder im Repository noch im Build.

### Abweichungen von der Vorlage und Grund

| Abweichung                                                | Grund                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------- |
| Zeile mit «So funktioniert’s» und «Trainer-Bereich» unten | Trainerzugang muss ohne Scrollen erreichbar bleiben (Befund R1-1)         |
| Bildausschnitt etwas kürzer                               | Platz für diese Zeile; Kopf, Schultern und Trikotzeichen bleiben sichtbar |
| Schrift ähnlich, nicht identisch                          | Keine zusätzliche Schriftdatei; die Texte sind echter Text und skalierbar |
| Logo als SVG nachgezeichnet                               | Scharf auf jedem Display, getrennt animierbar                             |
| Auf niedrigen Displays kleineres Bild mit weichen Seiten  | Vorgabe «Bildhöhe reduzieren», das Gesicht bleibt vollständig             |

## Kurzfassung mit neun Fragen

Durchgerechnet wurden alle Auswahlen aus den zwölf bestehenden Fragen. Mit 4 bis 8, 10 oder 11 Fragen bekommt **keine**
Auswahl gleich viele Chancen für alle zehn Typen. Mit neun Fragen gelingt es genau einer: ohne die Fragen 5, 6 und 9.

| Kennzahl [Test]                       | 9 Fragen       | 12 Fragen      |
| ------------------------------------- | -------------- | -------------- |
| Chancen je Typ                        | 3              | 4              |
| Anteil je Typ über alle Kombinationen | 9.0 bis 11.4 % | 9.8 bis 10.5 % |
| Person wählt den Haupttyp selbst      | 17.7 %         | 15.6 %         |
| Person wählt den Nebentyp selbst      | 20.3 %         | 22.1 %         |

Die 9 Fragen sind also etwas weniger gleichmässig als die 12. Gerechnet ist mit gleich häufigen Antworten; echte
Antworten verteilen sich anders. Nachrechnen: `node scripts/charakter-verteilung.js kurz`. Punkte, Gewichte und
Gleichstandsregeln sind unverändert. Laufende Tests ohne Angabe bleiben bei zwölf Fragen. Beim Wechsel bleiben die
ersten vier Antworten, weil nur diese in beiden Fassungen an derselben Stelle stehen.

## Einheitlicher Feinschliff

Alle Reiter teilen sich nun dieselben kurzen Bewegungen: Karten setzen sich beim Öffnen um 8 Pixel, Fortschrittsbalken
füllen sich einmal, antippbare Karten und Navigation geben Rückmeldung. Animiert wird nur die Position, nie die
Deckkraft von Text. Die bestehende Freischaltung neuer Trikots blieb, wie sie war. Kein Glaseffekt unter Lesetext.

## Geprüfte Projekte aus dem Vorschlag von T5

Von 17 genannten GitHub-Projekten wurden README, Lizenz und Abhängigkeiten gelesen. **Nichts wurde installiert,
ausgeführt oder kopiert.** Die App braucht zur Laufzeit weiterhin nur `mongodb`.

| Projekt                                             | Lizenz               | Was übernommen wurde (nur als Idee)                             |
| --------------------------------------------------- | -------------------- | --------------------------------------------------------------- |
| [impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0           | Fragen zu Klarheit, Hierarchie und Überladung: eine Hauptaktion |
| [shadcn/ui](https://github.com/shadcn-ui/ui)        | MIT                  | Gleiche Zustände für gleiche Bausteine in allen Reitern         |
| [GSAP](https://github.com/greensock/GSAP)           | eigene Gratis-Lizenz | Kurze, gestaffelte Abläufe, umgesetzt mit CSS                   |

Nicht verwendet: canvas-ui, liquid-glass, three.js, hairline, css-doodle, glsl-studies, spectral.js, anatomy,
dimensional-drawing, looseleaf, ascii, pixelcore und maptoposter. Gründe: andere Technik (React, Python), zu schwer für
Handys, eingeschränkte Lizenz, unpassender Stil oder kein Bezug zu einer Rückmeldung. `gkurt/tegak` war nicht erreichbar
und ist ungeprüft.

## Kurze Nachprüfung (2–3 Personen)

1. «Starte die App so, wie du sie ausprobieren würdest.» Beobachten: erster Tipp, Zögern.
2. «Beginne deinen Spielertyp, hör nach drei Fragen auf und mach danach weiter.» Danach: «Wie war die Anzahl Fragen?»
3. «Erkläre mir anhand der Bilder, wie Hüftheben geht.» Beobachten: Füsse, Hüfte, Halten.

Als eigene Nachprüfung nicht durchgeführt. Spätere Tests mit Menschen: [Nachtest](usability/nachtest.md) und [Abschlusstest](usability/abschlusstest-30.md#ergebnisse).
