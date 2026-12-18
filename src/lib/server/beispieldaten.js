// Sample data of the prototype and the function that writes it into a database. Used by:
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
	abilasan: '64b000000000000000000001',
	torwart: '64b000000000000000000002',
	stuermer: '64b000000000000000000003',
	verteidiger: '64b000000000000000000004',
	mittelfeld: '64b000000000000000000005',
	sturmspitze: '64b000000000000000000006',
	aussen: '64b000000000000000000007'
};

export const spieler = {
	name: 'Abilasan',
	// Profile given by the project owner (README 4.1.2); the units below are planned by hand
	profil: { position: 'fluegel', orte: ['gym', 'zuhause'], niveau: 'fit', fokus: 'gemischt' },
	plan: null,
	fokus: {
		titel: 'Stabilität für Richtungswechsel',
		tipp: 'Lieber langsam und sauber als schnell – das Knie bleibt über dem Fuss.'
	},
	// Earlier weeks (the prototype has no automatic week change, see README 3.4.2).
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
// Together with Abilasan every position occurs at least once with a profile, and every player has a
// different XP total from earlier weeks (for a ranking, Kano K7). The current week stays without
// completed units, so the start state of the usability scenarios is unchanged.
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
			// 160 XP (level 2)
			verlauf: [
				{
					woche: '2026-W47',
					geplant: 3,
					erledigt: 2,
					ersetzt: 0,
					feedback: 0,
					xp: 50,
					pause: false
				},
				{
					woche: '2026-W48',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 55,
					pause: false
				},
				{
					woche: '2026-W49',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 55,
					pause: false
				}
			],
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
			// 60 XP (level 1)
			verlauf: [
				{
					woche: '2026-W48',
					geplant: 3,
					erledigt: 1,
					ersetzt: 0,
					feedback: 0,
					xp: 25,
					pause: false
				},
				{
					woche: '2026-W49',
					geplant: 3,
					erledigt: 2,
					ersetzt: 0,
					feedback: 0,
					xp: 35,
					pause: false
				}
			],
			pauseDieseWoche: false
		},
		{
			_id: new ObjectId(SPIELER_IDS.mittelfeld),
			name: 'Mittelfeld Test',
			profil: {
				position: 'mittelfeld',
				orte: ['gym', 'draussen'],
				niveau: 'fit',
				fokus: 'ausdauer'
			},
			plan: {
				vorlageId: 'antritt',
				start: plusTage(montagVon(heuteIso), -35),
				anpassungen: [],
				extras: []
			},
			fokus: {
				titel: 'Laufbereitschaft bis zum Schluss',
				tipp: 'Gleichmässig laufen, in der letzten Minute nochmals zulegen.'
			},
			// 520 XP (level 4), the most active player
			verlauf: [
				{
					woche: '2026-W44',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 85,
					pause: false
				},
				{
					woche: '2026-W45',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 90,
					pause: false
				},
				{
					woche: '2026-W46',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 95,
					pause: false
				},
				{
					woche: '2026-W47',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 80,
					pause: false
				},
				{
					woche: '2026-W48',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 90,
					pause: false
				},
				{
					woche: '2026-W49',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 80,
					pause: false
				}
			],
			pauseDieseWoche: false
		},
		{
			_id: new ObjectId(SPIELER_IDS.sturmspitze),
			name: 'Sturmspitze Test',
			profil: {
				position: 'sturm',
				orte: ['zuhause', 'draussen'],
				niveau: 'mittel',
				fokus: 'antritt'
			},
			plan: null,
			fokus: {
				titel: 'Abschluss nach dem Sprint',
				tipp: 'Nach dem Antritt kurz stabil stehen, dann schiessen.'
			},
			// 380 XP (level 3)
			verlauf: [
				{
					woche: '2026-W44',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 70,
					pause: false
				},
				{
					woche: '2026-W45',
					geplant: 3,
					erledigt: 2,
					ersetzt: 0,
					feedback: 0,
					xp: 60,
					pause: false
				},
				{
					woche: '2026-W46',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 75,
					pause: false
				},
				{
					woche: '2026-W47',
					geplant: 3,
					erledigt: 2,
					ersetzt: 0,
					feedback: 0,
					xp: 55,
					pause: false
				},
				{
					woche: '2026-W48',
					geplant: 3,
					erledigt: 3,
					ersetzt: 0,
					feedback: 0,
					xp: 65,
					pause: false
				},
				{
					woche: '2026-W49',
					geplant: 3,
					erledigt: 2,
					ersetzt: 0,
					feedback: 0,
					xp: 55,
					pause: false
				}
			],
			pauseDieseWoche: false
		},
		{
			_id: new ObjectId(SPIELER_IDS.aussen),
			name: 'Aussen Test',
			profil: { position: 'fluegel', orte: ['zuhause'], niveau: 'einstieg', fokus: 'praevention' },
			plan: null,
			fokus: {
				titel: 'Zurück nach der Pause',
				tipp: 'Lieber kurz und regelmässig als selten und lang.'
			},
			// 90 XP (level 1), with a pause week (injured)
			verlauf: [
				{
					woche: '2026-W46',
					geplant: 3,
					erledigt: 2,
					ersetzt: 0,
					feedback: 0,
					xp: 40,
					pause: false
				},
				{ woche: '2026-W47', geplant: 3, erledigt: 0, ersetzt: 0, feedback: 0, xp: 0, pause: true },
				{
					woche: '2026-W48',
					geplant: 3,
					erledigt: 1,
					ersetzt: 0,
					feedback: 0,
					xp: 20,
					pause: false
				},
				{
					woche: '2026-W49',
					geplant: 3,
					erledigt: 1,
					ersetzt: 0,
					feedback: 0,
					xp: 30,
					pause: false
				}
			],
			pauseDieseWoche: false
		}
	];
}
export const team = {
	teamziel: 'Gemeinsam fit in die Rückrunde starten',
	trainer: 'Aaron'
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

// Delete all data in the given database (a MongoDB Db object) and insert the sample data again.
// spielerName: the E2E tests use "Testspieler", so a test notices at once if the app
// would show the live database ("Hallo Abilasan") instead of the test database.
// returns: number of inserted units
export async function schreibeBeispieldaten(db, { spielerName = spieler.name } = {}) {
	for (const name of ['spieler', 'team', 'einheiten', 'uebungen', 'planvorlagen']) {
		await db.collection(name).deleteMany({});
	}

	// Copies, so that MongoDB does not add an _id to the shared sample objects.
	// The main player comes first: older units without a player belong to the first player.
	await db
		.collection('spieler')
		.insertMany([
			{ ...structuredClone(spieler), _id: new ObjectId(SPIELER_IDS.abilasan), name: spielerName },
			...weitereSpieler()
		]);
	await db.collection('team').insertOne(structuredClone(team));
	await db.collection('einheiten').insertMany(
		einheiten.map((e) => ({
			...structuredClone(e),
			spielerId: SPIELER_IDS.abilasan,
			erstelltAm: new Date()
		}))
	);
	await db.collection('uebungen').insertMany(structuredClone(uebungen));
	await db.collection('planvorlagen').insertMany(structuredClone(planvorlagen));

	return einheiten.length;
}
