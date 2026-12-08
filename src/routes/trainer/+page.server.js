import db from '#lib/db.js';
import { error } from '@sveltejs/kit';
import { meldungAusUrl } from '#lib/meldungen.js';
import { GELOESCHT_COOKIE } from '#lib/cookies.js';
import { zaehltAlsErledigt } from '#lib/status.js';
import { DATEN_FEHLER, einheitenDerWoche, planDieserWoche } from '#lib/server/spieler.js';

// Trainer overview: all players with their training plan (README 4.1.2) and the units
// planned by hand for the first player (as before the plans existed)
export async function load({ url, cookies }) {
	const liste = await db.getSpielerListe();
	if (!liste || liste.length === 0) error(503, DATEN_FEHLER);

	const uebersicht = [];
	let einheitenErster = null;
	for (const spieler of liste) {
		const { woche, plan, fehler } = await planDieserWoche(spieler);
		const einheiten = await einheitenDerWoche(spieler, woche);
		if (fehler || !einheiten) error(503, DATEN_FEHLER);
		if (spieler === liste[0]) einheitenErster = einheiten;
		uebersicht.push({
			_id: spieler._id,
			name: spieler.name,
			position: spieler.profil?.position ?? null,
			plan,
			erledigt: einheiten.filter((e) => zaehltAlsErledigt(e.status)).length,
			total: einheiten.length
		});
	}

	// Title of a unit that was really deleted (set by the delete action). Read once, then removed,
	// so a reload or a manually typed URL shows no delete message.
	const geloeschtTitel = cookies.get(GELOESCHT_COOKIE) ?? null;
	if (geloeschtTitel) cookies.delete(GELOESCHT_COOKIE, { path: '/trainer' });

	return {
		spieler: liste[0],
		einheiten: einheitenErster,
		uebersicht,
		meldung: meldungAusUrl(url, einheitenErster, geloeschtTitel)
	};
}
