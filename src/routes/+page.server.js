import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS, naechsteOffeneEinheit } from '#lib/status.js';
import { heute as heuteInZuerich } from '#lib/server/heute.js';
import { meldungAusUrl } from '#lib/meldungen.js';
import { fortschritt, belohnungFuer } from '#lib/belohnung.js';

// Weekly overview (start page of the player)
export async function load({ url }) {
	const [spieler, team, einheiten] = await Promise.all([
		db.getSpieler(),
		db.getTeam(),
		db.getEinheiten()
	]);

	if (!spieler || !team || !einheiten) {
		error(
			503,
			'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.'
		);
	}

	// Highlight the next open unit. It is labelled "Heute" only if it is planned for today,
	// otherwise "Nächste · <weekday>" (see README 3.4.1)
	const heute = heuteInZuerich();
	const naechste = naechsteOffeneEinheit(einheiten, heute);

	// Level, streak and badges are computed from the data (README 4.1.1)
	const { level, serie, xpWoche } = fortschritt(spieler, einheiten);
	const meldung = meldungAusUrl(url, einheiten);
	// Reward for the unit just completed/replaced, shown in the level card at the top.
	// Computed from the data (with vs. without this unit), so it stays true after a reload.
	const belohnung =
		meldung && (meldung.art === 'erledigt' || meldung.art === 'ersetzt')
			? belohnungFuer(spieler, einheiten, meldung.einheitId)
			: null;

	return {
		spieler,
		team,
		einheiten,
		heute,
		naechsteId: naechste?._id ?? null,
		level,
		serie,
		xpWoche,
		belohnung,
		meldung
	};
}

export const actions = {
	// "Rückgängig" in the message after "erledigt" / "ausgelassen": set the unit back to "offen"
	rueckgaengig: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id');

		const ok = await db.updateStatus(id, STATUS.OFFEN);
		if (!ok) {
			if (!(await db.getEinheit(id))) {
				return fail(404, {
					fehler: 'Diese Einheit gibt es nicht mehr. Rückgängig machen ist nicht möglich.'
				});
			}
			return fail(500, {
				fehler: 'Rückgängig machen hat nicht geklappt. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/?meldung=rueckgaengig&id=${id}`);
	}
};
