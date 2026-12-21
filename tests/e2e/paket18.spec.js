// Paket 18: full-body anime illustration (static/ardor17/kader.webp, 4 × 2 tiles) in Profil › Ganzkörper
// and in the reveal of the Erwachen. All eight looks map to their tile (f1–f4 top, f5–f8 bottom), a
// change of the look changes the tile, a failed picture falls back to the vector figure, and the real
// equipment stays labelled and reachable. No illustration in the small weekly header. Test database only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function setzeArdor(ardor) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne({ _id: new ObjectId(SPIELER_IDS.fluegel) }, { $set: { ardor } });
	} finally {
		await client.close();
	}
}

const CHARAKTER = { haupttyp: 'nyx', nebentyp: 'surya', ursprung: 'nyx', wiederholungen: [] };

test('P18: all eight looks show their own tile, switching the look switches the tile', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	for (let nr = 1; nr <= 8; nr++) {
		await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: `f${nr}`, selbstGewaehlt: true } });
		await page.goto('/profil?ansicht=ganz');
		const motiv = page.locator('.buehne .motiv');
		await expect(motiv).toHaveAttribute('data-figur', `f${nr}`);
		await expect(motiv).toHaveAttribute('data-quelle', 'illustration');
		await expect(motiv).toHaveAccessibleName(/Illustration deiner Figur/);
		const lage = await motiv.locator('img').evaluate(async (img) => {
			await img.decode();
			return { left: img.style.left, top: img.style.top, breite: img.naturalWidth };
		});
		expect(lage.breite).toBeGreaterThan(0);
		expect(lage.left).toBe(`${-100 * ((nr - 1) % 4)}%`);
		expect(lage.top).toBe(nr > 4 ? '-100%' : '0%');
	}
	// the worn equipment stays visible, labelled and reachable
	const ausstattung = page.getByRole('region', { name: 'Angelegte Ausstattung' });
	await expect(ausstattung).toBeVisible();
	await expect(ausstattung.getByText(/^Trikot /)).toBeVisible();
	await expect(ausstattung.getByRole('img', { name: /Deine Figur im Trikot/ })).toBeVisible();
	await expect(ausstattung.getByRole('link', { name: 'Ausrüstung in der Kabine' })).toBeVisible();
	await expect(page.getByText('Illustration · Basistrikot für alle Stufen')).toBeVisible();
});

test('P18: a failed illustration falls back to the vector figure', async ({ page }) => {
	await page.route('**/ardor17/kader.webp', (route) => route.abort());
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f3', selbstGewaehlt: true } });
	await page.goto('/profil?ansicht=ganz');
	const motiv = page.locator('.buehne .motiv');
	await expect(motiv).toHaveAttribute('data-quelle', 'vektor');
	await expect(motiv.locator('svg').first()).toBeVisible();
	await expect(page.getByRole('region', { name: 'Angelegte Ausstattung' })).toBeVisible();
});

test('P18: goalkeepers keep the drawn figure (black base kit, no blue illustration)', async ({
	page
}) => {
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f2', selbstGewaehlt: true } });
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne(
				{ _id: new ObjectId(SPIELER_IDS.fluegel) },
				{ $set: { 'profil.position': 'torwart' } }
			);
	} finally {
		await client.close();
	}
	await page.goto('/profil?ansicht=ganz');
	await expect(page.locator('.buehne .motiv')).toHaveAttribute('data-quelle', 'vektor');
	await expect(page.getByText('Illustration · Basistrikot für alle Stufen')).toHaveCount(0);
	await page.goto('/erwachen?schritt=enthuellung');
	await expect(page.locator('.enthuellt .motiv')).toHaveAttribute('data-quelle', 'vektor');
});

test('P18: reveal uses the illustration; weekly header and other views do not load it', async ({
	page
}) => {
	const geladen = [];
	page.on('request', (r) => r.url().includes('/ardor17/kader.webp') && geladen.push(r.url()));
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f6', selbstGewaehlt: true } });
	await page.goto('/');
	await page.goto('/profil');
	await expect(page.locator('.motiv')).toHaveCount(0);
	expect(geladen).toHaveLength(0);

	await page.goto('/erwachen?schritt=enthuellung');
	const motiv = page.locator('.enthuellt .motiv');
	await expect(motiv).toHaveAttribute('data-figur', 'f6');
	await expect(motiv).toHaveAccessibleName(/Illustration deiner Figur, Spielertyp Nyx/);
	// decorative banner only: no captain appointment is claimed
	await expect(page.getByText(/Captain|Kapitän/)).toHaveCount(0);
});
