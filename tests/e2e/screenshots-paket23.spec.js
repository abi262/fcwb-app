// Screenshots of Paket 23 for the documentation (README 4.1.22, test report).
// Not part of the normal test run. Run: $env:SCREENSHOTS=1; npx playwright test screenshots-paket23 --project=iphone
// Production build (public pictures only), local test database fcwbDB_test, sample players only.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { MongoClient } from 'mongodb';
import { test, SPIELER_IDS } from './fixtures.js';
import { beispielKader, bereinigeUri } from '../../scripts/seed-data.js';
import { SPIELE } from '../../src/lib/spielplan.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots/ardor-xi-23';
const SPIEL = SPIELE[0];

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

/** Squad, call-up with replies and one duty, so the trainer pages show a real state */
async function bereiteVor() {
	const kader = beispielKader();
	const ids = [SPIELER_IDS.fluegel, SPIELER_IDS.torwart, ...kader.map((s) => s._id.toString())];
	await mitDb(async (db) => {
		await db.collection('spieler').insertMany(kader);
		await db
			.collection('spieltage')
			.insertOne({ terminId: SPIEL.id, aufgebot: ids.slice(0, 16), version: 1, aenderungen: [] });
		await db.collection('einsaetze').insertOne({
			titel: 'Bälle vorbereiten',
			art: 'aemtli',
			datum: SPIEL.datum,
			von: '18:30',
			bis: '19:00',
			ort: 'Materialraum',
			plaetze: 2,
			hinweis: '',
			zusagen: [],
			rev: 1
		});
		await db
			.collection('spieler')
			.updateOne({ name: 'Testspieler' }, { $set: { 'kabine.aktiv': 'E' } });
	});
}

const SEITEN = [
	['02-heute', '/'],
	['03-woche', '/?tag=Do', '.streifen, .wochenstreifen'],
	['04-saisonreise', '/training/saisonreise?etappe=3'],
	['05-spielerkarte', '/profil'],
	['06-ganzkoerper', '/profil?ansicht=ganz'],
	['07-kabine', '/kabine'],
	['08-trikots', '/kabine/trikots'],
	['09-team', '/team'],
	['11-trainer', '/trainer'],
	['12-trainer-planung', '/trainer?bereich=planung'],
	['13-trainer-mannschaft', '/trainer?bereich=mannschaft'],
	['14-trainer-spieltag', '/trainer?bereich=spieltag'],
	['15-trainer-organisation', '/trainer?bereich=organisation'],
	['16-aufstellung', `/trainer/aufstellung?spiel=${SPIEL.id}`],
	['17-spielbericht', `/trainer/team?spiel=${SPIEL.id}&teil=bericht`],
	['18-aemtliplan', '/trainer/einsaetze'],
	['21-erwachen', '/erwachen'],
	['22-training', '/training'],
	[
		'23-auswechslungen',
		`/trainer/team?spiel=${SPIEL.id}&teil=bericht`,
		'fieldset:has(legend:text-is("Auswechslungen"))'
	]
];

test('Screenshots Paket 23', async ({ page, context }, info) => {
	test.setTimeout(240_000);
	await bereiteVor();
	await page.setViewportSize({ width: 390, height: 845 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	for (const [name, pfad, teil] of SEITEN) {
		await page.goto(pfad);
		await page.waitForLoadState('networkidle');
		if (teil)
			await page
				.locator(teil)
				.first()
				.evaluate((e) => e.scrollIntoView({ block: 'center' }));
		await page.screenshot({ path: `${ordner}/${name}.png`, scale: 'css' });
	}
	// exercise details: the sample goalkeeper has a training plan with library exercises
	await context.addCookies([
		{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: page.url().split('/trainer')[0] }
	]);
	await page.goto('/');
	const ziel = await page.locator('main a[href^="/einheiten/"]').first().getAttribute('href');
	await page.goto(ziel);
	await page.waitForLoadState('networkidle');
	await page
		.getByRole('region', { name: 'Übung im Detail' })
		.screenshot({ path: `${ordner}/10-uebung.png`, scale: 'css' });
	// all eight kits, each worn by the sample figure, on one sheet
	const kits = [];
	for (const stufe of ['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS']) {
		await page.goto(`/kabine/trikots?stufe=${stufe}`);
		await page.waitForLoadState('networkidle');
		await page
			.locator('.figur.ganz')
			.first()
			.screenshot({ path: info.outputPath(`${stufe}.png`), scale: 'css' });
		kits.push(`<figure><img src="${stufe}.png"><figcaption>${stufe}</figcaption></figure>`);
	}
	const blatt = await context.newPage();
	await blatt.setViewportSize({ width: 1000, height: 660 });
	const html = info.outputPath('trikots.html');
	writeFileSync(
		html,
		`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px;background:#07132b;color:#fff;font:700 18px Arial;text-align:center}figure{margin:0}img{width:100%;height:285px;object-fit:contain}</style>${kits.join('')}`
	);
	await blatt.goto(pathToFileURL(html).href);
	await blatt.screenshot({ path: `${ordner}/08b-trikots-alle.png`, scale: 'css' });
	await blatt.close();
	await context.clearCookies();
	await page.setViewportSize({ width: 390, height: 845 });
	await page.goto('/trainer/anmelden');
	await page.waitForLoadState('networkidle');
	await page.screenshot({ path: `${ordner}/19-trainer-anmeldung.png`, scale: 'css' });
	await page.goto('/wer-bist-du');
	await page.waitForLoadState('networkidle');
	await page.screenshot({ path: `${ordner}/01-start.png`, scale: 'css' });
	// introduction: only in an own demo
	await page.getByRole('button', { name: 'Eigene Demo starten' }).click();
	await page.waitForURL(/einfuehrung/);
	await page.waitForLoadState('networkidle');
	await page.screenshot({ path: `${ordner}/20-einfuehrung.png`, scale: 'css' });
});
