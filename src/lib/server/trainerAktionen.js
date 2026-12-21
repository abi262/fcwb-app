// Prepared interface for Paket 16 (trainer area, developed separately): no page uses it yet.
// Every function checks the trainer role on the server (event.locals.trainer from hooks.server.js);
// the client can never award anything. Only editions in VERGEBBAR_DURCH_TRAINER may be awarded
// (study version: Captain), so no sporting success is invented by the app.
import db from '#lib/db.js';
import { POSITION_LABEL } from '#lib/planung.js';
import { SONDEREDITIONEN, VERGEBBAR_DURCH_TRAINER } from '#lib/kabine.js';
import { teamKarten } from '#lib/server/ardorKarte.js';

/** Award a special edition to a player.
 *  returns: { ok: true } | { ok: false, status: 403|400|404|500, fehler } */
export async function editionVergeben(locals, spielerId, editionId, jetzt = new Date()) {
	if (!locals?.trainer) return { ok: false, status: 403, fehler: 'Nur für Trainer.' };
	if (!VERGEBBAR_DURCH_TRAINER.includes(editionId)) {
		return { ok: false, status: 400, fehler: 'Diese Edition kann nicht vergeben werden.' };
	}
	const spieler = await db.getSpieler(String(spielerId ?? ''));
	if (!spieler) return { ok: false, status: 404, fehler: 'Spieler nicht gefunden.' };
	const gespeichert = await db.setzeArdor(spieler._id, {
		[`erfolge.${editionId}`]: { am: jetzt, von: 'trainer' }
	});
	return gespeichert
		? { ok: true }
		: { ok: false, status: 500, fehler: 'Die Edition konnte nicht gespeichert werden.' };
}

/** Name the captain (Paket 16): the Captain edition, awarded by the trainer */
export const captainErnennen = (locals, spielerId, jetzt) =>
	editionVergeben(locals, spielerId, 'captain', jetzt);

/** What the trainer area may read about a player: the released team card, the position (the trainers plan
 *  the line-up with it) and the awarded editions. Goals, pact, reviews and the raw answers of the test are
 *  never part of it. */
export async function spielerProfilFuerTrainer(locals, spielerId) {
	if (!locals?.trainer) return null;
	const spieler = await db.getSpieler(String(spielerId ?? ''));
	if (!spieler) return null;
	const erfolge = spieler.ardor?.erfolge ?? {};
	const [karte] = await teamKarten([spieler]);
	return {
		karte,
		position: POSITION_LABEL[spieler.profil?.position] ?? null,
		editionen: SONDEREDITIONEN.filter((e) => erfolge[e.id]).map((e) => e.name)
	};
}
