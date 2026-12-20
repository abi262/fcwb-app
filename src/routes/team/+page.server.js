import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { DATEN_FEHLER, gewaehlterSpieler } from '#lib/server/spieler.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { SYSTEM, freigegebeneTeamwoche, saisonInfo, spieleDerWoche } from '#lib/teamwoche.js';
import { POSITION_LABEL, datumInZuerich } from '#lib/planung.js';
import { ROLLEN, spotsFuer } from '#lib/aufstellung.js';
import { TEAM, naechstesSpiel } from '#lib/spielplan.js';

// Team page (Paket 08): 4-3-3, the released focus of this week, a hint for the own position and the
// games. Players only ever see the released team week, never a draft (README 4.1.9).
export async function load({ cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const nr = aktuelleSaisonWoche(spieler);
	const position = spieler.profil?.position ?? null;
	return {
		team: { name: TEAM.name, trainer: team.trainer, teamziel: team.teamziel },
		system: SYSTEM,
		nr,
		teamwoche: nr ? freigegebeneTeamwoche(team, nr) : null,
		saison: nr ? saisonInfo(nr) : null,
		spiele: nr ? spieleDerWoche(nr).spiele : [],
		naechstesSpiel: naechstesSpiel(datumInZuerich()),
		position: position ? { label: POSITION_LABEL[position], rolle: ROLLEN[position] } : null,
		markiert: spotsFuer(position)
	};
}
