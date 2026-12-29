// Paket 29 (decisions of the project owner, 29.12.2026): one main action, details on demand, one visible
// player type. These tests check behaviour, not taste: nothing here says that people understand it better.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient } from 'mongodb';
import { test, expect, wochenstand } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

const y = async (l) => (await l.boundingBox()).y;

const erledigte = async () => {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await client
			.db(process.env.DB_NAME)
			.collection('einheiten')
			.countDocuments({ status: { $ne: 'offen' } });
	} finally {
		await client.close();
	}
};

test('Heute: Karte, Training, Woche, Belohnung und Mission in dieser Reihenfolge', async ({
	page,
	startseite
}) => {
	await startseite();
	const folge = [
		page.getByRole('heading', { level: 1 }),
		page.getByRole('link', { name: /^Training starten/ }),
		wochenstand(page),
		page.getByRole('link', { name: /Nächste Belohnung/ }),
		page.getByText('Zusatzmission · freiwillig')
	];
	const lagen = [];
	for (const l of folge) lagen.push(await y(l));
	expect(lagen).toEqual([...lagen].sort((a, b) => a - b));
	// 100 of 140 points in the sample data: the numbers come from the season points
	await expect(folge[3]).toContainText('Noch 40 Saisonpunkte bis «Kristallherz»');
	await expect(folge[3]).toContainText('100 von 140 Punkten');
});

test('Wochentage: Vorschau ändert weder heute noch Status', async ({ page, startseite }) => {
	const vorher = await erledigte();
	await startseite();
	await page.waitForLoadState('networkidle');
	const streifen = page.getByRole('region', { name: 'Deine Woche' });
	const heute = streifen.getByRole('button', { name: /^Mittwoch, heute/ });
	const freitag = streifen.getByRole('button', { name: /^Freitag/ });
	await freitag.click();
	await expect(freitag).toHaveAttribute('aria-pressed', 'true');
	await expect(freitag).not.toHaveAttribute('aria-current', 'date');
	await expect(heute).toHaveAttribute('aria-current', 'date');
	await expect(heute).toHaveAttribute('aria-pressed', 'false');
	await expect(streifen.getByText('Vorschau', { exact: true })).toBeVisible();
	await expect(streifen.getByRole('button', { name: /erledigt markieren/ })).toHaveCount(0);
	expect(await erledigte()).toBe(vorher);
});

test('Training: Formulare erscheinen erst nach der Auswahl', async ({ page }) => {
	await page.goto('/training');
	await expect(page.getByRole('spinbutton', { name: 'Minuten' })).toHaveCount(0);
	await page.getByRole('link', { name: /Aktivität erfassen/ }).click();
	await expect(page.getByRole('heading', { name: 'Frei trainiert?' })).toBeVisible();
	await expect(page.getByRole('spinbutton', { name: 'Minuten' })).toBeVisible();
});

test('Rückmeldung: Uhrzeit nur bei «Verspätet», Grund nur bei «Abwesend»', async ({ page }) => {
	await page.goto('/team');
	await page.waitForLoadState('networkidle');
	const f = page.locator('form.rueckmeldung').first();
	const zeit = f.getByLabel('Ungefähr da um');
	const grund = f.getByLabel(/^Grund/);
	for (const [wahl, z, g] of [
		['Dabei', false, false],
		['Verspätet', true, false],
		['Unsicher', false, false],
		['Abwesend', false, true]
	]) {
		await f.getByText(wahl, { exact: true }).click();
		await expect(zeit).toBeVisible({ visible: z });
		await expect(grund).toBeVisible({ visible: g });
	}
});

test('Profil: drei Gruppen, acht Trikots, gesperrte mit Bedingung', async ({ page }) => {
	await page.goto('/profil');
	for (const name of ['Meine Entwicklung', 'Meine Sammlung', 'Mein Account'])
		await expect(page.getByRole('heading', { name })).toBeVisible();
	const trikots = page.locator('a[href^="/kabine/trikots?stufe="]');
	await expect(trikots).toHaveCount(8);
	await trikots.last().click();
	await expect(page.getByRole('heading', { name: 'SSS · Apotheosis' }).first()).toBeVisible();
	await expect(page.getByText(/Freischaltung ab \d+ Saisonpunkten/)).toBeVisible();
	await expect(page.getByRole('button', { name: 'Jetzt anlegen' })).toHaveCount(0);
});

test('Trainer: vier Schnellzugriffe und Spielersuche', async ({ page }) => {
	await page.goto('/trainer');
	for (const name of [
		'Training planen',
		'Aufstellung erstellen',
		'Mannschaft verwalten',
		'Spielbericht erfassen'
	])
		await expect(page.getByRole('main').getByRole('link', { name }).first()).toBeVisible();
	await page.goto('/trainer?bereich=mannschaft&suche=Torwart');
	await expect(page.getByRole('main')).toContainText('Torwart Test');
	await expect(page.getByRole('main')).not.toContainText('Stürmer Test');
});

test('320 bis 430 px: kein Querscrollen und keine Kontrastfehler auf den neuen Seiten', async ({
	page
}) => {
	test.setTimeout(90_000);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	for (const pfad of [
		'/',
		'/training',
		'/team',
		'/team/rangliste',
		'/profil',
		'/kabine/trikots',
		'/trainer'
	]) {
		for (const width of [320, 360, 390, 430]) {
			await page.setViewportSize({ width, height: 780 });
			await page.goto(pfad);
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth),
				`${pfad} ${width} px`
			).toBe(width);
		}
		const { violations } = await new AxeBuilder({ page }).analyze();
		expect(
			violations.map((v) => `${v.id} (${v.nodes.length})`),
			pfad
		).toEqual([]);
	}
});
