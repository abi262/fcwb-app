// Paket 30: the three open findings of Runde 2 (docs/usability/issue-map.md, R2-3, R2-6, R2-10)
// and the small findings of the audit (docs/testbericht-paket-30.md).
// These tests check behaviour only: whether people understand the texts better, a test with people shows.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient } from 'mongodb';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { SPIELE } from '../../src/lib/spielplan.js';
import { test, expect, gemeinsameSpieler, SPIELER_IDS } from './fixtures.js';

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

async function keineAxeFehler(page) {
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
}

test('R2-6: saved training profile is confirmed once, the address stays clean', async ({
	page,
	context
}) => {
	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await gemeinsameSpieler(page);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await page.waitForLoadState('networkidle');
	const meldung = page.getByText('Trainingsprofil gespeichert.');

	// an invalid form saves nothing and confirms nothing
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (4)');
	await expect(meldung).toHaveCount(0);
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Sturm' }).check();
	await page.getByRole('checkbox', { name: 'Draussen' }).check();
	await page.getByRole('radio', { name: 'Mittel', exact: true }).check();
	await page.getByRole('radio', { name: 'Antritt/Schnelligkeit' }).check();
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page).toHaveURL((url) => url.pathname === '/' && url.search === '');
	await expect(page.getByRole('status').filter({ has: meldung })).toBeInViewport();
	await keineAxeFehler(page);

	await page.reload();
	await expect(page.getByText('Hallo Stürmer Test')).toBeVisible();
	await expect(meldung).toHaveCount(0);
});

test('R2-3: both football choices have an example and fit on a small phone', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await startseite();
	await page.getByRole('link', { name: 'Andere Aktivität erfassen' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Andere Aktivität' })).toBeVisible();
	await expect(
		page.getByRole('radio', { name: 'Fussball / Match z. B. Spiel mit Kollegen' })
	).toBeVisible();
	await expect(
		page.getByRole('radio', { name: 'Privates Turnier z. B. Grümpelturnier' })
	).toBeVisible();
	const breite = () =>
		page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	expect(await breite()).toBeLessThanOrEqual(0);
	await keineAxeFehler(page);
});

test('Training: wrong minutes focus the field with its error, timer buttons keep the focus', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	await page.goto(`${page.url()}/training`);
	await page.waitForLoadState('networkidle');
	const minuten = page.getByLabel('Tatsächlich trainierte Minuten');
	await minuten.fill('0');
	await page.getByRole('button', { name: 'Eintragen', exact: true }).click();
	await expect(minuten).toBeFocused();
	await expect(minuten).toHaveAttribute('aria-invalid', 'true');
	await expect(page.locator('#minuten-fehler')).toBeInViewport();

	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Timer starten' }).focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('button', { name: 'Pause' })).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('button', { name: 'Fortsetzen' })).toBeFocused();
	await page.getByRole('button', { name: 'Früher beenden und eintragen' }).click();
	await expect(minuten).toBeFocused();
});

test('Live mode: after an error the event form keeps what was entered', async ({ page }) => {
	const spiel = SPIELE[0].id;
	await mitDb((db) =>
		db.collection('spieltage').insertOne({
			terminId: spiel,
			aufgebot: [SPIELER_IDS.fluegel, SPIELER_IDS.torwart, SPIELER_IDS.verteidiger],
			version: 1
		})
	);
	await page.goto(`/trainer/live?spiel=${spiel}`);
	await page.getByRole('button', { name: 'Anpfiff' }).click();
	await expect(page.getByText('Anpfiff. Die Uhr läuft auf dem Server weiter')).toBeVisible();
	await page.waitForLoadState('networkidle');
	await page.getByText('Wechsel', { exact: true }).click();
	await page.getByLabel('Raus').selectOption({ label: 'Testspieler' });
	await page.getByLabel('Rein').selectOption({ label: 'Testspieler' });
	await page.getByLabel(/^Notiz/).fill('Wade');
	await page.getByLabel(/^Minute \(leer/).fill('62');
	await page.getByRole('button', { name: 'Speichern' }).click();
	await expect(page.getByText('Raus und rein sind dieselbe Person.')).toBeVisible();
	await expect(page.getByRole('radio', { name: 'Wechsel' })).toBeChecked();
	await expect(page.getByLabel('Raus')).toHaveValue(SPIELER_IDS.fluegel);
	await expect(page.getByLabel(/^Notiz/)).toHaveValue('Wade');
	await expect(page.getByLabel(/^Minute \(leer/)).toHaveValue('62');
	// correct only the wrong field and save
	await page.waitForLoadState('networkidle');
	await page.getByLabel('Rein').selectOption({ label: 'Verteidiger Test' });
	await page.getByRole('button', { name: 'Speichern' }).click();
	await expect(page.getByText('Ereignis gespeichert.')).toBeVisible();
});

test('A unit of another player cannot be opened or changed with its address', async ({ page }) => {
	const id = await mitDb(async (db) => {
		const r = await db.collection('einheiten').insertOne({
			spielerId: SPIELER_IDS.torwart,
			titel: 'Einheit einer anderen Person',
			wochentag: 'Mo',
			dauer: 20,
			ort: 'Zuhause',
			ziel: 'Test',
			schritte: ['Schritt'],
			status: 'offen'
		});
		return r.insertedId;
	});
	for (const pfad of ['', '/training', '/ersatz']) {
		const antwort = await page.goto(`/einheiten/${id}${pfad}`);
		expect(antwort.status(), pfad).toBe(404);
	}
	const antwort = await page.request.post(`/einheiten/${id}?/erledigt`, {
		form: {},
		headers: { accept: 'text/html', origin: new URL(page.url()).origin }
	});
	expect(antwort.status()).toBe(404);
	const doc = await mitDb((db) => db.collection('einheiten').findOne({ _id: id }));
	expect(doc.status).toBe('offen');
});
