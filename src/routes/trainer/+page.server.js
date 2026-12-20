import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { meldungAusUrl } from '#lib/meldungen.js';
import { GELOESCHT_COOKIE, ZURUECKGESETZT_COOKIE } from '#lib/cookies.js';
import { zaehltAlsErledigt } from '#lib/status.js';
import { letzteWochen } from '#lib/tagebuch.js';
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
			total: einheiten.length,
			// Paket 08: last 4 weeks, only status, number of units and minutes (no private texts)
			wochen: letzteWochen(spieler, einheiten)
		});
	}

	// Title of a unit that was really deleted (set by the delete action). Read once, then removed,
	// so a reload or a manually typed URL shows no delete message.
	const geloeschtTitel = cookies.get(GELOESCHT_COOKIE) ?? null;
	if (geloeschtTitel) cookies.delete(GELOESCHT_COOKIE, { path: '/trainer' });

	// Same idea for the reset of the test data: only the action can trigger the message
	const zurueckgesetzt = cookies.get(ZURUECKGESETZT_COOKIE) === '1';
	if (zurueckgesetzt) cookies.delete(ZURUECKGESETZT_COOKIE, { path: '/trainer' });

	return {
		// only what the page shows: no profile, notes or review answers reach the browser (Paket 08)
		spieler: { _id: liste[0]._id, name: liste[0].name },
		einheiten: einheitenErster,
		uebersicht,
		meldung:
			zurueckgesetzt && url.searchParams.get('meldung') === 'zurueckgesetzt'
				? { text: RESET_MELDUNG, typ: 'erfolg' }
				: meldungAusUrl(url, einheitenErster, geloeschtTitel),
		// ?zuruecksetzen=1 shows the confirmation step before the reset
		zuruecksetzenBestaetigen: url.searchParams.get('zuruecksetzen') === '1'
	};
}

const RESET_MELDUNG =
	'Testdaten zurückgesetzt: Alle Spieler und Einheiten sind wieder wie am Anfang.';

export const actions = {
	// Prototype only (usability test Runde 2, README 3.4.1): same state as `npm run seed`,
	// usable on the test day without laptop. Only reachable via the confirmation step.
	zuruecksetzen: async ({ cookies }) => {
		const ok = await db.setzeTestdatenZurueck();
		if (!ok) {
			return fail(500, {
				fehler: 'Die Testdaten konnten nicht zurückgesetzt werden. Bitte versuche es nochmals.'
			});
		}
		cookies.set(ZURUECKGESETZT_COOKIE, '1', {
			path: '/trainer',
			maxAge: 60,
			httpOnly: true,
			sameSite: 'lax'
		});
		redirect(303, '/trainer?meldung=zurueckgesetzt');
	}
};
