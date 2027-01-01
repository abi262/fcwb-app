import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SYSTEM, teamWochenNr, teamwocheStatus } from '#lib/teamwoche.js';
import { KONFLIKT, revAus } from '#lib/trainerbereich.js';

function nrAus(params) {
	const nr = teamWochenNr(params.nr);
	if (!nr) error(404, 'Diese Woche gibt es nicht. Die Saison hat die Wochen 1 bis 12.');
	return nr;
}

// Trainer: check the saved draft exactly as players will see it, then release it (README 4.1.9)
export async function load({ params }) {
	const nr = nrAus(params);
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const entwurf = team.wochen?.[nr]?.entwurf;
	// nothing saved yet: first edit (the template alone is never released)
	if (!entwurf) redirect(303, `/trainer/woche/${nr}`);
	return {
		nr,
		system: SYSTEM,
		trainer: team.trainer,
		woche: { nr, ...entwurf },
		status: teamwocheStatus(team, nr),
		rev: entwurf.rev ?? 0,
		von: entwurf.von ?? null
	};
}

export const actions = {
	// only the version shown in this preview is released (Paket 16, two trainers)
	freigeben: async ({ params, request, locals }) => {
		const nr = nrAus(params);
		const rev = revAus(await request.formData());
		if (!(await db.gibTeamwocheFrei(nr, rev, locals.trainer?.rolle ?? null))) {
			const team = await db.getTeam();
			if (team?.wochen?.[nr]?.entwurf && (team.wochen[nr].entwurf.rev ?? 0) !== rev)
				return fail(409, { fehler: KONFLIKT });
			return fail(500, {
				fehler: 'Die Woche konnte nicht freigegeben werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/trainer/woche?meldung=freigegeben&nr=${nr}`);
	}
};
