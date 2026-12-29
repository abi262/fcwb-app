# Rechte- und Quellenverzeichnis (Stand 29.12.2026)

> Zusammengestellt von Claude Code aus dem Repository und meinen Angaben. Keine Rechtsberatung. ✅ geklärt · 🔲 meine Bestätigung fehlt.

## Bilder in der App

| Inhalt                                                            | Dateien                        | Herkunft                                                                  | Stand                                                            |
| ----------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Fiktive Figuren, Köpfe, Flügel                                    | `static/ardor24/` (90 Dateien) | ChatGPT, danach mit [Skript](../scripts/figuren-bauen.js) zusammengesetzt | Werkzeug ✅ · Rechte 🔲                                          |
| Trikots und kleinere Kopien                                       | `static/ardor23/kits/`         | ChatGPT, Kopien mit [Skript](../scripts/kits-verkleinern.js)              | Werkzeug ✅ · Rechte 🔲                                          |
| Trainerfigur, Saisonkarte, Emblem und weitere                     | `static/ardor23/`              | ChatGPT                                                                   | Werkzeug ✅ · Rechte 🔲                                          |
| Startbild                                                         | `static/ardor22/`              | ChatGPT, Variante D von mir gewählt ([Entscheid](designentscheide-22.md)) | Werkzeug ✅ · Rechte 🔲                                          |
| Mannschaftsbild                                                   | `static/ardor29/team.webp`     | aus den fiktiven Figuren                                                  | Werkzeug ✅ · Rechte 🔲                                          |
| Vereinswappen FCWB                                                | `static/ardor29/wappen.webp`   | FC Weinfelden-Bürglen                                                     | Öffentliche Verwendung vom Präsidenten erlaubt (meine Angabe) ✅ |
| Landschaft, Flamme, Abzeichen, Rahmen, Übungszeichnungen, Favicon | SVG in `static/` und im Code   | mit Claude für dieses Projekt gezeichnet                                  | ✅ keine fremde Vorlage bekannt                                  |

**Nicht veröffentlicht:** private Charaktere, persönliche Porträts, Originalfotos und Übungsclips. Sie liegen nur lokal in ignorierten Ordnern. [Build-Schutz](../scripts/build-schutz.js) und
`npm run pruefe:repo` verhindern, dass sie in den Build oder ins Repository kommen.

**Zu den KI-Bildern:** Laut den [Nutzungsbedingungen von OpenAI für Europa](https://openai.com/policies/eu-terms-of-use/) gehört die Ausgabe im Verhältnis zu OpenAI den Nutzenden, soweit das Gesetz es
zulässt (Suchauszug vom 29.12.2026). Das sagt nichts über Rechte Dritter, etwa bei einer erkennbaren Anlehnung an eine bestehende Figur. Inspiration war der Stil von
Fussball-Anime, insbesondere Blue Lock. Es wurden keine Figuren, Namen oder Logos daraus übernommen, soweit dokumentiert.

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

## Was ich noch bestätigen muss

| Nr. | Bestätigung                                                                                                                   | Vorschlag für den Wortlaut                                                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Alle KI-Bilder habe ich selbst mit meinem Konto erzeugt oder erzeugen lassen und darf sie veröffentlichen                     | «Ich habe die Bilder mit meinem ChatGPT-Konto erstellt und die Nutzungsbedingungen gelesen.»                                   |
| 2   | Keine Vorlage enthielt fremde geschützte Bilder oder erkennbare reale Personen                                                | «Als Vorlage dienten nur eigene Beschreibungen und eigene Bilder.» Falls das nicht stimmt, bitte die betroffenen Bilder nennen |
| 3   | Die Erlaubnis des Präsidenten umfasst auch ältere Bilder im Repository und die veränderte Darstellung auf den Trikots E und D | kurze Rückfrage beim Präsidenten ([Frage 56](offene-fragen.md))                                                                |
| 4   | Echte Vornamen sind auch in Figma und in der Live-Datenbank ersetzt                                                           | [Frage 78](offene-fragen.md)                                                                                                   |
