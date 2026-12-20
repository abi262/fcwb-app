// Paket 08.5: "after" pictures for README and test report (not part of the normal test run).
// Run: $env:SCREENSHOTS=1; npx playwright test screenshots-paket-08-5 --project=iphone
// Same profile and weekday as the "before" pictures (test player, Wednesday), sample data only.
import { test, expect } from './fixtures.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots/paket-08-5';

test('Paket 08.5 after pictures', async ({ page, startseite }) => {
	test.setTimeout(180_000);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	const foto = (name, fullPage = false) =>
		page.screenshot({ path: `${ordner}/${name}.png`, fullPage });

	for (const [w, h] of [
		[360, 640],
		[375, 667]
	]) {
		await page.setViewportSize({ width: w, height: h });
		await startseite();
		await page.evaluate(() => document.fonts.ready);
		await foto(`nachher-start-${w}x${h}`);
	}

	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('/');
	await foto('nachher-woche-ganz', true);
	await page.getByText('Termin ändern').click();
	await foto('nachher-termin-offen');
	await page.getByRole('heading', { name: 'Deine Einheiten diese Woche' }).scrollIntoViewIfNeeded();
	await foto('nachher-wochenliste');

	await page
		.getByRole('link', { name: /Stabilität für Richtungswechsel/ })
		.last()
		.click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	await foto('nachher-einheit', true);
	await page.goto(page.url() + '/training');
	await page.waitForLoadState('networkidle');
	await foto('nachher-training', true);

	for (const [pfad, name] of [
		['/fortschritt', 'nachher-verlauf'],
		['/profil', 'nachher-profil'],
		['/kabine', 'nachher-kabine'],
		['/mehr', 'nachher-mehr'],
		['/team', 'nachher-team'],
		['/team/spielplan', 'nachher-spielplan'],
		['/trainer', 'nachher-trainer'],
		['/trainer/woche', 'nachher-trainer-teamwochen']
	]) {
		await page.goto(pfad);
		await page.waitForLoadState('networkidle');
		await expect(page.locator('h1')).toBeVisible();
		await foto(name, true);
	}

	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto('/');
	await foto('nachher-desktop');
});
