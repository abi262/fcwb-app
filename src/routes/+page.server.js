import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS } from '#lib/status.js';
import { meldungAusUrl } from '#lib/meldungen.js';

// Weekly overview (start page of the player)
export async function load({ url }) {
	const [spieler, team, einheiten] = await Promise.all([
		db.getSpieler(),
		db.getTeam(),
		db.getEinheiten()
	]);

	if (!spieler || !team || !einheiten) {
		error(503, 'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.');
	}

	// The next open unit is highlighted as "Heute" (decision: independent of the real date, see README 3.4.1)
	const naechste = einheiten.find((e) => e.status === STATUS.OFFEN);

	return {
		spieler,
		team,
		einheiten,
		naechsteId: naechste?._id ?? null,
		meldung: meldungAusUrl(url, einheiten)
	};
}

export const actions = {
	// "Rückgängig" in the message after "erledigt" / "ausgelassen": set the unit back to "offen"
	rueckgaengig: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id');

		const ok = await db.updateStatus(id, STATUS.OFFEN);
		if (!ok) {
			return fail(500, { fehler: 'Rückgängig machen hat nicht geklappt. Bitte versuche es nochmals.' });
		}
		redirect(303, `/?meldung=rueckgaengig&id=${id}`);
	}
};
