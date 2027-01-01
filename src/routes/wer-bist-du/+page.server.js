import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DEMO_COOKIE, SPIELER_COOKIE } from '#lib/cookies.js';
import { DEMO_VORLAGEN, pruefsumme } from '#lib/server/demo.js';
import { DATEN_FEHLER, SPIELER_COOKIE_OPTIONEN } from '#lib/server/spieler.js';

// Player selection without a password (prototype with sample data, README 4.1.2)
// Paket 21: in test and preview databases everybody can start an own, separate demo first.
export async function load({ cookies, url }) {
	const liste = await db.getSpielerListe();
	if (!liste) error(503, DATEN_FEHLER);
	const schluessel = cookies.get(DEMO_COOKIE);
	const demo = schluessel ? await db.getDemo(pruefsumme(schluessel)) : null;
	return {
		demoAktiv: db.demoAktiv,
		demo: demo ? { titel: DEMO_VORLAGEN[demo.demo.vorlage]?.titel ?? 'Demo' } : null,
		vorlagen: Object.entries(DEMO_VORLAGEN).map(([id, v]) => ({
			id,
			titel: v.titel,
			text: v.text
		})),
		beendet: url.searchParams.get('meldung') === 'demo-beendet' && !demo,
		// the sample squad only fills the line-up of the trainer, it is no profile to choose
		spieler: liste.filter((s) => !s.nurKader).map((s) => ({ _id: s._id, name: s.name })),
		aktuellId: cookies.get(SPIELER_COOKIE) ?? null
	};
}

// The only action of this page, so it is the default action: the form posts to /wer-bist-du
// without "?/waehlen". On Netlify "/?/waehlen" stayed in the address bar after the redirect
// (finding G1); without a query in the POST URL nothing can stay.
export const actions = {
	default: async ({ request, cookies }) => {
		const id = (await request.formData()).get('id')?.toString() ?? '';
		const spieler = await db.getSpieler(id);
		// a demo opens only with the key of its device (/demo), never with its id
		if (!spieler || spieler.demo) {
			return fail(404, { fehler: 'Diesen Spieler gibt es nicht. Bitte wähle nochmals.' });
		}
		cookies.set(SPIELER_COOKIE, spieler._id, SPIELER_COOKIE_OPTIONEN);
		// First start: profile first, then the weekly overview
		redirect(303, spieler.profil ? '/' : '/profil');
	}
};
