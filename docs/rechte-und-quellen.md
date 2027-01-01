# Rechte- und Quellenverzeichnis (Stand 29.12.2026)

> Zusammengestellt von Claude Code aus dem Repository und meinen Angaben. Keine Rechtsberatung. ✅ geklärt · 🔲 meine Bestätigung fehlt.

## Bilder in der App

| Inhalt                                                            | Dateien                        | Herkunft                                                                  | Stand                                            |
| ----------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------ |
| Fiktive Figuren, Köpfe, Flügel                                    | `static/ardor24/` (90 Dateien) | ChatGPT, danach mit [Skript](../scripts/figuren-bauen.js) zusammengesetzt | ✅ eigenes Konto, eigene Vorlagen (meine Angabe) |
| Trikots und kleinere Kopien                                       | `static/ardor23/kits/`         | ChatGPT, Kopien mit [Skript](../scripts/kits-verkleinern.js)              | ✅ eigenes Konto, eigene Vorlagen (meine Angabe) |
| Trainerfigur, Saisonkarte, Emblem und weitere                     | `static/ardor23/`              | ChatGPT                                                                   | ✅ eigenes Konto, eigene Vorlagen (meine Angabe) |
| Startbild                                                         | `static/ardor22/`              | ChatGPT, Variante D von mir gewählt ([Entscheid](designentscheide-22.md)) | ✅ eigenes Konto, eigene Vorlagen (meine Angabe) |
| Mannschaftsbild                                                   | `static/ardor29/team.webp`     | aus den fiktiven Figuren                                                  | ✅ eigenes Konto, eigene Vorlagen (meine Angabe) |
| Vereinswappen FCWB                                                | `static/ardor29/wappen.webp`   | FC Weinfelden-Bürglen                                                     | ✅ vom Präsidenten erlaubt (meine Angabe)        |
| Landschaft, Flamme, Abzeichen, Rahmen, Übungszeichnungen, Favicon | SVG in `static/` und im Code   | mit Claude für dieses Projekt gezeichnet                                  | ✅ keine fremde Vorlage bekannt                  |

**Nicht veröffentlicht:** private Charaktere, persönliche Porträts, Originalfotos und Übungsclips. Sie liegen nur lokal in ignorierten Ordnern. [Build-Schutz](../scripts/build-schutz.js) und
`npm run pruefe:repo` verhindern, dass sie in den Build oder ins Repository kommen.

**Meine Bestätigungen vom 29.12.2026:**

- Sämtliche KI-Bilder habe ich über mein eigenes ChatGPT-Konto erstellt.
- Als Vorlagen dienten ausschliesslich eigene Beschreibungen und eigenes Bildmaterial.
- Die Zustimmung des FCWB-Präsidenten umfasst auch die angepassten Vereinswappen auf den Trikots und die Veröffentlichung im GitHub-Repository. Der Chat mit ihm bleibt privat und wurde nicht
  von der KI geprüft.
- Persönliche Charaktere bleiben ausschliesslich lokal.

**Entstehung der Charaktere (meine Angabe, 30.12.2026):** Die Konzepte stammen aus meinen eigenen gestalterischen Vorstellungen. Ich beschrieb Erscheinungsbild, Ausstrahlung, Farben, Trikots und
gewünschte Wirkung, ChatGPT erzeugte die Bilder. Über mehrere Durchgänge beurteilte ich die Ergebnisse, verlangte Anpassungen und wählte die endgültigen Varianten.

**Quelle zu den KI-Bildern:** OpenAI, [Nutzungsbedingungen für Europa](https://openai.com/de-DE/policies/eu-terms-of-use/), gültig auch für die Schweiz, Stand 16. Januar 2026, gelesen am 29.12.2026 von Claude Code. Für dieses Projekt wichtig:

| Abschnitt                | Inhalt in eigenen Worten                                                                                  | Folge für das Projekt                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Rechte an den Inhalten   | Im Verhältnis zu OpenAI stehen mir die Rechte an den Ergebnissen zu, soweit das geltende Recht es zulässt | Veröffentlichung der Bilder möglich                                                               |
| Ihre Inhalte             | Ich bin für die Inhalte verantwortlich und brauche die nötigen Rechte an den Eingaben                     | eigene Vorlagen bestätigt, Wappen mit Erlaubnis                                                   |
| Ähnlichkeit der Inhalte  | Andere können ähnliche Ergebnisse erhalten                                                                | keine Exklusivität beansprucht                                                                    |
| Was Sie nicht tun dürfen | KI-Ergebnisse dürfen nicht als von Menschen gemacht ausgegeben werden                                     | als KI-Bilder deklariert ([README 6](../README.md#6-ki-deklaration), [KI-Logbuch](ki-einsatz.md)) |

**Grenze:** Die Bedingungen regeln nur das Verhältnis zu OpenAI, nicht die Rechte Dritter. Stilistische Anregung war Fussball-Anime, insbesondere Blue Lock, dieser Stil wurde in einer Eingabe auch
genannt ([Designentscheide 22](designentscheide-22.md)). Figuren, Namen oder Logos daraus wurden nach den vorhandenen Unterlagen nicht übernommen.

## Texte, Daten und Methoden

| Inhalt                       | Quelle                                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Übungen und Trainingspläne   | eigene Worte, Studien und FIFA 11+ je Übung angegeben ([Recherche](trainingsplaene-recherche.md), `data/uebungen.json`) |
| Spielplan und Tabelle        | OFV-Matchcenter, auf der Seite verlinkt                                                                                 |
| Motivation und Belohnung     | [Recherche](motivation-recherche.md)                                                                                    |
| SUS, Bangor, Kano, Benchmark | [README 7](../README.md#7-anhang-optional)                                                                              |
| Codestruktur                 | Kurslösung Übung 6 und Netlify-Tutorial, README 7                                                                       |

## Software

| Paket                                                                                | Lizenz     |
| ------------------------------------------------------------------------------------ | ---------- |
| Svelte, SvelteKit, Vite, Adapter, svelte-check, Vitest, ESLint, Prettier und Plugins | MIT        |
| MongoDB-Treiber, Playwright, TypeScript                                              | Apache 2.0 |
| axe-core für Playwright (nur Tests)                                                  | MPL 2.0    |

## Datenschutz: echte Namen

Stand 29.12.2026, geprüft von Claude Code auf die bekannten Vornamen. Texte, PDF und 404 Bilder mit Suche und Texterkennung, Skizzen und Protokolle von Auge. Generierte Figuren- und Trikotbilder
wurden nicht einzeln gelesen. Eine Zuordnung von Pseudonymen zu Personen wird nirgends veröffentlicht.

| Ort                                         | Ergebnis                                                                                                                                                                                       | Stand |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| Texte, Code, Beispieldaten, PDF             | nur mein eigener Name als Verfasser und Testleiter                                                                                                                                             | ✅    |
| Figma-Mockup                                | neun Vorkommen von mir ersetzt, danach in allen sechs Bildschirmen und in den Ebenennamen nachgeprüft: nur Pseudonyme                                                                          | ✅    |
| Mockup-Bilder in `docs/screenshots/mockup/` | mit der Figma-Datei verglichen: gleicher Inhalt, gleiche Pseudonyme. Die Bilder sind ältere Aufnahmen mit überdeckten Stellen, Figma zeigt normalen Text                                       | ✅    |
| Übrige Screenshots und Lighthouse-Berichte  | nur mein eigener Vorname in älteren Bildern                                                                                                                                                    | ✅    |
| Handskizzen (README 3.2)                    | Vornamen auf drei Fotos am 29.12.2026 deckend überdeckt, auch wo sie durch das Papier schimmerten. Sonst unverändert, Originale nur lokal                                                      | ✅    |
| GitHub ausserhalb der aktuellen Dateien     | frühere Stände und der Bearbeitungsverlauf von Issue #43 enthalten noch Vornamen. Der Text des Issues ist seit dem 01.01.2027 ohne Namen. Der Verlauf bleibt nach meinem Entscheid unverändert | ⚠️    |
| Live-Datenbank `fcwbDB`                     | Meines Wissens keine echten Spielernamen mehr (meine Angabe, 30.12.2026). **Technisch nicht bestätigt.** [Prüfung vorbereitet](abgabe-checkliste.md#namen-in-der-alten-live-datenbank-prüfen)  | 🔲    |

## Was noch offen ist

| Nr. | Aufgabe                                                                          | Wer           |
| --- | -------------------------------------------------------------------------------- | ------------- |
| 1   | Issue: ✅ ersetzt (01.01.2027). Alte Live-Datenbank prüfen, falls nötig ersetzen | ich gebe frei |
