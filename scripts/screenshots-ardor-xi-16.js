// ARDOR XI Paket 16: screenshots of the trainer area (docs only) as JPEG, sample data only.
// Usage (a server with the TEST database must run; the script refuses any other database):
//   node --env-file=.env.test scripts/screenshots-ardor-xi-16.js http://localhost:4174 docs/screenshots/ardor-xi-16
// It writes sample game data for the first game into the TEST database (call-up, replies, one assignment, a
// published line-up, a finished live game), blocks all local pictures (static/lokal/) and uses reduced motion.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { MongoClient } from 'mongodb';
import { SPIELER_IDS } from '../src/lib/server/beispieldaten.js';
import { TRAINER_COOKIE, trainerToken } from '../src/lib/server/rolle.js';
import { SPIELE } from '../src/lib/spielplan.js';
import { bereinigeUri } from './seed-data.js';
import { verlangeTestDb } from './testdb-pruefung.js';

const [basis = 'http://localhost:4174', ordner = 'docs/screenshots/ardor-xi-16'] =
	process.argv.slice(2);
if (!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(basis)) {
	throw new Error('Screenshots only from a local test server.');
}
// only the local fcwbDB_test (Codex review P4)
verlangeTestDb(process.env);
if (!process.env.TRAINER_CODE) throw new Error('TRAINER_CODE fehlt (.env.test).');

const SPIEL = SPIELE[0];
const { fluegel, torwart, verteidiger, stuermer } = SPIELER_IDS;
const client = new MongoClient(bereinigeUri(process.env.DB_URI));
await client.connect();
const db = client.db(process.env.DB_NAME);
await db
	.collection('spieltage')
	.replaceOne(
		{ terminId: SPIEL.id },
		{ terminId: SPIEL.id, aufgebot: [fluegel, torwart, verteidiger, stuermer], version: 1 },
		{ upsert: true }
	);
await db.collection('rueckmeldungen').deleteMany({ terminId: SPIEL.id });
await db.collection('rueckmeldungen').insertMany([
	{ terminId: SPIEL.id, spielerId: fluegel, antwort: 'dabei', version: 1 },
	{ terminId: SPIEL.id, spielerId: verteidiger, antwort: 'abwesend', grund: 'krank', version: 1 }
]);
await db.collection('einsaetze').deleteMany({ titel: 'Helfer Grillstand (Beispiel)' });
await db.collection('einsaetze').insertOne({
	titel: 'Helfer Grillstand (Beispiel)',
	art: 'helfer',
	datum: SPIEL.datum,
	von: '09:00',
	bis: '11:00',
	ort: 'Sportplatz',
	plaetze: 3,
	hinweis: '',
	zusagen: [{ spielerId: fluegel, am: new Date() }],
	rev: 1,
	erstelltVon: 'trainer',
	am: new Date()
});
const spots = { tw: torwart, lv: verteidiger, lf: fluegel, st: stuermer };
await db.collection('aufstellungen').replaceOne(
	{ terminId: SPIEL.id },
	{
		terminId: SPIEL.id,
		entwurf: { formation: '4-3-3', spots, aufgaben: {}, hinweis: 'Hoch pressen', bank: [], rev: 1 },
		veroeffentlicht: {
			formation: '4-3-3',
			spots,
			aufgaben: {},
			hinweis: 'Hoch pressen',
			bank: [],
			rev: 1
		}
	},
	{ upsert: true }
);
const start = new Date(Date.now() - 110 * 60000);
await db.collection('live_spiele').replaceOne(
	{ terminId: SPIEL.id },
	{
		terminId: SPIEL.id,
		rev: 4,
		status: 'beendet',
		abschnitte: [
			{ nr: 1, start, ende: new Date(start.getTime() + 45 * 60000) },
			{
				nr: 2,
				start: new Date(start.getTime() + 60 * 60000),
				ende: new Date(start.getTime() + 105 * 60000)
			}
		],
		ereignisse: [
			{ id: 'b1', art: 'gegentor', minute: 23, standard: 'ecke' },
			{ id: 'b2', art: 'tor', minute: 67, spielerId: stuermer, assistId: fluegel },
			{ id: 'b3', art: 'beobachtung', minute: 70, text: 'Pressing nach Ballverlust gut' }
		],
		formulare: []
	},
	{ upsert: true }
);
await client.close();

const SEITEN = [
	['/trainer', 'dashboard'],
	['/trainer/team', 'spieltag'],
	['/trainer/einsaetze', 'einsaetze'],
	[`/trainer/aufstellung?spiel=${SPIEL.id}&wahl=lv`, 'taktiktafel'],
	[`/trainer/live?spiel=${SPIEL.id}`, 'live-bericht'],
	['/trainer/woche/5', 'planung']
];

mkdirSync(ordner, { recursive: true });
const browser = await chromium.launch();
const ergebnisse = [];
for (const [pfad, name] of SEITEN) {
	for (const [breite, hoehe, mobil] of [
		[360, 740, true],
		[1280, 800, false]
	]) {
		const context = await browser.newContext({
			viewport: { width: breite, height: hoehe },
			deviceScaleFactor: 1,
			isMobile: mobil,
			hasTouch: mobil,
			locale: 'de-CH',
			reducedMotion: 'reduce'
		});
		await context.addCookies([
			{ name: 'fcwb_spieler', value: fluegel, url: basis },
			{ name: TRAINER_COOKIE, value: trainerToken(process.env.TRAINER_CODE), url: basis }
		]);
		await context.route('**/lokal/**', (route) => route.abort());
		const page = await context.newPage();
		const antwort = await page.goto(basis + pfad);
		await page.waitForLoadState('networkidle');
		await page.screenshot({
			path: `${ordner}/${name}-${breite}.jpg`,
			fullPage: true,
			type: 'jpeg',
			quality: 80
		});
		ergebnisse.push(`${pfad} @ ${breite}: ${antwort?.status()}`);
		await context.close();
	}
}
await browser.close();
console.log(ergebnisse.join('\n'));
