// ARDOR XI (A2): the trainer area is checked on the server (trainer code, signed cookie)
import { test, expect, TRAINER_COOKIE } from './fixtures.js';

test('ohne Trainer-Code führt der Trainer-Bereich zur Anmeldung', async ({ page, ohneTrainer }) => {
	await ohneTrainer();
	await page.goto('/trainer/woche');
	await expect(page).toHaveURL(/\/trainer\/anmelden\?ziel=%2Ftrainer%2Fwoche/);
	await expect(page.getByRole('heading', { name: 'Trainer-Anmeldung' })).toBeVisible();

	await page.getByLabel('Trainer-Code').fill('falscher-code');
	await page.getByRole('button', { name: 'Anmelden' }).click();
	await expect(page.getByRole('alert')).toContainText('Der Trainer-Code stimmt nicht');

	await page.getByLabel('Trainer-Code').fill(process.env.TRAINER_CODE);
	await page.getByRole('button', { name: 'Anmelden' }).click();
	await expect(page).toHaveURL(/\/trainer\/woche$/);
});

test('aus dem Profil: Spieler ohne Code sehen die Anmeldung, nicht den Bereich', async ({
	page,
	ohneTrainer
}) => {
	await ohneTrainer();
	await page.goto('/profil');
	await page.getByRole('link', { name: /Trainer-Bereich/ }).click();
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
	await expect(page.getByText('Testdaten zurücksetzen')).toHaveCount(0);
});

test('Trainer-Aktionen ohne Anmeldung werden abgelehnt (403)', async ({
	page,
	baseURL,
	ohneTrainer
}) => {
	await ohneTrainer();
	const antwort = await page.request.post('/trainer/videos', {
		headers: { origin: baseURL },
		form: { uebungId: 'fifa11-laufteil', freigabe: 'an' },
		maxRedirects: 0
	});
	expect(antwort.status()).toBe(403);
});

test('ein gefälschtes Trainer-Cookie öffnet nichts', async ({
	page,
	context,
	baseURL,
	ohneTrainer
}) => {
	await ohneTrainer();
	await context.addCookies([
		{ name: TRAINER_COOKIE, value: `${Date.now() + 60_000}.${'a'.repeat(64)}`, url: baseURL }
	]);
	await page.goto('/trainer');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
});

test('eine kodierte Adresse umgeht den Trainer-Schutz nicht (security review)', async ({
	page,
	baseURL,
	ohneTrainer
}) => {
	await ohneTrainer();
	// "%74rainer" is "/trainer": without the fix the page was served without a code
	await page.goto('/%74rainer');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
	// the data request must not leak trainer data: SvelteKit answers 200 with a redirect-to-login instruction
	const daten = await page.request.get('/%74rainer/team/__data.json', { maxRedirects: 0 });
	const text = await daten.text();
	expect(text).toContain('/trainer/anmelden');
	expect(text).not.toContain('aufgebot');
	const aktion = await page.request.post('/%74rainer?/teamziel', {
		headers: { origin: baseURL },
		form: { text: 'x' },
		maxRedirects: 0
	});
	expect(aktion.status()).toBe(403);
});

test('jede Antwort trägt die Schutz-Header (security review)', async ({ page }) => {
	const antwort = await page.request.get('/wer-bist-du');
	const h = antwort.headers();
	expect(h['x-content-type-options']).toBe('nosniff');
	expect(h['x-frame-options']).toBe('DENY');
	expect(h['content-security-policy']).toContain("default-src 'self'");
	expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
	expect(h['referrer-policy']).toBeTruthy();
});

// The brute-force brake itself is covered by unit tests (src/lib/server/drossel.test.js) and the local
// security script; an E2E test would trip the shared in-memory brake for the one test address (127.0.0.1)
// and could then block later form logins in the same run.

test('Abmelden beendet die Trainer-Sitzung', async ({ page }) => {
	await page.goto('/trainer/anmelden');
	await expect(page.getByRole('heading', { name: 'Du bist als Trainer angemeldet' })).toBeVisible();
	await page.getByRole('button', { name: 'Abmelden' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await page.goto('/trainer');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
});
