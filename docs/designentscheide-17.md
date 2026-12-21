# ARDOR XI · Paket 17 · Visuelle Überarbeitung

21.12.2026 · Basis `b7013be` · lokaler Arbeitsstand · [Tests](testbericht-ardor-xi-17.md)

## Ausgangslage und Ziel

**[PL] Eigenbeobachtung der Projektleitung.** Beim Durchklicken von Vorschau 52 fehlten das entworfene Logo und die Anime-Bilder. Die einfachen Figuren wirkten anders als in den Entwürfen. Das ist Feedback zum eigenen Projekt. Es wurde dafür keine Testperson gezählt.

**[TEST] Ursache.** Die bisherigen Entwürfe verwendeten lokale Dateien, darunter personalisierte Motive. Der Build schliesst diesen Ordner bewusst aus. Paket 16 zeigte deshalb Ersatzgrafiken.

**[KI] Gestaltungsentscheidung im lokalen Entwurf.** Ein neu gezeichnetes Signet verbindet Flamme und Kristall. Ein einziges Bild enthält acht fiktive, frei wählbare Porträts. Das spart separate Bildabrufe. Die zehn Persönlichkeitstypen bestimmen weiterhin keine sichtbaren körperlichen Merkmale. Persönliche Fotos, die daraus abgeleiteten Figuren, Vereinswappen und frühere Trikotbilder wurden nicht ins Paket aufgenommen. Das Entwicklungsbild kann lokal vom öffentlichen Build abweichen.

## Vergleich mit den Entwürfen 10–15

Die Verweise zeigen 360 px breite Ausschnitte mit Beispieldaten. «Vorher» bezeichnet die in Paket 16 neu aufgenommenen Bilder.

| Bereich  | Ausgangspunkt                                                                    | Umsetzung und Grenze                                                                                                                                                                                                  |
| -------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Heute    | [Bisherige Startkarte](screenshots/ardor-xi-13-15/nachher/heute-360.jpg)         | [Heute](screenshots/ardor-xi-17/Heute.jpg) setzt das Porträt neben die Werte. Die nächste Einheit und die Alternative bleiben darunter.                                                                               |
| Training | Entwurf 11 mit illustrierter Welt                                                | [Saisonreise](screenshots/ardor-xi-17/Reise.jpg) mit eigenem Bergpanorama, Weg und Markierung der laufenden Woche. Die Liste erklärt den Freigabestatus. Die Markierung schaltet nichts frei.                         |
| Team     | [Bisherige Liste](screenshots/ardor-xi-13-15/nachher/team-kader-360.jpg)         | [Team](screenshots/ardor-xi-17/Team.jpg) zeigt ein dekoratives Porträt und fünf sichtbare Reiter. Das Bild bezeichnet keinen Captain. Im [Kader](screenshots/ardor-xi-17/Kader.jpg) gelten die bestehenden Freigaben. |
| Profil   | [Bisherige Karte](screenshots/ardor-xi-13-15/nachher/profil-karte-360.jpg)       | [Karte](screenshots/ardor-xi-17/Profil.jpg) mit Porträt. [Ganzkörper](screenshots/ardor-xi-17/Ganz.jpg) und PNG-Export verwenden die dynamische Vektorfigur. Der Export ist keine exakte Kopie der Bildschirmkarte.   |
| Erwachen | [Bisheriger Einstieg](screenshots/ardor-xi-13-15/nachher/erwachen-start-360.jpg) | [Titelbild](screenshots/ardor-xi-17/Erwachen.jpg) und schmale Manga-Ausschnitte verwenden das gewählte Aussehen. Die Geschichte bleibt überspringbar.                                                                 |
| Kabine   | [Bisherige Kabine](screenshots/ardor-xi-13-15/nachher/kabine-360.jpg)            | [Kabine](screenshots/ardor-xi-17/Kabine.jpg) kombiniert das Porträt mit einer neu gezeichneten Figur, Stoffschatten, Stutzen, Schuhen und Rangdetails. Das SSS-Trikot erhält einen zusätzlichen Lichtkranz.           |

## Quellen und Grenzen

- Gestaltung nach den projektinternen Offline-Entwürfen 10–15. Persönliche Referenzen bleiben ausserhalb der öffentlichen Dokumentation.
- Bilderzeugung mit ChatGPT für acht fiktive erwachsene Fussballfiguren in zwei Reihen, in Blau mit Stadionlicht. Eine WebP-Datei mit 454 744 Bytes in `static/ardor17`. SVG-Signet und Landschaft mit Codex umgesetzt. Keine externe Bildschnittstelle zur Laufzeit. Keine Aussage über eine juristische Freigabe.
- **[HYP]** Die neue Karte könnte die Identifikation stärken. Sie könnte auch vom Training ablenken. Im Folgetest zuerst ohne Hinweis die nächste Einheit finden lassen. Danach fragen, was das Bild für die Person bedeutet und woran sie ihren Fortschritt erkennt. Zeit, Hilfe und Beobachtungen getrennt protokollieren.
- **[UX]** Für Paket 17 liegen noch keine Ergebnisse mit Menschen vor. Bewertungen früherer Versionen werden nicht übertragen.
