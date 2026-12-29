// Paket 24: choosing a stage keeps the scroll position and the focus (data-sveltekit-reset="false",
// SvelteKit 3), and the back button leaves the map instead of walking through every tapped stage.
import { test, expect } from './fixtures.js';

test('Etappe wählen: Scrollposition und Fokus bleiben', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 700 });
	await page.goto('/training');
	await page.waitForLoadState('networkidle');
	await page.getByRole('link', { name: 'Saisonreise öffnen' }).click();
	await expect(page).toHaveURL(/\/training\/saisonreise$/);

	const etappe = page.getByRole('link', { name: /^Etappe 2:/ });
	await etappe.scrollIntoViewIfNeeded();
	const vorher = await page.evaluate(() => scrollY);
	expect(vorher).toBeGreaterThan(100);
	await etappe.focus();
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/etappe=2$/);
	await expect(page.getByRole('heading', { level: 2, name: /^2\. / })).toBeVisible();
	expect(Math.abs((await page.evaluate(() => scrollY)) - vorher)).toBeLessThan(5);
	await expect(etappe).toBeFocused();

	await page.getByRole('link', { name: 'Zur aktuellen Etappe' }).click();
	await expect(page).toHaveURL(/etappe=5$/);
	expect(await page.evaluate(() => scrollY)).toBeGreaterThan(100);
});

test('Zurück nach dem Tippen auf mehrere Etappen führt zum Training', async ({ page }) => {
	await page.goto('/training');
	await page.waitForLoadState('networkidle');
	await page.getByRole('link', { name: 'Saisonreise öffnen' }).click();
	for (const nr of [3, 4, 2]) {
		await page.getByRole('link', { name: new RegExp(`^Etappe ${nr}:`) }).click();
		await expect(page).toHaveURL(new RegExp(`etappe=${nr}$`));
	}
	await page.goBack();
	await expect(page).toHaveURL(/\/training$/);
});
