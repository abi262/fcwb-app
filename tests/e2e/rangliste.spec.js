// Paket 25: weekly ranking. Voluntary and off by default, only units of the week plan, same number = same
// place, nothing about players who do not take part, no change of XP or season points.
// Test database and sample data only.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS, TEST_SPIELER } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { datumInZuerich, isoWoche, plusTage } from '../../src/lib/planung.js';

const SEITE = '/team/rangliste';
const WOCHE = isoWoche(datumInZuerich());

async function mitDb(arbeit) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await arbeit(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

const profil = { position: 'mittelfeld', orte: ['zuhause'], niveau: 'mittel', fokus: 'gemischt' };
const einheit = (spielerId, felder = {}) => ({
	titel: 'Testeinheit',
	wochentag: 'Mo',
	reihenfolge: 1,
	dauer: 20,
	ort: 'Zuhause',
	schritte: ['Los.'],
	spielerId,
	woche: WOCHE,
	herkunft: 'plan',
	status: 'erledigt',
	...felder
});

/** Team mates: [{ name, anzahl, an, extra (player fields), einheiten (more units) }] */
const mitspieler = (liste) =>
	mitDb(async (db) => {
		for (const { name, anzahl = 0, an = true, extra = {}, einheiten = [] } of liste) {
			const _id = new ObjectId();
			await db.collection('spieler').insertOne({
				_id,
				name,
				profil,
				plan: null,
				fokus: { titel: 'GEHEIM-FOKUS', tipp: '' },
				verlauf: [],
				...(an ? { ardor: { rangliste: { an: true, seit: datumInZuerich() } } } : {}),
				...extra
			});
			const docs = [
				...Array.from({ length: anzahl }, () => einheit(_id.toString())),
				...einheiten.map((e) => einheit(_id.toString(), e))
			];
			if (docs.length) await db.collection('einheiten').insertMany(docs);
		}
	});

const daten = async (page) => {
	const antwort = await page.request.get(`${SEITE}/__data.json`);
	expect(antwort.ok()).toBe(true);
	return antwort.text();
};
const vorne = (page) => page.getByRole('region', { name: 'Diese Woche vorne' });
// Paket 29: the own status stands as a sentence with an icon directly above the places
const ausgeschaltet = (page) => vorne(page).getByText('Du machst nicht mit.', { exact: true });
const zeilen = async (page) =>
	(await vorne(page).getByRole('listitem').allInnerTexts()).map((t) =>
		t.replace(/\s+/g, ' ').trim()
	);

test('standardmässig aus: niemand steht in der Liste, auch nicht in den Serverdaten', async ({
	page
}) => {
	await mitspieler([{ name: 'Nichtdabei', anzahl: 3, an: false }]);
	await page.goto(SEITE);
	await expect(ausgeschaltet(page)).toBeVisible();
	await expect(page.getByText('Noch ist niemand in der Liste.')).toBeVisible();
	const roh = await daten(page);
	expect(roh).not.toContain('Nichtdabei');
	expect(roh).not.toContain(TEST_SPIELER);
});

test('mitmachen, rückgängig und wieder aufhören, ohne XP oder Punkte zu ändern', async ({
	page
}) => {
	const punkte = async () => {
		await page.goto('/kabine');
		const kabine = await page
			.getByText(/von 480 Saisonpunkten/)
			.first()
			.innerText();
		await page.goto('/fortschritt');
		return [kabine, await page.getByText(/XP/).first().innerText()];
	};
	const vorher = await punkte();

	await page.goto('/team');
	await page.getByRole('link', { name: /Rangliste der Woche/ }).click();
	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(page.getByRole('status')).toContainText('Du machst jetzt in der Rangliste mit.');
	await expect(vorne(page)).toContainText(TEST_SPIELER);
	await expect(vorne(page)).toContainText('Das bist du');
	await expect(vorne(page)).toContainText('1 Einheit');

	await page.getByRole('button', { name: 'Rückgängig' }).click();
	await expect(page.getByRole('status')).toContainText('Du machst nicht mehr mit.');
	await expect(vorne(page)).not.toContainText(TEST_SPIELER);

	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await page.getByRole('button', { name: 'Nicht mehr mitmachen' }).click();
	await expect(ausgeschaltet(page)).toBeVisible();
	expect(await daten(page)).not.toContain(TEST_SPIELER);
	expect(await punkte()).toEqual(vorher);

	// an old link never shows a message that does not match the saved choice
	await page.goto(`${SEITE}?meldung=dabei`);
	await expect(page.getByText('Du machst jetzt in der Rangliste mit.')).toHaveCount(0);
});

test('Gleichstand teilt den Platz, Plätze ab 4 sieht nur die Person selbst', async ({ page }) => {
	await mitspieler([
		{ name: 'Zoe Beispiel', anzahl: 4 },
		{ name: 'Anton Beispiel', anzahl: 4 },
		{ name: 'Mika Beispiel', anzahl: 3 },
		{ name: 'Lou Beispiel', anzahl: 2 },
		{ name: 'Kim Beispiel', anzahl: 0 }
	]);
	await page.goto(SEITE);
	expect(await zeilen(page)).toEqual([
		'Platz 1. Anton Beispiel 4 Einheiten Geteilter Platz',
		'Platz 1. Zoe Beispiel 4 Einheiten Geteilter Platz',
		'Platz 3. Mika Beispiel 3 Einheiten'
	]);
	await expect(page.getByText('13 Einheiten')).toBeVisible();
	const roh = await daten(page);
	for (const name of ['Lou Beispiel', 'Kim Beispiel']) expect(roh).not.toContain(name);

	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(page.getByRole('heading', { name: 'Nur für dich sichtbar' })).toBeVisible();
	const eigene = page.getByRole('listitem').filter({ hasText: 'Das bist du' });
	await expect(eigene).toHaveCount(1);
	await expect(eigene).toContainText('1 Einheit');
	expect(await daten(page)).not.toContain('Lou Beispiel');
});

test('gezählt werden nur geschaffte Einheiten aus dem Wochenplan dieser Woche', async ({
	page
}) => {
	const letzteWoche = isoWoche(plusTage(datumInZuerich(), -7));
	await mitspieler([
		{
			name: 'Zähltest',
			einheiten: [
				{ status: 'erledigt', dauer: 90 },
				{ status: 'ersetzt', ersatz: { art: 'turnier', dauer: 60, notiz: 'GEHEIM-NOTIZ' } },
				{ freiwillig: true },
				{ status: 'offen' },
				{ status: 'ausgelassen' },
				{ herkunft: 'frei', freiwillig: true },
				{ herkunft: 'generator', freiwillig: true },
				{ woche: letzteWoche }
			]
		}
	]);
	await page.goto(SEITE);
	expect(await zeilen(page)).toEqual(['Platz 1. Zähltest 3 Einheiten']);
	expect(await daten(page)).not.toContain('GEHEIM-NOTIZ');
});

test('Pause, Verletzung und private Angaben verlassen den Server nicht', async ({ page }) => {
	await mitspieler([
		{ name: 'Pausiert', anzahl: 2, extra: { pauseDieseWoche: true } },
		{ name: 'Ganzpause', anzahl: 0, extra: { pauseDieseWoche: true } }
	]);
	await page.goto(SEITE);
	// a pause changes nothing: the entry does not disappear, so nobody can draw a conclusion
	expect(await zeilen(page)).toEqual(['Platz 1. Pausiert 2 Einheiten']);
	const roh = await daten(page);
	for (const wort of [
		'pauseDieseWoche',
		'GEHEIM',
		'Ganzpause',
		'ausgelassen',
		'spielerId',
		'_id'
	]) {
		expect(roh, wort).not.toContain(wort);
	}
});

test('nur der gewählte Spieler wird umgeschaltet, eine fremde ID im Formular wirkt nicht', async ({
	page,
	baseURL
}) => {
	const antwort = await page.request.post(`${SEITE}?/mitmachen`, {
		form: { id: SPIELER_IDS.torwart, spielerId: SPIELER_IDS.torwart },
		headers: { origin: baseURL }
	});
	expect(antwort.ok()).toBe(true);
	const an = await mitDb((db) =>
		db.collection('spieler').find({ 'ardor.rangliste.an': true }).toArray()
	);
	expect(an.map((s) => s._id.toString())).toEqual([SPIELER_IDS.fluegel]);
});

test('eigene Demo: der Eintrag erscheint nur bei der Demo selbst', async ({
	page,
	context,
	baseURL
}) => {
	await mitspieler([{ name: 'Teamkollege', anzahl: 3 }]);
	await context.clearCookies({ name: 'fcwb_spieler' });
	await page.goto('/wer-bist-du');
	await page.locator('summary', { hasText: 'App direkt ausprobieren' }).click();
	await page.getByRole('button', { name: /Flügel mit laufender Woche/ }).click();
	await expect(page).toHaveURL(/\/$/);
	await page.goto(SEITE);
	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(vorne(page)).toContainText('Das bist du');
	await expect(page.getByText('Dein Eintrag erscheint nur bei dir')).toBeVisible();

	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: baseURL }]);
	await page.goto(SEITE);
	expect(await zeilen(page)).toEqual(['Platz 1. Teamkollege 3 Einheiten']);
});

test('barrierefrei und ohne seitliches Scrollen, auch gefüllt und mit 200 % Text', async ({
	page
}) => {
	await mitspieler([
		{ name: 'Maximiliane-Alexandra Mustermann', anzahl: 4 },
		{ name: 'Bo', anzahl: 3 },
		{ name: 'Cleo', anzahl: 2 }
	]);
	await page.goto(SEITE);
	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(page.getByRole('heading', { name: 'Nur für dich sichtbar' })).toBeVisible();
	for (const breite of [320, 360, 1280]) {
		await page.setViewportSize({ width: breite, height: 740 });
		const { violations } = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect(
			violations.map((v) => v.id),
			`${breite} px`
		).toEqual([]);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(breite);
	}
	await page.setViewportSize({ width: 360, height: 740 });
	await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test('ohne JavaScript bedienbar', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: baseURL }]);
	const page = await context.newPage();
	await page.goto(SEITE);
	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(vorne(page).getByText('Du machst mit.', { exact: true })).toBeVisible();
	await context.close();
});

// Paket 26 (question 77): the invented rankings are gone, the real voluntary one stays reachable
test('Reiter Statistik zeigt keine erfundenen Ranglisten', async ({ page }) => {
	await page.goto('/team?bereich=statistik');
	await expect(page.getByRole('heading', { name: 'Spielstatistik' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Weitere Ranglisten' })).toHaveCount(0);
	await expect(page.getByText(/Beispiel [A-E]/)).toHaveCount(0);
	await page.getByRole('main').getByRole('link', { name: 'Rangliste der Woche' }).click();
	await expect(page).toHaveURL(/\/team\/rangliste/);
});

test('K2: der eigene Status steht über den Plätzen und ist ohne Scrollen sichtbar', async ({
	page
}) => {
	await mitspieler([
		{ name: 'Zoe Beispiel', anzahl: 3 },
		{ name: 'Anton Beispiel', anzahl: 3 }
	]);
	for (const [width, height] of [
		[360, 800],
		[390, 664]
	]) {
		await page.setViewportSize({ width, height });
		await page.goto(SEITE);
		const status = vorne(page).getByText('Du machst nicht mit.');
		await expect(status).toBeVisible();
		const box = await status.boundingBox();
		const nav = await page.getByRole('navigation', { name: 'Hauptnavigation' }).boundingBox();
		expect(box.y + box.height).toBeLessThanOrEqual(nav.y);
		const erste = await vorne(page).getByRole('listitem').first().boundingBox();
		expect(box.y).toBeLessThan(erste.y);
	}
	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(vorne(page).getByText('Du machst mit.')).toBeVisible();
});
