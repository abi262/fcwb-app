// ARDOR XI Pakete 13–15: loads the existing sources of one player once (units of the week, season
// points and rank, XP and level, simulated OVR) and builds the card from them. Used by Profil, Kabine,
// Heute and Team, so all pages show the same values from the same data (no second reward system).
import db from '#lib/db.js';
import { einheitenDerWoche, planDieserWoche } from '#lib/server/spieler.js';
import { kabine, sammlung } from '#lib/kabine.js';
import { fortschritt } from '#lib/belohnung.js';
import { OVR_VORSCHLAG, ovrSimulation } from '#lib/ovr.js';
import { POSITION_LABEL } from '#lib/planung.js';
import { spielerKarte } from '#lib/ardor.js';
import { entwicklung } from '#lib/entwicklung.js';

/** Exercises by id (for the category of a unit), or {} when they cannot be loaded */
export async function uebungenNachId() {
	const liste = (await db.getUebungen()) ?? [];
	return Object.fromEntries(liste.map((u) => [u.id, u]));
}

/** All values of one player for the card.
 *  returns: { woche, einheiten, kabine, level, ovr, sammlung, karte } */
export async function ardorDaten(spieler) {
	const { woche } = await planDieserWoche(spieler);
	const einheiten = (await einheitenDerWoche(spieler, woche)) ?? [];
	const k = kabine(spieler, einheiten);
	const { level } = fortschritt(spieler, einheiten);
	const ovr = OVR_VORSCHLAG ? ovrSimulation(spieler, einheiten) : null;
	const s = sammlung(spieler, einheiten);
	const karte = spielerKarte(spieler, {
		kabine: k,
		level,
		ovr,
		positionLabel: POSITION_LABEL[spieler.profil?.position] ?? null,
		// no match statistics in the app yet: nothing is invented
		statistik: null,
		trophaeen: s.erreicht
	});
	return { woche, einheiten, kabine: k, level, ovr, sammlung: s, karte };
}

/** Development profile (simulation) of a player, with the exercise categories */
export async function entwicklungVon(spieler, einheiten) {
	return entwicklung(spieler, einheiten, await uebungenNachId());
}
