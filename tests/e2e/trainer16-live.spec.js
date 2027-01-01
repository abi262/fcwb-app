// Paket 16 (B6): live mode. Clock from server time stamps (same minute after a reload), a resent form
// changes nothing, events can be corrected and deleted, the report from the live mode is a draft and
// only counts after «Bericht bestätigen». Test database and sample data only.
import { MongoClient } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { SPIELE } from '../../src/lib/spielplan.js';

const SPIEL = SPIELE[0].id;
const HTML = { accept: 'text/html', origin: `http://localhost:${process.env.PW_PORT ?? 4173}` };

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

async function aufbieten() {
	await mitDb((db) =>
		db.collection('spieltage').insertOne({
			terminId: SPIEL,
			aufgebot: [SPIELER_IDS.fluegel, SPIELER_IDS.torwart, SPIELER_IDS.verteidiger],
			version: 1
		})
	);
}

test('Anpfiff, Uhr nach Neuladen, Doppel-Submit, Korrektur, Bericht erst nach Bestätigung', async ({
	page
}) => {
	await aufbieten();
	await page.goto(`/trainer/live?spiel=${SPIEL}`);
	await expect(page.getByRole('link', { name: 'Live' })).toHaveAttribute('aria-current', 'page');
	await page.getByRole('button', { name: 'Anpfiff' }).click();
	await expect(page.getByText('Anpfiff. Die Uhr läuft auf dem Server weiter')).toBeVisible();

	// the clock comes from the server: 10 minutes ago in the database → 11th minute after a reload
	await mitDb((db) =>
		db
			.collection('live_spiele')
			.updateOne(
				{ terminId: SPIEL },
				{ $set: { 'abschnitte.0.start': new Date(Date.now() - 10 * 60000 - 5000) } }
			)
	);
	await page.reload();
	await expect(page.locator('.minute')).toHaveText("11'");

	// goal in the current minute, scorer and assist from the call-up
	await page.waitForLoadState('networkidle');
	await page.getByLabel('Torschütze').selectOption({ label: 'Testspieler' });
	await page.getByLabel('Vorbereiter').selectOption({ label: 'Verteidiger Test' });
	const formularId = await page
		.getByRole('region', { name: 'Ereignis erfassen' })
		.locator('input[name="formularId"]')
		.inputValue();
	await page.getByRole('button', { name: 'Speichern' }).click();
	await expect(page.getByText('Ereignis gespeichert.')).toBeVisible();
	await expect(page.getByText('1 : 0')).toBeVisible();

	// the same form sent again (double click, back button): nothing is recorded twice
	const nochmal = await page.request.post(`/trainer/live?/ereignis`, {
		headers: HTML,
		form: { spiel: SPIEL, formularId, art: 'tor', spieler: SPIELER_IDS.fluegel },
		maxRedirects: 0
	});
	expect(nochmal.status()).toBe(303);
	expect(nochmal.headers().location).toContain('meldung=doppelt');
	let live = await mitDb((db) => db.collection('live_spiele').findOne({ terminId: SPIEL }));
	expect(live.ereignisse).toHaveLength(1);
	expect(live.ereignisse[0].minute).toBe(11);

	// a goal against, then correct its minute and delete it again
	await page.waitForLoadState('networkidle');
	await page.getByLabel('Gegentor').check();
	await page.getByLabel(/^Minute \(leer/).fill('80');
	await page.getByRole('button', { name: 'Speichern' }).click();
	await expect(page.getByText('1 : 1')).toBeVisible();
	await page.waitForLoadState('networkidle');
	const zeile = page.getByRole('listitem').filter({ hasText: 'Gegentor' });
	// Paket 29: the correction is one tap away, directly at the event
	await zeile.getByText('Korrigieren', { exact: true }).click();
	await zeile.getByLabel('Minute korrigieren').fill('82');
	await zeile.getByRole('button', { name: 'Minute ändern' }).click();
	await expect(page.getByText('Ereignis korrigiert.')).toBeVisible();
	await expect(page.getByRole('listitem').filter({ hasText: 'Gegentor' })).toContainText("82'");
	await page.waitForLoadState('networkidle');
	await zeile.getByText('Korrigieren', { exact: true }).click();
	await zeile.getByRole('button', { name: 'Löschen' }).click();
	await expect(page.getByText('Ereignis gelöscht.')).toBeVisible();
	await expect(page.getByText('1 : 0')).toBeVisible();

	await page.getByRole('button', { name: 'Abpfiff' }).click();
	await expect(page.getByText('Abpfiff. Erstelle jetzt den Spielbericht.')).toBeVisible();
	const bericht = page.getByRole('region', { name: 'Spielbericht' });
	await expect(bericht).toContainText("Testspieler (11')");
	await expect(bericht).toContainText('Ohne Gegentor');
	// no published line-up: minutes are not reliable and are not counted
	await expect(bericht).toContainText('Nicht zuverlässig');

	await page.getByRole('button', { name: 'Bericht erstellen' }).click();
	await expect(page.getByText('Er zählt erst nach der Bestätigung.').first()).toBeVisible();
	let doc = await mitDb((db) => db.collection('spielberichte').findOne({ terminId: SPIEL }));
	expect(doc).toMatchObject({ bestaetigt: false, quelle: 'live', toreFuer: 1, toreGegen: 0 });
	expect(doc.minuten).toEqual({});

	await page.getByRole('button', { name: 'Bericht bestätigen' }).click();
	await expect(page.getByText('Spielbericht bestätigt.')).toBeVisible();
	doc = await mitDb((db) => db.collection('spielberichte').findOne({ terminId: SPIEL }));
	expect(doc.bestaetigt).toBe(true);
	live = await mitDb((db) => db.collection('live_spiele').findOne({ terminId: SPIEL }));
	expect(live.status).toBe('beendet');
});

test('Korrektur nach der Bestätigung braucht eine neue Bestätigung', async ({ page }) => {
	await aufbieten();
	await mitDb(async (db) => {
		const start = new Date(Date.now() - 100 * 60000);
		await db.collection('live_spiele').insertOne({
			terminId: SPIEL,
			rev: 3,
			status: 'beendet',
			abschnitte: [{ nr: 1, start, ende: new Date(start.getTime() + 95 * 60000) }],
			ereignisse: [{ id: 'e1', art: 'tor', minute: 30, spielerId: SPIELER_IDS.fluegel }],
			formulare: []
		});
		await db.collection('spielberichte').insertOne({
			terminId: SPIEL,
			rev: 2,
			bestaetigt: true,
			toreFuer: 1,
			toreGegen: 0,
			ereignisse: [{ art: 'tor', spielerId: SPIELER_IDS.fluegel, minute: 30 }],
			minuten: {},
			minutenZuverlaessig: false,
			gegentoreMinuten: [],
			formation: null,
			quelle: 'live',
			korrigiert: false,
			gespeichertAm: new Date()
		});
	});
	await page.goto(`/trainer/live?spiel=${SPIEL}`);
	await expect(page.getByText('Bestätigt: Der Bericht zählt in der Statistik.')).toBeVisible();

	// correct the event, then update the report: the confirmation is gone
	await page.waitForLoadState('networkidle');
	await page.getByText('Korrigieren', { exact: true }).click();
	await page.getByLabel('Minute korrigieren').fill('33');
	await page.getByRole('button', { name: 'Minute ändern' }).click();
	await expect(page.getByText('Ereignis korrigiert.')).toBeVisible();
	await page.getByRole('button', { name: 'Bericht aus Zeitachse aktualisieren' }).click();
	await expect(page.getByText('Er zählt erst wieder, wenn er neu bestätigt ist.')).toBeVisible();
	const doc = await mitDb((db) => db.collection('spielberichte').findOne({ terminId: SPIEL }));
	expect(doc).toMatchObject({ bestaetigt: false, korrigiert: true });
	expect(
		await mitDb((db) => db.collection('spielberichte').countDocuments({ terminId: SPIEL }))
	).toBe(1);
	await expect(page.getByRole('button', { name: 'Bericht bestätigen' })).toBeVisible();
});
