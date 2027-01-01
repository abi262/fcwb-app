import db from '#lib/db.js';
import { einheitFuerSitzung } from '#lib/server/spieler.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS } from '#lib/status.js';
import { pruefeErsatz } from '#lib/validation.js';

// Form "Andere Aktivität" (own activity instead of the planned unit, README 4.1.1)
export async function load({ params, cookies }) {
	const einheit = await einheitFuerSitzung(cookies, params.id);
	if (!einheit) {
		error(404, 'Diese Einheit gibt es nicht (mehr).');
	}
	// Only an open unit can be replaced; otherwise back to the detail page (no status change here)
	if (einheit.status !== STATUS.OFFEN) {
		redirect(303, `/einheiten/${params.id}`);
	}
	return { einheit };
}

export const actions = {
	ersetzen: async ({ params, request, cookies }) => {
		if (!(await einheitFuerSitzung(cookies, params.id)))
			error(404, 'Diese Einheit gibt es nicht (mehr).');
		const { werte, fehler, ersatz, gueltig } = pruefeErsatz(await request.formData());
		if (!gueltig) {
			return fail(400, { werte, fehler });
		}

		const ergebnis = await db.setzeErsatz(params.id, ersatz);
		if (!ergebnis) {
			if ((await db.getEinheit(params.id)) === null) {
				error(404, 'Diese Einheit gibt es nicht (mehr). Vielleicht hat sie der Trainer gelöscht.');
			}
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Die Aktivität konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		// "vorhanden": no longer open (second tab, back button): nothing is changed, say so on the unit
		if (ergebnis === 'vorhanden') redirect(303, `/einheiten/${params.id}?meldung=veraltet`);
		// Back to the weekly overview with a message (incl. "Rückgängig"), like workflow A
		redirect(303, `/?meldung=ersetzt&id=${params.id}`);
	}
};
