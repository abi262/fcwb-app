import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { figurFuer } from '#lib/aussehen.js';
import { karteZuWerten, pruefeSpielerkarte } from '#lib/spielerkarte.js';

// Player card (Spieler-Scan part 2, README 4.1.11): optional, after the profile
export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const karte = spieler.karte ?? null;
	return {
		name: spieler.name,
		figurId: figurFuer(spieler),
		karte,
		werte: karteZuWerten(karte, spieler.profil.position),
		// message only if a card is really saved (the URL alone proves nothing)
		gespeichert: url.searchParams.get('meldung') === 'gespeichert' && Boolean(karte)
	};
}

// Default action without a query in the URL (same as /profil, finding G1)
export const actions = {
	default: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const { gueltig, werte, fehler, karte } = pruefeSpielerkarte(await request.formData());
		if (!gueltig) return fail(400, { werte, fehler });
		if (!(await db.setzeSpielerkarte(spieler._id, karte))) {
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Die Spielerkarte konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, '/profil/karte?meldung=gespeichert');
	}
};
