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
	terminWarnungen,
	saisonInfo,
	vorlage,
	vorschlaege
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
	const aktuell = teamwocheZumBearbeiten(team, nr);
	const werteAktuell = JSON.stringify(teamwocheZuWerten(aktuell));
	return {
		nr,
		system: SYSTEM,
		vorlage: vorlage(nr),
		...spieleDerWoche(nr),
		saison: saisonInfo(nr),
		warnungen: terminWarnungen(aktuell, nr),
		status,
		statusLabel: TEAMWOCHE_STATUS_LABEL[status],
		werte: teamwocheZuWerten(aktuell),
		// proposals to choose from (Paket 08); "gleich" marks the one already in the form
		vorschlaege: vorschlaege(nr).map((v) => ({
			...v,
			gleich: JSON.stringify(teamwocheZuWerten(v.inhalt)) === werteAktuell
		}))
	};
}

export const actions = {
	// Copy a proposal into the draft and show the preview. Never a release: players keep seeing the
	// released version until the trainer releases again (README 4.1.9).
	vorschlag: async ({ params, request }) => {
		const nr = nrAus(params);
		const id = String((await request.formData()).get('vorschlag') ?? '');
		const gewaehlt = vorschlaege(nr).find((v) => v.id === id);
		if (!gewaehlt) return fail(400, { allgemein: 'Diesen Vorschlag gibt es nicht.' });
		if (!(await db.speichereTeamwocheEntwurf(nr, gewaehlt.inhalt))) {
			return fail(500, {
				allgemein: 'Der Vorschlag konnte nicht übernommen werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/trainer/woche/${nr}/vorschau`);
	},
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
