import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { pruefeProfil } from '#lib/validation.js';
import { einheitenDerWoche, gewaehlterSpieler, planDieserWoche } from '#lib/server/spieler.js';
import { kabine } from '#lib/kabine.js';
import { POSITION_LABEL } from '#lib/planung.js';
import { SPIELERTYP } from '#lib/spielerkarte.js';

// Player profile (README 4.1.2): shown on the first start, can be changed later
export async function load({ cookies }) {
	const spieler = await gewaehlterSpieler(cookies, { profilNoetig: false });
	// Paket 08: player card on top (jersey, rank, position, type), only once the profile exists
	let karte = null;
	if (spieler.profil) {
		const { woche } = await planDieserWoche(spieler);
		const einheiten = (await einheitenDerWoche(spieler, woche)) ?? [];
		const k = kabine(spieler, einheiten);
		karte = {
			bild: k.ausgeruestet.bild,
			trikot: k.ausgeruestet.name,
			punkte: k.punkte,
			rang: k.rang.name,
			naechster: k.naechster ? { name: k.naechster.rang.name, ab: k.naechster.rang.ab } : null,
			position: POSITION_LABEL[spieler.profil.position],
			typ: SPIELERTYP[spieler.karte?.typ]?.name ?? null
		};
	}
	return { spieler, karte };
}

// Default action (the page has only this one): the form posts to /profil without "?/speichern",
// so the redirect to "/" stays clean on Netlify too (finding G1, see wer-bist-du)
export const actions = {
	default: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies, { profilNoetig: false });
		const { werte, fehler, profil, gueltig } = pruefeProfil(await request.formData());
		if (!gueltig) {
			return fail(400, { werte, fehler });
		}
		if (!(await db.setzeProfil(spieler._id, profil))) {
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Das Profil konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, '/');
	}
};
