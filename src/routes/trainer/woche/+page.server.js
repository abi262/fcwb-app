import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { SYSTEM, teamWochenNr, teamwocheStatus, teamwochenUebersicht } from '#lib/teamwoche.js';

// Trainer: overview of the 12 team weeks with their release state (README 4.1.9)
export async function load({ url, cookies }) {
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
	// Paket 21: the current week first (week of the selected player, else of the first one)
	const spieler =
		(await db.getSpieler(cookies.get(SPIELER_COOKIE) ?? '')) ?? (await db.getSpielerListe())?.[0];
	const wochen = teamwochenUebersicht(team);
	return {
		aktuell: wochen.find((w) => w.nr === aktuelleSaisonWoche(spieler)) ?? null,
		freigegeben: wochen.filter((w) => w.status === 'freigegeben').length,
		system: SYSTEM,
		trainer: team.trainer,
		wochen,
		meldung
	};
}
