// Paket 21: every test person has an own demo. Two independent browsers against the real test database:
// training, quiz, XP, points, figure, goals and kit stay separate; a reset only touches the own demo.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient, ObjectId } from 'mongodb';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { test, expect, SPIELER_IDS } from './fixtures.js';

async function mitDb(arbeit) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		return await arbeit(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

const NEU = 'Meine Reise starten';

async function neuePerson(browser, baseURL) {
	const context = await browser.newContext({ baseURL });
	return { context, page: await context.newPage() };
}

async function starte(page, vorlage) {
	await page.goto('/wer-bist-du');
	await page.waitForLoadState('networkidle');
	// Paket 22: the ready profiles open behind the second button of the start page
	if (vorlage !== NEU) await page.getByText('App direkt ausprobieren').click();
	await page.getByRole('button', { name: vorlage }).first().click();
}

const spielerId = async (context) =>
	(await context.cookies()).find((c) => c.name === 'fcwb_spieler')?.value;

/** Everything stored for one player: the player document and the units */
const stand = (id) =>
	mitDb(async (db) =>
		JSON.stringify({
			spieler: await db.collection('spieler').findOne({ _id: new ObjectId(id) }),
			einheiten: await db.collection('einheiten').find({ spielerId: id }).sort({ _id: 1 }).toArray()
		})
	);

test('Zwei Personen beeinflussen sich nicht; Zurücksetzen trifft nur die eigene Demo', async ({
	browser,
	baseURL
}) => {
	const a = await neuePerson(browser, baseURL);
	const b = await neuePerson(browser, baseURL);
	try {
		for (const { page } of [a, b]) {
			await starte(page, /Flügel mit laufender Woche/);
			await expect(page).toHaveURL(/\/$/);
			await expect(page.getByText('1 von 3')).toBeVisible();
		}
		const idA = await spielerId(a.context);
		const idB = await spielerId(b.context);
		expect(idA).not.toBe(idB);
		const gemeinsam = await stand(SPIELER_IDS.fluegel);
		const anfangA = JSON.parse(await stand(idA));
		const standB = await stand(idB);

		// A: training (XP and points), quiz, goal, figure
		await a.page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
		await a.page.getByRole('button', { name: 'Als erledigt markieren' }).click();
		await expect(a.page.getByText('2 von 3')).toBeVisible();
		await a.page.goto('/woche/quiz');
		await a.page.waitForLoadState('networkidle');
		for (const gruppe of await a.page.getByRole('radiogroup').all()) {
			await gruppe.getByRole('radio').first().check();
		}
		await a.page.getByRole('button', { name: 'Quiz abgeben' }).click();
		await expect(a.page.getByRole('heading', { name: 'Wochenquiz abgeschlossen!' })).toBeVisible();
		for (const [aktion, form] of [
			['/einfuehrung?/ziel', { ziel: 'kraft' }],
			['/einfuehrung?/figur', { figur: 'f3' }],
			['/kabine?/anlegen', { rang: 'E' }],
			['/kabine?/aura', { haupt: 'anker', neben: 'keine' }]
		]) {
			await a.page.request.post(aktion, { form, headers: { origin: baseURL } });
		}
		const nachher = JSON.parse(await stand(idA));
		expect(nachher.einheiten.filter((e) => e.status === 'erledigt').length).toBe(
			anfangA.einheiten.filter((e) => e.status === 'erledigt').length + 1
		);
		expect(Object.keys(nachher.spieler.saison.quiz).length).toBeGreaterThan(
			Object.keys(anfangA.spieler.saison?.quiz ?? {}).length
		);
		expect(nachher.spieler.ardor.aussehen.figur).toBe('f3');
		expect(nachher.spieler.ardor.ziele.haupt).toBe('kraft');

		// B and the shared sample player: not one field changed
		expect(await stand(idB)).toBe(standB);
		expect(await stand(SPIELER_IDS.fluegel)).toBe(gemeinsam);
		await b.page.goto('/');
		await expect(b.page.getByText('1 von 3')).toBeVisible();

		// B trains too, then A resets: only A starts again
		await b.page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
		await b.page.getByRole('button', { name: 'Heute auslassen' }).click();
		await expect(b.page).toHaveURL(/meldung=/);
		const standB2 = await stand(idB);
		await a.page.goto('/demo');
		await a.page.getByRole('link', { name: 'Meine Demo zurücksetzen …' }).click();
		await expect(
			a.page.getByRole('heading', { name: 'Meine Demo wirklich zurücksetzen?' })
		).toBeVisible();
		await a.page.getByRole('button', { name: 'Ja, meine Demo zurücksetzen' }).click();
		await expect(a.page.getByText('Deine Demo ist wieder wie am Anfang.')).toBeVisible();
		await a.page.getByRole('button', { name: 'Demo fortsetzen' }).click();
		await expect(a.page.getByText('1 von 3')).toBeVisible();
		expect(await spielerId(a.context)).toBe(idA);
		expect(await stand(idB)).toBe(standB2);
		expect(await stand(SPIELER_IDS.fluegel)).toBe(gemeinsam);
	} finally {
		await a.context.close();
		await b.context.close();
	}
});

test('Eine fremde Demo öffnet sich nicht: weder mit der Spieler-ID noch über eine Einheit', async ({
	browser,
	baseURL
}) => {
	const a = await neuePerson(browser, baseURL);
	const b = await neuePerson(browser, baseURL);
	try {
		await starte(a.page, /Flügel mit laufender Woche/);
		await expect(a.page).toHaveURL(/\/$/);
		await starte(b.page, /Torwart mit Trainingsplan/);
		await expect(b.page).toHaveURL(/\/$/);
		const idA = await spielerId(a.context);
		const einheit = await mitDb((db) => db.collection('einheiten').findOne({ spielerId: idA }));

		const direkt = await b.page.goto(`/einheiten/${einheit._id}`);
		expect(direkt.status()).toBe(404);
		const vorher = await stand(idA);
		await b.page.request.post(`/einheiten/${einheit._id}?/erledigt`, {
			form: {},
			headers: { origin: baseURL }
		});
		expect(await stand(idA)).toBe(vorher);

		// B puts the id of A into the cookie: the key does not match
		await b.context.addCookies([{ name: 'fcwb_spieler', value: idA, url: baseURL }]);
		await b.page.goto('/profil');
		await expect(b.page).toHaveURL(/\/wer-bist-du/);
	} finally {
		await a.context.close();
		await b.context.close();
	}
});

test('Abgelaufene Demo: klare Meldung und ein neuer Start', async ({ page, context }) => {
	await starte(page, /Verteidigung ohne Plan/);
	await expect(page).toHaveURL(/\/$/);
	const id = await spielerId(context);
	await mitDb((db) =>
		db
			.collection('spieler')
			.updateOne(
				{ _id: new ObjectId(id) },
				{ $set: { 'demo.ablauf': new Date(Date.now() - 1000) } }
			)
	);
	await page.goto('/');
	await expect(page).toHaveURL(/meldung=demo-beendet/);
	await expect(page.getByText('Deine Demo ist abgelaufen oder wurde beendet.')).toBeVisible();
	await expect(page.getByRole('button', { name: NEU })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Demo fortsetzen' })).toHaveCount(0);
});

test('Demo fortsetzen; das Zurücksetzen der Testdaten lässt laufende Demos stehen', async ({
	page,
	context
}) => {
	await starte(page, /Flügel mit laufender Woche/);
	await expect(page).toHaveURL(/\/$/);
	const id = await spielerId(context);
	const vorher = await stand(id);
	await page.goto('/trainer?zuruecksetzen=1');
	// demos are private: they never appear in the squad of the trainer
	await expect(page.locator(`a[href="/trainer/spieler/${id}"]`)).toHaveCount(0);
	await page.getByRole('button', { name: 'Ja, zurücksetzen' }).click();
	await expect(page).toHaveURL(/meldung=zurueckgesetzt/);
	expect(await stand(id)).toBe(vorher);

	await context.clearCookies({ name: 'fcwb_spieler' });
	await page.goto('/wer-bist-du');
	await page.getByRole('button', { name: 'Demo fortsetzen' }).click();
	await expect(page).toHaveURL(/\/$/);
	expect(await spielerId(context)).toBe(id);
});

test('Team in der Demo nur zum Ansehen, auch auf dem Server', async ({ page, baseURL }) => {
	await starte(page, /Flügel mit laufender Woche/);
	await expect(page).toHaveURL(/\/$/);
	await page.goto('/team');
	await expect(
		page.getByText('In deiner eigenen Demo ist das Team nur zum Ansehen.')
	).toBeVisible();
	for (const aktion of ['antworten', 'umfrage', 'reagieren', 'anerkennung']) {
		const antwort = await page.request.post(`/team?/${aktion}`, {
			form: {},
			headers: { origin: baseURL }
		});
		expect(antwort.status(), aktion).toBeGreaterThanOrEqual(400);
	}
	const anzahl = await mitDb((db) => db.collection('rueckmeldungen').countDocuments());
	expect(anzahl).toBe(0);
});

test('Einführung: von «Meine Reise starten» über alle Schritte zu «Heute»', async ({
	page,
	context
}) => {
	await context.clearCookies();
	await starte(page, NEU);
	await expect(page).toHaveURL(/\/einfuehrung/);
	await expect(page.getByText('Schritt 1 von 6')).toBeVisible();
	await page.getByRole('button', { name: 'Los geht’s' }).click();

	await expect(page.getByText('Schritt 2 von 6')).toBeVisible();
	await page.waitForLoadState('networkidle');
	const rolle = page.getByRole('radio', { name: 'Innen' });
	await expect(rolle).toBeHidden();
	await page.getByRole('radio', { name: 'Verteidigung', exact: true }).check();
	await rolle.check();
	await page.getByRole('checkbox', { name: 'Draussen' }).check();
	await page.getByRole('radio', { name: 'Mittel', exact: true }).check();
	await page.getByRole('radio', { name: 'Gemischt' }).check();
	await page.getByRole('button', { name: 'Weiter', exact: true }).click();

	await expect(page.getByText('Schritt 3 von 6')).toBeVisible();
	await page.getByRole('button', { name: 'Weiter', exact: true }).click();
	await expect(page.getByText('Schritt 4 von 6')).toBeVisible();

	// leave and continue: the step is saved
	await page.getByRole('button', { name: 'Später weitermachen' }).click();
	await expect(page).toHaveURL(/\/$/);
	await page.getByRole('link', { name: 'Einführung fortsetzen (Schritt 4 von 6)' }).click();
	await page.getByRole('button', { name: 'Ohne Test weiter' }).click();

	await expect(page.getByText('Schritt 5 von 6')).toBeVisible();
	await page.waitForLoadState('networkidle');
	const figur = page.locator('.figurwahl').nth(4);
	await figur.click();
	await expect(figur.getByRole('radio')).toBeChecked();
	await page.getByRole('button', { name: 'Figur übernehmen' }).click();
	await expect(page.getByText('Schritt 6 von 6')).toBeVisible();
	await expect(page.getByText('Innenverteidigung')).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Dein erstes Ziel' })).toBeVisible();
	await page.getByRole('button', { name: 'Zu «Heute»' }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole('link', { name: /Einführung fortsetzen/ })).toHaveCount(0);
	const { spieler } = JSON.parse(await stand(await spielerId(context)));
	expect(spieler.profil.unterrolle).toBe('innen');
	expect(spieler.ardor.einfuehrung.fertig).toBe(true);
});

test('Einführung lässt sich ganz überspringen und schützt gemeinsame Profile', async ({
	page,
	context
}) => {
	// a shared sample player never gets into the introduction
	await page.goto('/einfuehrung');
	await expect(page).toHaveURL(/\/wer-bist-du/);

	await context.clearCookies();
	await starte(page, NEU);
	await page.getByRole('button', { name: 'Später weitermachen' }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole('link', { name: /Einführung fortsetzen/ })).toBeVisible();
});

test('Quiz-Gutschrift erscheint einmal, nicht beim Neuladen', async ({ page }) => {
	await starte(page, /Flügel mit laufender Woche/);
	await expect(page).toHaveURL(/\/$/);
	await page.goto('/woche/quiz');
	await page.waitForLoadState('networkidle');
	for (const gruppe of await page.getByRole('radiogroup').all()) {
		await gruppe.getByRole('radio').first().check();
	}
	await page.getByRole('button', { name: 'Quiz abgeben' }).click();
	const titel = page.getByRole('heading', { name: 'Wochenquiz abgeschlossen!' });
	await expect(titel).toBeVisible();
	await expect(page.getByText('+10 Saisonpunkte')).toBeVisible();
	await page.reload();
	await expect(page.getByText('Quiz gespeichert.')).toBeVisible();
	await expect(titel).toHaveCount(0);
});

test('Trainer: genau eine Navigation, Weg zur Spieleransicht und Abmelden', async ({ page }) => {
	for (const [pfad, name] of [
		['/trainer', 'Übersicht'],
		['/trainer?bereich=organisation', 'Organisation'],
		['/trainer/videos', 'Planung'],
		['/trainer/woche', 'Planung'],
		['/trainer/team', 'Mannschaft'],
		['/trainer/aufstellung', 'Spieltag'],
		['/trainer/live', 'Spieltag']
	]) {
		await page.goto(pfad);
		await expect(page.getByRole('navigation', { name: 'Hauptnavigation' })).toHaveCount(0);
		const nav = page.getByRole('navigation', { name: 'Trainer-Bereich' });
		await expect(nav.locator('[aria-current="page"]')).toHaveText(name);
	}
	await page.getByRole('link', { name: 'Zur Spieleransicht' }).click();
	await expect(page.getByRole('navigation', { name: 'Hauptnavigation' })).toBeVisible();
	await page.goto('/trainer');
	await page.getByRole('button', { name: 'Abmelden' }).click();
	await expect(page).toHaveURL(/\/profil$/); // the sign-out is done before the next page opens
	await page.goto('/trainer');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
});

test('Neue Seiten: keine axe-Fehler und kein seitliches Scrollen bei 320 px', async ({
	page,
	context
}) => {
	await context.clearCookies({ name: 'fcwb_spieler' });
	await page.setViewportSize({ width: 320, height: 640 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	const pruefe = async (name) => {
		const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
		expect(ergebnis.violations, `${name}: ${ergebnis.violations.map((v) => v.id)}`).toEqual([]);
		const breite = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(breite, name).toBeLessThanOrEqual(320);
	};
	await page.goto('/wer-bist-du');
	await pruefe('Einstieg');
	await starte(page, NEU);
	await expect(page).toHaveURL(/\/einfuehrung/);
	await page.getByRole('button', { name: 'Los geht’s' }).click();
	await expect(page.getByText('Schritt 2 von 6')).toBeVisible();
	await pruefe('profil');
	await page.getByRole('button', { name: 'Diesen Schritt überspringen' }).click();
	await expect(page.getByText('Schritt 3 von 6')).toBeVisible();
	for (const schritt of ['willkommen', 'ziel', 'erwachen', 'figur', 'karte']) {
		await page.goto(`/einfuehrung?schritt=${schritt}`);
		await pruefe(schritt);
	}
	for (const pfad of ['/demo', '/demo?zuruecksetzen=1', '/wer-bist-du', '/profil', '/trainer']) {
		await page.goto(pfad);
		await pruefe(pfad);
	}
});

test('Beispielprofil: kurzes Willkommen erklärt den Einstieg und bleibt nach «Verstanden» weg (F-B1)', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await starte(page, /Flügel mit laufender Woche/);
	await expect(page).toHaveURL(/\/$/);
	const willkommen = page.getByRole('region', { name: 'Willkommen bei ARDOR XI' });
	await expect(willkommen).toContainText('Beginne mit der Karte hier darunter.');
	await expect(willkommen.getByRole('link', { name: 'Wo finde ich was?' })).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
	const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
	await page.waitForLoadState('networkidle');
	await willkommen.getByRole('button', { name: 'Verstanden' }).click();
	await expect(willkommen).toHaveCount(0);
	await page.reload();
	await expect(page.getByText('1 von 3')).toBeVisible();
	await expect(willkommen).toHaveCount(0);
});
