// Paket 18 / Paket 23: the figure in the kit that is really worn (Profil › Ganzkörper, reveal of the
// Erwachen) and the full-body illustration in the blue base kit as a labelled addition. All eight looks
// map to their tile (f1–f4 top, f5–f8 bottom), a change of the look changes the tile, missing pictures
// have a fallback, goalkeepers never appear in the blue kit. Test database only.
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

const figurVon = (page) => page.locator('.buehne .figur');

test('P18: all eight looks show their own tile, switching the look switches the tile', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	for (let nr = 1; nr <= 8; nr++) {
		await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: `f${nr}`, selbstGewaehlt: true } });
		await page.goto('/profil?ansicht=ganz');
		const figur = figurVon(page);
		await expect(figur).toHaveAttribute('data-figur', `f${nr}`);
		await expect(figur).toHaveAttribute('data-kit', 'C');
		await expect(figur).toHaveAccessibleName('Deine Figur im Trikot Sturmfront');
		// the same tile in the head sheet and in the full-body sheet
		const motiv = page.locator('.ausstattung .motiv');
		await expect(motiv).toHaveAttribute('data-figur', `f${nr}`);
		await expect(motiv).toHaveAttribute('data-quelle', 'illustration');
		for (const bild of [figur.locator('.kopf img'), motiv.locator('img')]) {
			const lage = await bild.evaluate(async (img) => {
				await img.decode();
				return { left: img.style.left, top: img.style.top, breite: img.naturalWidth };
			});
			expect(lage.breite).toBeGreaterThan(0);
			expect(lage.left).toBe(`${-100 * ((nr - 1) % 4)}%`);
			expect(lage.top).toBe(nr > 4 ? '-100%' : '0%');
		}
	}
	// the worn equipment stays visible, labelled and reachable
	const ausstattung = page.getByRole('region', { name: 'Angelegte Ausstattung' });
	await expect(ausstattung).toBeVisible();
	await expect(ausstattung.getByText('Trikot Sturmfront')).toBeVisible();
	await expect(ausstattung.getByRole('link', { name: 'Ausrüstung in der Kabine' })).toBeVisible();
	await expect(page.getByText('Illustration im Basistrikot, nicht dein Trikot')).toBeVisible();
});

test('P18: missing pictures fall back to an outline, the kit and the text stay', async ({
	page
}) => {
	await page.route('**/ardor17/kader.webp', (route) => route.abort());
	await page.route('**/ardor23/koepfe.webp', (route) => route.abort());
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f3', selbstGewaehlt: true } });
	await page.goto('/profil?ansicht=ganz');
	await expect(figurVon(page).locator('.kopf svg')).toBeVisible();
	await expect(figurVon(page).locator('.stoff')).toBeVisible();
	await expect(page.locator('.ausstattung .motiv')).toHaveAttribute('data-quelle', 'figur');
	await expect(page.getByRole('region', { name: 'Angelegte Ausstattung' })).toBeVisible();
});

test('P18: goalkeepers appear in their own colours, never in the blue base kit', async ({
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
				{ $set: { 'profil.position': 'torwart', kabine: { trikot: 'E', stand: 'C' } } }
			);
	} finally {
		await client.close();
	}
	await page.goto('/profil?ansicht=ganz');
	await expect(figurVon(page)).toHaveAttribute('data-kit', 'TW-E');
	await expect(page.locator('.motiv')).toHaveCount(0);
	await expect(page.getByText(/Illustration im Basistrikot/)).toHaveCount(0);
	await page.goto('/erwachen?schritt=enthuellung');
	await expect(page.locator('.enthuellt .figur')).toHaveAttribute('data-kit', 'TW-E');
	await page.goto('/');
	await expect(page.locator('header.spielerkarte .figur[data-kit]')).toHaveAttribute(
		'data-kit',
		'TW-E'
	);
});

test('P18: reveal shows the figure in the worn kit; the big sheet is loaded only in Ganzkörper', async ({
	page
}) => {
	const geladen = [];
	page.on('request', (r) => r.url().includes('/ardor17/kader.webp') && geladen.push(r.url()));
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f6', selbstGewaehlt: true } });
	await page.goto('/');
	await page.goto('/profil');
	await expect(page.locator('.motiv')).toHaveCount(0);

	await page.goto('/erwachen?schritt=enthuellung');
	const figur = page.locator('.enthuellt .figur');
	await expect(figur).toHaveAttribute('data-figur', 'f6');
	await expect(figur).toHaveAttribute('data-kit', 'C');
	await expect(figur).toHaveAccessibleName(/Deine Figur, Spielertyp Nyx/);
	expect(geladen).toHaveLength(0);
	// decorative banner only: no captain appointment is claimed
	await expect(page.getByText(/Captain|Kapitän/)).toHaveCount(0);
});

test('P23: the exported picture is drawn from public pictures only and can be saved', async ({
	page
}) => {
	const lokal = [];
	page.on('request', (r) => r.url().includes('/lokal/') && lokal.push(r.url()));
	await page.goto('/profil/bild');
	const canvas = page.locator('canvas');
	await expect(canvas).toBeVisible();
	// the chest of the kit is drawn (bright cyan lightning of kit C), so the canvas is not only text
	await expect
		.poll(() =>
			canvas.evaluate((c) => {
				const d = c.getContext('2d').getImageData(650, 480, 300, 300).data;
				let hell = 0;
				for (let i = 0; i < d.length; i += 4) if (d[i + 2] > 200 && d[i + 1] > 180) hell++;
				return hell;
			})
		)
		.toBeGreaterThan(500);
	const download = page.waitForEvent('download');
	await page.getByRole('link', { name: 'PNG speichern' }).click();
	expect((await download).suggestedFilename()).toMatch(/\.png$/);
	expect(lokal).toEqual([]);
});
