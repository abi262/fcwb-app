// Screenshots of Paket 18 for the documentation (not part of the normal test run).
// Run: $env:SCREENSHOTS=1; npx playwright test screenshots-paket18 --project=iphone
// Production build, local test database fcwbDB_test, sample player only (no personal data or pictures).
import { MongoClient, ObjectId } from 'mongodb';
import { test, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots/ardor-xi-18';
const CHARAKTER = { haupttyp: 'nyx', nebentyp: 'surya', ursprung: 'nyx', wiederholungen: [] };

async function setzeFigur(figur) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne(
				{ _id: new ObjectId(SPIELER_IDS.fluegel) },
				{ $set: { ardor: { charakter: CHARAKTER, aussehen: { figur, selbstGewaehlt: true } } } }
			);
	} finally {
		await client.close();
	}
}

test('Screenshots Paket 18: Heute, Ganzkörper, Enthüllung, Ausfall, acht Figuren', async ({
	page
}) => {
	test.setTimeout(240_000);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	const foto = (name, fullPage = false) =>
		page.screenshot({ path: `${ordner}/${name}.png`, fullPage });

	for (const [b, h] of [
		[360, 640],
		[375, 667]
	]) {
		await page.setViewportSize({ width: b, height: h });
		await page.goto('/');
		await page.waitForLoadState('networkidle');
		await foto(`01-heute-${b}x${h}`);
	}

	await page.setViewportSize({ width: 360, height: 740 });
	await setzeFigur('f6');
	await page.goto('/profil?ansicht=ganz');
	await page.waitForLoadState('networkidle');
	await foto('02-profil-ganzkoerper', true);

	await page.goto('/erwachen?schritt=enthuellung');
	await page.waitForLoadState('networkidle');
	await foto('03-enthuellung');

	await page.route('**/ardor17/kader.webp', (r) => r.abort());
	await page.goto('/profil?ansicht=ganz');
	await page.waitForLoadState('networkidle');
	await foto('04-ganzkoerper-bild-fehlt', true);
	await page.unroute('**/ardor17/kader.webp');

	for (let nr = 1; nr <= 8; nr++) {
		await setzeFigur(`f${nr}`);
		await page.goto('/profil?ansicht=ganz');
		await page.waitForLoadState('networkidle');
		await page.locator('.buehne').screenshot({ path: `${ordner}/05-figur-f${nr}.png` });
	}

	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/profil?ansicht=ganz');
	await page.waitForLoadState('networkidle');
	await foto('06-ganzkoerper-320', true);

	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto('/profil?ansicht=ganz');
	await page.waitForLoadState('networkidle');
	await foto('07-ganzkoerper-desktop');
});
