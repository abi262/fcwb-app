// Paket 14 «Das Erwachen»: voluntary start, twelve questions with tie choice, figure, pact (click,
// keyboard hold), reveal, «Später» and resuming, repetition keeps the Ursprung, forged forms are refused,
// no season points, no raw answers stored, works without local pictures. Test database only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function spielerDokument() {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.findOne({ _id: new ObjectId(SPIELER_IDS.fluegel) });
	} finally {
		await client.close();
	}
}

async function setzeArdor(ardor) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne({ _id: new ObjectId(SPIELER_IDS.fluegel) }, { $set: { ardor } });
	} finally {
		await client.close();
	}
}

const formular = (page, action, form) =>
	page.request.post(`/erwachen?/${action}`, {
		form,
		headers: { origin: new URL(page.url()).origin },
		maxRedirects: 0
	});

// all answers A: main type Indra, Aether and Agni tie for the second type (player chooses)
async function alleFragenMitA(page, von = 1) {
	for (let nr = von; nr <= 12; nr++) {
		await expect(page.getByText(`Frage ${nr} von 12`)).toBeVisible();
		await page.locator('button[name="wert"][value="0"]').click();
	}
}

test('full flow: story, twelve questions, tie choice, figure, pact with a click, reveal', async ({
	page
}) => {
	await page.goto('/erwachen');
	await expect(page.getByRole('heading', { name: 'Dein Erwachen' })).toBeVisible();
	await expect(page.getByText('keine Saisonpunkte und keine XP')).toBeVisible();
	// Paket 22: nine questions are preselected; this flow uses the long version
	await expect(page.getByRole('radio', { name: /9 Fragen/ })).toBeChecked();
	await page.getByRole('radio', { name: /12 Fragen/ }).check();
	await page.getByRole('button', { name: 'Geschichte starten →' }).click();
	await page.getByRole('button', { name: 'Ruhe' }).click();
	await expect(page.getByRole('heading', { name: 'Du hebst den Blick.' })).toBeVisible();
	await page.getByRole('link', { name: 'Spielertyp entdecken' }).click();
	await alleFragenMitA(page);

	// tie for the second type: the app does not decide by list order
	await expect(page.getByRole('heading', { name: 'Dein zweiter Weg' })).toBeVisible();
	await expect(page.getByText('Dein Haupttyp ist Indra')).toBeVisible();
	await expect(page.getByRole('button', { name: /Aether/ })).toBeVisible();
	await expect(page.getByRole('button', { name: /Agni/ })).toBeVisible();
	await page.getByRole('button', { name: /Aether/ }).click();

	await expect(page.getByRole('heading', { name: 'Dein Auftritt' })).toBeVisible();
	// WebKit: a choice made while the new page hydrates can be reset (same pattern as ersatz.spec.js)
	await page.waitForLoadState('networkidle');
	// the radio buttons are visually hidden; the picture is their label
	const figur5 = page.getByRole('radio', { name: /Figur 5:/ });
	await page.locator('label.figurwahl', { has: figur5 }).click();
	await expect(figur5).toBeChecked();
	await page.getByLabel('Mein privates Saisonziel').selectOption('ausdauer');
	await page.getByRole('button', { name: 'Zum persönlichen Pakt' }).click();

	await expect(page.getByRole('heading', { name: 'Der Pakt des Erwachens' })).toBeVisible();
	await expect(page.getByText('Mein Ziel ist Ausdauer.')).toBeVisible();
	await expect(page.getByText('Ich bewahre im Sturm die Ruhe.')).toBeVisible();
	await expect(page.getByText(/Keine Biometrie/)).toBeVisible();
	await page.getByRole('button', { name: 'Mit einem Klick besiegeln' }).click();

	await expect(page).toHaveURL(/schritt=enthuellung&pakt=1/);
	await expect(page.getByText('Pakt besiegelt')).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Indra' })).toBeVisible();
	await expect(page.getByText('Donnerstimme · Aether als Nebentyp')).toBeVisible();

	// stored: types, figure, private goal, pact – no raw answers, no biometric data
	const s = await spielerDokument();
	expect(s.ardor.charakter).toMatchObject({
		haupttyp: 'indra',
		nebentyp: 'aether',
		ursprung: 'indra'
	});
	expect(s.ardor.erwachen.antworten).toEqual([]);
	expect(s.ardor.aussehen.figur).toBe('f5');
	expect(s.ardor.ziele.haupt).toBe('ausdauer');
	expect(Object.keys(s.ardor.pakt).sort()).toEqual(['am', 'art', 'besiegelt']);
	expect(s.ardor.pakt.art).toBe('klick');

	// the first mission gives no points; the season points stay as they were
	await page.getByRole('link', { name: 'Erste Mission ansehen' }).click();
	await expect(page.getByText(/^Rang C · /)).toBeVisible();
	await page.getByRole('button', { name: 'Idee gefunden' }).click();
	await expect(page.getByText('Reflektiert · ohne Punkte. Danke dir.')).toBeVisible();
	await page.goto('/kabine');
	await expect(page.getByText('100 von 480 Saisonpunkten')).toBeVisible();
});

test('short version: nine questions with progress, «Später», resume and result', async ({
	page
}) => {
	await page.goto('/erwachen');
	await page.getByRole('button', { name: 'Direkt zu den Fragen' }).click();
	for (let nr = 1; nr <= 5; nr++) {
		await expect(page.getByText(`Frage ${nr} von 9`)).toBeVisible();
		await expect(page.getByRole('progressbar', { name: 'Energie' })).toHaveAttribute(
			'aria-valuenow',
			String(nr - 1)
		);
		await page.locator('button[name="wert"][value="0"]').click();
	}
	await expect(page.getByText('Frage 6 von 9')).toBeVisible();
	await page.getByRole('button', { name: 'Später' }).click();
	await expect(page.getByRole('heading', { name: 'Deine Woche wartet' })).toBeVisible();

	// the start page offers to go on; switching keeps only answers to the same four questions
	await page.goto('/erwachen?schritt=start');
	await expect(page.getByRole('link', { name: 'Weiter bei Frage 6 von 9' })).toBeVisible();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: /12 Fragen/ }).check();
	await page.getByRole('button', { name: 'Direkt zu den Fragen' }).click();
	await expect(page.getByText('Frage 5 von 12')).toBeVisible();
	expect((await formular(page, 'umfang', { umfang: '3' })).status()).toBe(400);

	await setzeArdor({ erwachen: { umfang: 'kurz', antworten: Array(8).fill(0) } });
	await page.goto('/erwachen');
	await expect(page.getByText('Frage 9 von 9')).toBeVisible();
	await page.locator('button[name="wert"][value="0"]').click();
	// a tie is possible: the player chooses, the app never decides
	await page.waitForURL(/schritt=(figur|wahl)/);
	for (let i = 0; i < 2 && page.url().includes('schritt=wahl'); i++) {
		await page.locator('button[name="typ"]').first().click();
		await page.waitForLoadState('networkidle');
	}
	await expect(page.getByRole('heading', { name: 'Dein Auftritt' })).toBeVisible();
	await expect(page.getByText('9 / 9 · Energie vollständig')).toBeVisible();
	const s = await spielerDokument();
	expect(s.ardor.charakter.haupttyp).toBeTruthy();
	expect(s.ardor.erwachen.antworten).toEqual([]);
	// the finished first test cannot be started again without «wiederholen»
	expect((await formular(page, 'umfang', { umfang: 'voll' })).status()).toBe(409);
});

test('a quick choice of twelve questions survives slow loading', async ({ page }) => {
	// the scripts arrive late: the choice is made before the page is hydrated
	let freigeben;
	const warten = new Promise((r) => (freigeben = r));
	await page.route(/\/_app\/.*\.js/, async (route) => {
		await warten;
		await route.continue();
	});
	await page.goto('/erwachen', { waitUntil: 'commit' });
	const zwoelf = page.getByRole('radio', { name: /12 Fragen/ });
	await zwoelf.check();
	freigeben();
	await page.waitForLoadState('networkidle');
	await expect(zwoelf).toBeChecked();
	await page.getByRole('button', { name: 'Direkt zu den Fragen' }).click();
	await expect(page.getByText('Frage 1 von 12')).toBeVisible();
});
test('«Später» keeps the answers, the app stays usable, the flow resumes', async ({ page }) => {
	await page.goto('/erwachen?schritt=frage&frage=1');
	for (const wert of ['1', '2', '3'])
		await page.locator(`button[name="wert"][value="${wert}"]`).click();
	await expect(page.getByText('Frage 4 von 12')).toBeVisible();
	await page.getByRole('button', { name: 'Später' }).click();
	await expect(page.getByRole('heading', { name: 'Deine Woche wartet' })).toBeVisible();
	await expect(page.getByText('Es gehen keine Punkte verloren.')).toBeVisible();

	await page.getByRole('link', { name: 'Zur Wochenübersicht' }).click();
	await expect(page.getByText('Hallo Testspieler')).toBeVisible();

	await page.goto('/erwachen');
	await expect(page.getByText('Frage 4 von 12')).toBeVisible();
	// going back shows the earlier answer as chosen
	await page.getByRole('link', { name: '← Zurück' }).click();
	await expect(page.locator('button[name="wert"][value="3"]')).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	// a question further ahead cannot be opened
	await page.goto('/erwachen?schritt=frage&frage=9');
	await expect(page).toHaveURL(/frage=4/);
	expect((await spielerDokument()).ardor.erwachen.status).toBe('verschoben');
});

test('the pact can be sealed by holding Enter for three seconds', async ({ page }) => {
	await setzeArdor({ charakter: { haupttyp: 'nyx', nebentyp: 'surya', ursprung: 'nyx' } });
	await page.goto('/erwachen?schritt=pakt');
	// wait for hydration (see trainer.spec.js): before it, the button seals at once like a click,
	// which is the intended behaviour without JavaScript
	await page.waitForLoadState('networkidle');
	const siegel = page.getByRole('button', { name: /Siegel halten/ });
	await siegel.focus();
	await page.keyboard.down('Enter');
	await page.waitForTimeout(1200);
	await expect(page).toHaveURL(/schritt=pakt/); // not yet
	await expect(page).toHaveURL(/enthuellung&pakt=1/, { timeout: 6000 });
	await page.keyboard.up('Enter');
	expect((await spielerDokument()).ardor.pakt.art).toBe('tastatur');
});

test('pact and effect are skippable; repetition keeps the Ursprung', async ({ page }) => {
	await setzeArdor({
		charakter: { haupttyp: 'nyx', nebentyp: 'surya', ursprung: 'nyx', wiederholungen: [] },
		aussehen: { figur: 'f2' }
	});
	await page.goto('/erwachen?schritt=pakt');
	await page.getByRole('button', { name: 'Ohne Pakt fortfahren' }).click();
	await expect(page.getByText('Dein Weg · Freiwillig')).toBeVisible();
	await page.getByRole('link', { name: 'Effekt überspringen' }).click();
	await expect(page.getByRole('heading', { name: 'Nyx · Schattenläufer' })).toBeVisible();

	await page.getByText('Test wiederholen').first().click();
	await page.getByRole('button', { name: 'Test wiederholen' }).click();
	await expect(page.getByText('Wiederholung · Dein Ursprung Nyx bleibt')).toBeVisible();
	await alleFragenMitA(page);
	await expect(
		page.getByText('Dein Ursprung bleibt Nyx. Dein Nebentyp ist jetzt Indra.')
	).toBeVisible();
	const s = await spielerDokument();
	expect(s.ardor.charakter).toMatchObject({ haupttyp: 'nyx', ursprung: 'nyx', nebentyp: 'indra' });
	expect(s.ardor.charakter.wiederholungen).toHaveLength(1);
	expect(s.ardor.erwachen.antworten).toEqual([]);
});

test('forged forms are refused on the server', async ({ page }) => {
	await page.goto('/erwachen');
	expect((await formular(page, 'antwort', { frage: '5', wert: '0' })).status()).toBe(400);
	expect((await formular(page, 'antwort', { frage: '1', wert: '7' })).status()).toBe(400);
	expect((await formular(page, 'geschichte', { aim: '9' })).status()).toBe(400);
	expect((await formular(page, 'wahl', { typ: 'aether' })).status()).toBe(400);
	await setzeArdor({ charakter: { haupttyp: 'nyx', nebentyp: 'surya', ursprung: 'nyx' } });
	expect((await formular(page, 'pakt', { art: 'fingerabdruck' })).status()).toBe(400);
	expect((await formular(page, 'figur', { figur: 'f99', ziel: 'tempo' })).status()).toBe(400);
	// a finished first test cannot be overwritten by answers sent directly
	expect((await formular(page, 'antwort', { frage: '1', wert: '0' })).status()).toBe(409);
	const s = await spielerDokument();
	expect(s.ardor.charakter.haupttyp).toBe('nyx');
	expect(s.ardor.pakt).toBeUndefined();
});

test('steps after the test need a character; works without local pictures', async ({ page }) => {
	await page.route('**/lokal/**', (route) => route.abort());
	await page.goto('/erwachen?schritt=enthuellung');
	await expect(page).toHaveURL(/schritt=start/);
	await expect(page.getByRole('heading', { name: 'Dein Erwachen' })).toBeVisible();
	await expect(page.locator('.manga img').first()).toBeVisible();
	await page.goto('/erwachen?schritt=geschichte');
	await expect(page.locator('.manga img').first()).toBeVisible();
});
