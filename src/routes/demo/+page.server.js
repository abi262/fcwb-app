// Paket 21: own demo per test person (start, continue, reset). The key of the demo stays in an httpOnly
// cookie of this device; every action only ever touches the demo of this key.
import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DEMO_COOKIE, SPIELER_COOKIE } from '#lib/cookies.js';
import { SPIELER_COOKIE_OPTIONEN } from '#lib/server/spieler.js';
import { heute } from '#lib/server/heute.js';
import { datumInZuerich } from '#lib/planung.js';
import {
	DEMO_COOKIE_OPTIONEN,
	DEMO_MAX,
	DEMO_VORLAGEN,
	neuerSchluessel,
	pruefsumme
} from '#lib/server/demo.js';

const hashAus = (cookies) => {
	const schluessel = cookies.get(DEMO_COOKIE);
	return schluessel ? pruefsumme(schluessel) : null;
};
const startZeit = () => ({ tag: heute(), heuteIso: datumInZuerich() });

export async function load({ cookies, url }) {
	if (!db.demoAktiv) error(404, 'Eigene Demos gibt es nur in der Testversion.');
	const demo = await db.getDemo(hashAus(cookies));
	if (!demo) redirect(303, '/wer-bist-du');
	return {
		titel: DEMO_VORLAGEN[demo.demo.vorlage]?.titel ?? 'Demo',
		ablauf: demo.demo.ablauf,
		bestaetigen: url.searchParams.get('zuruecksetzen') === '1',
		zurueckgesetzt: url.searchParams.get('meldung') === 'zurueckgesetzt'
	};
}

export const actions = {
	starten: async ({ request, cookies }) => {
		if (!db.demoAktiv) error(404, 'Eigene Demos gibt es nur in der Testversion.');
		const vorlage = String((await request.formData()).get('vorlage') ?? '');
		if (!Object.hasOwn(DEMO_VORLAGEN, vorlage)) {
			error(400, 'Diese Vorlage gibt es nicht.');
		}
		const schluessel = neuerSchluessel();
		const id = await db.starteDemo(vorlage, {
			schluesselHash: pruefsumme(schluessel),
			alterHash: hashAus(cookies),
			...startZeit()
		});
		if (id === 'voll') {
			error(503, `Im Moment laufen schon ${DEMO_MAX} Demos. Bitte versuche es später nochmals.`);
		}
		if (!id) error(503, 'Die Demo konnte nicht gestartet werden. Bitte versuche es nochmals.');
		cookies.set(DEMO_COOKIE, schluessel, DEMO_COOKIE_OPTIONEN);
		cookies.set(SPIELER_COOKIE, id, SPIELER_COOKIE_OPTIONEN);
		redirect(303, vorlage === 'neu' ? '/einfuehrung' : '/');
	},

	fortsetzen: async ({ cookies }) => {
		const demo = await db.getDemo(hashAus(cookies));
		if (!demo) redirect(303, '/wer-bist-du?meldung=demo-beendet');
		cookies.set(SPIELER_COOKIE, demo._id, SPIELER_COOKIE_OPTIONEN);
		redirect(303, demo.profil ? '/' : '/einfuehrung');
	},

	zuruecksetzen: async ({ cookies }) => {
		const hash = hashAus(cookies);
		const demo = await db.getDemo(hash);
		if (!demo) redirect(303, '/wer-bist-du?meldung=demo-beendet');
		if (!(await db.setzeDemoZurueck(hash, startZeit()))) {
			return fail(500, {
				fehler: 'Deine Demo konnte nicht zurückgesetzt werden. Bitte versuche es nochmals.'
			});
		}
		cookies.set(SPIELER_COOKIE, demo._id, SPIELER_COOKIE_OPTIONEN);
		redirect(303, '/demo?meldung=zurueckgesetzt');
	}
};
