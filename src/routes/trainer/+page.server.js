import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { meldungAusUrl } from '#lib/meldungen.js';
import { GELOESCHT_COOKIE } from '#lib/cookies.js';

// Trainer overview: all units of the player with their status
export async function load({ url, cookies }) {
	const [spieler, einheiten] = await Promise.all([db.getSpieler(), db.getEinheiten()]);

	if (!spieler || !einheiten) {
		error(
			503,
			'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.'
		);
	}

	// Title of a unit that was really deleted (set by the delete action). Read once, then removed,
	// so a reload or a manually typed URL shows no delete message.
	const geloeschtTitel = cookies.get(GELOESCHT_COOKIE) ?? null;
	if (geloeschtTitel) cookies.delete(GELOESCHT_COOKIE, { path: '/trainer' });

	return {
		spieler,
		einheiten,
		meldung: meldungAusUrl(url, einheiten, geloeschtTitel)
	};
}
