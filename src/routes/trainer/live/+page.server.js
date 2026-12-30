import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { randomUUID } from 'node:crypto';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { datumInZuerich } from '#lib/planung.js';
import { SPIELE, datumKurz } from '#lib/spielplan.js';
import { aktuellesSpielId, spielTermin } from '#lib/server/team.js';
import { berichtNachKorrektur } from '#lib/teamlogik.js';
import { KONFLIKT, revAus } from '#lib/trainerbereich.js';
import {
	KARTEN,
	LIVE_ARTEN,
	STANDARDS,
	berichtAusLive,
	pruefeAblauf,
	pruefeLiveEreignis,
	spielMinute,
	trainingsHinweis
} from '#lib/live.js';

// Paket 16 (B6): live mode. Clock from server time stamps (reload-safe), events as form actions, every
// form carries an id so a double click or a resent form changes nothing. After the final whistle the
// report is made from the events as a DRAFT; only «Bericht bestätigen» lets it count in the statistics.

const MELDUNGEN = {
	gestartet: 'Anpfiff. Die Uhr läuft auf dem Server weiter, auch beim Neuladen.',
	halbzeit: 'Halbzeit.',
	zweite: 'Zweite Halbzeit läuft.',
	abpfiff: 'Abpfiff. Erstelle jetzt den Spielbericht.',
	ereignis: 'Ereignis gespeichert.',
	korrigiert: 'Ereignis korrigiert.',
	geloescht: 'Ereignis gelöscht.',
	doppelt: 'Dieses Formular war schon gespeichert: nichts doppelt erfasst.',
	bericht: 'Spielbericht als Entwurf gespeichert. Er zählt erst nach der Bestätigung.',
	'bericht-korrigiert':
		'Der bestätigte Bericht wurde geändert: Er zählt erst wieder, wenn er neu bestätigt ist.',
	bestaetigt: 'Spielbericht bestätigt. Er zählt jetzt in der Statistik.',
	startelf: 'Tatsächliche Startelf gespeichert. Die Einsatzminuten rechnen damit.'
};

async function spielVon(url, cookies) {
	const gewuenscht = url.searchParams.get('spiel');
	if (gewuenscht && SPIELE.some((s) => s.id === gewuenscht)) return gewuenscht;
	const spieler = await db.getSpieler(cookies.get(SPIELER_COOKIE) ?? '');
	return aktuellesSpielId(aktuelleSaisonWoche(spieler), datumInZuerich()) ?? SPIELE[0].id;
}

/** Starting eleven of the PUBLISHED line-up (only complete with 11 players) */
const startelfVon = (aufstellung) => {
	const ids = Object.values(aufstellung?.veroeffentlicht?.spots ?? {});
	return ids.length === 11 ? ids : null;
};

export async function load({ url, cookies, locals }) {
	const spielId = await spielVon(url, cookies);
	const [termin, alleSpieler, live, aufstellung, berichte] = await Promise.all([
		spielTermin(spielId),
		db.getSpielerListe(),
		db.getLive(spielId),
		db.getAufstellung(spielId),
		db.getSpielberichte()
	]);
	if (!termin || !alleSpieler || !berichte) error(503, DATEN_FEHLER);
	const namen = Object.fromEntries(alleSpieler.map((s) => [s._id, s.name]));
	const aufgebot = (termin.aufgebot ?? []).map((id) => ({ id, name: namen[id] ?? '?' }));
	const startelf = startelfVon(aufstellung);
	const vorschau = live ? berichtAusLive(live, startelf) : null;
	const bericht = berichte.find((b) => b.terminId === spielId) ?? null;
	const name = (id) => (id ? (namen[id] ?? '?') : null);
	const abschnitt = live?.abschnitte?.at(-1) ?? null;
	return {
		rolle: locals.trainer?.name ?? null,
		spiele: SPIELE.map((s) => ({ id: s.id, text: `${datumKurz(s.datum)} · ${s.gegner}` })),
		termin: {
			terminId: termin.terminId,
			gegner: termin.gegner,
			datum: termin.datum,
			zeit: termin.zeit
		},
		formularId: randomUUID(),
		arten: LIVE_ARTEN,
		karten: KARTEN,
		standards: STANDARDS,
		aufgebot,
		live: live
			? {
					status: live.status,
					startelf: live.startelf ?? startelf ?? [],
					startelfBestaetigt: Boolean(live.startelf),
					rev: live.rev,
					uhr: spielMinute(live),
					// for the clock in the browser: start of the running half (server time)
					abschnitt: abschnitt
						? { nr: abschnitt.nr, start: abschnitt.start, ende: abschnitt.ende }
						: null,
					ereignisse: [...live.ereignisse]
						.sort((a, b) => a.minute - b.minute)
						.map((e) => ({
							id: e.id,
							art: e.art,
							minute: e.minute,
							text: e.text ?? null,
							spieler: name(e.spielerId),
							assist: name(e.assistId),
							raus: name(e.raus),
							rein: name(e.rein),
							farbe: e.farbe ? KARTEN[e.farbe] : null,
							standard: e.standard ? STANDARDS[e.standard] : null,
							korrigiert: Boolean(e.korrigiert)
						}))
				}
			: null,
		vorschau: vorschau
			? {
					toreFuer: vorschau.toreFuer,
					toreGegen: vorschau.toreGegen,
					torschuetzen: vorschau.ereignisse
						.filter((e) => e.art === 'tor')
						.map((e) => `${name(e.spielerId)} (${e.minute}')`),
					vorbereiter: vorschau.ereignisse
						.filter((e) => e.art === 'assist')
						.map((e) => `${name(e.spielerId)} (${e.minute}')`),
					gegentore: vorschau.gegentoreMinuten.map((m) => `${m}'`),
					zuNull: vorschau.zuNull,
					verlauf: vorschau.verlauf,
					zuverlaessig: vorschau.zuverlaessig,
					minutenFehler: vorschau.minutenFehler,
					spielende: vorschau.spielende,
					minuten: vorschau.zuverlaessig
						? Object.entries(vorschau.minuten).map(([id, m]) => ({ name: name(id), minuten: m }))
						: [],
					formation: aufstellung?.veroeffentlicht?.formation ?? null
				}
			: null,
		bericht: bericht
			? {
					rev: bericht.rev ?? 0,
					bestaetigt: bericht.bestaetigt === true,
					korrigiert: Boolean(bericht.korrigiert),
					quelle: bericht.quelle ?? 'formular'
				}
			: null,
		hinweis: trainingsHinweis(berichte),
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

const zurueck = (spielId, meldung) =>
	redirect(303, `/trainer/live?spiel=${spielId}&meldung=${meldung}`);

async function formular(request) {
	const daten = await request.formData();
	const spielId = String(daten.get('spiel') ?? '');
	const formularId = String(daten.get('formularId') ?? '');
	if (!SPIELE.some((s) => s.id === spielId))
		return { fehler: fail(404, { fehler: 'Unbekanntes Spiel.' }) };
	if (!/^[0-9a-f-]{36}$/.test(formularId))
		return { fehler: fail(400, { fehler: 'Formular abgelaufen. Bitte Seite neu laden.' }) };
	return { daten, spielId, formularId };
}

/** Run a live action; "doppelt" (form already saved) is shown as a calm note, never as an error */
async function ausfuehren(request, baue, meldung) {
	const f = await formular(request);
	if (f.fehler) return f.fehler;
	const live = await db.getLive(f.spielId);
	if (!live)
		return fail(409, { fehler: 'Der Live-Modus ist für dieses Spiel noch nicht gestartet.' });
	const schritt = await baue(live, f);
	if (schritt.fehler) return fail(400, { fehler: schritt.fehler });
	const ergebnis = await db.liveAktion(
		f.spielId,
		f.formularId,
		schritt.bedingung,
		schritt.aenderung
	);
	if (ergebnis === 'doppelt') zurueck(f.spielId, 'doppelt');
	if (ergebnis === 'konflikt') return fail(409, { fehler: KONFLIKT });
	if (!ergebnis) return fail(500, { fehler: 'Das Ereignis konnte nicht gespeichert werden.' });
	zurueck(f.spielId, meldung);
}

/** Check of substitutions and cards with the known starting eleven and names in the messages */
async function ablaufPruefer(spielId) {
	const [aufstellung, liste] = await Promise.all([
		db.getAufstellung(spielId),
		db.getSpielerListe()
	]);
	const namen = Object.fromEntries((liste ?? []).map((s) => [s._id, s.name]));
	const elf = startelfVon(aufstellung);
	return (live, ereignisse) =>
		pruefeAblauf(live, ereignisse, elf, (id) => namen[id] ?? 'Ein Spieler');
}

const EREIGNIS_FELDER = 'art spieler assist raus rein farbe standard fuer text minute'.split(' ');
const ereignisWerte = (daten) =>
	Object.fromEntries(EREIGNIS_FELDER.map((f) => [f, String(daten.get(f) ?? '').slice(0, 140)]));

export const actions = {
	// Paket 23: snapshot of the players who really started (the published line-up is only the suggestion)
	startelf: async ({ request }) => {
		const f = await formular(request);
		if (f.fehler) return f.fehler;
		const termin = await spielTermin(f.spielId);
		return ausfuehren(
			{ formData: async () => f.daten },
			(live, { daten }) => {
				const elf = [...new Set(daten.getAll('startelf').map(String))];
				if (elf.length !== 11)
					return { fehler: `Bitte genau elf Spieler wählen (jetzt ${elf.length}).` };
				if (elf.some((id) => !(termin?.aufgebot ?? []).includes(id)))
					return { fehler: 'Nur aufgebotene Spieler.' };
				const ablauf = pruefeAblauf({ ...live, startelf: elf }, live.ereignisse);
				if (ablauf) return { fehler: `Passt nicht zu den Wechseln: ${ablauf}` };
				return { bedingung: { rev: revAus(daten) }, aenderung: { $set: { startelf: elf } } };
			},
			'startelf'
		);
	},

	starten: async ({ request, locals }) => {
		const f = await formular(request);
		if (f.fehler) return f.fehler;
		const ergebnis = await db.starteLive(f.spielId, f.formularId, locals.trainer?.rolle ?? null);
		if (!ergebnis) return fail(500, { fehler: 'Der Live-Modus konnte nicht gestartet werden.' });
		zurueck(f.spielId, ergebnis === 'doppelt' ? 'doppelt' : 'gestartet');
	},

	// state changes only from the state the trainer saw (rev), so two devices never mix up the halves
	halbzeit: ({ request }) =>
		ausfuehren(
			request,
			(live, { daten }) => {
				if (live.status !== 'laeuft' || live.abschnitte.length !== 1)
					return { fehler: 'Die erste Halbzeit läuft nicht.' };
				return {
					bedingung: { rev: revAus(daten) },
					aenderung: { $set: { status: 'halbzeit', 'abschnitte.0.ende': new Date() } }
				};
			},
			'halbzeit'
		),

	zweite: ({ request }) =>
		ausfuehren(
			request,
			(live, { daten }) => {
				if (live.status !== 'halbzeit') return { fehler: 'Es ist keine Halbzeit.' };
				return {
					bedingung: { rev: revAus(daten) },
					aenderung: {
						$set: { status: 'laeuft' },
						$push: { abschnitte: { nr: 2, start: new Date(), ende: null } }
					}
				};
			},
			'zweite'
		),

	abpfiff: ({ request }) =>
		ausfuehren(
			request,
			(live, { daten }) => {
				if (live.status === 'beendet') return { fehler: 'Das Spiel ist schon beendet.' };
				// actual end of the game; empty: 90 minutes or the last event
				const text = String(daten.get('spielende') ?? '').trim();
				const ende = text ? Number(text) : null;
				const letztes = Math.max(1, ...live.ereignisse.map((e) => e.minute ?? 0));
				if (text && (!Number.isInteger(ende) || ende < letztes || ende > 130))
					return { fehler: `Spielende bitte von ${letztes} bis 130.` };
				const i = live.abschnitte.length - 1;
				return {
					bedingung: { rev: revAus(daten) },
					aenderung: {
						$set: {
							status: 'beendet',
							...(ende ? { spielende: ende } : {}),
							...(live.abschnitte[i].ende ? {} : { [`abschnitte.${i}.ende`]: new Date() })
						}
					}
				};
			},
			'abpfiff'
		),

	// new events need no version: two devices may both add events; the form id prevents doubles
	ereignis: async ({ request }) => {
		const f = await formular(request);
		if (f.fehler) return f.fehler;
		const termin = await spielTermin(f.spielId);
		const pruefe = await ablaufPruefer(f.spielId);
		const antwort = await ausfuehren(
			{ formData: async () => f.daten },
			(live) => {
				const { ereignis, fehler } = pruefeLiveEreignis(
					f.daten,
					termin?.aufgebot ?? [],
					spielMinute(live)?.minute
				);
				if (fehler) return { fehler };
				if (['wechsel', 'karte'].includes(ereignis.art)) {
					const ablauf = pruefe(live, [...live.ereignisse, ereignis]);
					if (ablauf) return { fehler: ablauf };
				}
				return {
					bedingung: {},
					aenderung: { $push: { ereignisse: { ...ereignis, id: randomUUID(), am: new Date() } } }
				};
			},
			'ereignis'
		);
		// only failures come back here (a success redirects): send the entries along, nobody types them twice
		return fail(antwort.status, { ...antwort.data, werte: ereignisWerte(f.daten) });
	},

	korrigieren: ({ request }) =>
		ausfuehren(
			request,
			async (live, { daten, spielId }) => {
				const id = String(daten.get('id') ?? '');
				const n = Number(daten.get('minute'));
				if (!live.ereignisse.some((e) => e.id === id))
					return { fehler: 'Ereignis nicht gefunden.' };
				if (!Number.isInteger(n) || n < 1 || n > 130)
					return { fehler: 'Minute bitte von 1 bis 130.' };
				// a correction must not make a sound match impossible (e.g. on before off)
				const pruefe = await ablaufPruefer(spielId);
				const neu = live.ereignisse.map((e) => (e.id === id ? { ...e, minute: n } : e));
				const ablauf = pruefe(live, neu);
				if (ablauf && !pruefe(live, live.ereignisse)) return { fehler: ablauf };
				return {
					bedingung: { 'ereignisse.id': id },
					aenderung: { $set: { 'ereignisse.$.minute': n, 'ereignisse.$.korrigiert': true } }
				};
			},
			'korrigiert'
		),

	loeschen: ({ request }) =>
		ausfuehren(
			request,
			(live, { daten }) => {
				const id = String(daten.get('id') ?? '');
				if (!live.ereignisse.some((e) => e.id === id))
					return { fehler: 'Ereignis nicht gefunden.' };
				return { bedingung: {}, aenderung: { $pull: { ereignisse: { id } } } };
			},
			'geloescht'
		),

	// report draft from the events (after the final whistle); a confirmed report that changes loses the
	// confirmation (berichtNachKorrektur), so the statistics never count a game wrongly or twice
	bericht: async ({ request, locals }) => {
		const daten = await request.formData();
		const spielId = String(daten.get('spiel') ?? '');
		if (!SPIELE.some((s) => s.id === spielId)) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const [live, aufstellung, berichte] = await Promise.all([
			db.getLive(spielId),
			db.getAufstellung(spielId),
			db.getSpielberichte()
		]);
		if (live?.status !== 'beendet') return fail(409, { fehler: 'Zuerst abpfeifen.' });
		const roh = berichtAusLive(live, startelfVon(aufstellung));
		const alt = (berichte ?? []).find((b) => b.terminId === spielId);
		const neu = berichtNachKorrektur(alt, {
			toreFuer: roh.toreFuer,
			toreGegen: roh.toreGegen,
			ereignisse: roh.ereignisse,
			minuten: roh.minuten,
			minutenZuverlaessig: roh.zuverlaessig,
			minutenQuelle: roh.zuverlaessig ? 'berechnet' : 'unbekannt',
			startelf: roh.startelf,
			tore: roh.tore,
			wechsel: roh.wechsel,
			karten: roh.karten,
			spielende: roh.spielende,
			gegentoreMinuten: roh.gegentoreMinuten,
			formation: aufstellung?.veroeffentlicht?.formation ?? null,
			quelle: 'live',
			bestaetigt: false
		});
		const ergebnis = await db.speichereSpielberichtMitVersion(
			spielId,
			neu,
			revAus(daten),
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'konflikt') return fail(409, { fehler: KONFLIKT });
		if (!ergebnis) return fail(500, { fehler: 'Der Bericht konnte nicht gespeichert werden.' });
		zurueck(spielId, neu.korrigiert ? 'bericht-korrigiert' : 'bericht');
	},

	bestaetigen: async ({ request, locals }) => {
		const daten = await request.formData();
		const spielId = String(daten.get('spiel') ?? '');
		if (!SPIELE.some((s) => s.id === spielId)) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const ergebnis = await db.bestaetigeSpielbericht(
			spielId,
			revAus(daten),
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'konflikt') return fail(409, { fehler: KONFLIKT });
		if (!ergebnis) return fail(500, { fehler: 'Der Bericht konnte nicht bestätigt werden.' });
		zurueck(spielId, 'bestaetigt');
	}
};
