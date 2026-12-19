// Kabine and Trikot-Show (README 4.1.5): view without changing points, equip only unlocked jerseys,
// goalkeeper variant, no horizontal overflow on a 360 px phone.
import { test, expect, SPIELER_IDS } from './fixtures.js';

test('Kabine shows the season points, the equipped jersey and locked ranks', async ({ page }) => {
	await page.goto('/kabine');
	// sample data: 4 earlier weeks with training + the current week with Monday done = 100 points
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();
	await expect(page.getByRole('img', { name: 'Trikot Eiskristall' }).first()).toBeVisible();
	await expect(page.getByText('Gesperrt · ab 140 Punkten')).toBeVisible();
	await expect(page.getByText('Noch 40 Punkte bis B «Sturmfront».')).toBeVisible();
});

test('equip a lower jersey, then the highest one again', async ({ page }) => {
	await page.goto('/kabine');
	const heimblau = page.getByRole('listitem').filter({ hasText: 'Heimblau' });
	await heimblau.getByRole('button', { name: 'Anlegen' }).click();
	await expect(page.getByText('Trikot «Heimblau» angelegt.')).toBeVisible();
	await expect(page.getByText('Neu freigeschaltet')).toHaveCount(0);
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();

	// after a reload the choice is kept, the message only belongs to the redirect
	await page.goto('/kabine');
	await expect(page.getByText('Angelegt · Das Blau deines Vereins.')).toBeVisible();
	await expect(page.getByText('Trikot «Heimblau» angelegt.')).toHaveCount(0);
});

test('a locked jersey cannot be equipped, even with a forged form', async ({ page }) => {
	await page.goto('/kabine');
	const antwort = await page.request.post('/kabine?/anlegen', {
		form: { rang: 'SSS' },
		headers: { origin: new URL(page.url()).origin }
	});
	expect(await antwort.text()).toContain('Dieses Trikot ist noch gesperrt.');
	await page.goto('/kabine');
	await expect(page.getByText('Angelegt · Die Energie gefriert')).toBeVisible();
});

test('Trikot-Show starts with SSS, compares with SS and changes nothing', async ({ page }) => {
	await page.goto('/kabine/trikots');
	await expect(page.getByRole('heading', { name: 'SSS · Götterkrone' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'Trikot Sonnenfinsternis' })).toBeVisible();
	await page.getByRole('link', { name: 'D', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'D · Funkenflug' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'Trikot Heimblau' })).toBeVisible();
	await page.getByRole('link', { name: 'Zurück zur Kabine' }).click();
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();
});

test('all eight kit images load and the page fits a 360 px phone', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/kabine');
	const bilder = page.locator('main img');
	await expect(bilder).toHaveCount(9);
	for (const bild of await bilder.all()) {
		await bild.scrollIntoViewIfNeeded();
		await expect.poll(() => bild.evaluate((i) => i.naturalWidth)).toBeGreaterThan(0);
	}
	const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
	expect(ueberlauf).toBeLessThanOrEqual(0);
});

test('goalkeepers see the black kit for E and D', async ({ page, context, baseURL }) => {
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/kabine');
	const heimblau = page.getByRole('listitem').filter({ hasText: 'Heimblau' });
	await expect(heimblau.getByRole('img')).toHaveAttribute('src', '/fcwb/kits/tw-e.webp');
	const eiskristall = page.getByRole('listitem').filter({ hasText: 'Eiskristall' });
	await expect(eiskristall.getByRole('img')).toHaveAttribute('src', '/fcwb/kits/c.webp');
});
