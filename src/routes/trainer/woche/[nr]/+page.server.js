import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import {
	SYSTEM,
	TEAMWOCHE_STATUS_LABEL,
	pruefeTeamwoche,
	spieleDerWoche,
	teamWochenNr,
	teamwocheStatus,
	teamwocheZuWerten,
	teamwocheZumBearbeiten,
	vorlage
} from '#lib/teamwoche.js';

function nrAus(params) {
	const nr = teamWochenNr(params.nr);
	if (!nr) error(404, 'Diese Woche gibt es nicht. Die Saison hat die Wochen 1 bis 12.');
	return nr;
}

// Trainer: edit the draft of a team week (README 4.1.9)
export async function load({ params }) {
	const nr = nrAus(params);
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const status = teamwocheStatus(team, nr);
	return {
		nr,
		system: SYSTEM,
		vorlage: vorlage(nr),
		...spieleDerWoche(nr),
		status,
		statusLabel: TEAMWOCHE_STATUS_LABEL[status],
		werte: teamwocheZuWerten(teamwocheZumBearbeiten(team, nr))
	};
}

export const actions = {
	// Save the draft and go to the player preview (nothing is visible to players yet)
	speichern: async ({ params, request }) => {
		const nr = nrAus(params);
		const { gueltig, werte, fehler, inhalt } = pruefeTeamwoche(await request.formData(), nr);
		if (!gueltig) return fail(400, { werte, fehler });
		if (!(await db.speichereTeamwocheEntwurf(nr, inhalt))) {
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Der Entwurf konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/trainer/woche/${nr}/vorschau`);
	}
};
