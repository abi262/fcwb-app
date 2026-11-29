import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { meldungAusUrl } from '#lib/meldungen.js';

// Trainer overview: all units of the player with their status
export async function load({ url }) {
	const [spieler, einheiten] = await Promise.all([db.getSpieler(), db.getEinheiten()]);

	if (!spieler || !einheiten) {
		error(503, 'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.');
	}

	return {
		spieler,
		einheiten,
		meldung: meldungAusUrl(url, einheiten)
	};
}
