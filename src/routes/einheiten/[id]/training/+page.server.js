import db from '#lib/db.js';
import { einheitFuerSitzung } from '#lib/server/spieler.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS } from '#lib/status.js';
import { pruefeIstDauer } from '#lib/validation.js';
import { kurzDauer } from '#lib/generator.js';

// Training with the timer (README 4.1.10). Opening the page or the timer changes nothing;
// only "Eintragen" saves the unit as done with the actual minutes.
export async function load({ params, url, cookies }) {
	const einheit = await einheitFuerSitzung(cookies, params.id);
	if (!einheit) error(404, 'Diese Einheit gibt es nicht (mehr).');
	// only an open unit can be trained here; otherwise back to the detail page
	if (einheit.status !== STATUS.OFFEN) redirect(303, `/einheiten/${params.id}`);
	// ARDOR XI (A4): short version = same unit, half the time on the timer; the saved minutes are the
	// actual minutes the player enters, so XP stay "real training time"
	const kurz = url.searchParams.get('kurz') === '1';
	return {
		einheit: kurz ? { ...einheit, dauer: kurzDauer(einheit.dauer) } : einheit,
		kurz,
		dauerVoll: einheit.dauer
	};
}

export const actions = {
	eintragen: async ({ params, request, cookies }) => {
		if (!(await einheitFuerSitzung(cookies, params.id)))
			error(404, 'Diese Einheit gibt es nicht (mehr).');
		const { gueltig, werte, fehler, minuten } = pruefeIstDauer(await request.formData());
		if (!gueltig) return fail(400, { werte, fehler });
		const ergebnis = await db.setzeErledigtMitDauer(params.id, minuten);
		if (!ergebnis) {
			if ((await db.getEinheit(params.id)) === null) {
				error(404, 'Diese Einheit gibt es nicht (mehr). Vielleicht hat sie der Trainer gelöscht.');
			}
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Der Eintrag konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		// "vorhanden": already saved before (double click): no second entry, show the unit
		if (ergebnis === 'vorhanden') redirect(303, `/einheiten/${params.id}`);
		redirect(303, `/?meldung=erledigt&id=${params.id}`);
	}
};
