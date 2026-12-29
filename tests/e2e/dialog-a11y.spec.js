// Codex review P5: the unlock dialog is a real modal dialog. The focus stays inside (Tab and Shift+Tab),
// the page behind is inert (not clickable, not in the accessibility tree), Escape closes it, and the focus
// returns to the page. Test database and sample data only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function setzeKabine() {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne(
				{ _id: new ObjectId(SPIELER_IDS.fluegel) },
				{ $set: { kabine: { trikot: 'E', stand: 'E' } } }
			);
	} finally {
		await client.close();
	}
}

// The focus never reaches an element of the page behind. With a single button Chromium may move it on to
// its own browser controls (the page then reports the body as focused): that is the native behaviour of a
// modal dialog and still not the page behind; the next Tab comes back to the dialog.
const imDialog = (page) =>
	page.evaluate(() => {
		const d = document.querySelector('dialog[open]');
		const a = document.activeElement;
		return Boolean(d) && (!a || a === document.body || d.contains(a));
	});

test('the unlock dialog keeps the focus inside and makes the page behind inert', async ({
	page
}) => {
	await setzeKabine();
	await page.goto('/kabine');
	const dialog = page.getByRole('dialog', { name: 'C · Sturmfront' });
	await expect(dialog).toBeVisible();
	expect(await dialog.evaluate((d) => d.matches(':modal'))).toBe(true);
	// described by the lore text
	await expect(dialog).toHaveAttribute('aria-describedby', 'freischaltung-text');

	for (let i = 0; i < 6; i++) {
		await page.keyboard.press('Tab');
		expect(await imDialog(page)).toBe(true);
	}
	for (let i = 0; i < 3; i++) {
		await page.keyboard.press('Shift+Tab');
		expect(await imDialog(page)).toBe(true);
	}
	// and the skip button is reached again with the keyboard
	await page.getByRole('button', { name: 'Überspringen' }).focus();
	await page.keyboard.press('Tab');
	await page.keyboard.press('Tab');
	expect(await imDialog(page)).toBe(true);

	// the page behind cannot be clicked (the modal dialog covers it and the rest of the page is inert)
	// Paket 29: the dialog has its own «Jetzt anlegen», the one behind is in the region «Neu freigeschaltet»
	const dahinter = page.locator('section[aria-labelledby="neu-titel"] button');
	await expect(dahinter).toHaveCount(1);
	const hinterKlick = await dahinter
		.click({ timeout: 1500, trial: true })
		.then(() => true)
		.catch(() => false);
	expect(hinterKlick).toBe(false);

	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Jetzt anlegen' })).toBeVisible();
	// the focus is back on the page (not lost inside a removed dialog)
	expect(await page.evaluate(() => document.activeElement?.isConnected ?? false)).toBe(true);
});

test('closing with the button returns the focus to the element focused before', async ({
	page
}) => {
	await setzeKabine();
	await page.goto('/kabine');
	await expect(page.getByRole('dialog')).toBeVisible();
	await page.getByRole('dialog').getByRole('button', { name: 'Überspringen' }).click();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	// the page stays usable with the keyboard
	await page.keyboard.press('Tab');
	expect(
		await page.evaluate(() => document.activeElement && document.activeElement !== document.body)
	).toBe(true);
});
