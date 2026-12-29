// Paket 08, player view: next task on the first screen, choose the appointment, the own activity in the
// overview (T2 overlooked the tournament entry in Runde 2), feedback labels «Leicht / Passend / Zu schwer»
import { MongoClient } from 'mongodb';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { test, expect } from './fixtures.js';

test('next task on the first screen with time, place, material, reason and points to the next jersey', async ({
	page,
	startseite
}) => {
	await startseite();
	const karte = page.getByRole('region', { name: 'Stabilität für Richtungswechsel' }).first();
	// Paket 08.5: week and position in the head, minutes and place below the title
	await expect(karte).toContainText('Saisonwoche 5 · Flügel');
	await expect(karte).toContainText('15 Min. · Zuhause');
	await expect(karte).toContainText('Termin: Mittwoch (heute)');
	await expect(karte).toContainText('Material: Matte');
	// Paket 29: the reason opens on demand, the way to the next jersey is an own card
	await page.waitForLoadState('networkidle');
	const grund = karte.getByText(/^Knie und Hüfte stabilisieren/);
	await expect(grund).toBeHidden();
	await karte.getByText('Warum diese Einheit?').click();
	await expect(grund).toBeVisible();
	await expect(page.getByRole('link', { name: /Nächste Belohnung/ })).toContainText(
		/Noch \d+ Saisonpunkte bis «.+».*\d+ von \d+ Punkten/s
	);
	// visible without scrolling on the phone (iphone project) and on the desktop
	await expect(page.getByRole('link', { name: 'Training starten →' })).toBeInViewport();
});

test('the appointment can be moved to a later day, never into the past', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.waitForLoadState('networkidle');
	// Paket 08.5: the choice opens on demand
	await page.getByText('Termin ändern').click();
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
	// the own choice stays after saving and reloading (no jump back)
	await expect(page.getByText('Termin: Freitag')).toBeVisible();
	await page.getByText('Termin ändern').click();
	await expect(page.getByLabel('Wann passt es dir?')).toHaveValue('Fr');
});

test('K1 on a team training day: the day is saved and a warning (no automatic change) appears', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.waitForLoadState('networkidle');
	await page.getByText('Termin ändern').click();
	await page.getByLabel('Wann passt es dir?').selectOption('Do');
	await page.getByRole('button', { name: 'Termin speichern' }).click();
	await expect(page.getByRole('status')).toContainText('am Donnerstag.');
	await page.reload();
	await expect(page.getByText('Termin: Donnerstag')).toBeVisible();
	await expect(page.getByText('Am Donnerstag ist Teamtraining.')).toBeVisible();
});

test('planned day already over: today is preselected and saving works (preview on a Sunday, 20.12.2026)', async ({
	page,
	startseite
}) => {
	// only in the test database (the fixture refuses anything else): every open unit lies before
	// today (Mi), like on the preview on Sunday, so the card shows a unit whose day is over
	const dbName = process.env.DB_NAME;
	if (!dbName?.endsWith('_test')) throw new Error('Refusing to change a non-test database.');
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		const einheiten = client.db(dbName).collection('einheiten');
		await einheiten.updateMany(
			{ titel: 'Stabilität für Richtungswechsel' },
			{ $set: { wochentag: 'Mo' } }
		);
		await einheiten.updateMany({ titel: 'Antritt und Sprint' }, { $set: { wochentag: 'Di' } });
	} finally {
		await client.close();
	}
	await startseite();
	await page.waitForLoadState('networkidle');
	await expect(
		page.getByText(/Geplant war (Montag|Dienstag)\. Wähle einen neuen Tag\./)
	).toBeVisible();
	const tag = page.getByLabel('Wann passt es dir?');
	await expect(tag).toHaveValue('Mi');
	await expect(tag.locator('option[value="Mo"]')).toHaveCount(0);
	await page.getByRole('button', { name: 'Termin speichern' }).click();
	await expect(page.getByRole('status')).toContainText(/Termin gespeichert: «.+» am Mittwoch\./);
});

test('tournament as own activity: visible exactly once in the overview after reload, undo restores it', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: 'Andere Aktivität erfassen' }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('35');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	await expect(page).toHaveURL(/\/\?meldung=ersetzt/);
	await page.reload();
	const eigene = page.getByRole('link', { name: /Privates Turnier, 35 Min\./ });
	await expect(eigene).toHaveCount(1);
	// P4 (#56): the own activity is the title, the planned unit only the addition
	await expect(eigene).toContainText('statt «Stabilität für Richtungswechsel»');
	await expect(eigene).toContainText('Ersetzt');

	// undo on the unit restores the original
	await page
		.getByRole('link', { name: /Stabilität für Richtungswechsel/ })
		.first()
		.click();
	await page.waitForLoadState('networkidle');
	// also exactly once on the detail page
	await expect(page.getByText('Privates Turnier, 35 Min.')).toHaveCount(1);
	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await expect(page.getByText('Privates Turnier, 35 Min.')).toHaveCount(0);
	await expect(page.getByText('15 Min. · Zuhause', { exact: true })).toBeVisible();
});

test('feedback offers «Leicht», «Passend» and «Zu schwer»', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: /Lockerer Ausdauerlauf/ }).click();
	for (const name of ['Leicht', 'Passend', 'Zu schwer']) {
		await expect(page.getByRole('radio', { name, exact: true })).toBeVisible();
	}
});
