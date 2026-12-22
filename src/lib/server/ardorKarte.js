// ARDOR XI Pakete 13–15: loads the existing sources of one player once (units of the week, season
// points and rank, XP and level, simulated OVR) and builds the card from them. Used by Profil, Kabine,
// Heute and Team, so all pages show the same values from the same data (no second reward system).
import db from '#lib/db.js';
import { einheitenDerWoche, planDieserWoche } from '#lib/server/spieler.js';
import { kabine, sammlung } from '#lib/kabine.js';
import { fortschritt } from '#lib/belohnung.js';
import { OVR_VORSCHLAG, ovrSimulation } from '#lib/ovr.js';
import { POSITION_LABEL, datumInZuerich, isoWoche } from '#lib/planung.js';
import { sichtbarkeitFuer, spielerKarte, statistikText } from '#lib/ardor.js';
import { entwicklung } from '#lib/entwicklung.js';
import { statistik } from '#lib/teamlogik.js';
import { teamAnsicht } from '#lib/sichtbarkeit.js';

/** Confirmed match statistics per player id (only reports the trainer confirmed), or {} */
async function bestaetigteStatistik() {
	return statistik((await db.getSpielberichte()) ?? []).spieler;
}

/** The card values of one player from his units of the week (no write access) */
function karteAus(spieler, einheiten, stat) {
	const k = kabine(spieler, einheiten);
	const { level } = fortschritt(spieler, einheiten);
	const ovr = OVR_VORSCHLAG ? ovrSimulation(spieler, einheiten) : null;
	const s = sammlung(spieler, einheiten);
	const karte = spielerKarte(spieler, {
		kabine: k,
		level,
		ovr,
		positionLabel: POSITION_LABEL[spieler.profil?.position] ?? null,
		statistik: statistikText(stat?.[spieler._id]),
		trophaeen: s.erreicht
	});
	return { kabine: k, level, ovr, sammlung: s, karte };
}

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
	const werte = karteAus(spieler, einheiten, await bestaetigteStatistik());
	return { woche, einheiten, ...werte };
}

/** Codex review P1/P2: the cards of the team mates as the team sees them. ONE source with the own
 *  card (karteAus), so the preview «So sieht dich das Team» and the roster always match. Only the id,
 *  the name, the figure and the released fields leave the server: no position, plan or private data
 *  when a player hides it. The week of another player is only READ (never created), so a team mate
 *  whose week was not opened yet shows the values of his finished weeks; nothing is invented.
 *  returns: [{ _id, name, figur, trikot, aura, ...released fields }] */
export async function teamKarten(spielerListe, heute = datumInZuerich()) {
	const woche = isoWoche(heute);
	const [ersterId, stat] = await Promise.all([db.getErsterSpielerId(), bestaetigteStatistik()]);
	return Promise.all(
		(spielerListe ?? []).map(async (spieler) => {
			const einheiten = (await db.getEinheiten(spieler._id, woche, ersterId === spieler._id)) ?? [];
			const { karte } = karteAus(spieler, einheiten, stat);
			return {
				_id: spieler._id,
				...teamAnsicht(karte, sichtbarkeitFuer(spieler)),
				// the goalkeeper kit would tell a hidden position
				trikot: sichtbarkeitFuer(spieler).position ? karte.figurKit : karte.trikot,
				aura: { haupt: karte.aura.farbe, neben: karte.aura.akzent }
			};
		})
	);
}

/** Development profile (simulation) of a player, with the exercise categories */
export async function entwicklungVon(spieler, einheiten) {
	return entwicklung(spieler, einheiten, await uebungenNachId());
}
