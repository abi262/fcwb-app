// Paket 13 «Persönliche Ziele»: one main goal and two secondary goals, private (never in the team view or
// an export), changeable at any time. The app suggests a goal from the existing data; it is taken over
// only when the player confirms it (action «vorschlag»). Goals give no points.
import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { ardorDaten, entwicklungVon } from '#lib/server/ardorKarte.js';
import {
	ZIEL_OPTIONEN,
	pruefeZiele,
	standardZiele,
	zielVon,
	zielVorschlag
} from '#lib/entwicklung.js';

const FEHLER = 'Die Ziele konnten nicht gespeichert werden. Bitte versuche es nochmals.';

async function stand(spieler) {
	const gespeichert = spieler.ardor?.ziele ?? null;
	const ziele = gespeichert ?? standardZiele(spieler.profil?.position);
	const { einheiten } = await ardorDaten(spieler);
	const e = await entwicklungVon(spieler, einheiten);
	return { ziele, gespeichert: Boolean(gespeichert), vorschlag: zielVorschlag(ziele, e.attribute) };
}

export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const { ziele, gespeichert, vorschlag } = await stand(spieler);
	return {
		ziele,
		gespeichert,
		optionen: ZIEL_OPTIONEN.map(({ id, name }) => ({ id, name })),
		vorschlag: vorschlag ? { ...vorschlag, name: zielVon(vorschlag.ziel).name } : null,
		meldung: url.searchParams.get('meldung')
	};
}

export const actions = {
	speichern: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const r = pruefeZiele(await request.formData());
		if (!r.gueltig) return fail(400, { werte: r.werte, fehler: r.fehler });
		const gespeichert = await db.setzeArdor(spieler._id, {
			ziele: { ...r.ziele, geaendertAm: new Date() }
		});
		if (!gespeichert) return fail(500, { werte: r.werte, fehler: { allgemein: FEHLER } });
		redirect(303, '/profil/ziele?meldung=gespeichert');
	},

	// take over the suggestion as main goal: only the suggestion the server computes right now is accepted
	vorschlag: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const gewuenscht = String((await request.formData()).get('ziel') ?? '');
		const { ziele, vorschlag } = await stand(spieler);
		if (!vorschlag || vorschlag.ziel !== gewuenscht) {
			return fail(400, { fehler: { allgemein: 'Dieser Vorschlag gilt nicht mehr.' } });
		}
		const neu = { haupt: vorschlag.ziel, neben: ziele.neben, geaendertAm: new Date() };
		if (!(await db.setzeArdor(spieler._id, { ziele: neu }))) {
			return fail(500, { fehler: { allgemein: FEHLER } });
		}
		redirect(303, '/profil/ziele?meldung=vorschlag');
	}
};
