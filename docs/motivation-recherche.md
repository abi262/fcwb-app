# Recherche: Motivation und Gamification (Grundlage für die Erweiterung 4.1.1)

> Stand 06.12.2026. Recherchiert mit Unterstützung von Claude Code (Websuche); die Quellen sind unten verlinkt.
> Ich habe die wichtigsten Aussagen anhand der Abstracts und Zusammenfassungen geprüft, nicht jede Studie im
> Volltext gelesen. Ziel: Entscheiden, **ob** und **wie** ein Belohnungssystem in die App passt, ohne die
> Haltung aus Übung 9/10 aufzugeben (kein Druck, keine Rangliste, «Ausgelassen» wird nie gelobt).

## 1. Ausgangslage

- Nach Übung 9 habe ich Punkte und Team-Fortschritt in Prozent bewusst weggelassen (README 3.3): Ein Häkchen
  sollte nicht als Leistung oder als Beitrag zum Aufstieg gelesen werden.
- Mein Mitspieler Subi meinte, ein Punktesystem könnte für die Motivation gut sein, damit wir dranbleiben.
  Maximo gab mir am 04.12.2026 die Rückmeldung, dass ein Kommentar des Spielers zur Übung gut wäre. Das sind
  zwei einzelne Rückmeldungen, keine systematische Befragung.
- Statos und LifeUp sind mir auf Instagram in den Vorschlägen aufgefallen; ich habe sie danach als Benchmark
  angeschaut (Abschnitt 2.7).
- Die eigene Aktivität statt der geplanten Übung kommt aus eigener Erfahrung: Ich mache selbst oft etwas allein,
  um mich fit zu halten (z. B. Wandern).
- Frage: Lässt sich ein Belohnungssystem so gestalten, dass es motiviert, aber nicht unter Druck setzt?

## 2. Erkenntnisse

### 2.1 Selbstbestimmungstheorie (Self-Determination Theory, SDT)

Nach Deci und Ryan bleibt Motivation stabil, wenn drei Grundbedürfnisse erfüllt sind: **Kompetenz** (ich werde
besser), **Autonomie** (ich entscheide selbst) und **soziale Eingebundenheit**. Studien zu Sport- und
Fitness-Apps zeigen:

- Leistungs- und Fortschrittselemente (Level, Fortschritt, Abzeichen) stärken vor allem Kompetenz und Autonomie
  ([Bitrian, Buil & Catalán 2021](https://www.doi.org/10.1108/EJMBE-09-2019-0163); Fitbit-Studie mit 276
  Nutzenden in _Cogent Business & Management_ 2022).
- Kontroll- und Darstellungselemente (selbst wählen, was man macht) hängen mit Autonomie zusammen, Belohnungs-
  elemente mit Kompetenz ([PubMed 34651180](https://pubmed.ncbi.nlm.nih.gov/34651180/)).
- Soziale Elemente wirken im Fitness-Bereich am wenigsten zuverlässig.

**Folgerung:** Fortschritt sichtbar machen (Level, Balken, Abzeichen) und Wahlfreiheit geben (eigene Aktivität
zählt). Kein sozialer Vergleich nötig.

### 2.2 Wirkung von Gamification auf Bewegung

Eine Meta-Analyse von 16 randomisierten Studien mit 2407 Teilnehmenden fand einen kleinen bis mittleren Effekt
von Gamification auf körperliche Aktivität (g = 0.42), der über die Interventionszeit hinaus anhielt
([Mazeas et al. 2022, JMIR](https://www.jmir.org/2022/1/e26779/)).

**Folgerung:** Gamification kann helfen, ist aber eine Ergänzung. Der Plan des Trainers bleibt die Hauptsache.

### 2.3 Overjustification-Effekt

Eine Meta-Analyse von 128 Experimenten zeigt: Belohnungen, die man **fürs blosse Mitmachen oder Erledigen**
bekommt, senken die freiwillige (intrinsische) Motivation, wenn die Belohnung erwartet wird
([Deci, Koestner & Ryan 1999](https://pubmed.ncbi.nlm.nih.gov/10589297/); der Begriff geht auf Lepper, Greene &
Nisbett 1973 zurück). Cameron und Pierce (1994) kamen zu einem milderen Ergebnis; die Frage ist umstritten.

**Folgerung:** Keine Punkte fürs Öffnen der App oder fürs Abhaken an sich. XP bilden die **echte
Trainingszeit** ab (1 Minute = 1 XP), also eine Information über das, was man gemacht hat.

### 2.4 Informatives statt kontrollierendes Feedback (Cognitive Evaluation Theory)

Rückmeldungen, die Kompetenz bestätigen («informativ»), stärken die Motivation. Rückmeldungen, die Druck machen
(«du solltest», «du musst»), schwächen sie; negatives Feedback senkt Motivation und erlebte Kompetenz
([Deci, Koestner & Ryan 2001](https://selfdeterminationtheory.org/SDT/documents/2001_DeciKoestnerRyan.pdf);
[Cognitive Evaluation Theory](https://en.wikipedia.org/wiki/Cognitive_evaluation_theory)).

**Folgerung:** Meldungen beschreiben, was passiert ist («+15 XP», «Level 3 erreicht»). Keine Befehle, keine
Tadel, keine Meldung beim Auslassen ausser einer neutralen Info.

### 2.5 Streaks und Dark Patterns

- Streaks wirken stark über **Verlustangst**: Etwas zu verlieren fühlt sich etwa doppelt so schlimm an wie ein
  gleich grosser Gewinn (Kahneman & Tversky). Fachartikel beschreiben Druck, eine Serie nicht abreissen zu lassen
  ([UX Collective](https://uxdesign.cc/beyond-streaks-and-nudges-ethical-gamification-ai-design-1c4f6e8ef2cc);
  [Mobbin: Analyse von 859 Streak-Designs](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs)).
- Duolingo hat deshalb Schutzmechanismen eingebaut: «Streak Freeze» und das «Weekend Amulet»; im A/B-Test kamen
  Lernende damit häufiger zurück und verloren seltener ihre Serie
  ([Duolingo Blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)). Gleichzeitig wird Duolingo als
  Beispiel für zwanghafte Nutzung von Gamification untersucht ([arXiv 2203.16175](https://arxiv.org/pdf/2203.16175.pdf)).
- Manipulative Muster (künstliche Dringlichkeit, Verlust-Warnungen) gelten als Dark Patterns; selbst wer sie
  erkennt, lässt sich davon beeinflussen
  ([Wang & Xu 2026, Bournemouth](https://eprints.bournemouth.ac.uk/42451/1/PACMHCIv10i7-4290.pdf);
  [WIK Working Paper 13](https://www.wik.org/fileadmin/user_upload/Unternehmen/Veroeffentlichungen/Working_Papers/2025/WIK-Working_paper_No13.pdf)).

**Folgerung:** Serie pro **Woche** statt pro Tag (passt zu 3 Einheiten pro Woche), eine **Pause-Woche** bei
Verletzung oder Krankheit, keine Warnung «deine Serie ist in Gefahr». Reisst die Serie, steht nur neutral
«neue Serie startet …».

### 2.6 Ranglisten

Ranglisten motivieren oft die Besten und demotivieren die tiefer Platzierten
([Studie zu Crowdsourcing-Wettbewerben, LSE](https://researchonline.lse.ac.uk/id/eprint/115983); Domínguez et al.
2013); die Befunde sind gemischt und hängen von Persönlichkeit und Darstellung ab.

**Folgerung:** Keine Rangliste und kein Vergleich zwischen Spielern. Das passt auch zum Fairness-Motiv aus den
Befragungen («jeder soll die Chance haben, Stammspieler zu werden», README 3.1).

_Nachtrag 26.12.2026: Nach dem Kano im Folgetest geändert. Diese Bedenken bestimmen die Regeln der freiwilligen Rangliste
([Designentscheide 25](designentscheide-25.md))._

### 2.7 Apps mit Levels (Benchmark)

| App                                                                            | Was sie macht                                                                                      | Übernommen                           | Bewusst nicht                                   |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------------------------------------------- |
| [Statos](https://apps.apple.com/us/app/statos-level-up-your-life/id6748099418) | RPG-Ziel-Tracker: XP für erreichte Ziele, Level pro Lebensbereich (u. a. «Physical»)               | XP und Level für echtes Tun          | Viele Bereiche und Statistiken: zu umfangreich  |
| [LifeUp](https://alternativeto.net/software/lifeup/about)                      | Gamifizierte To-do-Liste: frei wählbare XP, Abzeichen, eigene Belohnungen, auch Strafen, Lootboxen | Abzeichen, eigene Aktivitäten zählen | Strafen und Lootboxen (Glücksspiel-Mechanik)    |
| [Duolingo](https://blog.duolingo.com/how-duolingo-streak-builds-habit)         | Tages-Streak mit Streak Freeze, Ligen mit Rangliste, Feier-Animationen                             | Feier beim Meilenstein, Pause-Schutz | Tages-Streak, Ligen/Rangliste, Verlust-Hinweise |

## 3. Designregeln für die App

1. **XP = Trainingszeit:** 1 Minute = 1 XP, höchstens 90 XP pro Aktivität (ein Turnier von 4 Stunden soll den
   Plan des Trainers nicht entwerten).
2. **Nie Abzüge:** Auslassen gibt 0 XP, aber nimmt nichts weg.
3. **Fortschritt statt Vergleich:** Level, Fortschrittsbalken und Abzeichen zeigen nur den eigenen Weg.
4. **Level-Namen ohne Bezug zur Aufstellung:** «Anpfiff» bis «Rückrunden-ready», nicht «Stammspieler».
5. **Wochen-Serie mit Pause-Woche;** die laufende Woche bricht nie etwas; keine Verlust-Warnung.
6. **Informative, kurze Feier** beim Levelaufstieg, Animation nur ohne «Bewegung reduzieren».
7. **Autonomie:** Eine eigene Aktivität (Gym, Match, Turnier …) darf eine Einheit ersetzen und zählt im
   Wochenstand.
8. **Ehrlichkeit:** Meldungen erscheinen nur, wenn sie zum aktuellen Stand passen (Regel aus Übung 10).

## 4. Grenzen dieser Recherche

- Die meisten Studien stammen aus Fitness-Apps allgemein, nicht aus dem Amateurfussball.
- Zur Wirkung von Streaks als Dark Pattern gibt es vor allem Fachartikel und qualitative Studien, wenige
  Experimente.
- Ob die Regeln bei der 2. Mannschaft funktionieren, prüfe ich in der Usability-Evaluation (Szenarien S8–S10 in
  [usability-test.md](usability-test.md)).
