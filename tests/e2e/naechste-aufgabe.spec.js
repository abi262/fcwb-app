// Paket 08, player view: next task on the first screen, choose the appointment, the own activity in the
// overview (T2 overlooked the tournament entry in Runde 2), feedback labels «Leicht / Passend / Zu schwer»
import { test, expect } from './fixtures.js';

test('next task on the first screen with time, place, material, reason and points to the next jersey', async ({
	page,
	startseite
}) => {
	await startseite();
	const karte = page.getByRole('region', { name: 'Stabilität für Richtungswechsel' }).first();
	await expect(karte).toContainText('Diese Woche · Flügel · 15 Min. Zuhause');
	await expect(karte).toContainText('Warum:');
	await expect(karte).toContainText('Material:');
	await expect(karte).toContainText(/\d+ von \d+ Punkten bis /);
	// visible without scrolling on the phone (iphone project) and on the desktop
	await expect(page.getByRole('link', { name: 'Einheit ansehen →' })).toBeInViewport();
});

test('the appointment can be moved to a later day, never into the past', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.waitForLoadState('networkidle');
	const tag = page.getByLabel('Wann passt es dir?');
	// FCWB_HEUTE = Mi: Monday and Tuesday are not offered
	await expect(tag.locator('option')).toHaveText([
		'Mittwoch (heute)',
		'Donnerstag · Teamtraining',
		'Freitag',
		'Samstag',
		'Sonntag'
	]);
	await tag.selectOption('Fr');
	await page.getByRole('button', { name: 'Termin speichern' }).click();
	await expect(page.getByRole('status')).toContainText(
		'Termin gespeichert: «Stabilität für Richtungswechsel» am Freitag.'
	);
	await page.reload();
	await expect(page.getByLabel('Wann passt es dir?')).toHaveValue('Fr');
});

test('tournament as own activity: visible exactly once in the overview after reload, undo restores it', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: 'Andere Aktivität', exact: true }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('35');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	await expect(page).toHaveURL(/\/\?meldung=ersetzt/);
	await page.reload();
	await expect(page.getByText('Ersetzt · Privates Turnier · 35 Min.')).toHaveCount(1);

	// undo on the unit restores the original
	await page
		.getByRole('link', { name: /Stabilität für Richtungswechsel/ })
		.first()
		.click();
	await page.waitForLoadState('networkidle');
	// also exactly once on the detail page
	await expect(page.getByText('Privates Turnier, 35 Min.')).toHaveCount(1);
	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await expect(page.getByText('Ersetzt · Privates Turnier')).toHaveCount(0);
	await expect(page.getByText('Diese Woche · Flügel · 15 Min. Zuhause')).toBeVisible();
});

test('feedback offers «Leicht», «Passend» and «Zu schwer»', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: /Lockerer Ausdauerlauf/ }).click();
	for (const name of ['Leicht', 'Passend', 'Zu schwer']) {
		await expect(page.getByRole('radio', { name, exact: true })).toBeVisible();
	}
});
