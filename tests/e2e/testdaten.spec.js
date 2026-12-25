// Prototype function for the usability test (Runde 2, issue #32): reset the test data
// in the trainer area, with a confirmation step. The app resets its own database (here fcwbDB_test).
// Note: after the reset the first player is called "Flügel Test" again (sample data), not "Testspieler".
// The next test starts with a fresh test database anyway (fixtures.js).
import AxeBuilder from '@axe-core/playwright';
import { test, expect, wochenstand } from './fixtures.js';

const TITEL = 'Stabilität für Richtungswechsel';

async function erledigeEinheit(page) {
	await page.getByRole('link', { name: new RegExp(TITEL) }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(wochenstand(page)).toContainText('2 von 3');
}

test('Abbrechen beim Zurücksetzen ändert nichts', async ({ page, startseite }) => {
	await startseite();
	await erledigeEinheit(page);

	await page.goto('/trainer?bereich=organisation');
	await page.getByRole('link', { name: 'Testdaten zurücksetzen …' }).click();
	await expect(
		page.getByRole('heading', { name: 'Testdaten wirklich zurücksetzen?' })
	).toBeVisible();
	await page.getByRole('link', { name: 'Abbrechen' }).click();

	await expect(page).toHaveURL(/\/trainer\?bereich=organisation$/);
	await expect(page.getByRole('heading', { name: 'Testdaten wirklich zurücksetzen?' })).toHaveCount(
		0
	);
	await page.goto('/');
	await expect(wochenstand(page)).toContainText('2 von 3');
});

test('Testdaten zurücksetzen stellt die Beispieldaten wieder her', async ({ page, startseite }) => {
	await startseite();
	await erledigeEinheit(page);

	await page.goto('/trainer?bereich=organisation');
	await page.getByRole('link', { name: 'Testdaten zurücksetzen …' }).click();
	await page.getByRole('button', { name: 'Ja, zurücksetzen' }).click();

	await expect(page).toHaveURL(/\/trainer\?meldung=zurueckgesetzt/);
	await expect(page.getByRole('status')).toContainText('Testdaten zurückgesetzt');
	// The players are back in their starting state (e.g. "Stürmer Test" without profile)
	await page.goto('/trainer?bereich=mannschaft');
	await expect(page.getByRole('link', { name: /Stürmer Test/ })).toContainText('Profil fehlt noch');

	// The selected player stays selected (fixed ids) and the unit is open again
	await page.goto('/');
	await expect(page.getByText('Hallo Flügel Test')).toBeVisible();
	await expect(wochenstand(page)).toContainText('1 von 3');

	// The message comes only from the action: a reload of the URL shows nothing
	await page.goto('/trainer?meldung=zurueckgesetzt');
	await expect(page.getByText('Testdaten zurückgesetzt')).toHaveCount(0);
});

test('Bestätigung zum Zurücksetzen ohne Barrierefreiheits-Fehler', async ({ page }) => {
	await page.goto('/trainer?zuruecksetzen=1');
	await expect(page.getByRole('button', { name: 'Ja, zurücksetzen' })).toBeVisible();
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations).toEqual([]);
});
