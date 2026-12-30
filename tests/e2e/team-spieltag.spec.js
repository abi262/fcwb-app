// ARDOR XI (A5): call-up, replies, privacy of reasons, time change, line-up and match report
import AxeBuilder from '@axe-core/playwright';
import { test, expect, SPIELER_IDS } from './fixtures.js';

const SPIEL = '711975'; // friendly of week 5, Sunday 21.02.2027 vs FC Amriswil 3b

/** Paket 23: the trainer page has sections; open one like a trainer does (click on its line) */
async function abschnitt(page, name) {
	const klappe = page
		.locator('details.klappe')
		.filter({ has: page.getByRole('heading', { name, level: 2, includeHidden: true }) });
	if ((await klappe.getAttribute('open')) === null) await klappe.locator('> summary').click();
	await expect(klappe).toHaveAttribute('open', '');
}

async function aufbieten(page, ids) {
	await page.goto(`/trainer/team?spiel=${SPIEL}`);
	await page.waitForLoadState('networkidle');
	await abschnitt(page, 'Aufgebot');
	const aufgebot = page.getByRole('group', { name: 'Spieler aufbieten' });
	for (const box of await aufgebot.getByRole('checkbox').all()) await box.uncheck();
	for (const id of ids) await aufgebot.locator(`input[value="${id}"]`).check();
	await page.getByRole('button', { name: 'Aufgebot speichern' }).click();
	await expect(page.getByText('Aufgebot gespeichert.')).toBeVisible();
}

test('ohne Aufgebot kann niemand für das Spiel antworten', async ({ page, startseite }) => {
	await startseite();
	await page.goto('/team?bereich=spieltag');
	await expect(page.getByText(/hat noch nicht aufgeboten/)).toBeVisible();
	await expect(page.getByRole('button', { name: 'Rückmeldung senden' })).toHaveCount(0);
});

test('Grund einer Absage sieht nur der Trainer', async ({
	page,
	context,
	baseURL,
	startseite,
	ohneTrainer
}) => {
	await startseite();
	await aufbieten(page, [SPIELER_IDS.fluegel]);

	await page.goto('/team?bereich=spieltag');
	await expect(page.getByText('Du bist aufgeboten.')).toBeVisible();
	await page.getByRole('radio', { name: 'Abwesend' }).check();
	await page.getByLabel(/Grund \(sehen nur die Trainer\)/).selectOption('arbeit');
	await page.getByRole('button', { name: 'Rückmeldung senden' }).click();
	await expect(page.getByText('Danke, deine Rückmeldung ist gespeichert.')).toBeVisible();

	// trainer: names and reasons
	await expect(page.getByRole('heading', { name: 'Rückmeldungen mit Grund' })).toBeVisible();
	await page.goto(`/trainer/team?spiel=${SPIEL}`);
	await expect(page.getByText(/Testspieler.*Abwesend.*Arbeit/)).toBeVisible();

	// player without trainer session: no list of names, the reason only in the own reply
	await ohneTrainer();
	await page.goto('/team?bereich=spieltag');
	await expect(page.getByRole('heading', { name: 'Rückmeldungen mit Grund' })).toHaveCount(0);
	await expect(page.getByText('Erinnern:')).toHaveCount(0);
	// another player (not called up) sees no reason of the teammate either
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/team?bereich=spieltag');
	await expect(page.getByRole('heading', { name: 'Aufgebot' })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Rückmeldung senden' })).toHaveCount(0);
	await expect(page.getByText(/Arbeit/)).toHaveCount(0);
});

test('ein nicht aufgebotener Spieler wird serverseitig abgewiesen', async ({
	page,
	baseURL,
	startseite
}) => {
	await startseite();
	await aufbieten(page, [SPIELER_IDS.torwart]);
	const antwort = await page.request.post('/team?/antworten', {
		headers: { origin: baseURL },
		form: { terminId: SPIEL, antwort: 'dabei' },
		maxRedirects: 0
	});
	expect(antwort.status()).toBe(403);
});

test('Zeitänderung verlangt eine neue Bestätigung', async ({ page, startseite }) => {
	await startseite();
	await aufbieten(page, [SPIELER_IDS.fluegel]);
	await page.goto('/team?bereich=spieltag');
	await page.getByRole('radio', { name: 'Dabei' }).check();
	await page.getByRole('button', { name: 'Rückmeldung senden' }).click();
	await expect(page.getByText('Danke, deine Rückmeldung ist gespeichert.')).toBeVisible();

	await page.goto(`/trainer/team?spiel=${SPIEL}`);
	await page.waitForLoadState('networkidle');
	await abschnitt(page, 'Kurzfristige Änderung');
	await page.getByLabel('Neue Anpfiffzeit').fill('15:00');
	await page.getByLabel('Grund', { exact: true }).fill('Platz früher frei');
	await page.getByRole('button', { name: 'Zeit ändern' }).click();
	await expect(page.getByText(/Neue Zeit gespeichert/)).toBeVisible();

	await page.goto('/team?bereich=spieltag');
	await expect(page.getByText('Änderung: 16:30 → 15:00 Uhr · Platz früher frei')).toBeVisible();
	await expect(page.getByText('Bitte bestätige deine Antwort erneut.')).toBeVisible();
});

test('Spieler sehen die Aufstellung erst nach dem Veröffentlichen', async ({
	page,
	startseite
}) => {
	await startseite();
	await aufbieten(page, [SPIELER_IDS.fluegel, SPIELER_IDS.torwart]);
	// WebKit: typing during hydration of the reloaded page can be reset (same pattern as ersatz.spec.js)
	await page.waitForLoadState('networkidle');
	await abschnitt(page, /^Aufstellung/);
	await page.getByLabel('LF', { exact: true }).selectOption(SPIELER_IDS.fluegel);
	await page.getByLabel('Taktischer Hinweis').fill('Hoch pressen');
	await page.getByRole('button', { name: 'Entwurf speichern' }).click();
	await expect(page.getByText(/Entwurf gespeichert/)).toBeVisible();

	await page.goto('/team?bereich=spieltag');
	await expect(page.getByText(/Aufstellung noch nicht veröffentlicht/)).toBeVisible();
	await expect(page.getByText('Hoch pressen')).toHaveCount(0);

	await page.goto(`/trainer/team?spiel=${SPIEL}`);
	await page.waitForLoadState('networkidle');
	await abschnitt(page, /^Aufstellung/);
	await page.getByRole('button', { name: 'Speichern und veröffentlichen' }).click();
	await expect(page.getByText(/Aufstellung veröffentlicht/)).toBeVisible();
	await page.goto('/team?bereich=spieltag');
	await expect(page.getByText('Taktik: Hoch pressen')).toBeVisible();
	await expect(page.getByText(/Ersatzbank:/)).toBeVisible();

	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
});

test('Statistik zählt nur bestätigte Spielberichte', async ({ page, startseite }) => {
	await startseite();
	await page.goto(`/trainer/team?spiel=${SPIEL}`);
	await page.waitForLoadState('networkidle');
	await abschnitt(page, 'Spielbericht');
	await page.getByLabel('Tore FCWB').fill('2');
	await page.getByLabel('Gegentore').fill('1');
	await page.getByLabel('Tor 1', { exact: true }).selectOption(SPIELER_IDS.fluegel);
	await page.getByRole('button', { name: 'Spielbericht speichern' }).click();
	await expect(page.getByText(/als Entwurf gespeichert/)).toBeVisible();
	await page.goto('/team?bereich=statistik');
	await expect(
		page.getByText('Noch keine bestätigten Spielberichte.', { exact: false })
	).toBeVisible();

	await page.goto(`/trainer/team?spiel=${SPIEL}`);
	await page.waitForLoadState('networkidle');
	await abschnitt(page, 'Spielbericht');
	await page.getByLabel('Bericht ist geprüft und bestätigt').check();
	await page.getByRole('button', { name: 'Spielbericht speichern' }).click();
	await expect(page.getByText(/Spielbericht bestätigt/)).toBeVisible();
	await page.goto('/team?bereich=statistik');
	await expect(page.getByText(/Basis: 1\s+bestätigtes Spiel/)).toBeVisible();
	// Paket 29: the team numbers are tiles now
	await expect(page.locator('.zahlen').first()).toHaveText(/Spiele\s*1\s*Tore\s*2\s*Gegentore\s*1/);
	// Codex review P2: a player's own statistics appear in the team only after releasing them (opt-in)
	await expect(page.getByRole('row', { name: /Testspieler 1/ })).toHaveCount(0);
	await page.goto('/profil/sichtbarkeit');
	await page.waitForLoadState('networkidle');
	await page.getByRole('checkbox', { name: 'Spielstatistik' }).check();
	await page.getByRole('button', { name: 'Sichtbarkeit speichern' }).click();
	await page.waitForURL(/\/profil\/sichtbarkeit/);
	// the URL already matched before saving: wait for the confirmation, too
	await expect(page.getByText('Sichtbarkeit gespeichert.')).toBeVisible();
	await page.goto('/team?bereich=statistik');
	await expect(page.getByRole('row', { name: /Testspieler 1/ })).toBeVisible();
	// Paket 26 (question 77): the invented sample rankings are gone, only confirmed values remain
	await expect(page.getByText('Beispieldaten mit erfundenen Spielern.')).toHaveCount(0);
	await expect(page.getByText(/Beispiel [A-E]/)).toHaveCount(0);
});

test('Trainerseite ohne Trainer-Code ist gesperrt', async ({ page, baseURL, ohneTrainer }) => {
	await ohneTrainer();
	await page.goto('/trainer/team');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
	const antwort = await page.request.post('/trainer/team?/aufgebot', {
		headers: { origin: baseURL },
		form: { spiel: SPIEL, spieler: SPIELER_IDS.fluegel },
		maxRedirects: 0
	});
	expect(antwort.status()).toBe(403);
});

test('Spieler und Trainer sehen dasselbe Spiel und dasselbe Teamtraining', async ({ page }) => {
	await page.goto('/team');
	await expect(page.getByRole('region', { name: 'Spiel dieser Woche' })).toContainText(
		'FC Amriswil 3b'
	);
	await expect(
		page.getByRole('heading', { name: 'Teamtraining Donnerstag, 18.02.2027' })
	).toBeVisible();

	await page.goto('/trainer');
	await expect(page.getByText('Do, 18.02.2027')).toBeVisible();
	await expect(
		page.getByRole('heading', { name: /21\.02\.2027\s· 16:30\s· FC Amriswil 3b/ })
	).toBeVisible();
	for (const seite of ['/trainer/team', '/trainer/aufstellung', '/trainer/live']) {
		await page.goto(seite);
		await expect(page.locator('main')).toContainText('Amriswil 3b');
		await expect(page.locator('select[name="spiel"]')).toHaveValue(SPIEL);
	}
});
