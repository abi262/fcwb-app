import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { pruefeProfil } from '#lib/validation.js';
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { ardorDaten } from '#lib/server/ardorKarte.js';
import { teamAnsicht } from '#lib/sichtbarkeit.js';
import { effekteFuer, erwachenStatus, sichtbarkeitFuer } from '#lib/ardor.js';
import { positionText } from '#lib/planung.js';
import { PROFIL_COOKIE } from '#lib/cookies.js';
import { zielVon } from '#lib/entwicklung.js';
import { SPIELERTYP } from '#lib/spielerkarte.js';

const ANSICHTEN = ['karte', 'ganz', 'team'];
const MELDUNGEN = {
	figur: 'Figur gespeichert. Dein Spielertyp bleibt gleich.',
	sichtbarkeit: 'Sichtbarkeit gespeichert.',
	leitspruch: 'Leitspruch gespeichert.',
	spitzname: 'Spitzname gespeichert.'
};

// Player profile (README 4.1.2): shown on the first start, can be changed later.
// Paket 13: once the profile exists, the page starts with the ARDOR XI player card and five areas.
export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies, { profilNoetig: false });
	if (!spieler.profil) return { spieler, ardor: null };

	const { karte, level, kabine } = await ardorDaten(spieler);
	const sichtbarkeit = sichtbarkeitFuer(spieler);
	const ziele = spieler.ardor?.ziele ?? null;
	const ansicht = url.searchParams.get('ansicht');
	return {
		spieler,
		ardor: {
			ansicht: ANSICHTEN.includes(ansicht) ? ansicht : 'karte',
			// the role of a defender only on the own card; the team sees the position only when released
			karte: { ...karte, position: positionText(spieler.profil) },
			stufen: kabine.raenge.map((r) => ({
				id: r.id,
				name: r.name,
				farbe: r.farbe,
				kit: r.figurKit,
				zustand: r.id === karte.trikot ? 'angelegt' : r.frei ? 'frei' : 'gesperrt',
				fehlen: r.fehlen
			})),
			// what teammates see: name and figure always, the kit and aura as a look, released fields only
			team: {
				...teamAnsicht(karte, sichtbarkeit),
				trikot: karte.trikot,
				figurKit: sichtbarkeit.position ? karte.figurKit : karte.trikot,
				aura: karte.aura
			},
			level,
			effekte: effekteFuer(spieler),
			punkte: kabine.punkte,
			erwachen: erwachenStatus(spieler),
			hauptziel: zielVon(ziele?.haupt)?.name ?? null,
			trainingsstil: SPIELERTYP[spieler.karte?.typ]?.name ?? null,
			meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
		}
	};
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
		// R2-6: «Heute» confirms the saved profile; a cookie keeps the address clean (finding G1)
		cookies.set(PROFIL_COOKIE, '1', { path: '/', maxAge: 60, httpOnly: true, sameSite: 'lax' });
		redirect(303, '/');
	}
};
