// Paket 14 «Das Erwachen»: voluntary start with story, twelve questions, figure, pact and reveal.
// Every step is its own URL (?schritt=…), so the flow can be left at any time («Später») and resumed.
// All changes are form actions with server-side checks; they only write below `spieler.ardor` and never
// change units, XP or season points.
import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { einheitenDerWoche, gewaehlterSpieler, planDieserWoche } from '#lib/server/spieler.js';
import { heute } from '#lib/server/heute.js';
import { SKALA, TYPEN, fragenFuer, tagesimpuls, typVon } from '#lib/charaktere.js';
import {
	ABSICHTEN,
	PAKT_SATZ,
	SIEGEL_STUFEN,
	SZENE,
	antwortSetzen,
	anzahlFuer,
	charakterSpeichern,
	entwurf,
	ergebnis,
	frageErlaubt,
	fortsetzen,
	umfangWechseln
} from '#lib/erwachen.js';
import { FIGUREN, figurBeschreibung, figurFuer, figurVon, figurZuteilen } from '#lib/aussehen.js';
import { ZIEL_OPTIONEN, standardZiele, zielVon } from '#lib/entwicklung.js';
import { RAENGE, kabine } from '#lib/kabine.js';
import { einfuehrungOffen } from '#lib/einfuehrung.js';

const SCHRITTE = [
	'start',
	'geschichte',
	'szene',
	'frage',
	'wahl',
	'figur',
	'pakt',
	'enthuellung',
	'kraefte',
	'evolution',
	'mission',
	'spaeter'
];
const NACH_TEST = ['figur', 'pakt', 'enthuellung', 'kraefte', 'evolution', 'mission'];
const WOCHENTAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const SPEICHER_FEHLER = 'Das konnte gerade nicht gespeichert werden. Bitte versuche es nochmals.';

const ziel = (schritt, extra = '') => `/erwachen?schritt=${schritt}${extra}`;

const typInfo = (t) =>
	t && {
		id: t.id,
		name: t.name,
		titel: t.titel,
		element: t.element,
		farbe: t.farbe,
		aura: t.aura,
		ecken: t.ecken,
		staerke: t.staerke,
		potenzial: t.potenzial,
		faehigkeit: t.faehigkeit,
		geschichte: t.geschichte,
		leitspruch: t.leitsprueche[0]
	};

export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const e = entwurf(spieler);
	const anzahl = anzahlFuer(e);
	const charakter = spieler.ardor?.charakter ?? null;
	const getestet = Boolean(typVon(charakter?.haupttyp));
	const angefragt = url.searchParams.get('schritt');
	const schritt = SCHRITTE.includes(angefragt) ? angefragt : fortsetzen(spieler);

	// steps after the test need a character; a manipulated or old link leads back to the start
	if (NACH_TEST.includes(schritt) && !getestet) redirect(303, ziel('start'));

	let frage = null;
	if (schritt === 'frage') {
		const nr = Number(url.searchParams.get('frage') ?? Math.min(e.antworten.length + 1, anzahl));
		if (!frageErlaubt(e, nr)) {
			redirect(303, ziel('frage', `&frage=${Math.min(e.antworten.length + 1, anzahl)}`));
		}
		const f = fragenFuer(e.umfang)[nr - 1];
		frage = {
			nr,
			titel: f.titel,
			text: f.frage,
			art: f.art,
			optionen: f.art === 'szenario' ? f.optionen : SKALA,
			gewaehlt: e.antworten[nr - 1] ?? null
		};
	}

	let wahl = null;
	if (schritt === 'wahl') {
		const r = ergebnis(e, charakter?.ursprung);
		if (!r) redirect(303, ziel('frage'));
		if (!r.wahl) redirect(303, ziel(getestet ? 'mission' : 'start'));
		wahl = {
			art: r.wahl.art,
			typen: r.wahl.typen.map((id) => typInfo(typVon(id))),
			haupttyp: typInfo(typVon(r.wahl.haupttyp))
		};
	}

	// the real rank of the season points (same source as Kabine), only shown on the mission page
	let rang = null;
	let kit = 'E';
	if (schritt === 'mission' || schritt === 'enthuellung') {
		const { woche } = await planDieserWoche(spieler);
		const k = kabine(spieler, (await einheitenDerWoche(spieler, woche)) ?? []);
		rang = `${k.rang.id} · ${k.rang.name}`;
		// the figure appears in the kit the player really wears (goalkeepers in their own colours)
		kit = k.ausgeruestet.figurKit;
	}

	const position = spieler.profil?.position ?? null;
	const ziele = spieler.ardor?.ziele ?? standardZiele(position);
	const tag = WOCHENTAGE.indexOf(heute());

	return {
		schritt,
		// Paket 21: during the introduction the end of the Erwachen leads back to it
		weiterZu: einfuehrungOffen(spieler)
			? {
					href: `/einfuehrung?schritt=${getestet ? 'figur' : 'erwachen'}`,
					text: 'Weiter in der Einführung'
				}
			: { href: '/', text: 'Zur Wochenübersicht' },
		name: spieler.ardor?.profil?.spitzname || spieler.name,
		status: e.status,
		modus: e.modus,
		aim: e.aim,
		beantwortet: e.antworten.length,
		umfang: e.umfang ?? 'voll',
		anzahl,
		absichten: ABSICHTEN,
		szene: e.aim === null ? null : SZENE[e.aim],
		paktSatz: PAKT_SATZ[e.aim ?? 3],
		frage,
		wahl,
		getestet,
		haupt: typInfo(typVon(charakter?.haupttyp)),
		neben: typInfo(typVon(charakter?.nebentyp)),
		wiederholungen: charakter?.wiederholungen?.length ?? 0,
		figur: figurFuer(spieler),
		kit,
		figuren: FIGUREN.map((f) => ({ id: f.id, nr: f.nr, beschreibung: figurBeschreibung(f.id) })),
		zielOptionen: ZIEL_OPTIONEN.map(({ id, name }) => ({ id, name })),
		hauptziel: ziele.haupt,
		pakt: spieler.ardor?.pakt ?? null,
		missionAm: e.missionAm,
		rang,
		tagesimpuls: tagesimpuls(charakter?.haupttyp, tag),
		stufen: RAENGE.map((r, i) => ({
			id: r.id,
			ab: r.ab,
			name: SIEGEL_STUFEN[i][0],
			text: SIEGEL_STUFEN[i][1]
		})),
		alleTypen: TYPEN.length
	};
}

async function speichern(spieler, felder) {
	if (!(await db.setzeArdor(spieler._id, felder))) {
		return fail(500, { fehler: SPEICHER_FEHLER });
	}
	return null;
}

// Save the evaluated character; the raw answers of the test are removed at the same time
async function abschliessen(spieler, e, haupttyp, nebentyp) {
	const wiederholung = e.modus === 'wiederholung';
	const charakter = charakterSpeichern(spieler.ardor?.charakter, haupttyp, nebentyp);
	const fehler = await speichern(spieler, {
		charakter,
		'erwachen.status': 'fertig',
		'erwachen.antworten': [],
		'erwachen.modus': 'erst',
		'erwachen.gewaehlterHaupt': null
	});
	if (fehler) return fehler;
	redirect(303, wiederholung ? ziel('enthuellung', '&neu=wiederholung') : ziel('figur'));
}

export const actions = {
	// Paket 22: 9 or 12 questions, then the story or the first open question
	umfang: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const daten = await request.formData();
		const umfang = String(daten.get('umfang') ?? '');
		if (!['kurz', 'voll'].includes(umfang)) {
			return fail(400, { fehler: 'Bitte wähle 9 oder 12 Fragen.' });
		}
		const e = entwurf(spieler);
		if (e.modus !== 'wiederholung' && typVon(spieler.ardor?.charakter?.haupttyp)) {
			return fail(409, { fehler: 'Dein Erwachen ist abgeschlossen. Starte eine Wiederholung.' });
		}
		const neu = umfangWechseln(e, umfang);
		const fehler = await speichern(spieler, {
			'erwachen.umfang': neu.umfang,
			'erwachen.antworten': neu.antworten,
			'erwachen.gewaehlterHaupt': null
		});
		if (fehler) return fehler;
		redirect(303, ziel(daten.get('weiter') === 'geschichte' ? 'geschichte' : 'frage'));
	},

	// the answer in the tunnel (Mut, Ruhe, Zusammenhalt): only changes the story and the pact sentence
	geschichte: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const aim = Number((await request.formData()).get('aim'));
		if (![0, 1, 2].includes(aim)) return fail(400, { fehler: 'Bitte wähle eine Antwort.' });
		const e = entwurf(spieler);
		const fehler = await speichern(spieler, {
			'erwachen.aim': aim,
			...(e.status === 'fertig' ? {} : { 'erwachen.status': 'begonnen' })
		});
		if (fehler) return fehler;
		redirect(303, ziel('szene'));
	},

	antwort: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const daten = await request.formData();
		const e = entwurf(spieler);
		if (e.modus !== 'wiederholung' && typVon(spieler.ardor?.charakter?.haupttyp)) {
			// the first test is done: a repetition has to be started explicitly
			return fail(409, { fehler: 'Dein Erwachen ist abgeschlossen. Starte eine Wiederholung.' });
		}
		const r = antwortSetzen(e, daten.get('frage'), daten.get('wert'));
		if (!r.gueltig) return fail(400, { fehler: 'Bitte wähle eine der Antworten.' });
		const fehler = await speichern(spieler, {
			'erwachen.antworten': r.antworten,
			'erwachen.gewaehlterHaupt': null,
			...(e.status === 'fertig' ? {} : { 'erwachen.status': 'begonnen' })
		});
		if (fehler) return fehler;
		const nr = Number(daten.get('frage'));
		const anzahl = anzahlFuer(e);
		if (r.antworten.length < anzahl || nr < anzahl) {
			redirect(303, ziel('frage', `&frage=${Math.min(nr + 1, r.antworten.length + 1)}`));
		}
		const ende = ergebnis(
			{ ...e, antworten: r.antworten, gewaehlterHaupt: null },
			spieler.ardor?.charakter?.ursprung
		);
		if (!ende) error(500, SPEICHER_FEHLER);
		if (ende.wahl) redirect(303, ziel('wahl'));
		return abschliessen(spieler, e, ende.haupttyp, ende.nebentyp);
	},

	// tie: the player chooses; only a type of the offered group is accepted
	wahl: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const typ = String((await request.formData()).get('typ') ?? '');
		const e = entwurf(spieler);
		const ursprung = spieler.ardor?.charakter?.ursprung;
		const r = ergebnis(e, ursprung);
		if (!r?.wahl || !r.wahl.typen.includes(typ)) {
			return fail(400, { fehler: 'Bitte wähle einen der angebotenen Typen.' });
		}
		if (r.wahl.art === 'neben') return abschliessen(spieler, e, r.wahl.haupttyp, typ);
		const weiter = ergebnis({ ...e, gewaehlterHaupt: typ }, ursprung);
		if (weiter.wahl) {
			const fehler = await speichern(spieler, { 'erwachen.gewaehlterHaupt': typ });
			if (fehler) return fehler;
			redirect(303, ziel('wahl'));
		}
		return abschliessen(spieler, e, weiter.haupttyp, weiter.nebentyp);
	},

	// figure and private season goal; the figure is independent of the answers
	figur: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const daten = await request.formData();
		const figur = String(daten.get('figur') ?? '');
		const hauptziel = String(daten.get('ziel') ?? '');
		if (!figurVon(figur) || !zielVon(hauptziel)) {
			return fail(400, { fehler: 'Bitte wähle eine Figur und ein Ziel.' });
		}
		const bisher = spieler.ardor?.ziele ?? standardZiele(spieler.profil?.position);
		let neben = bisher.neben.filter((z) => z !== hauptziel);
		if (neben.length < 2) {
			const ersatz = ZIEL_OPTIONEN.map((z) => z.id).filter(
				(id) => id !== hauptziel && !neben.includes(id)
			);
			neben = [...neben, ...ersatz].slice(0, 2);
		}
		const fehler = await speichern(spieler, {
			aussehen: { figur, selbstGewaehlt: figur !== figurZuteilen(spieler._id) },
			ziele: { haupt: hauptziel, neben, geaendertAm: new Date() }
		});
		if (fehler) return fehler;
		if (daten.get('weiter') === 'profil') redirect(303, '/profil?meldung=figur');
		redirect(303, spieler.ardor?.pakt?.besiegelt ? ziel('mission') : ziel('pakt'));
	},

	// symbolic pact: only how it was confirmed is stored (no biometrics, no press data)
	pakt: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const daten = await request.formData();
		const art = String(daten.get('art') ?? '');
		if (!['halten', 'tastatur', 'klick'].includes(art)) {
			return fail(400, { fehler: 'Der Pakt konnte nicht besiegelt werden.' });
		}
		const fehler = await speichern(spieler, {
			pakt: { besiegelt: true, am: new Date(), art },
			'erwachen.status': 'fertig'
		});
		if (fehler) return fehler;
		redirect(303, ziel('enthuellung', `&pakt=1${daten.get('klang') === 'ja' ? '&klang=1' : ''}`));
	},

	ohnePakt: async ({ request, cookies }) => {
		await gewaehlterSpieler(cookies);
		const klang = (await request.formData()).get('klang') === 'ja';
		redirect(303, ziel('enthuellung', klang ? '&klang=1' : ''));
	},

	// first voluntary mission: a moment of reflection, 0 points, 0 XP
	mission: async ({ cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const fehler = await speichern(spieler, { 'erwachen.missionAm': new Date() });
		if (fehler) return fehler;
		redirect(303, ziel('mission', '&meldung=mission'));
	},

	// leave the flow; nothing is lost, nothing is counted
	spaeter: async ({ cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (!typVon(spieler.ardor?.charakter?.haupttyp)) {
			const fehler = await speichern(spieler, { 'erwachen.status': 'verschoben' });
			if (fehler) return fehler;
		}
		redirect(303, ziel('spaeter'));
	},

	// repeat the test later in the season: the Ursprung stays, only the second type can change
	wiederholen: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (!typVon(spieler.ardor?.charakter?.haupttyp)) redirect(303, ziel('start'));
		const fehler = await speichern(spieler, {
			'erwachen.modus': 'wiederholung',
			'erwachen.umfang': (await request.formData()).get('umfang') === 'kurz' ? 'kurz' : 'voll',
			'erwachen.antworten': [],
			'erwachen.gewaehlterHaupt': null
		});
		if (fehler) return fehler;
		redirect(303, ziel('frage', '&frage=1'));
	},

	// stop a repetition: the saved types stay unchanged
	wiederholungAbbrechen: async ({ cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const fehler = await speichern(spieler, {
			'erwachen.modus': 'erst',
			'erwachen.antworten': [],
			'erwachen.gewaehlterHaupt': null
		});
		if (fehler) return fehler;
		redirect(303, '/profil');
	}
};
