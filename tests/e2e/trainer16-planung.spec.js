// Paket 16 (B7): trainer and co-trainer plan the same team week. A save on a stale version gets 409 and
// keeps the entered values; the preview releases only the version it shows; the release stores who did
// it. Proposals are marked as AI templates. Test database and sample data only.
import { MongoClient } from 'mongodb';
import { test, expect, TRAINER_COOKIE } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { trainerToken } from '../../src/lib/server/rolle.js';

async function team() {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await client.db(process.env.DB_NAME).collection('team').findOne({});
	} finally {
		await client.close();
	}
}

async function coKontext(browser, baseURL) {
	const co = await browser.newContext({ baseURL });
	await co.addCookies([
		{
			name: TRAINER_COOKIE,
			value: trainerToken(process.env.CO_TRAINER_CODE, Date.now(), 'co'),
			url: baseURL
		}
	]);
	return co;
}

test('Gleichzeitige Planung: 409, Eingaben bleiben, Freigabe mit Rolle', async ({
	page,
	browser,
	baseURL
}) => {
	const co = await coKontext(browser, baseURL);
	const coSeite = await co.newPage();
	try {
		await page.goto('/trainer/woche/5');
		await coSeite.goto('/trainer/woche/5');
		await expect(page.getByRole('link', { name: 'Planung' })).toHaveAttribute(
			'aria-current',
			'page'
		);
		await expect(page.getByText('KI-Vorlage, fachlich nicht freigegeben')).toBeVisible();
		await page.waitForLoadState('networkidle');
		await coSeite.waitForLoadState('networkidle');

		await coSeite
			.getByRole('textbox', { name: /Schwerpunkt/ })
			.fill('Co-Trainer: Pressing nach Ballverlust');
		await coSeite.getByRole('button', { name: /Entwurf speichern/ }).click();
		await expect(coSeite.getByRole('heading', { name: 'Vorschau vor Freigabe' })).toBeVisible();
		await expect(coSeite.getByText('Entwurf zuletzt gespeichert von Co-Trainer')).toBeVisible();

		// the trainer still has the old version open
		await page
			.getByRole('textbox', { name: /Schwerpunkt/ })
			.fill('Trainer: Spielaufbau über aussen');
		await page.getByRole('button', { name: /Entwurf speichern/ }).click();
		await expect(page.getByRole('alert')).toContainText(
			'Inzwischen von Trainer/Co-Trainer geändert'
		);
		await expect(page.getByRole('textbox', { name: /Schwerpunkt/ })).toHaveValue(
			'Trainer: Spielaufbau über aussen'
		);
		expect((await team()).wochen['5'].entwurf).toMatchObject({
			schwerpunkt: 'Co-Trainer: Pressing nach Ballverlust',
			von: 'co'
		});

		// the co-trainer's preview is still current: release, stored with the role
		await coSeite.getByRole('button', { name: 'Woche 5 freigeben' }).click();
		await expect(coSeite.getByRole('status')).toContainText('Woche 5 ist freigegeben.');
		expect((await team()).wochen['5'].freigabe).toMatchObject({
			schwerpunkt: 'Co-Trainer: Pressing nach Ballverlust',
			freigegebenVon: 'co'
		});
	} finally {
		await co.close();
	}
});

test('Die Vorschau gibt nur die gezeigte Fassung frei', async ({ page, browser, baseURL }) => {
	await page.goto('/trainer/woche/6');
	await page.waitForLoadState('networkidle');
	await page.getByRole('textbox', { name: /Schwerpunkt/ }).fill('Fassung A für die Vorschau');
	await page.getByRole('button', { name: /Entwurf speichern/ }).click();
	await expect(page.getByRole('heading', { name: 'Fassung A für die Vorschau' })).toBeVisible();

	// meanwhile the co-trainer saves version B
	const co = await coKontext(browser, baseURL);
	try {
		const coSeite = await co.newPage();
		await coSeite.goto('/trainer/woche/6');
		await coSeite.waitForLoadState('networkidle');
		await coSeite.getByRole('textbox', { name: /Schwerpunkt/ }).fill('Fassung B vom Co-Trainer');
		await coSeite.getByRole('button', { name: /Entwurf speichern/ }).click();
		await expect(coSeite.getByRole('heading', { name: 'Vorschau vor Freigabe' })).toBeVisible();
	} finally {
		await co.close();
	}

	await page.getByRole('button', { name: 'Woche 6 freigeben' }).click();
	await expect(page.getByRole('alert')).toContainText('Inzwischen von Trainer/Co-Trainer geändert');
	expect((await team()).wochen['6'].freigabe).toBeUndefined();
});
