import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { fortschritt } from '#lib/belohnung.js';
import { pauseMeldung } from '#lib/meldungen.js';
import { tagebuch } from '#lib/tagebuch.js';
import { einheitenDerWoche, gewaehlterSpieler, planDieserWoche } from '#lib/server/spieler.js';

// Progress page: level, weekly streak, badges and the pause week (README 4.1.1)
export async function load({ url, cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	const { woche, fehler } = await planDieserWoche(spieler);
	const einheiten = await einheitenDerWoche(spieler, woche);
	if (fehler || !einheiten) {
		error(
			503,
			'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.'
		);
	}
	return {
		...fortschritt(spieler, einheiten),
		tagebuch: tagebuch(spieler, einheiten),
		meldung: pauseMeldung(url, Boolean(spieler.pauseDieseWoche))
	};
}

export const actions = {
	// Pause week on/off (injured, ill): the streak pauses instead of breaking
	pause: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const wert = (await request.formData()).get('pause');
		if (wert !== 'an' && wert !== 'aus') {
			return fail(400, { fehler: 'Ungültige Eingabe. Bitte versuche es nochmals.' });
		}
		const ok = await db.setzePause(spieler._id, wert === 'an');
		if (!ok) {
			return fail(500, {
				fehler: 'Die Pause konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/fortschritt?meldung=pause-${wert}`);
	}
};
