// Extension 4.1.2: player selection without a password and the profile on the first start
import AxeBuilder from '@axe-core/playwright';
import { test, expect, wochenstand, gemeinsameSpieler } from './fixtures.js';

async function keineAxeFehler(page) {
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
}

test('Ohne Auswahl: «Wer bist du?», dann Profil, dann die eigene Woche', async ({
	page,
	context
}) => {
	await context.clearCookies();
	await page.goto('/');
	await expect(page).toHaveURL(/\/wer-bist-du$/);
	await expect(page.getByRole('heading', { level: 1, name: /Dein Aufstieg/ })).toBeVisible();
	await gemeinsameSpieler(page);
	// Finding R1-2: both pages say what comes next
	await expect(
		page.getByText('Beim ersten Mal stellst du danach in 4 kurzen Fragen')
	).toBeVisible();
	await page.waitForLoadState('networkidle');

	// "Stürmer Test" has no profile yet: first start
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await expect(page.getByText('Schön, dass du da bist!')).toContainText('Danach siehst du');
	for (const nr of [1, 2, 3, 4]) {
		await expect(page.getByText(`Frage ${nr} von 4`)).toBeVisible();
	}
	await page.waitForLoadState('networkidle');

	// Empty form: one message per group, focus on the first group
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (4)');
	await expect(page.getByText('Bitte wähle mindestens einen Ort')).toBeVisible();
	await expect(page.getByRole('radio', { name: 'Torwart' })).toBeFocused();
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Sturm' }).check();
	await page.getByRole('checkbox', { name: 'Draussen' }).check();
	await page.getByRole('radio', { name: 'Mittel', exact: true }).check();
	await page.getByRole('radio', { name: 'Antritt/Schnelligkeit' }).check();
	await page.getByRole('button', { name: 'Profil speichern' }).click();

	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByText('Hallo Stürmer Test')).toBeVisible();
	await expect(page.getByText('Für diese Woche sind noch keine Einheiten geplant.')).toBeVisible();
	// Finding G3: an understandable empty state instead of "0 von 0 Einheiten erledigt"
	await expect(wochenstand(page)).toHaveText('Diese Woche ist noch nichts geplant.');
	await expect(wochenstand(page)).not.toContainText('0 von 0');

	// The trainer sees the new profile (ARDOR XI: all cookies were cleared above, so sign in with the code)
	await page.goto('/trainer');
	await page.getByLabel('Trainer-Code').fill(process.env.TRAINER_CODE);
	await page.getByRole('button', { name: 'Anmelden' }).click();
	await expect(page).toHaveURL(/\/trainer$/);
	await page.getByRole('link', { name: 'Mannschaft', exact: true }).click();
	await expect(page.getByRole('link', { name: /Stürmer Test/ })).toContainText('Sturm');
});

test('Spieler wechseln zeigt die Einheiten des anderen Spielers', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: 'Nicht Testspieler? Spieler wechseln' }).click();
	await gemeinsameSpieler(page);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Torwart Test' }).click();

	await expect(page.getByText('Hallo Torwart Test')).toBeVisible();
	// The goalkeeper's plan started 3 weeks ago: week 4, "Aufbau"
	await expect(page.getByText('Trainingsplan: Woche 4 von 10 · Aufbau')).toBeVisible();
	await expect(page.getByRole('link', { name: /Lockerer Ausdauerlauf/ })).toHaveCount(0);
});

// Finding G1 (docs/gesamtcheck-2026-12.md): after these redirects "?/waehlen" or "?/speichern"
// stayed in the address bar on Netlify. The forms now post without a query, so nothing can stay.
test('Nach Auswahl und Profil bleibt keine Aktion in der Adresse (G1)', async ({
	page,
	context
}) => {
	const ohneQuery = (url) => new URL(url).search === '';
	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await gemeinsameSpieler(page);
	await page.waitForLoadState('networkidle');

	const auswahl = page.waitForRequest((r) => r.method() === 'POST');
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	expect(ohneQuery((await auswahl).url())).toBe(true);
	await expect(page).toHaveURL((url) => url.pathname === '/profil' && url.search === '');
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Sturm' }).check();
	await page.getByRole('checkbox', { name: 'Draussen' }).check();
	await page.getByRole('radio', { name: 'Mittel', exact: true }).check();
	await page.getByRole('radio', { name: 'Antritt/Schnelligkeit' }).check();
	const speichern = page.waitForRequest((r) => r.method() === 'POST');
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	expect(ohneQuery((await speichern).url())).toBe(true);
	await expect(page).toHaveURL((url) => url.pathname === '/' && url.search === '');
	await expect(page.getByText('Hallo Stürmer Test')).toBeVisible();
});

test('Auswahl und Profil ohne Barrierefreiheits-Fehler', async ({ page, context }) => {
	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await gemeinsameSpieler(page);
	await keineAxeFehler(page);
	await page.goto('/profil'); // no player selected: back to the selection
	await expect(page).toHaveURL(/\/wer-bist-du$/);
	await gemeinsameSpieler(page);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await keineAxeFehler(page);
});

// Found while checking the screenshots for round 2: "Verletzungsprävention" made the profile page
// wider than the phone
test('Einrichten ohne seitliches Scrollen, auch auf kleinen Handys', async ({ page, context }) => {
	for (const breite of [320, 390]) {
		await context.clearCookies();
		await page.setViewportSize({ width: breite, height: 664 });
		await page.goto('/wer-bist-du');
		await gemeinsameSpieler(page);
		const seitenbreite = () => page.evaluate(() => document.documentElement.scrollWidth);
		expect(await seitenbreite()).toBe(breite);
		await page.waitForLoadState('networkidle');
		await page.getByRole('button', { name: 'Stürmer Test' }).click();
		await expect(page).toHaveURL(/\/profil$/);
		expect(await seitenbreite()).toBe(breite);
	}
});

// Paket 19: with an existing profile the long questionnaire is folded behind «Trainingsprofil bearbeiten»
test('Bestehendes Profil: Fragebogen eingeklappt, per Tastatur, Direktlink und bei Fehlern offen', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('/profil');
	await page.waitForLoadState('networkidle');
	const zusammenfassung = page.getByText('Trainingsprofil bearbeiten', { exact: true });
	await expect(zusammenfassung).toBeVisible();
	await expect(page.getByRole('button', { name: 'Profil speichern' })).toBeHidden();

	// keyboard: focus the summary and open it with Enter
	await page.locator('#trainingsprofil > summary').focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('button', { name: 'Profil speichern' })).toBeVisible();

	// a server error keeps the questionnaire open and focuses the first wrong group
	for (const ort of ['Gym (Abo)', 'Zuhause', 'Draussen']) {
		const box = page.getByRole('checkbox', { name: ort });
		if (await box.isChecked()) await box.uncheck();
	}
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page.getByText('Bitte wähle mindestens einen Ort')).toBeVisible();
	await expect(page.locator('#trainingsprofil')).toHaveAttribute('open', '');
	await keineAxeFehler(page);

	// direct link opens it as well
	await page.goto('/profil?bearbeiten=1#trainingsprofil');
	await expect(page.getByRole('button', { name: 'Profil speichern' })).toBeVisible();
});
