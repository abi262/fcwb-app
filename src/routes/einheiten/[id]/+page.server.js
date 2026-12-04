import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS } from '#lib/status.js';
import { heute } from '#lib/server/heute.js';

// Detail page of a unit
export async function load({ params }) {
	const einheit = await db.getEinheit(params.id);
	if (!einheit) {
		error(404, 'Diese Einheit gibt es nicht (mehr).');
	}
	const team = await db.getTeam();
	return {
		einheit,
		trainer: team?.trainer ?? 'Trainer',
		istHeute: einheit.wochentag === heute()
	};
}

// Only these explicit actions change the status. Opening the page or going back is navigation only.
async function setzeStatus(id, status, meldung) {
	const ok = await db.updateStatus(id, status);
	if (!ok) {
		// Deleted in the meantime (e.g. by the trainer) or invalid id: say so instead of "try again"
		if (!(await db.getEinheit(id))) {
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
	erledigt: async ({ params }) => setzeStatus(params.id, STATUS.ERLEDIGT, 'erledigt'),
	auslassen: async ({ params }) => setzeStatus(params.id, STATUS.AUSGELASSEN, 'ausgelassen'),
	offen: async ({ params }) => setzeStatus(params.id, STATUS.OFFEN, 'offen')
};
