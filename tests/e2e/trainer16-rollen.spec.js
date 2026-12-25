// Paket 16 (B1): trainer and co-trainer with their own codes and the same rights; one shared trainer vote
// per game, also for requests at the same time and with an old vote saved before Paket 16 (voter key
// "trainer"). Test database and sample data only.
import { MongoClient } from 'mongodb';
import { test, expect, SPIELER_IDS, TRAINER_COOKIE } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { trainerToken } from '../../src/lib/server/rolle.js';
import { SPIELE } from '../../src/lib/spielplan.js';

const SPIEL = SPIELE[0].id;

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}
const trainerZettel = () =>
	mitDb((db) => db.collection('abstimmung_zettel').countDocuments({ terminId: SPIEL, gewicht: 2 }));

const coToken = () => trainerToken(process.env.CO_TRAINER_CODE, Date.now(), 'co');

/** A request context signed in with the given trainer cookie value */
async function sitzung(playwright, baseURL, token) {
	return playwright.request.newContext({
		baseURL,
		extraHTTPHeaders: { origin: baseURL, cookie: `${TRAINER_COOKIE}=${token}` }
	});
}

const stimme = (anfrage, fuer = SPIELER_IDS.fluegel) =>
	anfrage.post('/trainer/team?/trainerstimme', {
		form: { spiel: SPIEL, fuer },
		// as a browser form: success = 303 redirect, refusal = 409
		headers: { accept: 'text/html' },
		maxRedirects: 0
	});

test('der Co-Trainer meldet sich mit seinem Code an und hat dieselben Rechte', async ({
	page,
	ohneTrainer
}) => {
	await ohneTrainer();
	await page.goto('/trainer/anmelden?ziel=%2Ftrainer%2Fwoche');
	await expect(page.getByText('nur für Trainer und Co-Trainer')).toBeVisible();
	await page.getByLabel('Trainer-Code').fill(process.env.CO_TRAINER_CODE);
	await page.getByRole('button', { name: 'Anmelden' }).click();
	await expect(page).toHaveURL(/\/trainer\/woche$/);
	await page.goto('/trainer/anmelden');
	await expect(
		page.getByRole('heading', { name: 'Du bist als Co-Trainer angemeldet' })
	).toBeVisible();
	// same trainer pages as the trainer
	await page.goto('/trainer/team');
	await expect(
		page.getByRole('heading', { name: 'Trainerstimme Spieler des Spiels' })
	).toBeVisible();
});

test('ein Cookie mit vertauschter Rolle öffnet nichts', async ({
	page,
	context,
	baseURL,
	ohneTrainer
}) => {
	await ohneTrainer();
	const [ablauf, , sig] = coToken().split('.');
	await context.addCookies([
		{ name: TRAINER_COOKIE, value: `${ablauf}.trainer.${sig}`, url: baseURL }
	]);
	await page.goto('/trainer');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
});

test('Trainer und Co-Trainer stimmen gleichzeitig ab: es zählt genau eine Trainerstimme', async ({
	playwright,
	baseURL
}) => {
	const trainer = await sitzung(playwright, baseURL, trainerToken(process.env.TRAINER_CODE));
	const co = await sitzung(playwright, baseURL, coToken());
	try {
		const antworten = await Promise.all([
			stimme(trainer),
			stimme(co, SPIELER_IDS.torwart),
			stimme(trainer),
			stimme(co)
		]);
		const status = antworten.map((a) => a.status()).sort();
		expect(status).toEqual([303, 409, 409, 409]);
		expect(await trainerZettel()).toBe(1);
	} finally {
		await trainer.dispose();
		await co.dispose();
	}
});

test('eine alte Trainerstimme (vor Paket 16) verhindert eine zweite', async ({
	page,
	playwright,
	baseURL
}) => {
	// participation as saved by the A2 version: voter key "trainer"
	await mitDb(async (db) => {
		await db
			.collection('abstimmung_teilnahmen')
			.insertOne({ terminId: SPIEL, waehler: 'trainer', am: new Date() });
		await db
			.collection('abstimmung_zettel')
			.insertOne({ terminId: SPIEL, fuer: SPIELER_IDS.fluegel, gewicht: 2 });
	});
	await page.goto(`/trainer/team?spiel=${SPIEL}&teil=trainerstimme`);
	await expect(page.getByText('Die Trainerstimme für dieses Spiel ist abgegeben.')).toBeVisible();

	const co = await sitzung(playwright, baseURL, coToken());
	try {
		expect((await stimme(co)).status()).toBe(409);
	} finally {
		await co.dispose();
	}
	expect(await trainerZettel()).toBe(1);
	// the old participation now carries the shared key, and there is only one
	const teilnahmen = await mitDb((db) =>
		db.collection('abstimmung_teilnahmen').find({ terminId: SPIEL }).toArray()
	);
	expect(teilnahmen.map((t) => t.waehler)).toEqual(['trainerteam']);
});

test('die Stimme speichert, wer sie abgegeben hat', async ({ playwright, baseURL }) => {
	const co = await sitzung(playwright, baseURL, coToken());
	try {
		expect((await stimme(co)).status()).toBe(303);
	} finally {
		await co.dispose();
	}
	const t = await mitDb((db) =>
		db.collection('abstimmung_teilnahmen').findOne({ terminId: SPIEL, waehler: 'trainerteam' })
	);
	expect(t.von).toBe('co');
});
