// Paket 16 (B2–B4): dashboard, assignments (helper slots), prepared reminders and optimistic versions.
// Concurrent requests: the last free place goes to exactly one player; the same player cannot sign up for
// two overlapping assignments at the same time; two trainers never overwrite each other silently.
// Test database and sample data only.
import { MongoClient } from 'mongodb';
import { test, expect, SPIELER_IDS, TRAINER_COOKIE } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { trainerToken } from '../../src/lib/server/rolle.js';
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

const einsatz = (felder = {}) => ({
	titel: 'Grillstand Juniorenturnier',
	art: 'helfer',
	datum: SPIEL.datum,
	von: '09:00',
	bis: '11:00',
	ort: 'Sportplatz',
	plaetze: 1,
	hinweis: '',
	zusagen: [],
	rev: 1,
	...felder
});
const legeAn = (doc) =>
	mitDb(async (db) => (await db.collection('einsaetze').insertOne(doc)).insertedId.toString());
const zusagen = (id) =>
	mitDb(async (db) => {
		const { ObjectId } = await import('mongodb');
		return (await db.collection('einsaetze').findOne({ _id: new ObjectId(id) })).zusagen;
	});

/** A request context of a player (cookie fcwb_spieler), posting like a browser form */
async function spieler(playwright, baseURL, id) {
	return playwright.request.newContext({
		baseURL,
		extraHTTPHeaders: { origin: baseURL, accept: 'text/html', cookie: `fcwb_spieler=${id}` }
	});
}
const zusage = (anfrage, id) =>
	anfrage.post('/team?/einsatz', { form: { id, wahl: 'zusagen' }, maxRedirects: 0 });

test('Trainer erfasst einen Einsatz, der Spieler sagt unter Team zu', async ({ page }) => {
	await page.goto('/trainer/einsaetze');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Einsatz erfassen' }).click();
	await expect(page.getByText('Bitte gib einen Titel ein.')).toBeVisible();
	await expect(page.locator('#neu-titel')).toBeFocused();

	await page.locator('#neu-titel').fill('Material tragen');
	await page.locator('#neu-art').selectOption('material');
	await page.locator('#neu-datum').fill(SPIEL.datum);
	await page.locator('#neu-von').fill('08:00');
	await page.locator('#neu-bis').fill('09:00');
	await page.locator('#neu-plaetze').fill('2');
	await page.getByRole('button', { name: 'Einsatz erfassen' }).click();
	await expect(page.getByText('Einsatz erfasst.')).toBeVisible();
	await expect(page.getByText('0 von 2')).toBeVisible();

	await page.goto('/team');
	const karte = page.getByRole('article').filter({ hasText: 'Material tragen' });
	await expect(karte).toContainText('2 von 2 Plätzen frei');
	await karte.getByRole('button', { name: 'Ich helfe mit' }).click();
	await expect(page.getByText('Danke für deine Zusage.')).toBeVisible();
	await expect(page.getByRole('article').filter({ hasText: 'Material tragen' })).toContainText(
		'Du hast zugesagt.'
	);

	// the dashboard counts the still free place
	await page.goto('/trainer');
	await expect(page.getByRole('link', { name: '1 Platz bei Einsätzen unbesetzt' })).toBeVisible();
});

test('zwei Spieler gleichzeitig auf den letzten Platz: genau einer bekommt ihn', async ({
	playwright,
	baseURL
}) => {
	const id = await legeAn(einsatz({ plaetze: 1 }));
	// players with a profile (a player without one is sent to the profile setup first)
	const ids = [SPIELER_IDS.fluegel, SPIELER_IDS.torwart, SPIELER_IDS.verteidiger];
	const kontexte = await Promise.all(ids.map((s) => spieler(playwright, baseURL, s)));
	try {
		const antworten = await Promise.all(kontexte.map((k) => zusage(k, id)));
		// a saved sign-up redirects with meldung=einsatz, a refused one answers 409
		const angenommen = antworten.filter((a) =>
			(a.headers().location ?? '').includes('meldung=einsatz')
		);
		expect(angenommen).toHaveLength(1);
		expect(antworten.filter((a) => a.status() === 409)).toHaveLength(2);
	} finally {
		await Promise.all(kontexte.map((k) => k.dispose()));
	}
	expect(await zusagen(id)).toHaveLength(1);
});

test('derselbe Spieler kann nicht zweimal und nicht zeitgleich doppelt zusagen', async ({
	playwright,
	baseURL
}) => {
	const a = await legeAn(einsatz({ titel: 'Kasse', plaetze: 3 }));
	const b = await legeAn(einsatz({ titel: 'Grill', von: '10:00', bis: '12:00', plaetze: 3 }));
	const ich = await spieler(playwright, baseURL, SPIELER_IDS.fluegel);
	try {
		// overlapping 09–11 and 10–12, sent at the same time: only one sign-up survives
		const antworten = await Promise.all([zusage(ich, a), zusage(ich, b)]);
		expect(antworten.map((x) => x.status()).sort()).toEqual([303, 409]);
		// the same assignment again
		const erste = antworten[0].status() === 303 ? a : b;
		expect((await zusage(ich, erste)).status()).toBe(409);
	} finally {
		await ich.dispose();
	}
	expect((await zusagen(a)).length + (await zusagen(b)).length).toBe(1);
});

test('wer zur Spielzeit aufgeboten ist, kann nicht zusagen', async ({ page }) => {
	await mitDb((db) =>
		db
			.collection('spieltage')
			.insertOne({ terminId: SPIEL.id, aufgebot: [SPIELER_IDS.fluegel], version: 1 })
	);
	const [h, m] = SPIEL.zeit.split(':').map(Number);
	const von = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
	const bis = `${String(Math.min(h + 1, 23)).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
	await legeAn(einsatz({ titel: 'Kasse während dem Spiel', von, bis, plaetze: 2 }));
	await page.goto('/team');
	const karte = page.getByRole('article').filter({ hasText: 'Kasse während dem Spiel' });
	await karte.getByRole('button', { name: 'Ich helfe mit' }).click();
	await expect(page.getByRole('alert')).toContainText(
		'Zur gleichen Zeit hast du schon: Spiel gegen'
	);
});

test('Trainer und Co-Trainer ändern gleichzeitig: keine stille Überschreibung', async ({
	page,
	browser,
	baseURL
}) => {
	const id = await legeAn(einsatz({ plaetze: 3 }));
	// a second browser context signed in as co-trainer
	const co = await browser.newContext({ baseURL });
	await co.addCookies([
		{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: baseURL },
		{
			name: TRAINER_COOKIE,
			value: trainerToken(process.env.CO_TRAINER_CODE, Date.now(), 'co'),
			url: baseURL
		}
	]);
	const coSeite = await co.newPage();
	try {
		await page.goto(`/trainer/einsaetze?bearbeiten=${id}`);
		await coSeite.goto(`/trainer/einsaetze?bearbeiten=${id}`);
		// wait for hydration before typing (see ersatz.spec.js)
		await page.waitForLoadState('networkidle');
		await coSeite.waitForLoadState('networkidle');

		await coSeite.locator(`#einsatz-${id}-titel`).fill('Grill (Co-Trainer)');
		await coSeite.getByRole('button', { name: 'Änderungen speichern' }).click();
		await expect(coSeite.getByText('Einsatz gespeichert.')).toBeVisible();

		await page.locator(`#einsatz-${id}-titel`).fill('Grill (Trainer)');
		await page.getByRole('button', { name: 'Änderungen speichern' }).click();
		await expect(page.getByRole('alert')).toContainText(
			'Inzwischen von Trainer/Co-Trainer geändert – bitte neu laden'
		);
		// the entry is still there
		await expect(page.locator(`#einsatz-${id}-titel`)).toHaveValue('Grill (Trainer)');
	} finally {
		await co.close();
	}
	const gespeichert = await mitDb(async (db) => {
		const { ObjectId } = await import('mongodb');
		return db.collection('einsaetze').findOne({ _id: new ObjectId(id) });
	});
	expect(gespeichert.titel).toBe('Grill (Co-Trainer)');
	expect(gespeichert.geaendertVon).toBe('co');
});

test('Dashboard zeigt nur echte Daten und das Teamziel mit Versionsschutz', async ({
	page,
	browser,
	baseURL
}) => {
	await page.goto('/trainer');
	await expect(page.getByRole('navigation', { name: 'Trainer-Bereich' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Übersicht', exact: true })).toHaveAttribute(
		'aria-current',
		'page'
	);
	await expect(page.getByText('Noch kein Aufgebot: Es gibt noch keine Antworten.')).toBeVisible();
	await expect(page.getByRole('link', { name: /^Aufgebot für .+ festlegen$/ })).toBeVisible();

	const zweite = await browser.newContext({ baseURL });
	await zweite.addCookies([
		{ name: TRAINER_COOKIE, value: trainerToken(process.env.TRAINER_CODE), url: baseURL }
	]);
	const andere = await zweite.newPage();
	try {
		await andere.goto('/trainer?bereich=organisation');
		await andere.waitForLoadState('networkidle');
		await page.goto('/trainer?bereich=organisation');
		await page.waitForLoadState('networkidle');
		await andere.getByLabel(/Ziel für alle Spieler/).fill('Zu null spielen');
		await andere.getByRole('button', { name: 'Teamziel speichern' }).click();
		await expect(andere.getByText('Teamziel gespeichert.')).toBeVisible();

		await page.getByLabel(/Ziel für alle Spieler/).fill('Jedes Spiel gewinnen');
		await page.getByRole('button', { name: 'Teamziel speichern' }).click();
		await expect(page.getByRole('alert')).toContainText(
			'Inzwischen von Trainer/Co-Trainer geändert'
		);
		await expect(page.getByLabel(/Ziel für alle Spieler/)).toHaveValue('Jedes Spiel gewinnen');
	} finally {
		await zweite.close();
	}
	await page.goto('/');
	await expect(page.getByText('Zu null spielen')).toBeVisible();
});

test('Erinnerung wird nur vorbereitet und markiert, nichts wird verschickt', async ({ page }) => {
	await mitDb((db) =>
		db.collection('spieltage').insertOne({
			terminId: SPIEL.id,
			aufgebot: [SPIELER_IDS.fluegel, SPIELER_IDS.torwart],
			version: 1
		})
	);
	// Paket 23: the link of the overview opens this section
	await page.goto(`/trainer/team?spiel=${SPIEL.id}#erinnerung-titel`);
	const bereich = page.getByRole('region', { name: 'Erinnerung vorbereiten' });
	await expect(bereich).toContainText('Die App verschickt nichts.');
	await expect(bereich.getByLabel('Text zum Kopieren')).toHaveValue(
		/Hallo Testspieler, Torwart Test/
	);
	await bereich.getByRole('button', { name: 'Als erinnert markieren' }).click();
	await expect(
		page.getByText('Als erinnert markiert. Die App hat nichts verschickt.')
	).toBeVisible();
	await expect(page.getByRole('region', { name: 'Erinnerung vorbereiten' })).toContainText(
		'erinnert am'
	);
	await page.goto('/trainer');
	await expect(page.getByRole('link', { name: '2 Antworten offen · alle erinnert' })).toBeVisible();
});

test('P25: bei 200 % Text stapelt die Teamseite keine Titel Buchstabe für Buchstabe', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('/trainer/team');
	await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
	const titel = page.locator('summary h2');
	expect(await titel.count()).toBeGreaterThan(3);
	for (const breite of await titel.evaluateAll((a) => a.map((h) => h.clientWidth))) {
		expect(breite).toBeGreaterThan(200);
	}
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});
