// Paket 23: playing minutes in the match report and the duty plan with requests. Sample data only.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { beispielKader, bereinigeUri } from '../../scripts/seed-data.js';
import { SPIELE } from '../../src/lib/spielplan.js';

const SPIEL = SPIELE[0];

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}
const axe = async (page) => {
	const e = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(e.violations, e.violations.map((v) => v.id).join()).toEqual([]);
};

test('Spielbericht: Rückwechsel, 80 Minuten und ein falscher Wechsel', async ({ page }) => {
	const kader = beispielKader();
	const ids = kader.map((s) => s._id.toString());
	const elf = ids.slice(0, 11);
	const bank = ids[11];
	await mitDb(async (db) => {
		await db.collection('spieler').insertMany(kader);
		await db
			.collection('spieltage')
			.insertOne({ terminId: SPIEL.id, aufgebot: ids, version: 1, aenderungen: [] });
	});
	await page.goto(`/trainer/team?spiel=${SPIEL.id}&teil=bericht`);
	await page.waitForLoadState('networkidle');
	await page.getByLabel('Tore FCWB').fill('1');
	await page.getByLabel('Gegentore').fill('0');
	await page.getByLabel('Tor 1', { exact: true }).selectOption(elf[1]);
	await page.locator('summary', { hasText: 'Tatsächliche Startelf' }).click();
	for (const id of elf) await page.locator(`input[name="startelf"][value="${id}"]`).check();
	const minuten = page.getByRole('region', { name: 'Einsatzminuten' });
	await expect(minuten.getByRole('listitem')).toHaveCount(11);

	const wechsel = async (nr, minute, raus, rein) => {
		await page.getByRole('button', { name: '+ Wechsel' }).click();
		await page.getByLabel(`Minute von Wechsel ${nr}`).fill(minute);
		await page.getByLabel(`Raus bei Wechsel ${nr}`).selectOption(raus);
		await page.getByLabel(`Rein bei Wechsel ${nr}`).selectOption(rein);
	};
	await wechsel(1, '60', elf[0], bank);
	await wechsel(2, '75', bank, elf[0]);
	await expect(minuten).toContainText('75′');
	await expect(minuten).toContainText('15′');
	await axe(page);

	// a third substitution with somebody who is not on the pitch: refused, nothing entered is lost
	await wechsel(3, '80', bank, elf[2]);
	await expect(minuten.getByRole('status')).toBeVisible();
	await page.getByRole('button', { name: 'Spielbericht speichern' }).click();
	await expect(page.getByRole('alert')).toBeVisible();
	await expect(page.getByLabel('Minute von Wechsel 1')).toHaveValue('60');
	await page.getByRole('button', { name: 'Wechsel 3 entfernen' }).click();
	await page.getByLabel('Spielende (Min.)').fill('80');
	await page.getByLabel('Bericht ist geprüft und bestätigt').check();
	await page.getByRole('button', { name: 'Spielbericht speichern' }).click();
	await expect(page.getByText(/Spielbericht bestätigt/)).toBeVisible();

	const bericht = await mitDb((db) =>
		db.collection('spielberichte').findOne({ terminId: SPIEL.id })
	);
	expect(bericht.minuten[elf[0]]).toBe(65);
	expect(bericht.minuten[bank]).toBe(15);
	expect(Object.values(bericht.minuten).reduce((a, b) => a + b, 0)).toBe(880);
});

test('Ämtli: anfragen, absagen, Ersatz anfragen, zusagen', async ({ page, context, baseURL }) => {
	const alsSpieler = (id) =>
		context.addCookies([{ name: 'fcwb_spieler', value: id, url: baseURL }]);
	const kaestchen = (id) => page.locator(`input[name="anfragen"][value="${id}"]`);
	await page.goto('/trainer/einsaetze');
	await page.waitForLoadState('networkidle');
	await page.locator('#neu-titel').fill('Bälle vorbereiten');
	await page.locator('#neu-art').selectOption('aemtli');
	await page.locator('#neu-datum').fill(SPIEL.datum);
	await page.locator('#neu-von').fill('08:00');
	await page.locator('#neu-bis').fill('08:30');
	await page.locator('#neu-plaetze').fill('1');
	await page.locator('summary', { hasText: 'Spieler direkt anfragen' }).click();
	await kaestchen(SPIELER_IDS.fluegel).check();
	await kaestchen(SPIELER_IDS.torwart).check();
	await page.getByRole('button', { name: 'Einsatz erfassen' }).click();
	await expect(page.getByText(/Es sind 2 Spieler gewählt/)).toBeVisible();
	await kaestchen(SPIELER_IDS.torwart).uncheck();
	await page.getByRole('button', { name: 'Einsatz erfassen' }).click();
	await expect(page.getByText('Einsatz erfasst.')).toBeVisible();
	// asked, but not confirmed
	await expect(page.getByText('0 von 1')).toBeVisible();
	await expect(page.getByRole('list', { name: 'Anfragen' })).toContainText('Angefragt');
	await axe(page);

	// another player cannot take the reserved place nor answer the request
	const id = await mitDb(async (db) =>
		(await db.collection('einsaetze').findOne({}))._id.toString()
	);
	const sende = (wahl) =>
		page.request.post('/team?/einsatz', {
			headers: { origin: baseURL },
			form: { id, wahl },
			maxRedirects: 0
		});
	await alsSpieler(SPIELER_IDS.torwart);
	expect((await sende('zusagen')).status()).toBe(409);
	expect((await sende('ablehnen')).status()).toBe(409);

	await alsSpieler(SPIELER_IDS.fluegel);
	await page.goto('/');
	await page.waitForLoadState('networkidle');
	await page.getByRole('link', { name: /fragt dich an: Bälle vorbereiten/ }).click();
	await page.waitForURL(/\/team/);
	const karte = page.getByRole('article').filter({ hasText: 'Bälle vorbereiten' });
	await expect(karte).toContainText('fragt dich an');
	await karte.getByRole('button', { name: 'Kann nicht' }).click();
	await expect(page.getByText(/Du hast abgesagt/)).toBeVisible();

	// the trainer asks a replacement, the replacement confirms
	await page.goto('/trainer/einsaetze');
	await page.waitForLoadState('networkidle');
	await expect(page.getByText('Abgesagt', { exact: true })).toBeVisible();
	await page.getByLabel('Ersatz anfragen').selectOption(SPIELER_IDS.torwart);
	await page.getByRole('button', { name: 'Anfragen', exact: true }).click();
	await expect(page.getByText(/Anfrage gespeichert/)).toBeVisible();
	await alsSpieler(SPIELER_IDS.torwart);
	await page.goto('/team');
	await page.waitForLoadState('networkidle');
	await karte.getByRole('button', { name: 'Ich übernehme das' }).click();
	await expect(page.getByText('Danke für deine Zusage.')).toBeVisible();
	const doc = await mitDb((db) => db.collection('einsaetze').findOne({}));
	expect(doc.zusagen.map((z) => z.spielerId)).toEqual([SPIELER_IDS.torwart]);
	expect(doc.anfragen).toHaveLength(1);
	expect(JSON.stringify(doc.anfragen)).not.toContain('grund');
});
