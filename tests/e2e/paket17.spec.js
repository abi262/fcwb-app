import { test, expect } from './fixtures.js';

test('P17: figure picture and the five team destinations work at 360 px', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await startseite();
	await page.goto('/profil');
	const figur = page.locator('.profilkarte .figur').first();
	await expect(figur).toBeVisible();
	const image = await figur.locator('.person').evaluate(async (img) => {
		await img.decode();
		return [img.naturalWidth, img.naturalHeight];
	});
	expect(image).toEqual([939, 1881]);
	await page.goto('/team');
	const links = page.locator('.unterreiter a');
	await expect(links).toHaveCount(5);
	for (const a of await links.all()) await expect(a).toBeInViewport({ ratio: 1 });
});
test('P17: missing portrait leaves an outline, the kit and profile links usable', async ({
	page,
	startseite
}) => {
	await page.route(/\/ardor24\/f\d\.webp/, (route) => route.abort());
	await startseite();
	await page.goto('/profil');
	await expect(page.locator('.profilkarte .kopf-ersatz svg').first()).toBeVisible();
	await expect(page.locator('.profilkarte .stoff').first()).toBeVisible();
	await page.getByRole('link', { name: 'Ganzkörper', exact: true }).click();
	await expect(page.getByRole('region', { name: 'Ganzkörper' })).toBeVisible();
});
