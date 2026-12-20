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

test('Abmelden beendet die Trainer-Sitzung', async ({ page }) => {
	await page.goto('/trainer/anmelden');
	await expect(page.getByRole('heading', { name: 'Du bist als Trainer angemeldet' })).toBeVisible();
	await page.getByRole('button', { name: 'Abmelden' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await page.goto('/trainer');
	await expect(page).toHaveURL(/\/trainer\/anmelden/);
});
