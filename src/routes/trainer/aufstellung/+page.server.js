import db from '#lib/db.js';
import { figurFuer } from '#lib/aussehen.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { datumInZuerich, positionText } from '#lib/planung.js';
import { SPIELE, datumKurz } from '#lib/spielplan.js';
import {
	FORMATIONEN,
	STANDARD_FORMATION,
	ersatzVorschlaege,
	positionsfremd,
	setzeSpieler,
	spotsVon,
	tauscheSpots,
	wechsleFormation
} from '#lib/aufstellung.js';
import { ANTWORTEN } from '#lib/teamlogik.js';
import { aktuellesSpielId, rueckmeldungenFuer, spielTermin } from '#lib/server/team.js';
import { KONFLIKT, antwortBalken, revAus } from '#lib/trainerbereich.js';

// Paket 16 (B5): tactics board. Formation, positions by tapping (links and buttons, so it works with the
// keyboard and without JavaScript), bench, availability from the replies to the game and substitute
// suggestions by home position. Draft and published line-up stay apart: players only see the published
// one (/team). Every change is saved with a version (no silent overwrite by the other trainer).

const MELDUNGEN = {
	gespeichert: 'Entwurf gespeichert. Die Spieler sehen ihn noch nicht.',
	veroeffentlicht: 'Aufstellung veröffentlicht. Die Spieler sehen sie jetzt unter «Team».'
};

async function spielVon(url, cookies) {
	const gewuenscht = url.searchParams.get('spiel');
	if (gewuenscht && SPIELE.some((s) => s.id === gewuenscht)) return gewuenscht;
	const spieler = await db.getSpieler(cookies.get(SPIELER_COOKIE) ?? '');
	return aktuellesSpielId(aktuelleSaisonWoche(spieler), datumInZuerich()) ?? SPIELE[0].id;
}

export async function load({ url, cookies, locals }) {
	const spielId = await spielVon(url, cookies);
	const [termin, alleSpieler, aufstellung] = await Promise.all([
		spielTermin(spielId),
		db.getSpielerListe(),
		db.getAufstellung(spielId)
	]);
	if (!termin || !alleSpieler) error(503, DATEN_FEHLER);
	const rueck = await rueckmeldungenFuer(termin, { trainer: true });
	const antworten = Object.fromEntries(
		(rueck.liste ?? []).filter((r) => r.antwort).map((r) => [r.spielerId, r.antwort])
	);
	const entwurf = aufstellung?.entwurf ?? null;
	const formation = entwurf?.formation ?? STANDARD_FORMATION;
	const spots = entwurf?.spots ?? {};
	const aufgebot = termin.aufgebot ?? [];
	const spieler = alleSpieler.map((s) => ({
		id: s._id,
		name: s.name,
		position: s.profil?.position ?? null,
		unterrolle: s.profil?.unterrolle ?? null,
		text: positionText(s.profil)
	}));
	const positionen = Object.fromEntries(spieler.map((s) => [s.id, s.position]));
	const namen = Object.fromEntries(spieler.map((s) => [s.id, s.name]));
	const figuren = Object.fromEntries(alleSpieler.map((s) => [s._id, figurFuer(s)]));
	const texte = Object.fromEntries(spieler.map((s) => [s.id, s.text]));
	const gewaehlt = url.searchParams.get('wahl');
	const wahl = spotsVon(formation).some((s) => s.id === gewaehlt) ? gewaehlt : null;
	const fremd = new Set(positionsfremd(spots, formation, positionen));
	const aufdemFeld = new Set(Object.values(spots));
	return {
		rolle: locals.trainer?.name ?? null,
		spiele: SPIELE.map((s) => ({ id: s.id, text: `${datumKurz(s.datum)} · ${s.gegner}` })),
		termin: {
			terminId: termin.terminId,
			gegner: termin.gegner,
			datum: termin.datum,
			zeit: termin.zeit
		},
		formationen: Object.keys(FORMATIONEN),
		formation,
		rev: entwurf?.rev ?? 0,
		von: entwurf?.von ?? null,
		veroeffentlicht: aufstellung?.veroeffentlicht
			? {
					am: aufstellung.veroeffentlicht.am,
					gleich: aufstellung.veroeffentlicht.rev === entwurf?.rev
				}
			: null,
		hinweis: entwurf?.hinweis ?? '',
		spots: spotsVon(formation).map((s) => ({
			...s,
			spielerId: spots[s.id] ?? null,
			name: namen[spots[s.id]] ?? null,
			figur: figuren[spots[s.id]] ?? null,
			fremd: fremd.has(s.id),
			antwort: ANTWORTEN[antworten[spots[s.id]]] ?? null,
			abgesagt: antworten[spots[s.id]] === 'abwesend'
		})),
		bank: aufgebot
			.filter((id) => !aufdemFeld.has(id))
			.map((id) => ({
				id,
				name: namen[id] ?? '?',
				figur: figuren[id] ?? 'f1',
				position: texte[id] ?? 'Position offen',
				antwort: ANTWORTEN[antworten[id]] ?? 'Noch keine Antwort',
				abgesagt: antworten[id] === 'abwesend'
			})),
		aufgebot: aufgebot.length,
		balken: aufgebot.length ? antwortBalken(rueck.zusammenfassung) : null,
		wahl,
		vorschlaege: wahl
			? ersatzVorschlaege({ spotId: wahl, formation, spots, spieler, aufgebot, antworten }).map(
					(v) => ({ ...v, position: texte[v.id] ?? null })
				)
			: [],
		feldspieler: wahl
			? spotsVon(formation)
					.filter((s) => s.id !== wahl)
					.map((s) => ({ id: s.id, kurz: s.kurz, name: namen[spots[s.id]] ?? 'offen' }))
			: [],
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

const zurueck = (spielId, meldung) =>
	redirect(303, `/trainer/aufstellung?spiel=${spielId}${meldung ? `&meldung=${meldung}` : ''}`);

/** Load game, draft and version for an action; changes the draft with `aendern` and saves it */
async function aendereEntwurf(request, locals, aendern) {
	const daten = await request.formData();
	const spielId = String(daten.get('spiel') ?? '');
	const termin = SPIELE.some((s) => s.id === spielId) ? await spielTermin(spielId) : null;
	if (!termin) return { antwort: fail(404, { fehler: 'Unbekanntes Spiel.' }) };
	const aufgebot = termin.aufgebot ?? [];
	const aktuell = (await db.getAufstellung(spielId))?.entwurf ?? null;
	const alt = {
		formation: aktuell?.formation ?? STANDARD_FORMATION,
		spots: aktuell?.spots ?? {},
		aufgaben: aktuell?.aufgaben ?? {},
		hinweis: aktuell?.hinweis ?? ''
	};
	// players who said no are not on the bench (they stay in the call-up and can still be put back)
	const rueck = await rueckmeldungenFuer(termin, { trainer: true });
	const abgesagt = new Set(
		(rueck.liste ?? []).filter((r) => r.antwort === 'abwesend').map((r) => r.spielerId)
	);
	const neu = aendern(alt, daten, aufgebot);
	if (neu.fehler) return { antwort: fail(400, { fehler: neu.fehler }) };
	const spots = neu.spots;
	const ergebnis = await db.speichereAufstellungMitVersion(
		spielId,
		{
			formation: neu.formation,
			spots,
			aufgaben: Object.fromEntries(Object.entries(neu.aufgaben).filter(([id]) => id in spots)),
			hinweis: neu.hinweis,
			bank: aufgebot.filter((id) => !Object.values(spots).includes(id) && !abgesagt.has(id))
		},
		revAus(daten),
		locals.trainer?.rolle ?? null
	);
	if (ergebnis === 'konflikt') return { antwort: fail(409, { fehler: KONFLIKT }) };
	if (!ergebnis)
		return { antwort: fail(500, { fehler: 'Die Aufstellung konnte nicht gespeichert werden.' }) };
	return { spielId };
}

export const actions = {
	formation: async ({ request, locals }) => {
		const { antwort, spielId } = await aendereEntwurf(request, locals, (alt, daten) => {
			const formation = String(daten.get('formation') ?? '');
			if (!Object.hasOwn(FORMATIONEN, formation)) return { fehler: 'Unbekannte Formation.' };
			return { ...alt, formation, spots: wechsleFormation(alt.spots, formation) };
		});
		if (antwort) return antwort;
		zurueck(spielId, 'gespeichert');
	},

	setzen: async ({ request, locals }) => {
		const { antwort, spielId } = await aendereEntwurf(request, locals, (alt, daten, aufgebot) => {
			const spotId = String(daten.get('spot') ?? '');
			const spielerId = String(daten.get('spieler') ?? '');
			if (!spotsVon(alt.formation).some((s) => s.id === spotId))
				return { fehler: 'Unbekannte Position.' };
			if (spielerId && !aufgebot.includes(spielerId))
				return { fehler: 'Nur aufgebotene Spieler können spielen.' };
			return { ...alt, spots: setzeSpieler(alt.spots, spotId, spielerId) };
		});
		if (antwort) return antwort;
		zurueck(spielId, 'gespeichert');
	},

	tauschen: async ({ request, locals }) => {
		const { antwort, spielId } = await aendereEntwurf(request, locals, (alt, daten) => {
			const ids = spotsVon(alt.formation).map((s) => s.id);
			const a = String(daten.get('spot') ?? '');
			const b = String(daten.get('mit') ?? '');
			if (!ids.includes(a) || !ids.includes(b) || a === b)
				return { fehler: 'Unbekannte Position.' };
			return { ...alt, spots: tauscheSpots(alt.spots, a, b) };
		});
		if (antwort) return antwort;
		zurueck(spielId, 'gespeichert');
	},

	hinweis: async ({ request, locals }) => {
		const { antwort, spielId } = await aendereEntwurf(request, locals, (alt, daten) => ({
			...alt,
			hinweis: String(daten.get('hinweis') ?? '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 300)
		}));
		if (antwort) return antwort;
		zurueck(spielId, 'gespeichert');
	},

	veroeffentlichen: async ({ request, locals }) => {
		const daten = await request.formData();
		const spielId = String(daten.get('spiel') ?? '');
		if (!SPIELE.some((s) => s.id === spielId)) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const ergebnis = await db.veroeffentlicheAufstellungMitVersion(
			spielId,
			revAus(daten),
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'konflikt') return fail(409, { fehler: KONFLIKT });
		if (!ergebnis)
			return fail(500, { fehler: 'Die Aufstellung konnte nicht veröffentlicht werden.' });
		zurueck(spielId, 'veroeffentlicht');
	}
};
