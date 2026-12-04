// Screenshots for the README (not part of the normal test run).
// Run: $env:SCREENSHOTS=1; npx playwright test screenshots --project=iphone
import { test, expect } from './fixtures.js';
import { bereinigeUri, seedDatabase } from '../../scripts/seed-data.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots';

test('Screenshots der wichtigsten Screens', async ({ page }) => {
	// Sample data with the normal player name (still the test database)
	await seedDatabase(bereinigeUri(process.env.DB_URI), process.env.DB_NAME);
	const foto = (name) => page.screenshot({ path: `${ordner}/${name}.png`, fullPage: true });

	await page.goto('/');
	await foto('1-wochenuebersicht');

	await page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Stabilität für Richtungswechsel'
	);
	await foto('2-detail-offen');

	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await page.getByRole('status').waitFor();
	await foto('3-meldung-rueckgaengig');

	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.getByRole('button', { name: 'Auslassen', exact: true }).click();
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await expect(page.getByRole('button', { name: 'Wieder als offen markieren' })).toBeVisible();
	await foto('4-detail-ausgelassen');

	await page.goto('/trainer');
	await foto('5-trainer-bereich');

	await page.goto('/trainer/neu');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Einheit speichern' }).click();
	await page.getByRole('alert').waitFor();
	await page.evaluate(() => window.scrollTo(0, 0));
	await foto('6-formular-fehler');

	await page.goto('/gibt-es-nicht');
	await foto('7-fehlerseite');
});
