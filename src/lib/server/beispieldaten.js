// Sample data of the prototype (pure data, no database access). Used by:
//  - scripts/seed-data.js (npm run seed, E2E tests, Netlify deploy previews)
//  - db.js: "Testdaten zurücksetzen" in the trainer area (Runde 2, README 3.4.1)
// The JSON files are imported (not read with fs), so the server build on Netlify contains them.

import { ObjectId } from 'mongodb';
import uebungenJson from '../../../data/uebungen.json' with { type: 'json' };
import planvorlagenJson from '../../../data/planvorlagen.json' with { type: 'json' };
import { datumInZuerich, montagVon, plusTage } from '../planung.js';

// Exercise library and plan templates are versioned in the repo (README 4.1.2)
export const uebungen = uebungenJson;
export const planvorlagen = planvorlagenJson;

// Fixed ids, so that the E2E tests can select a player with a cookie
export const SPIELER_IDS = {
	fluegel: '64b000000000000000000001',
	torwart: '64b000000000000000000002',
	stuermer: '64b000000000000000000003',
	verteidiger: '64b000000000000000000004'
};

export const spieler = {
	name: 'Flügel Test',
	// Profile given by the project owner (README 4.1.2); the units below are planned by hand
	profil: { position: 'fluegel', orte: ['gym', 'zuhause'], niveau: 'fit', fokus: 'gemischt' },
	plan: null,
	fokus: {
		titel: 'Stabilität für Richtungswechsel',
		tipp: 'Lieber langsam und sauber als schnell – das Knie bleibt über dem Fuss.'
	},
	// Earlier weeks (weeks finished in the app are added when the player is read, see wochenwechsel.js).
	// Chosen so that the demo shows a streak of 2 weeks and 235 XP (level 2): completing the
	// Wednesday unit (15 min.) reaches level 3 "Im Spiel" and a 3-week streak.
	verlauf: [
		{ woche: '2026-W46', geplant: 3, erledigt: 3, ersetzt: 0, feedback: 0, xp: 70, pause: false },
		{ woche: '2026-W47', geplant: 3, erledigt: 1, ersetzt: 0, feedback: 0, xp: 20, pause: false },
		{ woche: '2026-W48', geplant: 3, erledigt: 3, ersetzt: 0, feedback: 0, xp: 65, pause: false },
		{ woche: '2026-W49', geplant: 3, erledigt: 2, ersetzt: 0, feedback: 0, xp: 55, pause: false }
	],
	pauseDieseWoche: false
};

// Invented sample players (no real names in the public repo), one per situation of the demo.
// heuteIso: today's date, so that the goalkeeper's plan is always in week 4 ("Aufbau").
export function weitereSpieler(heuteIso = datumInZuerich()) {
	return [
		{
			_id: new ObjectId(SPIELER_IDS.torwart),
			name: 'Torwart Test',
			profil: {
				position: 'torwart',
				orte: ['zuhause', 'draussen'],
				niveau: 'mittel',
				fokus: 'praevention'
			},
			plan: {
				vorlageId: 'gemischt',
				start: plusTage(montagVon(heuteIso), -21),
				anpassungen: [],
				extras: []
			},
			fokus: {
				titel: 'Reaktion und Sprungkraft',
				tipp: 'Erst die Grundstellung, dann explosiv abdrücken.'
			},
			verlauf: [],
			pauseDieseWoche: false
		},
		{
			_id: new ObjectId(SPIELER_IDS.stuermer),
			name: 'Stürmer Test',
			profil: null, // shows the first start with the profile form
			plan: null,
			fokus: { titel: 'Antritt in die Tiefe', tipp: 'Kurz täuschen, dann voll starten.' },
			verlauf: [],
			pauseDieseWoche: false
		},
		{
			_id: new ObjectId(SPIELER_IDS.verteidiger),
			name: 'Verteidiger Test',
			profil: {
				position: 'verteidigung',
				orte: ['gym', 'draussen'],
				niveau: 'mittel',
				fokus: 'antritt'
			},
			plan: null, // the trainer assigns a plan in the demo
			fokus: {
				titel: 'Schnell umschalten',
				tipp: 'Nach dem Ballgewinn sofort den ersten Schritt machen.'
			},
			verlauf: [],
			pauseDieseWoche: false
		}
	];
}

// Paket 23: the rest of an invented squad, so the line-up, substitutions and playing minutes can be shown
// with eleven players. Only with { kader: true } (npm run seed, deploy preview, local view), never in the
// small state of the E2E tests. nurKader: not offered as a sample profile on «Wer bist du?».
export function beispielKader() {
	const liste = [
		['Innenverteidiger 1', 'verteidigung', 'innen'],
		['Innenverteidiger 2', 'verteidigung', 'innen'],
		['Aussenverteidiger 1', 'verteidigung', 'aussen'],
		['Mittelfeld 1', 'mittelfeld'],
		['Mittelfeld 2', 'mittelfeld'],
		['Mittelfeld 3', 'mittelfeld'],
		['Flügel 2', 'fluegel'],
		['Sturm 2', 'sturm'],
		['Aussenverteidiger 2', 'verteidigung', 'aussen'],
		['Mittelfeld 4', 'mittelfeld'],
		['Flügel 3', 'fluegel'],
		['Torwart 2', 'torwart']
	];
	return liste.map(([name, position, unterrolle], i) => ({
		_id: new ObjectId(`64b0000000000000000001${String(i + 1).padStart(2, '0')}`),
		name: `${name} (Beispiel)`,
		profil: {
			position,
			...(unterrolle ? { unterrolle } : {}),
			orte: ['zuhause'],
			niveau: 'mittel',
			fokus: 'gemischt'
		},
		plan: null,
		fokus: { titel: 'Bereit für die Rückrunde', tipp: '' },
		verlauf: [],
		pauseDieseWoche: false,
		nurKader: true
	}));
}

// Paket 25: units the invented squad finished this week, so the weekly ranking shows a tie, places 1 to 3 and
// one player below. Only with { kader: true }. Everybody else, the four sample profiles too, stays off.
const KADER_RANGLISTE = { 4: 3, 7: 3, 1: 2, 10: 1 }; // number in beispielKader(): finished units

function ranglisteBeispiel() {
	const jetzt = new Date();
	const mitspieler = beispielKader().map((s, i) =>
		KADER_RANGLISTE[i + 1]
			? { ...s, ardor: { rangliste: { an: true, seit: datumInZuerich(jetzt) } } }
			: s
	);
	const geschafft = Object.entries(KADER_RANGLISTE).flatMap(([nr, anzahl]) =>
		einheiten.slice(0, anzahl).map((e) => ({
			...structuredClone(e),
			status: 'erledigt',
			spielerId: mitspieler[nr - 1]._id.toString(),
			erstelltAm: jetzt,
			statusGeaendertAm: jetzt
		}))
	);
	return { mitspieler, geschafft };
}

export const team = {
	teamziel: 'Gemeinsam fit in die Rückrunde starten',
	trainer: 'Reto'
};

// Sample content written for the prototype (no external source)
export const einheiten = [
	{
		titel: 'Lockerer Ausdauerlauf',
		wochentag: 'Mo',
		reihenfolge: 1,
		dauer: 25,
		ort: 'Draussen',
		material: 'Laufschuhe',
		ziel: 'Grundlagenausdauer aufbauen, damit du im Spiel länger frisch bleibst.',
		schritte: [
			'5 Minuten locker einlaufen.',
			'15 Minuten ruhig laufen – du solltest dabei noch sprechen können.',
			'5 Minuten auslaufen und Waden sowie Oberschenkel dehnen.'
		],
		hinweis: 'Das Tempo ist bewusst ruhig. Wer schneller läuft, trainiert etwas anderes.',
		status: 'erledigt'
	},
	{
		titel: 'Stabilität für Richtungswechsel',
		wochentag: 'Mi',
		reihenfolge: 1,
		dauer: 15,
		ort: 'Zuhause',
		material: 'Matte',
		ziel: 'Knie und Hüfte stabilisieren, damit Richtungswechsel sicherer und schneller werden.',
		schritte: [
			'2 × 10 einbeinige Kniebeugen pro Seite, langsam nach unten.',
			'3 × 30 Sekunden Seitstütz pro Seite.',
			'2 × 8 seitliche Sprünge pro Seite, jede Landung 2 Sekunden halten.'
		],
		hinweis: 'Achte bei der Landung darauf, dass das Knie nicht nach innen kippt.',
		status: 'offen'
	},
	{
		titel: 'Antritt und Sprint',
		wochentag: 'Fr',
		reihenfolge: 1,
		dauer: 20,
		ort: 'Sportplatz oder Wiese',
		material: '4 Hütchen oder Markierungen',
		ziel: 'Die ersten Meter schneller machen – wichtig für Zweikämpfe und Konter.',
		schritte: [
			'8 Minuten aufwärmen mit Lauf-ABC (Skippings, Anfersen, Seitgalopp).',
			'6 × 10 Meter Antritt aus dem Stand, zurück gehen.',
			'4 × 20 Meter Steigerungslauf, dazwischen 1 Minute Pause.'
		],
		hinweis: 'Volle Pausen machen: Jeder Antritt soll maximal schnell sein.',
		status: 'offen'
	}
];

// ARDOR XI (A5): team collections. They start empty: call-ups, replies, announcements, line-ups and
// match reports are entered by the trainer (no invented statistics, no invented results).
export const TEAM_SAMMLUNGEN = [
	'spieltage',
	'rueckmeldungen',
	'ankuendigungen',
	'aufstellungen',
	'spielberichte',
	'abstimmung_teilnahmen',
	'abstimmung_zettel',
	'anerkennungen',
	// Paket 16: assignments (helper slots …), their short sign-up locks and the live mode of games
	'einsaetze',
	'einsatz_sperren',
	'live_spiele'
];

// Codex review P7: this module only DESCRIBES the sample data (pure, no database access). Writing them is
// done by src/lib/db.js («Testdaten zurücksetzen», the only database access of the app) and by the local
// tools in scripts/seed-data.js (npm run seed, E2E reset; documented exception outside src/, only for the
// local test database). Both delete exactly the collections in `leeren` and insert `dokumente`.
// spielerName: the E2E tests use "Testspieler", so a test notices at once if the app
// would show the live database ("Hallo Flügel Test") instead of the test database.
// returns: { leeren: [collection names], dokumente: { name: [docs] }, anzahlEinheiten }
export function beispielSammlungen({ spielerName = spieler.name, kader = false } = {}) {
	const { mitspieler, geschafft } = kader ? ranglisteBeispiel() : { mitspieler: [], geschafft: [] };
	return {
		leeren: ['spieler', 'team', 'einheiten', 'uebungen', 'planvorlagen', ...TEAM_SAMMLUNGEN],
		// Copies, so that MongoDB does not add an _id to the shared sample objects.
		// The main player comes first: older units without a player belong to the first player.
		dokumente: {
			spieler: [
				{ ...structuredClone(spieler), _id: new ObjectId(SPIELER_IDS.fluegel), name: spielerName },
				...weitereSpieler(),
				...mitspieler
			],
			team: [structuredClone(team)],
			einheiten: [
				...einheiten.map((e) => ({
					...structuredClone(e),
					spielerId: SPIELER_IDS.fluegel,
					erstelltAm: new Date()
				})),
				...geschafft
			],
			uebungen: structuredClone(uebungen),
			planvorlagen: structuredClone(planvorlagen)
		},
		anzahlEinheiten: einheiten.length + geschafft.length
	};
}
