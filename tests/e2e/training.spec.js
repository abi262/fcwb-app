// Training with the timer (README 4.1.10): start, pause, finish early, enter the actual minutes.
// The tested buttons of the detail page (workflow A/B) stay unchanged.
import { test, expect } from './fixtures.js';

const TITEL = 'Stabilität für Richtungswechsel'; // open unit on Wednesday (= "today" in the tests)

test('start, pause, finish early and enter the actual minutes once', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: new RegExp(TITEL) }).click();
	// the familiar actions are still there, in the same order
	const aktionen = page.getByRole('region', { name: 'Status ändern' });
	await expect(aktionen.getByRole('button')).toHaveText([
		'Als erledigt markieren',
		'Heute auslassen'
	]);

	await page.getByRole('link', { name: 'Mit Timer trainieren' }).click();
	await expect(page.getByText(/Bereit\./)).toBeVisible();
	await page.getByRole('button', { name: 'Training starten' }).click();
	await expect(page.getByRole('status')).toHaveText('Läuft.');
	await page.getByRole('button', { name: 'Pause' }).click();
	await expect(page.getByRole('status')).toContainText('Pausiert');
	await page.getByRole('button', { name: 'Fortsetzen' }).click();
	await page.getByRole('button', { name: 'Früher beenden und eintragen' }).click();

	const minuten = page.getByRole('spinbutton', { name: 'Tatsächlich trainierte Minuten' });
	await expect(minuten).toBeFocused();
	await expect(minuten).toHaveValue('1');

	// invalid value: error below the field, value kept
	await minuten.fill('0');
	await page.getByRole('button', { name: 'Eintragen' }).click();
	await expect(page.getByText('zwischen 1 und 240')).toBeVisible();
	await page.waitForLoadState('networkidle'); // new page after the error: wait for hydration

	await page.getByRole('spinbutton', { name: 'Tatsächlich trainierte Minuten' }).fill('12');
	await page.getByRole('button', { name: 'Eintragen' }).click();
	await expect(page.getByRole('status')).toContainText(
		`«${TITEL}» ist als erledigt markiert. +12 XP.`
	);

	// a second submit of the same form (e.g. back button) adds nothing
	const zweit = await page.request.post(`/einheiten/${await einheitId(page)}/training?/eintragen`, {
		form: { minuten: '60' },
		headers: { origin: new URL(page.url()).origin }
	});
	expect(zweit.ok()).toBe(true);

	await page.getByRole('link', { name: new RegExp(TITEL) }).click();
	await expect(page.getByText('12 Min. trainiert')).toBeVisible();
	await expect(page.getByRole('link', { name: 'Mit Timer trainieren' })).toHaveCount(0);

	// undo: back to "offen", the actual minutes are gone
	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await page.getByRole('link', { name: new RegExp(TITEL) }).click();
	await expect(page.getByText('12 Min. trainiert')).toHaveCount(0);
});

test('the timer page of a unit that is no longer open leads back to the unit', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: new RegExp(TITEL) }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	const url = page.url();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await page.waitForURL(/\/\?meldung=erledigt/);
	await page.goto(`${url}/training`);
	await expect(page).toHaveURL(url);
});

// id of the unit from the "Rückgängig" form in the message on the overview
async function einheitId(page) {
	return page.locator('form input[name="id"]').first().inputValue();
}
