import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { einheitZuWerten, pruefeEinheit } from '#lib/validation.js';

// Edit an existing unit (content only; the status is changed by the player)
export async function load({ params }) {
	const einheit = await db.getEinheit(params.id);
	if (!einheit) {
		error(404, 'Diese Einheit gibt es nicht (mehr).');
	}
	return { einheit, werte: einheitZuWerten(einheit) };
}

export const actions = {
	speichern: async ({ request, params }) => {
		const { werte, fehler, einheit, gueltig } = pruefeEinheit(await request.formData());

		if (!gueltig) {
			return fail(400, { werte, fehler });
		}

		const id = await db.updateEinheit(params.id, einheit);
		if (!id) {
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Die Änderungen konnten nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}

		redirect(303, `/trainer?meldung=gespeichert&id=${id}`);
	}
};
