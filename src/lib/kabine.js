// Kabine and Trikot-Show (README 4.1.5): eight jerseys E–SSS unlocked by season points.
// Pure functions, computed from the data like the XP (belohnung.js), so "Rückgängig" stays consistent.
// The ranks, names, colours, lore and thresholds come unchanged from static/fcwb/manifest.json
// (design draft 04/06). Season points are separate from the personal XP.
import manifest from '../../static/fcwb/manifest.json';
import { aktuelleWoche } from '#lib/belohnung.js';

export const MEDIEN = '/fcwb/';

// Draft rule: 20 points per week with a training entry (minutes) or a rest week.
// Quiz (10) and weekly review (10) are not part of the app yet, so they give no points here.
export const PUNKTE_PRO_WOCHE = 20;
export const PUNKTE_MAX = 480;

export const RAENGE = manifest.ranks.map((r) => ({
	id: r.id,
	name: r.name,
	ab: r.points12,
	farbe: r.color,
	lore: r.lore,
	kit: MEDIEN + r.kit,
	torwartKit: r.goalkeeperKit ? MEDIEN + r.goalkeeperKit : null,
	rahmen: MEDIEN + r.frame,
	abzeichen: MEDIEN + r.badge
}));

export const RANG_IDS = RAENGE.map((r) => r.id);

/** Rank by its stable id ("E" … "SSS"), or null */
export function rangVon(id) {
	return RAENGE.find((r) => r.id === id) ?? null;
}

/** The rank one step below (for the comparison), or null for E */
export function vorigerRang(id) {
	const i = RANG_IDS.indexOf(id);
	return i > 0 ? RAENGE[i - 1] : null;
}

/** Points of one week: a training entry with minutes or a rest week counts */
export function wochenPunkte(woche) {
	if (!woche) return 0;
	const training = (Number(woche.erledigt) || 0) > 0 || (Number(woche.xp) || 0) > 0;
	return training || woche.pause ? PUNKTE_PRO_WOCHE : 0;
}

/** Season points from earlier weeks (spieler.verlauf) and the current week, capped */
export function saisonPunkte(verlauf, aktuell) {
	const summe = [...(verlauf ?? []), aktuell].reduce((s, w) => s + wochenPunkte(w), 0);
	return Math.min(summe, PUNKTE_MAX);
}

/** Highest rank reached with these points */
export function rangAus(punkte) {
	const p = Math.max(0, Number(punkte) || 0);
	return RAENGE.filter((r) => p >= r.ab).at(-1);
}

/** Next rank and the missing points, or null at SSS */
export function naechsterRang(punkte) {
	const p = Math.max(0, Number(punkte) || 0);
	const rang = RAENGE.find((r) => r.ab > p);
	return rang ? { rang, fehlen: rang.ab - p } : null;
}

/** May a player with these points wear this jersey? */
export function trikotZulaessig(id, punkte) {
	const rang = rangVon(id);
	return Boolean(rang) && (Number(punkte) || 0) >= rang.ab;
}

/** Equipped jersey: the saved choice if still allowed, otherwise the highest available rank
 *  (e.g. after a correction lowered the points) */
export function ausgeruestet(gewaehlt, punkte) {
	return trikotZulaessig(gewaehlt, punkte) ? rangVon(gewaehlt) : rangAus(punkte);
}

/** Image for a rank: goalkeepers get the black variant where one exists (E and D) */
export function kitFuer(rang, position) {
	return position === 'torwart' && rang.torwartKit ? rang.torwartKit : rang.kit;
}

/** Everything the Kabine page needs, from the player document and the units of the current week */
export function kabine(spieler, einheiten) {
	const aktuell = aktuelleWoche(einheiten, spieler?.pauseDieseWoche);
	const punkte = saisonPunkte(spieler?.verlauf, aktuell);
	const position = spieler?.profil?.position ?? null;
	const gewaehlt = spieler?.kabine?.trikot ?? null;
	// highest rank the player had when choosing; a rank above it is "new"
	const stand = spieler?.kabine?.stand ?? gewaehlt;
	const an = ausgeruestet(gewaehlt, punkte);
	const hoechster = rangAus(punkte);
	return {
		punkte,
		punkteMax: PUNKTE_MAX,
		rang: hoechster,
		naechster: naechsterRang(punkte),
		ausgeruestet: { ...an, bild: kitFuer(an, position) },
		// a higher rank was unlocked since the player chose the jersey: offer it
		neuFrei:
			gewaehlt && RANG_IDS.indexOf(hoechster.id) > RANG_IDS.indexOf(stand) ? hoechster : null,
		raenge: RAENGE.map((r) => ({
			...r,
			bild: kitFuer(r, position),
			frei: punkte >= r.ab,
			fehlen: Math.max(0, r.ab - punkte)
		}))
	};
}
