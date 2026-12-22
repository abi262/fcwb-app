import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { DATEN_FEHLER, gewaehlterSpieler } from '#lib/server/spieler.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { freigegebeneTeamwoche } from '#lib/teamwoche.js';
import { etappen, etappenHinweis, gewaehlteEtappe, reiseProzent } from '#lib/saisonreise.js';

// ARDOR XI (A4, design draft Paket 11 «Saisonreise»): twelve stages from 18.01.2027. A stage opens when
// the season week is reached AND the trainer released its team week; later weeks are a preview.
export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const nr = aktuelleSaisonWoche(spieler);
	const liste = etappen(nr, (n) => freigegebeneTeamwoche(team, n));
	// Paket 23: ?etappe=n only selects what is shown below the map, nothing is saved or unlocked
	const wahl = liste[gewaehlteEtappe(url.searchParams.get('etappe'), nr) - 1];
	return {
		nr,
		prozent: reiseProzent(nr),
		etappen: liste,
		wahl: { ...wahl, hinweis: etappenHinweis(wahl, team.trainer) },
		trainer: team.trainer
	};
}
