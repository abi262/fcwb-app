// Kabine and Trikot-Show (README 4.1.5): eight jerseys E–SSS unlocked by season points.
// Pure functions, computed from the data like the XP (belohnung.js), so "Rückgängig" stays consistent.
// The ranks, names, colours, lore and thresholds come unchanged from static/fcwb/manifest.json
// (design draft 04/06). Season points are separate from the personal XP.
// Point rules from Paket 07 (src/lib/daten/saisonpunkte.json), with the trainer's decision of 20.12.2026:
//   20 for a weekly status (erledigt, ersetzt or Pause), at most once a week,
//   10 for a submitted weekly quiz, 10 for a saved weekly review: at most 40 a week, 480 a season.
//   «Ausgelassen» gives 0 status points and never deducts: if another entry of the same week already
//   brought the 20 points, they stay. Quiz and review count independently.
import manifest from '../../static/fcwb/manifest.json';
import regeln from '#lib/daten/saisonpunkte.json';
import { aktuelleWoche } from '#lib/belohnung.js';

export const MEDIEN = '/fcwb/';

export const PUNKTE = {
	status: regeln.components.weekStatus,
	quiz: regeln.components.quiz,
	rueckblick: regeln.components.review
};
export const PUNKTE_PRO_WOCHE = regeln.weeklyMax;
export const PUNKTE_MAX = regeln.seasonMax;
export const SAISON_WOCHEN = regeln.weeks;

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

const anzahl = (wert) => Number(wert) || 0;

/** Does the week bring the status points? One qualifying entry is enough.
 *  Mapping of the Paket 07 codes: completed = erledigt, replaced = ersetzt, paused = Pause-Woche.
 *  "skipped" (ausgelassen) and "offen" do not qualify (decision of 20.12.2026); a skipped unit
 *  neither adds nor removes points. The history (spieler.verlauf) only comes from the sample data
 *  and never had "ausgelassen", so the change does not recompute any earlier week. */
export function wochenstatusErfasst(woche) {
	if (!woche) return false;
	return (
		anzahl(woche.erledigt) > 0 ||
		anzahl(woche.ersetzt) > 0 ||
		anzahl(woche.xp) > 0 ||
		Boolean(woche.pause)
	);
}

/** Points of one week from its state: status (20), quiz (10), review (10), at most 40 */
export function wochenPunkte(woche, abschluss = {}) {
	const summe =
		(wochenstatusErfasst(woche) ? PUNKTE.status : 0) +
		(abschluss.quiz ? PUNKTE.quiz : 0) +
		(abschluss.rueckblick ? PUNKTE.rueckblick : 0);
	return Math.min(summe, PUNKTE_PRO_WOCHE);
}

/** Season week of the current week: the prototype has no automatic week change (README 3.4.2),
 *  so earlier weeks are the entries in spieler.verlauf and the current week follows them.
 *  returns: 1 … 12, or null when the 12 weeks are over */
export function aktuelleSaisonWoche(spieler) {
	const nr = (spieler?.verlauf?.length ?? 0) + 1;
	return nr <= SAISON_WOCHEN ? nr : null;
}

/** All season weeks so far with their parts and points (week 1 … current week, at most 12) */
export function saisonWochen(spieler, einheiten = []) {
	const verlauf = (spieler?.verlauf ?? []).slice(0, SAISON_WOCHEN);
	const wochen = [...verlauf];
	if (aktuelleSaisonWoche(spieler)) {
		wochen.push(aktuelleWoche(einheiten, spieler?.pauseDieseWoche));
	}
	return wochen.map((woche, i) => {
		const nr = i + 1;
		const abschluss = {
			quiz: Boolean(spieler?.saison?.quiz?.[nr]),
			rueckblick: Boolean(spieler?.saison?.rueckblick?.[nr])
		};
		const status = wochenstatusErfasst(woche);
		return {
			nr,
			status,
			// only skipped units so far: shown as a neutral state, without status points
			nurAusgelassen: !status && anzahl(woche?.ausgelassen) > 0,
			...abschluss,
			punkte: wochenPunkte(woche, abschluss)
		};
	});
}

/** Season points of a player: sum of all weeks, capped at 480 */
export function saisonPunkte(spieler, einheiten = []) {
	const summe = saisonWochen(spieler, einheiten).reduce((s, w) => s + w.punkte, 0);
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
	const punkte = saisonPunkte(spieler, einheiten);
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
