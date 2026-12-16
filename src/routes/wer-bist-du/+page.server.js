import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { DATEN_FEHLER, SPIELER_COOKIE_OPTIONEN } from '#lib/server/spieler.js';

// Player selection without a password (prototype with sample data, README 4.1.2)
export async function load({ cookies }) {
	const liste = await db.getSpielerListe();
	if (!liste) error(503, DATEN_FEHLER);
	return {
		spieler: liste.map((s) => ({ _id: s._id, name: s.name })),
		aktuellId: cookies.get(SPIELER_COOKIE) ?? null
	};
}

// The only action of this page, so it is the default action: the form posts to /wer-bist-du
// without "?/waehlen" (and without any other query). On Netlify, a redirect without its own query kept the query of the POST
// URL (finding G1: "/?/waehlen" in the address bar after the redirect).
export const actions = {
	default: async ({ request, cookies }) => {
		const id = (await request.formData()).get('id')?.toString() ?? '';
		const spieler = await db.getSpieler(id);
		if (!spieler) {
			return fail(404, { fehler: 'Diesen Spieler gibt es nicht. Bitte wähle nochmals.' });
		}
		cookies.set(SPIELER_COOKIE, spieler._id, SPIELER_COOKIE_OPTIONEN);
		// First start: profile first, then the weekly overview
		redirect(303, spieler.profil ? '/' : '/profil');
	}
};
