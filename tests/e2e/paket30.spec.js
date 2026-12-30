// Paket 30: the three open findings of Runde 2 (docs/usability/issue-map.md, R2-3, R2-6, R2-10).
// These tests check behaviour only: whether people understand the texts better, a test with people shows.
import AxeBuilder from '@axe-core/playwright';
import { test, expect, gemeinsameSpieler } from './fixtures.js';

async function keineAxeFehler(page) {
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
}

test('R2-6: saved training profile is confirmed once, the address stays clean', async ({
	page,
	context
}) => {
	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await gemeinsameSpieler(page);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await expect(page).toHaveURL(/\/profil$/);
	await page.waitForLoadState('networkidle');
	const meldung = page.getByText('Trainingsprofil gespeichert.');

	// an invalid form saves nothing and confirms nothing
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (4)');
	await expect(meldung).toHaveCount(0);
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Sturm' }).check();
	await page.getByRole('checkbox', { name: 'Draussen' }).check();
	await page.getByRole('radio', { name: 'Mittel', exact: true }).check();
	await page.getByRole('radio', { name: 'Antritt/Schnelligkeit' }).check();
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page).toHaveURL((url) => url.pathname === '/' && url.search === '');
	await expect(page.getByRole('status').filter({ has: meldung })).toBeInViewport();
	await keineAxeFehler(page);

	await page.reload();
	await expect(page.getByText('Hallo Stürmer Test')).toBeVisible();
	await expect(meldung).toHaveCount(0);
});

test('R2-3: both football choices have an example and fit on a small phone', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await startseite();
	await page.getByRole('link', { name: 'Andere Aktivität erfassen' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Andere Aktivität' })).toBeVisible();
	await expect(
		page.getByRole('radio', { name: 'Fussball / Match z. B. Spiel mit Kollegen' })
	).toBeVisible();
	await expect(
		page.getByRole('radio', { name: 'Privates Turnier z. B. Grümpelturnier' })
	).toBeVisible();
	const breite = () =>
		page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	expect(await breite()).toBeLessThanOrEqual(0);
	await keineAxeFehler(page);
});
