// Paket 13 «Privatsphäre & Effekte»: nickname, motto (3 per character type), which card fields the team
// sees (opt-in per field, private data never), and the effect intensity of figures and auras.
// Every form is checked on the server; unknown or private fields in a forged form are ignored.
import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { ardorDaten } from '#lib/server/ardorKarte.js';
import {
	EFFEKTE,
	charakterInfo,
	effekteFuer,
	leitspruchIndex,
	pruefeSpitzname,
	sichtbarkeitFuer
} from '#lib/ardor.js';
import { nimmtTeil } from '#lib/rangliste.js';
import { FELDER, sichtbarkeitAusForm, teamAnsicht } from '#lib/sichtbarkeit.js';

const FEHLER = 'Das konnte nicht gespeichert werden. Bitte versuche es nochmals.';
const zurueck = (meldung) => redirect(303, `/profil/sichtbarkeit?meldung=${meldung}`);

export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const { karte } = await ardorDaten(spieler);
	const sichtbarkeit = sichtbarkeitFuer(spieler);
	const c = charakterInfo(spieler);
	return {
		spitzname: spieler.ardor?.profil?.spitzname ?? '',
		name: spieler.name,
		leitsprueche: c.leitsprueche,
		leitspruch: leitspruchIndex(spieler),
		typ: c.haupt ? `${c.haupt.name} · ${c.haupt.titel}` : null,
		felder: FELDER.map((f) => ({ ...f, an: sichtbarkeit[f.id], wert: karte[f.id] ?? null })),
		team: teamAnsicht(karte, sichtbarkeit),
		rangliste: nimmtTeil(spieler),
		effekte: effekteFuer(spieler),
		effektNamen: EFFEKTE,
		meldung: url.searchParams.get('meldung')
	};
}

export const actions = {
	spitzname: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const eingabe = String((await request.formData()).get('spitzname') ?? '');
		const r = pruefeSpitzname(eingabe);
		if (!r.gueltig) return fail(400, { spitzname: eingabe, fehlerSpitzname: r.fehler });
		if (!(await db.setzeArdor(spieler._id, { 'profil.spitzname': r.wert }))) {
			return fail(500, { spitzname: eingabe, fehlerSpitzname: FEHLER });
		}
		zurueck('spitzname');
	},

	leitspruch: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const i = Number((await request.formData()).get('leitspruch'));
		if (!charakterInfo(spieler).getestet || ![0, 1, 2].includes(i)) {
			return fail(400, { fehlerLeitspruch: 'Bitte wähle einen der drei Leitsprüche.' });
		}
		if (!(await db.setzeArdor(spieler._id, { 'profil.leitspruch': i }))) {
			return fail(500, { fehlerLeitspruch: FEHLER });
		}
		zurueck('leitspruch');
	},

	sichtbarkeit: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const s = sichtbarkeitAusForm(await request.formData());
		if (!(await db.setzeArdor(spieler._id, { 'profil.sichtbarkeit': s }))) {
			return fail(500, { fehlerSichtbarkeit: FEHLER });
		}
		zurueck('sichtbarkeit');
	},

	effekte: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const e = Number((await request.formData()).get('effekte'));
		if (![0, 1, 2].includes(e)) return fail(400, { fehlerEffekte: 'Bitte wähle eine Stufe.' });
		if (!(await db.setzeArdor(spieler._id, { 'kabine.effekte': e }))) {
			return fail(500, { fehlerEffekte: FEHLER });
		}
		zurueck('effekte');
	}
};
