import db from '#lib/db.js';
import { DEMO_TEAM_HINWEIS } from '#lib/server/demo.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { kabine, rangVon, RANG_IDS, sammlung, STUFEN_15, trikotZulaessig } from '#lib/kabine.js';
import {
	DATEN_FEHLER,
	einheitenDerWoche,
	gewaehlterSpieler,
	planDieserWoche
} from '#lib/server/spieler.js';
import { anzeigeName, auraFuer, charakterInfo, EFFEKTE, effekteFuer } from '#lib/ardor.js';
import { figurFuer } from '#lib/aussehen.js';
import { TYPEN, TYP_IDS } from '#lib/charaktere.js';

// Kabine (README 4.1.5, Paket 15): figure in the equipped kit, season points, eight kit stages, auras,
// collection. One data source for points and ranks (kabine.js); auras, effects and announcements give no
// points. Re-wearing a lower kit never lowers the rank (`kabine.stand` keeps the highest one).
const BEREICHE = ['trikots', 'aura', 'sammlung'];

async function ladeKabine(cookies) {
	const spieler = await gewaehlterSpieler(cookies);
	const { woche, fehler } = await planDieserWoche(spieler);
	const einheiten = await einheitenDerWoche(spieler, woche);
	if (fehler || !einheiten) error(503, DATEN_FEHLER);
	return { spieler, einheiten, ...kabine(spieler, einheiten) };
}

const bereitsGeteilt = (spieler) => spieler.ardor?.kabine?.geteilt ?? [];

export async function load({ url, cookies }) {
	const { spieler, einheiten, ...daten } = await ladeKabine(cookies);
	const bereich = BEREICHE.includes(url.searchParams.get('bereich'))
		? url.searchParams.get('bereich')
		: 'trikots';
	const c = charakterInfo(spieler);
	// The message is only shown if it matches the jersey that is really equipped
	const angelegt = url.searchParams.get('angelegt');
	const geteilt = bereitsGeteilt(spieler);
	return {
		...daten,
		bereich,
		spielerName: anzeigeName(spieler),
		rangTitel: STUFEN_15[daten.rang.id].titel,
		figur: figurFuer(spieler),
		aura: auraFuer(spieler),
		typ: c.haupt ? { name: c.haupt.name, titel: c.haupt.titel } : null,
		auren: TYPEN.map((t) => ({ id: t.id, name: t.name, aura: t.aura, farbe: t.farbe })),
		effekte: effekteFuer(spieler),
		effektNamen: EFFEKTE,
		sammlung: sammlung(spieler, einheiten),
		// highest rank can be shared with the team once, only by the player's own click
		teilbar:
			!spieler.demo && daten.rang.id !== 'E' && !geteilt.includes(daten.rang.id)
				? daten.rang
				: null,
		meldung:
			angelegt && angelegt === daten.ausgeruestet.id
				? `Trikot «${daten.ausgeruestet.name}» angelegt.`
				: ({
						aura: 'Aura gespeichert.',
						effekte: 'Effekte gespeichert.',
						geteilt: 'Dein Aufstieg steht jetzt in den Team-Ankündigungen.'
					}[url.searchParams.get('meldung')] ?? null)
	};
}

export const actions = {
	// Equip an unlocked jersey. Viewing or equipping never changes points.
	anlegen: async ({ request, cookies }) => {
		const rang = String((await request.formData()).get('rang') ?? '');
		const { spieler, punkte, rang: hoechster } = await ladeKabine(cookies);
		if (!trikotZulaessig(rang, punkte)) {
			return fail(400, { fehler: 'Dieses Trikot ist noch gesperrt.' });
		}
		if (!(await db.setzeTrikot(spieler._id, rang, hoechster.id))) {
			return fail(500, {
				fehler: 'Das Trikot konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/kabine?angelegt=${encodeURIComponent(rang)}`);
	},

	// main aura and secondary aura: any of the ten types, secondary optional and different from the main
	aura: async ({ request, cookies }) => {
		const form = await request.formData();
		const haupt = String(form.get('haupt') ?? '');
		const neben = String(form.get('neben') ?? 'keine');
		if (!TYP_IDS.includes(haupt) || (neben !== 'keine' && !TYP_IDS.includes(neben))) {
			return fail(400, { fehler: 'Bitte wähle eine Aura aus der Liste.' });
		}
		if (neben === haupt) {
			return fail(400, { fehler: 'Haupt- und Nebenaura müssen verschieden sein.' });
		}
		const spieler = await gewaehlterSpieler(cookies);
		const aura = { haupt, neben: neben === 'keine' ? null : neben };
		if (!(await db.setzeArdor(spieler._id, { 'kabine.aura': aura }))) {
			return fail(500, { fehler: 'Die Aura konnte nicht gespeichert werden.' });
		}
		redirect(303, '/kabine?bereich=aura&meldung=aura');
	},

	effekte: async ({ request, cookies }) => {
		const e = Number((await request.formData()).get('effekte'));
		if (![0, 1, 2].includes(e)) return fail(400, { fehler: 'Bitte wähle eine Stufe.' });
		const spieler = await gewaehlterSpieler(cookies);
		if (!(await db.setzeArdor(spieler._id, { 'kabine.effekte': e }))) {
			return fail(500, { fehler: 'Die Effekte konnten nicht gespeichert werden.' });
		}
		redirect(303, '/kabine?meldung=effekte');
	},

	// Team announcement of a reached rank: only by the player's own click (consent), once per rank,
	// only ranks really reached. The text names rank and kit, no points, no comparison with others.
	teilen: async ({ request, cookies }) => {
		const id = String((await request.formData()).get('rang') ?? '');
		const { spieler, punkte } = await ladeKabine(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const geteilt = bereitsGeteilt(spieler);
		if (!rangVon(id) || id === 'E' || !trikotZulaessig(id, punkte) || geteilt.includes(id)) {
			return fail(400, { fehler: 'Dieser Aufstieg kann nicht geteilt werden.' });
		}
		const r = rangVon(id);
		const text = `${anzeigeName(spieler)} hat Rang ${r.id} «${r.name}» erreicht.`;
		const neu = [...geteilt, id].filter((x) => RANG_IDS.includes(x));
		if (
			!(await db.erstelleAnkuendigung({ text, umfrage: null, art: 'aufstieg' })) ||
			!(await db.setzeArdor(spieler._id, { 'kabine.geteilt': neu }))
		) {
			return fail(500, { fehler: 'Das Teilen hat nicht geklappt. Bitte versuche es nochmals.' });
		}
		redirect(303, '/kabine?meldung=geteilt');
	}
};
