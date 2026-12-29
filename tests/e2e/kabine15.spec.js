// Paket 15 Kabine: unlock animation (skippable, reduced motion), aura choice, effects, collection without
// invented successes, team announcement only by the player's own click, forged forms refused.
// Season points never change. Test database and sample data only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}
const ich = { _id: new ObjectId(SPIELER_IDS.fluegel) };
const setze = (felder) => mitDb((db) => db.collection('spieler').updateOne(ich, { $set: felder }));
const spieler = () => mitDb((db) => db.collection('spieler').findOne(ich));
const ankuendigungen = () =>
	mitDb((db) => db.collection('ankuendigungen').find({ art: 'aufstieg' }).toArray());

const post = (page, aktion, form) =>
	page.request.post(`/kabine?/${aktion}`, {
		form,
		headers: { origin: new URL(page.url()).origin },
		maxRedirects: 0
	});

const PUNKTE = '100 von 480 Saisonpunkten';

test('a new stage opens the six-step unlock, skippable, once per tab', async ({ page }) => {
	await setze({ kabine: { trikot: 'E', stand: 'E' } });
	await page.goto('/kabine');
	const dialog = page.getByRole('dialog', { name: 'C · Sturmfront' });
	await expect(dialog).toBeVisible();
	await expect(dialog).toContainText('Sturmläufer'); // rank title
	await expect(dialog.getByRole('button', { name: 'Überspringen' })).toBeFocused();
	await dialog.getByRole('button', { name: 'Überspringen' }).click();
	await expect(dialog).toHaveCount(0);

	await page.getByRole('button', { name: 'Jetzt anlegen' }).click();
	await expect(page.getByText('Trikot «Sturmfront» angelegt.')).toBeVisible();
	await page.reload();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(page.getByText(PUNKTE)).toBeVisible();
});

test('reduced motion shows the final picture at once, Escape closes', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await setze({ kabine: { trikot: 'E', stand: 'E' } });
	await page.goto('/kabine');
	const titel = page.getByRole('dialog').getByRole('heading', { name: 'C · Sturmfront' });
	await expect(titel).toBeVisible();
	expect(await titel.evaluate((h) => getComputedStyle(h.parentElement).animationName)).toBe('none');
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('re-wearing a lower kit keeps the rank and offers no new unlock', async ({ page }) => {
	await page.goto('/kabine');
	await page
		.getByRole('listitem')
		.filter({ hasText: 'Silberfunke' })
		.getByRole('button', { name: 'Anlegen' })
		.click();
	await expect(page.getByRole('heading', { name: 'D · Silberfunke' })).toBeVisible();
	await expect(page.getByText('Höchster Rang bisher: C «Sturmfront»')).toBeVisible();
	await expect(page.getByText('Neu freigeschaltet')).toHaveCount(0);
	expect((await spieler()).kabine.stand).toBe('C');
});

test('aura: main and secondary from all ten types, checked on the server', async ({ page }) => {
	await page.goto('/kabine?bereich=aura');
	await expect(page.getByRole('radio')).toHaveCount(13); // 10 auras + 3 effect levels
	await page.getByRole('radio', { name: 'Varuna Wellen' }).check();
	await page.getByLabel('Nebenaura').selectOption('agni');
	await page.getByRole('button', { name: 'Aura speichern' }).click();
	await expect(page.getByText('Aura gespeichert.')).toBeVisible();
	expect((await spieler()).ardor.kabine.aura).toEqual({ haupt: 'varuna', neben: 'agni' });

	expect((await post(page, 'aura', { haupt: 'agni', neben: 'agni' })).status()).toBe(400);
	expect((await post(page, 'aura', { haupt: 'zeus', neben: 'keine' })).status()).toBe(400);
	expect((await post(page, 'effekte', { effekte: '3' })).status()).toBe(400);
	await page.goto('/kabine');
	await expect(page.getByText(PUNKTE)).toBeVisible();
});

test('collection shows previews with conditions, never invented successes', async ({ page }) => {
	await page.goto('/kabine?bereich=sammlung');
	const liste = page.getByRole('list').filter({ hasText: 'Captain' });
	await expect(liste.getByText('Vorschau · noch offen')).toHaveCount(7);
	await expect(liste.getByText('Erreicht')).toHaveCount(0);
	await expect(liste).toContainText('Der Trainer ernennt dich zum Captain.');
	await expect(liste).toContainText('Geheim');
});

test('team announcement only after the own click, once per rank', async ({ page }) => {
	await page.goto('/kabine');
	expect(await ankuendigungen()).toHaveLength(0);
	await page.getByRole('button', { name: 'Im Team teilen' }).click();
	await expect(
		page.getByText('Dein Aufstieg steht jetzt in den Team-Ankündigungen.')
	).toBeVisible();
	const liste = await ankuendigungen();
	expect(liste).toHaveLength(1);
	expect(liste[0].text).toBe('Testspieler hat Rang C «Sturmfront» erreicht.');
	await expect(page.getByRole('button', { name: 'Im Team teilen' })).toHaveCount(0);

	expect((await post(page, 'teilen', { rang: 'C' })).status()).toBe(400);
	expect((await post(page, 'teilen', { rang: 'SSS' })).status()).toBe(400);
	expect(await ankuendigungen()).toHaveLength(1);
	await expect(page.getByText(PUNKTE)).toBeVisible();
});
