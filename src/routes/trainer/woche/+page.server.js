import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SYSTEM, teamWochenNr, teamwocheStatus, teamwochenUebersicht } from '#lib/teamwoche.js';

// Trainer: overview of the 12 team weeks with their release state (README 4.1.9)
export async function load({ url, locals }) {
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const nr = teamWochenNr(url.searchParams.get('nr'));
	// message only if it is still true (week really released)
	const meldung =
		url.searchParams.get('meldung') === 'freigegeben' &&
		nr &&
		teamwocheStatus(team, nr) === 'freigegeben'
			? `Woche ${nr} ist freigegeben. Die Spieler sehen den Schwerpunkt in ihrer Wochenübersicht.`
			: null;
	return {
		system: SYSTEM,
		trainer: team.trainer,
		wochen: teamwochenUebersicht(team),
		meldung,
		rolle: locals.trainer?.name ?? null
	};
}
