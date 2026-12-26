// Paket 18 / 23 / 24: the complete figure in the kit that is really worn (Profil › Ganzkörper, reveal of
// the Erwachen). All eight looks have their own pictures, nothing is cut off at the hair or the boots, a
// change of the look changes the pictures, missing pictures have a fallback, goalkeepers wear their own
// colours. Test database only.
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

test('P18: all eight looks show their own full figure in the worn kit', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	for (let nr = 1; nr <= 8; nr++) {
		await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: `f${nr}`, selbstGewaehlt: true } });
		await page.goto('/profil?ansicht=ganz');
		const figur = figurVon(page);
		await expect(figur).toHaveAttribute('data-figur', `f${nr}`);
		await expect(figur).toHaveAttribute('data-kit', 'C');
		await expect(figur).toHaveAccessibleName('Deine Figur im Trikot Sturmfront');
		for (const [teil, datei] of [
			['.person', `/ardor24/f${nr}.webp`],
			['.stoff', `/ardor24/f${nr}-c.webp`]
		]) {
			const bild = figur.locator(teil);
			await expect(bild).toHaveAttribute('src', datei);
			expect(await bild.evaluate((img) => img.decode().then(() => img.naturalWidth))).toBe(939);
		}
	}
	// the worn equipment stays visible, labelled and reachable
	const ausstattung = page.getByRole('region', { name: 'Angelegte Ausstattung' });
	await expect(ausstattung).toBeVisible();
	await expect(ausstattung.getByText('Trikot Sturmfront')).toBeVisible();
	await expect(ausstattung.getByRole('link', { name: 'Ausrüstung in der Kabine' })).toBeVisible();
	await expect(
		ausstattung.getByText(/Hose, Stutzen und Schuhe gehören zur Zeichnung/)
	).toBeVisible();
});

test('P24: no figure is cut off, the whole picture is inside the frame', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f7', selbstGewaehlt: true } });
	await page.goto('/profil?ansicht=ganz');
	// free space above the hair and below the boots in every picture; the old heads touched the top edge
	const raender = await page.evaluate(async () => {
		const ergebnis = [];
		for (let nr = 1; nr <= 8; nr++) {
			const i = new Image();
			i.src = `/ardor24/f${nr}.webp`;
			await i.decode();
			const c = document.createElement('canvas');
			c.width = i.naturalWidth;
			c.height = i.naturalHeight;
			const x = c.getContext('2d');
			x.drawImage(i, 0, 0);
			const deckend = (y, h) =>
				x.getImageData(0, y, c.width, h).data.filter((v, k) => k % 4 === 3 && v > 128).length;
			ergebnis.push({ nr, oben: deckend(0, 2), unten: deckend(c.height - 2, 2) });
		}
		return ergebnis;
	});
	for (const r of raender) expect(r).toEqual({ nr: r.nr, oben: 0, unten: 0 });
	const rahmen = await figurVon(page).boundingBox();
	const bild = await figurVon(page).locator('.person').boundingBox();
	expect(bild.y).toBeGreaterThanOrEqual(rahmen.y - 1);
	expect(bild.y + bild.height).toBeLessThanOrEqual(rahmen.y + rahmen.height + 1);
	expect(bild.x).toBeGreaterThanOrEqual(rahmen.x - 1);
	expect(bild.x + bild.width).toBeLessThanOrEqual(rahmen.x + rahmen.width + 1);
});

for (const fehlend of ['f3', 'f3-c'])
	test(`P18: missing picture ${fehlend} falls back to an outline, the kit and the text stay`, async ({
		page
	}) => {
		await page.route(`**/ardor24/${fehlend}.webp`, (route) => route.abort());
		await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f3', selbstGewaehlt: true } });
		await page.goto('/profil?ansicht=ganz');
		await expect(figurVon(page).locator('.kopf-ersatz svg')).toBeVisible();
		await expect(figurVon(page).locator('.trikot .stoff')).toHaveAttribute(
			'src',
			'/ardor23/kits/c.webp'
		);
		await expect(figurVon(page).locator('.trikot .stoff')).toBeVisible();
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
	await expect(figurVon(page).locator('.stoff')).toHaveAttribute('src', '/ardor24/f2-tw-e.webp');
	await page.goto('/erwachen?schritt=enthuellung');
	await expect(page.locator('.enthuellt .figur')).toHaveAttribute('data-kit', 'TW-E');
	await page.goto('/');
	await expect(page.locator('header.spielerkarte .figur[data-kit]')).toHaveAttribute(
		'data-kit',
		'TW-E'
	);
});

test('P18: reveal shows the figure in the worn kit; only the pictures of this figure are loaded', async ({
	page
}) => {
	const geladen = [];
	page.on('request', (r) => {
		const datei = r.url().match(/\/ardor24\/(f\d.*)\.webp/)?.[1];
		if (datei) geladen.push(datei);
	});
	await setzeArdor({ charakter: CHARAKTER, aussehen: { figur: 'f6', selbstGewaehlt: true } });
	await page.goto('/');
	await page.goto('/profil');

	await page.goto('/erwachen?schritt=enthuellung');
	const figur = page.locator('.enthuellt .figur');
	await expect(figur).toHaveAttribute('data-figur', 'f6');
	await expect(figur).toHaveAttribute('data-kit', 'C');
	await expect(figur).toHaveAccessibleName(/Deine Figur, Spielertyp Nyx/);
	await expect.poll(() => [...new Set(geladen)].sort()).toEqual(['f6', 'f6-c']);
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
