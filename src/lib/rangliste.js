// Paket 25: weekly ranking of the team (Kano K7, decisions of 25.12.2026 and 26.12.2026).
// It counts finished units of the personal week plan, never XP, minutes or season points, and changes none
// of them. Only players who switched it on take part (spieler.ardor.rangliste.an === true, default off).
//  - "erledigt" and "ersetzt" count the same, like everywhere in the app.
//  - Every unit of the week plan counts, also the voluntary one of a season plan (in a match week it is the
//    only one). Training a player adds himself does not count: nobody gets a place by training more than
//    planned.
//  - Same number, same place. The pause week (health data) is never read or shown here.
//  - Others only see places 1 to 3 with at least one unit. A lower place is sent to the player himself only.
// Pure functions, unit-tested (rangliste.test.js).
import { datumInZuerich, isoWoche, montagVon } from '#lib/planung.js';
import { zaehltAlsErledigt } from '#lib/status.js';

/** Units a player adds himself (training/+page.server.js), not part of the week plan */
export const SELBST_EINGETRAGEN = ['frei', 'generator'];
export const LETZTER_PLATZ = 3;

export const nimmtTeil = (spieler) => spieler?.ardor?.rangliste?.an === true;

/** Does this unit count in the week of `heuteIso`? Units planned by hand carry no week and stay in the
 *  app, so the day they were finished decides. The ranking therefore starts again every Monday. */
export function zaehltInWoche(einheit, heuteIso) {
	if (!zaehltAlsErledigt(einheit?.status)) return false;
	if (SELBST_EINGETRAGEN.includes(einheit.herkunft)) return false;
	if (einheit.woche) return einheit.woche === isoWoche(heuteIso);
	const am = einheit.statusGeaendertAm ?? einheit.erstelltAm;
	if (!am) return false;
	return montagVon(datumInZuerich(new Date(am))) === montagVon(heuteIso);
}

export const anzahlInWoche = (einheiten, heuteIso) =>
	(einheiten ?? []).filter((e) => zaehltInWoche(e, heuteIso)).length;

/** Places for [{ id, name, anzahl }]: same number = same place, the next one is skipped (1, 1, 3).
 *  Within a place the order is alphabetical. Players without a unit get no place. */
export function plaetze(teilnehmer) {
	const sortiert = teilnehmer
		.filter((t) => t.anzahl > 0)
		.toSorted((a, b) => b.anzahl - a.anzahl || a.name.localeCompare(b.name, 'de'));
	return sortiert.map((t) => ({
		...t,
		platz: sortiert.findIndex((s) => s.anzahl === t.anzahl) + 1
	}));
}

/** What one player may see. returns: { oben: places 1 to 3, eigene: own place below or null,
 *  zusammen: units of all participants } */
export function ranglisteFuer(teilnehmer, spielerId) {
	const alle = plaetze(teilnehmer);
	return {
		oben: alle.filter((t) => t.platz <= LETZTER_PLATZ),
		eigene: alle.find((t) => t.id === spielerId && t.platz > LETZTER_PLATZ) ?? null,
		zusammen: alle.reduce((summe, t) => summe + t.anzahl, 0)
	};
}

export const einheitenText = (n) => `${n} ${n === 1 ? 'Einheit' : 'Einheiten'}`;
