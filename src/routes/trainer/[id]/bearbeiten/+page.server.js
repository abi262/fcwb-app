import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { einheitZuWerten, pruefeEinheit } from '#lib/validation.js';
import { GELOESCHT_COOKIE } from '#lib/cookies.js';
import { empfaengerName, ladeEinheit } from '#lib/server/spieler.js';

// Edit an existing unit (content only; the status is changed by the player)
// ?loeschen=1 shows the confirmation step before deleting
export async function load({ params, url }) {
	const einheit = await ladeEinheit(params.id);
	if (!einheit) {
		error(404, 'Diese Einheit gibt es nicht (mehr).');
	}
	return {
		einheit,
		fuer: await empfaengerName(einheit),
		werte: einheitZuWerten(einheit),
		loeschenBestaetigen: url.searchParams.get('loeschen') === '1'
	};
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
	},

	// Delete the unit (only reachable via the confirmation step). The id is checked on the server.
	loeschen: async ({ params, cookies }) => {
		const einheit = await ladeEinheit(params.id);
		if (!einheit) {
			error(404, 'Diese Einheit gibt es nicht (mehr).');
		}

		const ok = await db.deleteEinheit(params.id);
		if (!ok) {
			return fail(500, {
				allgemein: 'Die Einheit konnte nicht gelöscht werden. Bitte versuche es nochmals.'
			});
		}

		// Short-lived cookie: only this action can trigger the delete message (see #lib/meldungen.js)
		cookies.set(GELOESCHT_COOKIE, einheit.titel, {
			path: '/trainer',
			maxAge: 60,
			httpOnly: true,
			sameSite: 'lax'
		});
		redirect(303, '/trainer?meldung=geloescht');
	}
};
