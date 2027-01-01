// ARDOR XI Pakete 13–15: after screenshots of the new pages (docs only), sample data and drawn figures only.
// Since Paket 16 as JPEG (quality 80) and with the neutral badge instead of the crest.
// Usage (a server with the TEST database must run; the script refuses any other database):
//   node --env-file=.env.test scripts/screenshots-ardor-xi-13-15.js http://localhost:4174 \
//        docs/screenshots/ardor-xi-13-15/nachher
// It gives the sample player «Flügel Test» a sample character in the TEST database (Erwachen done), blocks
// all local pictures (static/lokal/) and uses reduced motion, so no person picture ends up in the repository.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { MongoClient, ObjectId } from 'mongodb';
import { SPIELER_IDS } from '../src/lib/server/beispieldaten.js';
import { bereinigeUri } from './seed-data.js';
import { verlangeTestDb } from './testdb-pruefung.js';

const [basis = 'http://localhost:4174', ordner = 'docs/screenshots/ardor-xi-13-15/nachher'] =
	process.argv.slice(2);
if (!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(basis)) {
	throw new Error('Screenshots only from a local test server.');
}
// only the local fcwbDB_test (Codex review P4)
verlangeTestDb(process.env);

const client = new MongoClient(bereinigeUri(process.env.DB_URI));
await client.connect();
await client
	.db(process.env.DB_NAME)
	.collection('spieler')
	.updateOne(
		{ _id: new ObjectId(SPIELER_IDS.fluegel) },
		{
			$set: {
				ardor: {
					charakter: { haupttyp: 'indra', nebentyp: 'aether', ursprung: 'indra' },
					erwachen: { status: 'fertig' },
					aussehen: { figur: 'f4', selbstGewaehlt: true },
					pakt: { besiegelt: true, art: 'klick' },
					ziele: { haupt: 'tempo', neben: ['ausdauer', 'stabilitaet'] }
				}
			}
		}
	);
await client.close();

const SEITEN = [
	['/', 'heute'],
	['/profil', 'profil-karte'],
	['/profil?ansicht=ganz', 'profil-ganzkoerper'],
	['/profil?ansicht=team', 'profil-team'],
	['/profil/entwicklung', 'entwicklung'],
	['/profil/ziele', 'ziele'],
	['/profil/sichtbarkeit', 'sichtbarkeit'],
	['/profil/bild', 'bild'],
	['/erwachen?schritt=enthuellung', 'erwachen-enthuellung'],
	['/erwachen?schritt=evolution', 'erwachen-evolution'],
	['/kabine', 'kabine'],
	['/kabine?bereich=aura', 'kabine-aura'],
	['/kabine?bereich=sammlung', 'kabine-sammlung'],
	['/kabine/trikots', 'trikot-show'],
	['/team?bereich=kader', 'team-kader']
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
		await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: basis }]);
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
// the Erwachen start for the first visit (another sample player without a character)
{
	const context = await browser.newContext({
		viewport: { width: 360, height: 740 },
		isMobile: true,
		hasTouch: true,
		locale: 'de-CH',
		reducedMotion: 'reduce'
	});
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: basis }]);
	await context.route('**/lokal/**', (route) => route.abort());
	const page = await context.newPage();
	for (const [pfad, name] of [
		['/erwachen', 'erwachen-start'],
		['/erwachen?schritt=frage', 'erwachen-frage']
	]) {
		const antwort = await page.goto(basis + pfad);
		await page.screenshot({
			path: `${ordner}/${name}-360.jpg`,
			fullPage: true,
			type: 'jpeg',
			quality: 80
		});
		ergebnisse.push(`${pfad} @ 360: ${antwort?.status()}`);
	}
	await context.close();
}
await browser.close();
console.log(ergebnisse.join('\n'));
