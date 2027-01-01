// Paket 21: introduction of ARDOR XI, only in the own demo. One step per URL (?schritt=…), so the browser
// back button works; every step can be skipped and the flow can be continued later.
import db from '#lib/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { ardorDaten } from '#lib/server/ardorKarte.js';
import { effekteFuer, erwachenStatus } from '#lib/ardor.js';
import { FIGUREN, figurBeschreibung, figurFuer, figurVon, figurZuteilen } from '#lib/aussehen.js';
import {
	EINFUEHRUNG_SCHRITTE,
	STARTPROFIL,
	einfuehrungSchritt,
	naechsterSchritt
} from '#lib/einfuehrung.js';
import { ZIEL_OPTIONEN, standardZiele, zielVon } from '#lib/entwicklung.js';
import { positionText } from '#lib/planung.js';
import { pruefeProfil } from '#lib/validation.js';

const FEHLER = 'Das konnte gerade nicht gespeichert werden. Bitte versuche es nochmals.';
const adresse = (schritt) => `/einfuehrung?schritt=${schritt}`;

// Shared sample players keep their profile: the introduction only writes into an own demo
async function demoSpieler(cookies) {
	const spieler = await gewaehlterSpieler(cookies, { profilNoetig: false });
	if (!spieler.demo) redirect(303, '/wer-bist-du');
	return spieler;
}

export async function load({ cookies, url }) {
	const spieler = await demoSpieler(cookies);
	const angefragt = url.searchParams.get('schritt');
	const schritt = einfuehrungSchritt(spieler, angefragt);
	if (angefragt && angefragt !== schritt) redirect(303, adresse(schritt));
	const mitKarte = schritt === 'karte' ? await ardorDaten(spieler) : null;
	return {
		schritt,
		schritte: EINFUEHRUNG_SCHRITTE,
		nr: EINFUEHRUNG_SCHRITTE.findIndex((s) => s.id === schritt) + 1,
		profil: spieler.profil,
		figur: figurFuer(spieler),
		figuren: FIGUREN.map((f) => ({ id: f.id, beschreibung: figurBeschreibung(f.id) })),
		ziele: ZIEL_OPTIONEN.map(({ id, name }) => ({ id, name })),
		hauptziel: (spieler.ardor?.ziele ?? standardZiele(spieler.profil?.position)).haupt,
		erwachen: erwachenStatus(spieler),
		karte: mitKarte
			? { ...mitKarte.karte, position: positionText(spieler.profil) ?? mitKarte.karte.position }
			: null,
		level: mitKarte?.level ?? null,
		naechstesTrikot: mitKarte?.kabine.naechster
			? { name: mitKarte.kabine.naechster.rang.name, fehlen: mitKarte.kabine.naechster.fehlen }
			: null,
		effekte: effekteFuer(spieler)
	};
}

async function weiter(spieler, von, felder = {}) {
	const naechster = naechsterSchritt(von);
	const ok = await db.setzeArdor(spieler._id, {
		...felder,
		'einfuehrung.schritt': naechster ?? von,
		...(naechster ? {} : { 'einfuehrung.fertig': true })
	});
	if (!ok) return fail(500, { allgemein: FEHLER });
	redirect(303, naechster ? adresse(naechster) : '/');
}

export const actions = {
	// next step without an answer; also used by «Überspringen»
	weiter: async ({ request, cookies }) => {
		const spieler = await demoSpieler(cookies);
		const von = einfuehrungSchritt(spieler, String((await request.formData()).get('von') ?? ''));
		if (von === 'profil' && !spieler.profil && !(await db.setzeProfil(spieler._id, STARTPROFIL))) {
			return fail(500, { allgemein: FEHLER });
		}
		return weiter(spieler, von);
	},

	profil: async ({ request, cookies }) => {
		const spieler = await demoSpieler(cookies);
		const { werte, fehler, profil, gueltig } = pruefeProfil(await request.formData());
		if (!gueltig) return fail(400, { werte, fehler });
		if (!(await db.setzeProfil(spieler._id, profil))) {
			return fail(500, { werte, fehler: {}, allgemein: FEHLER });
		}
		return weiter(spieler, 'profil');
	},

	ziel: async ({ request, cookies }) => {
		const spieler = await demoSpieler(cookies);
		const haupt = String((await request.formData()).get('ziel') ?? '');
		if (!zielVon(haupt)) return fail(400, { allgemein: 'Bitte wähle ein Ziel.' });
		const bisher = spieler.ardor?.ziele ?? standardZiele(spieler.profil?.position);
		const neben = [...bisher.neben, ...ZIEL_OPTIONEN.map((z) => z.id)]
			.filter((id, i, liste) => id !== haupt && liste.indexOf(id) === i)
			.slice(0, 2);
		return weiter(spieler, 'ziel', { ziele: { haupt, neben, geaendertAm: new Date() } });
	},

	figur: async ({ request, cookies }) => {
		const spieler = await demoSpieler(cookies);
		const figur = String((await request.formData()).get('figur') ?? '');
		if (!figurVon(figur)) return fail(400, { allgemein: 'Bitte wähle eine Figur.' });
		return weiter(spieler, 'figur', {
			aussehen: { figur, selbstGewaehlt: figur !== figurZuteilen(spieler._id) }
		});
	},

	// leave the introduction; the step stays saved, «Heute» offers to continue
	spaeter: async ({ request, cookies }) => {
		const spieler = await demoSpieler(cookies);
		const von = einfuehrungSchritt(spieler, String((await request.formData()).get('von') ?? ''));
		if (!spieler.profil && !(await db.setzeProfil(spieler._id, STARTPROFIL))) {
			return fail(500, { allgemein: FEHLER });
		}
		if (!(await db.setzeArdor(spieler._id, { 'einfuehrung.schritt': von }))) {
			return fail(500, { allgemein: FEHLER });
		}
		redirect(303, '/');
	}
};
