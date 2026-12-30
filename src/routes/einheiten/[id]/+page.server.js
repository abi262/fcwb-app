import { dev } from '$app/environment';
import db from '#lib/db.js';
import { einheitFuerSitzung } from '#lib/server/spieler.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS, zaehltAlsErledigt } from '#lib/status.js';
import { heute } from '#lib/server/heute.js';
import { pruefeFeedback } from '#lib/validation.js';
import {
	CLIPS_ZUR_UEBUNG,
	clipsFuer,
	mitFreigaben,
	vorhandeneDateien
} from '#lib/uebungsvideos.js';

// Detail page of a unit
export async function load({ params, url, fetch, cookies }) {
	const einheit = await einheitFuerSitzung(cookies, params.id);
	if (!einheit) {
		error(404, 'Diese Einheit gibt es nicht (mehr).');
	}
	const team = await db.getTeam();
	// released clips of this exercise (Paket 08), only looked up if the exercise has any
	const liste = mitFreigaben(team?.videoFreigaben);
	const clips =
		einheit.uebungId && CLIPS_ZUR_UEBUNG[einheit.uebungId]
			? clipsFuer(einheit.uebungId, await vorhandeneDateien(fetch, liste, { lokal: dev }), liste)
			: [];
	return {
		einheit,
		clips,
		trainer: team?.trainer ?? 'Trainer',
		istHeute: einheit.wochentag === heute(),
		// "Thanks" only if the feedback is really saved (the URL alone proves nothing)
		feedbackGespeichert:
			url.searchParams.get('meldung') === 'feedback' && Boolean(einheit.feedback),
		// An outdated form changed nothing (only true while the unit is not open)
		veraltet: url.searchParams.get('meldung') === 'veraltet' && einheit.status !== STATUS.OFFEN
	};
}

// Only these explicit actions change the status. Opening the page or going back is navigation only.
async function setzeStatus(cookies, id, status, meldung) {
	if (!(await einheitFuerSitzung(cookies, id))) error(404, 'Diese Einheit gibt es nicht (mehr).');
	const ok = await db.updateStatus(id, status);
	if (!ok) {
		// Deleted in the meantime (e.g. by the trainer) or invalid id: say so instead of "try again"
		// (null = not found; undefined = database error, then "try again" is right)
		if ((await db.getEinheit(id)) === null) {
			error(404, 'Diese Einheit gibt es nicht (mehr). Vielleicht hat sie der Trainer gelöscht.');
		}
		return fail(500, {
			fehler: 'Der Status konnte nicht gespeichert werden. Bitte versuche es nochmals.'
		});
	}
	// Back to the weekly overview with a message (incl. "Rückgängig")
	redirect(303, `/?meldung=${meldung}&id=${id}`);
}

export const actions = {
	erledigt: async ({ params, cookies }) =>
		setzeStatus(cookies, params.id, STATUS.ERLEDIGT, 'erledigt'),
	auslassen: async ({ params, cookies }) =>
		setzeStatus(cookies, params.id, STATUS.AUSGELASSEN, 'ausgelassen'),
	offen: async ({ params, cookies }) => setzeStatus(cookies, params.id, STATUS.OFFEN, 'offen'),

	// Optional feedback on a completed unit (README 4.1.1); does not change the status
	feedback: async ({ params, request, cookies }) => {
		if (!(await einheitFuerSitzung(cookies, params.id)))
			error(404, 'Diese Einheit gibt es nicht (mehr).');
		const { werte, fehler, feedback, gueltig } = pruefeFeedback(await request.formData());
		if (!gueltig) {
			return fail(400, { feedbackWerte: werte, feedbackFehler: fehler });
		}
		const ok = await db.setzeFeedback(params.id, feedback);
		if (!ok) {
			const einheit = await db.getEinheit(params.id);
			if (einheit === null) {
				error(404, 'Diese Einheit gibt es nicht (mehr). Vielleicht hat sie der Trainer gelöscht.');
			}
			// e.g. set back to "offen" in another tab: feedback only for units that count as done
			const nichtErledigt = einheit && !zaehltAlsErledigt(einheit.status);
			return fail(nichtErledigt ? 409 : 500, {
				feedbackWerte: werte,
				feedbackFehler: {},
				fehler: nichtErledigt
					? 'Feedback ist nur zu einer erledigten Übung möglich.'
					: 'Das Feedback konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/einheiten/${params.id}?meldung=feedback`);
	}
};
