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
	await expect(page.getByText('Noch 40 Punkte bis B «Kristallherz».')).toBeVisible();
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

// Paket 15: the equipped kit is now the SVG figure, locked kits are SVG silhouettes; the photos of the
// three unlocked kits (100 points: E, D, C) must load, the five locked ones show their condition.
test('unlocked kit images load, locked kits are silhouettes, the page fits a 360 px phone', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/kabine');
	await expect(page.getByRole('img', { name: /gesperrt \(Silhouette\)/ })).toHaveCount(5);
	await expect(page.getByText(/Gesperrt · ab \d+ Punkten/)).toHaveCount(5);
	const bilder = page.locator('main img');
	await expect(bilder).toHaveCount(3);
	for (const bild of await bilder.all()) {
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
	await expect(silberfunke.getByRole('img')).toHaveAttribute('src', '/fcwb/kits/tw-d.webp');
	const ursprung = page.getByRole('listitem').filter({ hasText: 'Ursprung' });
	await expect(ursprung.getByRole('img')).toHaveAttribute('src', '/fcwb/kits/tw-e.webp');
	const sturmfront = page.getByRole('listitem').filter({ hasText: 'Sturmfront' });
	await expect(sturmfront.getByRole('img')).toHaveAttribute('src', '/fcwb/kits/c.webp');
});
