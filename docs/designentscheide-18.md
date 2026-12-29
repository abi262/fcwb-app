# ARDOR XI · Paket 18 · Ganzkörper-Illustration und Abschluss

> Stand 21.12.2026, lokal auf `feat/ardor-xi-16-quality` (Basis `37229f2`). Nicht gepusht, nicht deployt. Alle Bilder
> zeigen die lokale Test-Datenbank `fcwbDB_test` mit dem Beispielspieler «Testspieler», keine echten Personen.
> Kennzeichnung: **[PL]** Projektleitung (ich), **[KI]** Vorschlag oder Umsetzung durch KI, **[TEST]** automatisierte
> Prüfung. Usability-Ergebnisse mit Menschen liegen für diesen Stand **nicht** vor.

## 1. Ausgangslage

- **[PL]** Die Vektorfigur wirkte in Profil › Ganzkörper und in der Enthüllung des Erwachens schlicht. Gewünscht war
  eine hochwertige Charakterillustration im Anime-Stil, ohne die echte Ausrüstung zu verfälschen.
- **[KI]** Für Paket 18 lag ein Bildbogen mit acht fiktiven Ganzkörperfiguren vor
  ([`kader.webp`](../scripts/figuren-quellen/kader.webp), damals in `static/ardor17/`, 4 × 2 Kacheln, f1–f4 oben, f5–f8 unten), dazu eine
  Svelte-Vorlage. Es wurden in diesem Paket **keine weiteren Bilder erzeugt**.

## 2. Entscheide

| Nr. | Entscheid                                                                                       | Begründung                                                                                                                        |
| --- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Illustration nur in Profil › Ganzkörper und in der Enthüllung                                   | Vorgabe der Abnahme; der kleine Wochenkopf, Kabine, gesperrte Stufen und der PNG-Export behalten die dynamische Vektorfigur.      |
| D2  | Hinweis «Illustration · Basistrikot für alle Stufen» und eigener Kasten «Angelegte Ausstattung» | Alle acht Figuren tragen das blaue Basistrikot. Rangtrikot und Aura bleiben als Vektorfigur mit Text sichtbar und verlinkt.       |
| D3  | Torhüter sehen weiterhin die Vektorfigur                                                        | Das Basistrikot der Torhüter ist schwarz (E/D). Die blaue Illustration würde falsche Torwartfarben zeigen.                        |
| D4  | Bild fehlt oder lädt nicht → Vektorfigur                                                        | Keine leere Fläche und kein kaputtes Bild; Text und Navigation bleiben nutzbar.                                                   |
| D5  | Rahmen als eisblaue Karte mit dunklem Randverlauf                                               | Der Bildbogen hat einen hellen gemalten Hintergrund. Auf dem Nachtblau wirkte er als heller Kasten (siehe 3.2). Ohne neue Bilder. |
| D6  | Bild wird nur in diesen zwei Ansichten geladen                                                  | Spart Datenvolumen; per Test geprüft (keine Anfrage auf `/` und `/profil` ohne Ganzkörper).                                       |

## 3. Nachweise (beschriftete Screenshots)

### 3.1 Profil › Ganzkörper (360 px)

![Profil › Ganzkörper mit Illustration f6, Hinweis «Basistrikot» und darunter dem Kasten «Angelegte Ausstattung» mit Trikot, Aura und Link zur Kabine](screenshots/ardor-xi-18/02-profil-ganzkoerper.webp)

Oben die Illustration als Karte, darunter der Hinweis auf das Basistrikot. Der Kasten «Angelegte Ausstattung» zeigt die
Vektorfigur im tatsächlichen Trikot, Trikot- und Auranamen sowie den Link «Ausrüstung in der Kabine».

### 3.2 Vorher / nachher der Bilddarstellung

- **Vorher (erster Einbau nach Vorlage):** Der helle Hintergrund des Bildbogens stand als grauer Kasten auf dem
  dunklen Design. Das Bild wurde nicht gespeichert; der Befund ist hier beschrieben.
- **Nachher:** [Enthüllung mit gerahmter Illustration](screenshots/ardor-xi-18/03-enthuellung.webp).

### 3.3 Alle acht Figuren

| f1                                                    | f2                                                    | f3                                                    | f4                                                    |
| ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| ![Figur f1](screenshots/ardor-xi-18/05-figur-f1.webp) | ![Figur f2](screenshots/ardor-xi-18/05-figur-f2.webp) | ![Figur f3](screenshots/ardor-xi-18/05-figur-f3.webp) | ![Figur f4](screenshots/ardor-xi-18/05-figur-f4.webp) |
| **f5**                                                | **f6**                                                | **f7**                                                | **f8**                                                |
| ![Figur f5](screenshots/ardor-xi-18/05-figur-f5.webp) | ![Figur f6](screenshots/ardor-xi-18/05-figur-f6.webp) | ![Figur f7](screenshots/ardor-xi-18/05-figur-f7.webp) | ![Figur f8](screenshots/ardor-xi-18/05-figur-f8.webp) |

**[KI]** Sichtprüfung auf dem dunklen Hintergrund: Jede Kachel zeigt genau eine vollständige Figur. Ein kleiner
Farbschleier am linken Rand von f1 im Rohbild wird durch den Randverlauf überdeckt. Der Banner hinter f6 ist rein
dekorativ; die App behauptet keine Captain-Ernennung (per Test geprüft).

### 3.4 Ausfall, kleine Breite, Desktop, Startansicht

- [Bild fehlt → Vektorfigur im Basistrikot](screenshots/ardor-xi-18/04-ganzkoerper-bild-fehlt.webp)
- [Ganzkörper bei 320 px](screenshots/ardor-xi-18/06-ganzkoerper-320.webp) · [Desktop 1280 px](screenshots/ardor-xi-18/07-ganzkoerper-desktop.webp)
- Startansicht «Heute» ohne Scrollen: [360 × 640](screenshots/ardor-xi-18/01-heute-360x640.webp) ·
  [375 × 667](screenshots/ardor-xi-18/01-heute-375x667.webp). Beide Hauptaktionen («Einheit ansehen», «Andere
  Aktivität») sind sichtbar.

## 4. Umsetzung (Codestellen)

- `src/lib/components/AnimeGanz.svelte` (seit [Paket 24](designentscheide-24.md) ersetzt): Ausschnitt aus dem Bildbogen,
  Ersatz durch `CharakterFigur`, `nurVektor` für Torhüter, Rahmen.
- [`src/routes/profil/+page.svelte`](../src/routes/profil/+page.svelte): Ganzkörper mit Hinweis und Kasten
  «Angelegte Ausstattung».
- [`src/routes/erwachen/+page.svelte`](../src/routes/erwachen/+page.svelte) und
  [`+page.server.js`](../src/routes/erwachen/+page.server.js): Enthüllung, Feld `torwart`.
- Tests: [`tests/e2e/paket18.spec.js`](../tests/e2e/paket18.spec.js), Ergänzungen in
  [`tests/e2e/ardor-design.spec.js`](../tests/e2e/ardor-design.spec.js); Screenshots mit
  [`tests/e2e/screenshots-paket18.spec.js`](../tests/e2e/screenshots-paket18.spec.js) (nur mit `SCREENSHOTS=1`).

## 5. Quellen und Rechte

- `kader.webp`: KI-generierte, fiktive Figuren aus einem Bildauftrag auf Basis des fiktiven Porträtatlas aus Paket 17.
  Keine echten Personen, keine Fotos, keine Gesichtserkennung. Werkzeug und Nutzungsbedingungen:
  ChatGPT (von mir bestätigt, 29.12.2026). Modellversion und Datum des Bildauftrags sind nicht festgehalten.
- Der hochauflösende PNG-Entwurf bleibt ausserhalb des Repositorys.

## 6. Offen

- Wirkung der Illustration auf Spieler: nicht geprüft. Vorschlag für den Folgetest in
  [testbericht-ardor-xi-18.md](testbericht-ardor-xi-18.md).
- Eine eigene schwarze Torwart-Illustration gibt es nicht; keine neue Bilderzeugung in diesem Paket.
