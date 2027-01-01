// Paket 13 «Entwicklung»: six attributes as a marked SIMULATION, not a fitness, medical or scientific
// assessment. Decision of the project owner (21.12.2026): the displayed OVR stays the activity model of
// Paket 09 (ovr.js). The attribute model of Paket 13 is shown as «Entwicklungsprofil», its weighted value
// only as an alternative in «Wie entsteht mein OVR?» (comparison of both proposals).
//
// Rules (KI-Vorschlag unless marked, to be confirmed by the trainer):
// - every attribute starts at 30 (Paket 13 example start; at most 30 by decision of the project owner)
// - an attribute rises by +1 in a season week in which a completed or replaced unit of a matching category
//   was done: at most +1 per attribute and week, at most +12 per season. More units in the same week give
//   nothing extra, so there is no reason for additional load.
// - sources still missing in the app (fitness checks, trainer feedback, goals) are not invented: the
//   comparison «letzter Fitnesscheck» and «frühere Saisons» say «Noch keine Daten».
// - weights per position: Flügel and Mittelfeld from Paket 13; Torwart, Verteidigung, Sturm are proposals.
// Pure functions, unit-tested (entwicklung.test.js). Nothing is stored, nothing recalculated in the database.
import { STATUS } from '#lib/status.js';

/** Switch: show the attribute profile (true) or hide it until the trainer decides (false) */
export const ENTWICKLUNG_VORSCHLAG = true;

export const ATTRIBUTE = [
	{ id: 'tempo', name: 'Tempo' },
	{ id: 'ausdauer', name: 'Ausdauer' },
	{ id: 'kraft', name: 'Kraft' },
	{ id: 'agilitaet', name: 'Agilität' },
	{ id: 'stabilitaet', name: 'Stabilität' },
	{ id: 'reaktion', name: 'Reaktionsfähigkeit' }
];
export const ATTRIBUT_IDS = ATTRIBUTE.map((a) => a.id);

export const START = 30;
export const MAX_PRO_SAISON = 12;

/** Weights in percent, order as ATTRIBUTE. `quelle`: 'paket13' or 'vorschlag' (KI-Vorschlag) */
export const GEWICHTE = {
	fluegel: { werte: [30, 15, 10, 25, 10, 10], quelle: 'paket13' },
	mittelfeld: { werte: [10, 25, 10, 10, 25, 20], quelle: 'paket13' },
	torwart: { werte: [10, 10, 20, 20, 15, 25], quelle: 'vorschlag' },
	verteidigung: { werte: [15, 20, 20, 10, 25, 10], quelle: 'vorschlag' },
	sturm: { werte: [30, 10, 20, 20, 10, 10], quelle: 'vorschlag' }
};
const GLEICH = { werte: [17, 17, 17, 17, 16, 16], quelle: 'vorschlag' };

export function gewichteFuer(position) {
	return GEWICHTE[position] ?? GLEICH;
}

/** Exercise category (data/uebungen.json) → attributes it trains (KI-Vorschlag) */
export const KATEGORIE_ATTRIBUTE = {
	ausdauer: ['ausdauer'],
	antritt: ['tempo', 'agilitaet'],
	'kraft-rumpf': ['kraft', 'stabilitaet'],
	praevention: ['stabilitaet', 'reaktion']
};

// Units planned by hand have no exercise id: the category is guessed from the title (documented,
// conservative: without a clear word the unit counts for no attribute)
const TITEL_REGELN = [
	[/ausdauer|lauf\b|laufen|intervall/i, 'ausdauer'],
	[/antritt|sprint|schnell/i, 'antritt'],
	[/stabil|rumpf|kraft|core/i, 'kraft-rumpf'],
	[/prävention|praevention|gleichgewicht|balance|mobil/i, 'praevention']
];

/** Category of a unit: from its exercise, otherwise from the title, otherwise null */
export function kategorieVon(einheit, uebungenNachId = {}) {
	const ausUebung = uebungenNachId[einheit?.uebungId]?.kategorie;
	if (ausUebung && KATEGORIE_ATTRIBUTE[ausUebung]) return ausUebung;
	const titel = String(einheit?.titel ?? '');
	return TITEL_REGELN.find(([regel]) => regel.test(titel))?.[1] ?? null;
}

/** Categories of the done or replaced units of one week */
export function kategorienDerWoche(einheiten = [], uebungenNachId = {}) {
	const kat = new Set();
	for (const e of einheiten) {
		if (e.status !== STATUS.ERLEDIGT && e.status !== STATUS.ERSETZT) continue;
		const k = kategorieVon(e, uebungenNachId);
		if (k) kat.add(k);
	}
	return [...kat];
}

/** Attributes trained in a week (each at most once) from its categories */
function attributeDerWoche(kategorien = []) {
	const a = new Set();
	for (const k of kategorien) for (const id of KATEGORIE_ATTRIBUTE[k] ?? []) a.add(id);
	return a;
}

/** Values of the six attributes after the given weeks (each week: list of categories) */
export function attributWerte(wochenKategorien = []) {
	const plus = Object.fromEntries(ATTRIBUT_IDS.map((id) => [id, 0]));
	for (const kategorien of wochenKategorien) {
		for (const id of attributeDerWoche(kategorien)) {
			plus[id] = Math.min(plus[id] + 1, MAX_PRO_SAISON);
		}
	}
	return Object.fromEntries(ATTRIBUT_IDS.map((id) => [id, START + plus[id]]));
}

/** Weighted mean of the attributes for a position (Paket 13 proposal), rounded */
export function gewichteterWert(werte, position) {
	const g = gewichteFuer(position).werte;
	const summe = ATTRIBUT_IDS.reduce((s, id, i) => s + (werte[id] ?? START) * g[i], 0);
	return Math.round(summe / g.reduce((s, x) => s + x, 0));
}

/** Season weeks with their categories: earlier weeks from the units trained in them (wochenwechsel.js; the
 *  sample history has none), the current week from its units */
export function saisonKategorien(spieler, einheitenDieseWoche = [], uebungenNachId = {}) {
	const frueher = (spieler?.verlauf ?? []).map((w) =>
		Array.isArray(w.kategorien)
			? w.kategorien.filter((k) => KATEGORIE_ATTRIBUTE[k])
			: kategorienDerWoche(w.trainiert, uebungenNachId)
	);
	return { frueher, aktuell: kategorienDerWoche(einheitenDieseWoche, uebungenNachId) };
}

/** Everything the page «Entwicklung» needs.
 *  returns: { attribute: [{id, name, wert, gewicht, vorwoche, saisonstart}], gewichtQuelle, alternativ,
 *             vergleiche: { vorwoche, saisonstart, fitnesscheck: null, frueher: null } } */
export function entwicklung(spieler, einheitenDieseWoche = [], uebungenNachId = {}) {
	const position = spieler?.profil?.position ?? null;
	const { frueher, aktuell } = saisonKategorien(spieler, einheitenDieseWoche, uebungenNachId);
	const heute = attributWerte([...frueher, aktuell]);
	const vorwoche = attributWerte(frueher);
	const saisonstart = attributWerte([]);
	const g = gewichteFuer(position);
	return {
		attribute: ATTRIBUTE.map((a, i) => ({
			...a,
			wert: heute[a.id],
			gewicht: g.werte[i],
			vorwoche: vorwoche[a.id],
			saisonstart: saisonstart[a.id]
		})),
		gewichtQuelle: g.quelle,
		position,
		// alternative OVR of Paket 13 (only shown in the comparison, never as the main value)
		alternativ: gewichteterWert(heute, position),
		vergleiche: {
			vorwoche,
			saisonstart,
			// not in the app yet: no invented values
			fitnesscheck: spieler?.fitnesschecks?.at?.(-1)?.werte ?? null,
			frueher: spieler?.fruehereSaisons?.at?.(-1)?.attribute ?? null
		}
	};
}

// ---------------------------------------------------------------------------------------------
// Personal goals (Paket 13): one main goal and two secondary goals, private, changeable at any time.
// ---------------------------------------------------------------------------------------------

export const ZIEL_OPTIONEN = [
	...ATTRIBUTE.map((a) => ({ id: a.id, name: a.name, attribut: a.id })),
	{ id: 'ballkontrolle', name: 'Ballkontrolle', attribut: null },
	{ id: 'spieluebersicht', name: 'Spielübersicht', attribut: null },
	{ id: 'zusammenspiel', name: 'Zusammenspiel', attribut: null }
];
const ZIEL_IDS = ZIEL_OPTIONEN.map((z) => z.id);

export function zielVon(id) {
	return ZIEL_OPTIONEN.find((z) => z.id === id) ?? null;
}

/** Server-side check of the goals form: three different known goals (main + 2 secondary).
 *  returns: { gueltig, ziele, fehler } */
export function pruefeZiele(formData) {
	const haupt = String(formData.get('haupt') ?? '');
	const neben = [String(formData.get('neben1') ?? ''), String(formData.get('neben2') ?? '')];
	const fehler = {};
	if (!ZIEL_IDS.includes(haupt)) fehler.haupt = 'Bitte wähle ein Hauptziel.';
	neben.forEach((n, i) => {
		if (!ZIEL_IDS.includes(n)) fehler[`neben${i + 1}`] = 'Bitte wähle ein Nebenziel.';
	});
	if (!Object.keys(fehler).length && new Set([haupt, ...neben]).size !== 3) {
		fehler.allgemein = 'Bitte wähle drei verschiedene Ziele.';
	}
	const gueltig = Object.keys(fehler).length === 0;
	return { gueltig, fehler, ziele: gueltig ? { haupt, neben } : null, werte: { haupt, neben } };
}

/** Default goals before the player chose any: from the attribute weights of the position */
export function standardZiele(position) {
	const g = gewichteFuer(position).werte;
	const sortiert = ATTRIBUT_IDS.map((id, i) => [id, g[i]]).sort((a, b) => b[1] - a[1]);
	return { haupt: sortiert[0][0], neben: [sortiert[1][0], sortiert[2][0]] };
}

/** Suggestion for the main goal from the existing data: among the attributes that are not a goal yet,
 *  the one with the lowest value; equal values: the higher weight for the position. Only a suggestion:
 *  the app takes it over only after the player agrees (form action «vorschlag»).
 *  returns: { ziel, grund } or null */
export function zielVorschlag(ziele, attribute) {
	const aktuell = new Set([ziele?.haupt, ...(ziele?.neben ?? [])]);
	const kandidaten = (attribute ?? []).filter((a) => !aktuell.has(a.id));
	if (!kandidaten.length) return null;
	const [bester] = [...kandidaten].sort((a, b) => a.wert - b.wert || b.gewicht - a.gewicht);
	return {
		ziel: bester.id,
		grund: `${bester.name} hat unter deinen übrigen Attributen den tiefsten Wert (${bester.wert}) und zählt für deine Position ${bester.gewicht} %.`
	};
}

/** Does a unit fit one of the player's goals? Used for a short hint on «Heute» (no extra load). */
export function passtZuZiel(einheit, ziele, uebungenNachId = {}) {
	const k = kategorieVon(einheit, uebungenNachId);
	if (!k || !ziele) return null;
	const trainiert = KATEGORIE_ATTRIBUTE[k];
	for (const id of [ziele.haupt, ...(ziele.neben ?? [])]) {
		if (trainiert.includes(id)) return zielVon(id);
	}
	return null;
}
