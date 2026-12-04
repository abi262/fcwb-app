// Workflow B: skip a unit, progress stays the same, set it back to "offen" later
import { test, expect, wochenstand } from './fixtures.js';

const TITEL = 'Stabilität für Richtungswechsel'; // planned for Wednesday = "today" in the tests

test('Einheit heute auslassen und wieder öffnen', async ({ page, startseite }) => {
	await startseite();
	const karte = page.getByRole('link', { name: new RegExp(TITEL) });

	await karte.click();
	await page.getByRole('button', { name: 'Heute auslassen' }).click();

	// Neutral info message (no ✓), progress unchanged, card shows the status as text
	await expect(page.getByRole('status')).toContainText(`«${TITEL}» ist ausgelassen.`);
	await expect(wochenstand(page)).toContainText('1 von 3');
	await expect(karte).toContainText('Ausgelassen');

	// Open the unit again and set it back to "offen"
	await karte.click();
	await expect(page.getByText('Ausgelassen', { exact: false }).first()).toBeVisible();
	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();

	await expect(page.getByRole('status')).toContainText(`«${TITEL}» ist wieder offen.`);
	await expect(karte).toContainText('Offen');
	await expect(wochenstand(page)).toContainText('1 von 3');
});

test('An einem anderen Tag heisst der Button nur «Auslassen»', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await expect(page.getByRole('button', { name: 'Auslassen', exact: true })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Heute auslassen' })).toHaveCount(0);
});
