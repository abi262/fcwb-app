import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { pruefeProfil } from '#lib/validation.js';
import { gewaehlterSpieler } from '#lib/server/spieler.js';

// Player profile (README 4.1.2): shown on the first start, can be changed later
export async function load({ cookies }) {
	const spieler = await gewaehlterSpieler(cookies, { profilNoetig: false });
	return { spieler };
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
