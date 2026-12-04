// Workflow A: complete a unit and undo it
import { test, expect, wochenstand } from './fixtures.js';

const TITEL = 'Stabilität für Richtungswechsel';

test('Einheit als erledigt markieren und rückgängig machen', async ({ page, startseite }) => {
	await startseite();
	await expect(wochenstand(page)).toContainText('1 von 3');

	// Open the unit (card link, not the focus card with the same title)
	await page.getByRole('link', { name: new RegExp(TITEL) }).click();
	await expect(page.getByRole('heading', { level: 1, name: TITEL })).toBeVisible();
	// Opening a unit is navigation only: the status stays "Offen"
	await expect(page.getByText('Offen', { exact: true })).toBeVisible();

	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();

	// Back on the weekly overview: progress changed, message with "Rückgängig"
	await expect(page).toHaveURL(/\/\?meldung=erledigt/);
	await expect(wochenstand(page)).toContainText('2 von 3');
	await expect(page.getByRole('status')).toContainText(`«${TITEL}» ist als erledigt markiert.`);

	await page.getByRole('button', { name: 'Rückgängig' }).click();

	await expect(wochenstand(page)).toContainText('1 von 3');
	await expect(page.getByRole('status')).toContainText(
		`Rückgängig gemacht: «${TITEL}» ist wieder offen.`
	);
});

test('Erledigte Einheit später wieder als offen markieren', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: /Lockerer Ausdauerlauf/ }).click();
	await expect(page.getByText('Als erledigt markiert')).toBeVisible();

	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();

	await expect(wochenstand(page)).toContainText('0 von 3');
	await expect(page.getByRole('status')).toContainText('«Lockerer Ausdauerlauf» ist wieder offen.');
});
