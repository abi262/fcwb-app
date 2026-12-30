# Sicherheitshinweise zum Datenbanktreiber `mongodb` (Stand 29.12.2026)

> Bewertung durch Claude Code anhand der offiziellen Hinweise. **Es wurde nichts aktualisiert.** Installiert ist `mongodb` **6.22.0**, erlaubt ist `^6.11.0`.

## Kurzfassung

| Hinweis                                                                                                | Einstufung        | Betroffen           | Behoben ab | Trifft es diese App?                                                                                                   |
| ------------------------------------------------------------------------------------------------------ | ----------------- | ------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| [GHSA-qmhq-mh7j-xr7c](https://github.com/advisories/GHSA-qmhq-mh7j-xr7c), CVE-2026-126837 (08.12.2026) | kritisch          | 3.3.3 bis vor 7.8.0 | 7.8.0      | **Möglich, wenn die Verbindung mit `mongodb+srv://` beginnt.** Mit `mongodb://` nicht                                  |
| [GHSA-c5cf-gf4q-92vj](https://github.com/advisories/GHSA-c5cf-gf4q-92vj), CVE-2026-126835 (10.12.2026) | mittel (CVSS 6.5) | 6.7.0 bis vor 7.9.0 | 7.9.0      | Nein. Es braucht eine Anmeldung per OIDC, die App benutzt keine ([`db.js`](../src/lib/db.js) übergibt nur die Adresse) |

**Nachtrag 30.12.2026:** `npm audit` meldet zusätzlich `minimatch` 11.0.0 bis 11.0.24 (mittel, [GHSA-p9q2-3w37-w9wr](https://github.com/advisories/GHSA-p9q2-3w37-w9wr)). Das Paket gehört nur zu den Entwicklungswerkzeugen:
`npm audit --omit=dev` nennt es nicht, die veröffentlichte App ist nicht betroffen. `npm audit fix` würde es ohne Versionssprung beheben. Nicht ausgeführt, weil es die Abhängigkeiten ändert.

## Korrektur einer früheren Aussage

Der Prüfbericht zu Paket 23 und Frage 71 nannten die erste Lücke «nicht ausnutzbar», weil die Verbindung «ohne SRV» sei. **Das war nicht belegt.** Die Vorlage
[`.env.example`](../.env.example) zeigt eine Adresse mit `mongodb+srv://`, und so gibt MongoDB Atlas sie üblicherweise aus. Die echte Adresse liest der Agent nicht, darum ist
offen, welche Form in Netlify steht.

## Wie gross ist das Risiko?

- **Angriffsweg:** Jemand müsste die DNS-Antworten fälschen, die der Server von Netlify beim Verbinden erhält. Über die App, ein Formular oder eine Adresse im Browser geht das laut Hinweis nicht.
- **Folge im schlimmsten Fall:** Die Verbindung zur Datenbank läuft über einen fremden Server. TLS schützt laut Hinweis nicht davor.
- **Was zu holen wäre:** Beispieldaten und die Verbindung zur Datenbank. Echte Spielerdaten sind nicht vorgesehen.
- **Einschätzung für den Prototyp:** geringe Wahrscheinlichkeit, begrenzter Schaden. Für einen Einsatz im Verein mit echten Daten **nicht** akzeptabel.

## Sichere Möglichkeiten

| Weg                            | Was                                                                                                                                                                                                                 | Aufwand und Risiko                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **A Adresse umstellen**        | In Netlify die Adresse mit `mongodb://` und der Liste der Server benutzen. Der Hinweis nennt das als Ersatzlösung. In Atlas: «Connect» → «Drivers» → eine ältere Treiberversion wählen, dann zeigt Atlas diese Form | klein, keine Codeänderung, neuer Build nötig. Nur die Projektleitung, weil es Zugangsdaten sind. Vorher Rückweg notieren |
| **B Treiber auf 7.x ab 7.9.0** | behebt beide Lücken                                                                                                                                                                                                 | grosser Versionssprung. Braucht Freigabe, eigenen Branch und alle Tests                                                  |
| **C Treiber auf 8.0.0**        | Vorschlag von `npm audit`                                                                                                                                                                                           | wie B, zusätzlich erst seit wenigen Tagen veröffentlicht                                                                 |
| **D So lassen**                | Restrisiko dokumentieren                                                                                                                                                                                            | kein Aufwand, vertretbar für Beispieldaten bis zur Bewertung                                                             |

**Empfehlung:** Zuerst nachsehen, womit `DB_URI` in Netlify beginnt. Bei `mongodb://` ist nichts zu tun. Bei `mongodb+srv://` Weg A zusammen mit der ohnehin nötigen
Umstellung der Umgebungsvariablen, sonst D. B kommt erst nach der Abgabe, vor einem Einsatz mit echten Daten aber zwingend.

**Quellen:** GitHub Advisory Database (beide Links oben), `npm audit` vom 29.12.2026. Für 6.x nennen die Hinweise keine reparierte Version.
