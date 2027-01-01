import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { pruefeEinheit } from '#lib/validation.js';
import { empfaengerName } from '#lib/server/spieler.js';

// K4: the form says who gets the unit (a single unit always belongs to the first player)
export async function load() {
	return { fuer: await empfaengerName() };
}

export const actions = {
	// Create a new unit (status "offen")
	erfassen: async ({ request }) => {
		const { werte, fehler, einheit, gueltig } = pruefeEinheit(await request.formData());

		if (!gueltig) {
			return fail(400, { werte, fehler });
		}

		const id = await db.createEinheit(einheit);
		if (!id) {
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Die Einheit konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}

		redirect(303, `/trainer?meldung=erstellt&id=${id}`);
	}
};
