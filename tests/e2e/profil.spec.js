// Extension 4.1.2: player selection without a password and the profile on the first start
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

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
	await expect(page.getByRole('heading', { level: 1, name: 'Wer bist du?' })).toBeVisible();
	await page.waitForLoadState('networkidle');

	// "Stürmer Test" has no profile yet: first start
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await expect(page.getByText('Schön, dass du da bist!')).toBeVisible();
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

	// The trainer sees the new profile
	await page.goto('/trainer');
	await expect(page.getByRole('link', { name: /Stürmer Test/ })).toContainText('Sturm');
});

test('Spieler wechseln zeigt die Einheiten des anderen Spielers', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: 'Nicht Testspieler? Spieler wechseln' }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Torwart Test' }).click();

	await expect(page.getByText('Hallo Torwart Test')).toBeVisible();
	// The goalkeeper's plan started 3 weeks ago: week 4, "Aufbau"
	await expect(page.getByText('Trainingsplan: Woche 4 von 10 · Aufbau')).toBeVisible();
	await expect(page.getByRole('link', { name: /Lockerer Ausdauerlauf/ })).toHaveCount(0);
});

test('Auswahl und Profil ohne Barrierefreiheits-Fehler', async ({ page, context }) => {
	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await keineAxeFehler(page);
	await page.goto('/profil'); // no player selected: back to the selection
	await expect(page).toHaveURL(/\/wer-bist-du$/);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await keineAxeFehler(page);
});
