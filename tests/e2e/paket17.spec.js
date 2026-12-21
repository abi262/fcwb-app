import { test, expect } from './fixtures.js';

test('P17: portrait atlas and the five team destinations work at 360 px', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await startseite();
	await page.goto('/profil');
	const portrait = page.locator('.profilkarte .portrait').first();
	await expect(portrait).toBeVisible();
	const image = await portrait.evaluate(async (element) => {
		const asset = getComputedStyle(element, '::after').backgroundImage;
		const img = new Image();
		img.src = asset.slice(5, -2);
		await img.decode();
		return [img.naturalWidth, img.naturalHeight];
	});
	expect(image[0]).toBe(image[1] * 2);
	await page.goto('/team');
	const links = page.locator('.unterreiter a');
	await expect(links).toHaveCount(5);
	for (const a of await links.all()) await expect(a).toBeInViewport({ ratio: 1 });
});
test('P17: missing portrait leaves the inline drawing and profile links usable', async ({
	page,
	startseite
}) => {
	await page.route('**/ardor17/portraits.webp', (route) => route.abort());
	await startseite();
	await page.goto('/profil');
	await expect(page.locator('.profilkarte .portrait svg').first()).toBeVisible();
	await page.getByRole('link', { name: 'Ganzkörper', exact: true }).click();
	await expect(page.getByRole('region', { name: 'Ganzkörper' })).toBeVisible();
});
