// Week change: progress of earlier calendar weeks, derived from the stored units (nothing is written,
// moved or deleted, so opening a page twice or two servers at once cannot count anything twice).
//  - `spieler.verlauf` in the database stays as it is (sample data). Every finished week after it is added
//    when the player is read, in the same form, so XP, level, streak, season points and diary go on.
//  - A unit counts in exactly one week: units of a plan or the generator in their stored week, a unit planned
//    by hand (no stored week) in the week in which its status was set. While it is open it moves along.
//  - Weeks without any entry between two weeks count as empty weeks: the streak stays honest.
//  - XP go on after the twelve season weeks; season points only read the first twelve (kabine.js).
//  - The pause is stored per calendar week, so it ends with the week.
// Pure functions, unit-tested (wochenwechsel.test.js). Weeks are ISO weeks ("2026-W53") in Europe/Zurich.
import { aktuelleWoche } from '#lib/belohnung.js';
import { datumInZuerich, isoWoche, montagVon, plusTage } from '#lib/planung.js';
import { STATUS, zaehltAlsErledigt } from '#lib/status.js';
import { minutenVon } from '#lib/tagebuch.js';

const WOCHE = /^\d{4}-W\d{2}$/;

/** ISO week of a stored moment (Date or string), or null */
function wocheVon(moment) {
	const datum = moment ? new Date(moment) : null;
	return datum && !Number.isNaN(datum.getTime()) ? isoWoche(datumInZuerich(datum)) : null;
}

/** Monday of an ISO week: 4 January is always in week 1 */
function montagDer(woche) {
	const [jahr, nr] = woche.split('-W').map(Number);
	return plusTage(montagVon(`${jahr}-01-04`), (nr - 1) * 7);
}

const naechsteWoche = (woche) => isoWoche(plusTage(montagDer(woche), 7));

// old documents without a date: the ObjectId contains the moment of creation
const idMoment = (id) =>
	/^[0-9a-f]{24}$/i.test(String(id)) ? parseInt(String(id).slice(0, 8), 16) * 1000 : null;
const erstelltIn = (e) => wocheVon(e.erstelltAm ?? idMoment(e._id));

/** Week a unit belongs to: its stored week, else the week its status was set; null while it is open */
export function wocheDerEinheit(einheit) {
	if (einheit.woche) return einheit.woche;
	if (einheit.status === STATUS.OFFEN) return null;
	return wocheVon(einheit.statusGeaendertAm) ?? erstelltIn(einheit);
}

/** Does the unit belong to the current week? A finished one of an earlier week does not. */
export function istDieseWoche(einheit, woche) {
	const eigene = wocheDerEinheit(einheit);
	return einheit.woche ? eigene === woche : !eigene || eigene >= woche;
}

/** Units of an earlier week as they were at its end (planned by hand and done later: still open then) */
function einheitenIn(einheiten, woche) {
	return einheiten.flatMap((e) => {
		const eigene = wocheDerEinheit(e);
		if (eigene === woche) return [e];
		if (e.woche || (eigene && eigene < woche)) return [];
		const erstellt = erstelltIn(e);
		return !erstellt || erstellt <= woche ? [{ ...e, status: STATUS.OFFEN, feedback: null }] : [];
	});
}

/** Is this calendar week a pause? Before the pause had a week it was one switch: it counts as «now». */
export function pauseIn(spieler, woche) {
	return Boolean(spieler?.pauseWochen?.[woche] ?? spieler?.pauseDieseWoche);
}

/** First week with an entry of the player after the stored history, or null */
function ersteWoche(spieler, einheiten, nach) {
	const abschluesse = ['quiz', 'rueckblick'].flatMap((art) =>
		Object.values(spieler.saison?.[art] ?? {}).map((a) => wocheVon(a?.am))
	);
	const pausen = Object.entries(spieler.pauseWochen ?? {}).map(([w, an]) => (an ? w : null));
	return (
		[...einheiten.map(wocheDerEinheit), ...abschluesse, ...pausen]
			.filter((w) => WOCHE.test(w ?? '') && w > nach)
			.toSorted()[0] ?? null
	);
}

/**
 * Player as the pages use it: finished weeks added to `verlauf`, the pause of the current week.
 * @param {object} spieler stored player
 * @param {Array} einheiten all units of the player, of every week
 * @param {string} woche current ISO week
 */
export function mitFrueherenWochen(spieler, einheiten, woche) {
	const verlauf = [...(spieler.verlauf ?? [])];
	const gespeichert = verlauf.map((w) => w.woche ?? '').toSorted();
	let w = ersteWoche(spieler, einheiten, gespeichert.at(-1) ?? '');
	for (; w && w < woche; w = naechsteWoche(w)) {
		const eigene = einheitenIn(einheiten, w);
		verlauf.push({
			woche: w,
			...aktuelleWoche(eigene, spieler.pauseWochen?.[w]),
			minuten: eigene.reduce((summe, e) => summe + minutenVon(e), 0),
			// for the attribute profile: only what decides the category
			trainiert: eigene
				.filter((e) => zaehltAlsErledigt(e.status))
				.map(({ uebungId, titel, status }) => ({ uebungId, titel, status }))
		});
	}
	return { ...spieler, verlauf, pauseDieseWoche: pauseIn(spieler, woche) };
}
