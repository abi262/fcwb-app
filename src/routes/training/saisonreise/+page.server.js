import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { DATEN_FEHLER, gewaehlterSpieler } from '#lib/server/spieler.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { freigegebeneTeamwoche } from '#lib/teamwoche.js';
import { etappen, reiseProzent } from '#lib/saisonreise.js';

// ARDOR XI (A4, design draft Paket 11 «Saisonreise»): twelve stages from 18.01.2027. A stage opens when
// the season week is reached AND the trainer released its team week; later weeks are a preview.
export async function load({ cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const nr = aktuelleSaisonWoche(spieler);
	return {
		nr,
		prozent: reiseProzent(nr),
		etappen: etappen(nr, (n) => freigegebeneTeamwoche(team, n)),
		trainer: team.trainer
	};
}
