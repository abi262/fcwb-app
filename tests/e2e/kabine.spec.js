// Kabine and Trikot-Show (README 4.1.5): view without changing points, equip only unlocked jerseys,
// goalkeeper variant, no horizontal overflow on a 360 px phone.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

test('Kabine shows the season points, the equipped jersey and locked ranks', async ({ page }) => {
	await page.goto('/kabine');
	// sample data: 4 earlier weeks with training + the current week with Monday done = 100 points
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();
	await expect(page.getByRole('img', { name: 'Trikot Sturmfront', exact: true })).toBeVisible();
	await expect(page.getByText('Gesperrt · ab 140 Punkten')).toBeVisible();
	// Paket 29: name, picture and missing points of the next rank stand together
	const stand = page.getByRole('region', { name: 'B · Kristallherz' });
	await expect(stand).toContainText('Noch 40 Punkte');
	await expect(stand).toContainText('100 von 140 Punkten bis Kristallherz');
});

test('equip a lower jersey, then the highest one again', async ({ page }) => {
	await page.goto('/kabine');
	const ursprung = page.getByRole('listitem').filter({ hasText: 'Ursprung' });
	await ursprung.getByRole('button', { name: 'Anlegen' }).click();
	await expect(page.getByText('Trikot «Ursprung» angelegt.')).toBeVisible();
	await expect(page.getByText('Neu freigeschaltet')).toHaveCount(0);
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();

	// after a reload the choice is kept, the message only belongs to the redirect
	await page.goto('/kabine');
	await expect(page.getByRole('heading', { name: 'E · Ursprung' })).toBeVisible();
	await expect(page.getByText('Trikot «Ursprung» angelegt.')).toHaveCount(0);
});

test('a locked jersey cannot be equipped, even with a forged form', async ({ page }) => {
	await page.goto('/kabine');
	const antwort = await page.request.post('/kabine?/anlegen', {
		form: { rang: 'SSS' },
		headers: { origin: new URL(page.url()).origin }
	});
	expect(await antwort.text()).toContain('Dieses Trikot ist noch gesperrt.');
	await page.goto('/kabine');
	await expect(page.getByRole('heading', { name: 'C · Sturmfront' })).toBeVisible();
});

test('Trikot-Show starts with SSS, compares with SS and changes nothing', async ({ page }) => {
	await page.goto('/kabine/trikots');
	await expect(page.getByRole('heading', { name: 'SSS · Apotheosis' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'Trikot Seraphim' })).toBeVisible();
	await page.getByRole('link', { name: 'D', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'D · Silberfunke' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'Trikot Ursprung' })).toBeVisible();
	await page.getByRole('link', { name: 'Zurück zur Kabine' }).click();
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();
});

// Paket 15: the equipped kit is now the SVG figure, locked kits are SVG silhouettes; the five locked
// ones show their condition. Paket 23: the kits are crest-free pictures (static/ardor23/), released for the
// public version; the three unlocked kits (100 points: E, D, C) are visible with name and emblem.
test('unlocked kits are drawn, locked kits are marked as locked, the page fits a 360 px phone', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/kabine');
	await expect(page.getByRole('img', { name: /^Trikot .+, gesperrt$/ })).toHaveCount(5);
	await expect(page.getByText(/Gesperrt · ab \d+ Punkten/)).toHaveCount(5);
	const gezeichnet = page.locator('main .figur-kit');
	await expect(gezeichnet).toHaveCount(3);
	for (const name of ['Ursprung', 'Silberfunke', 'Sturmfront']) {
		const figur = page.getByRole('img', { name: `Trikot ${name}`, exact: true });
		await figur.scrollIntoViewIfNeeded();
		await expect(figur).toBeVisible();
	}
	// exactly one crest per unlocked kit, in the public build always the ARDOR XI emblem
	await expect(gezeichnet.locator('.wappen')).toHaveCount(3);
	for (const w of await gezeichnet.locator('.wappen').all()) {
		await expect(w).toHaveAttribute('src', '/ardor23/emblem.webp');
	}
	for (const bild of await page.locator('main img').all()) {
		await bild.scrollIntoViewIfNeeded();
		await expect.poll(() => bild.evaluate((i) => i.naturalWidth)).toBeGreaterThan(0);
	}
	const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
	expect(ueberlauf).toBeLessThanOrEqual(0);
});

test('goalkeepers see the black kit for E and D', async ({ page, context, baseURL }) => {
	// Paket 15: locked kits are silhouettes without a photo, so the sample goalkeeper (no weeks yet) gets
	// four done weeks in the test database (80 points = rank C) to show the photos of E, D and C.
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		const woche = { geplant: 3, erledigt: 3, ersetzt: 0, feedback: 0, xp: 60, pause: false };
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne(
				{ _id: new ObjectId(SPIELER_IDS.torwart) },
				{ $set: { verlauf: [1, 2, 3, 4].map((n) => ({ woche: `2026-W4${n}`, ...woche })) } }
			);
	} finally {
		await client.close();
	}
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/kabine');
	const silberfunke = page.getByRole('listitem').filter({ hasText: 'Silberfunke' });
	const kit = (karte) => karte.locator('.figur-kit');
	await expect(kit(silberfunke)).toHaveAttribute('data-kit', 'TW-D');
	await expect(silberfunke.getByRole('img', { name: 'Trikot Silberfunke' })).toBeVisible();
	const ursprung = page.getByRole('listitem').filter({ hasText: 'Ursprung' });
	await expect(kit(ursprung)).toHaveAttribute('data-kit', 'TW-E');
	const sturmfront = page.getByRole('listitem').filter({ hasText: 'Sturmfront' });
	await expect(kit(sturmfront)).toHaveAttribute('data-kit', 'C');
	await expect(kit(silberfunke).locator('.stoff')).toHaveAttribute(
		'src',
		'/ardor23/kits/tw-d-480.webp'
	);
	// nothing of the local folder is requested in a public build
	await expect(page.locator('img[src*="/lokal/"]')).toHaveCount(0);
});
