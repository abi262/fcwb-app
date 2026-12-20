import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS } from '#lib/status.js';
import { pruefeIstDauer } from '#lib/validation.js';

// Training with the timer (README 4.1.10). Opening the page or the timer changes nothing;
// only "Eintragen" saves the unit as done with the actual minutes.
export async function load({ params }) {
	const einheit = await db.getEinheit(params.id);
	if (!einheit) error(404, 'Diese Einheit gibt es nicht (mehr).');
	// only an open unit can be trained here; otherwise back to the detail page
	if (einheit.status !== STATUS.OFFEN) redirect(303, `/einheiten/${params.id}`);
	return { einheit };
}

export const actions = {
	eintragen: async ({ params, request }) => {
		const { gueltig, werte, fehler, minuten } = pruefeIstDauer(await request.formData());
		if (!gueltig) return fail(400, { werte, fehler });
		const ergebnis = await db.setzeErledigtMitDauer(params.id, minuten);
		if (!ergebnis) {
			if (!(await db.getEinheit(params.id))) {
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
