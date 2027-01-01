// Player card (Spieler-Scan part 2, README 4.1.11): time, player type, free figure, voluntary seal.
// Saved on the server, still there after a reload; the profile and its position stay the same.
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

async function oeffneKarte(page, startseite) {
	await startseite();
	await page.getByRole('link', { name: 'Spielerkarte ergänzen (freiwillig, 2 Min.)' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Meine Spielerkarte' })).toBeVisible();
	await page.waitForLoadState('networkidle'); // wait for hydration before choosing
}

test('fill in the card with a seal, it stays after a reload', async ({ page, startseite }) => {
	await oeffneKarte(page, startseite);

	// errors: everything missing except the suggested figure
	await page.getByRole('button', { name: 'Ohne Siegel speichern' }).click();
	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (5)');
	await expect(page.getByRole('radio', { name: '20 Min.' })).toBeFocused();
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: '30 Min.' }).check();
	await page.getByRole('radio', { name: 'Ein gemeinsames Ziel' }).check();
	await page.getByRole('radio', { name: 'Ein Trainingspartner' }).check();
	await page.getByRole('radio', { name: 'Tempo' }).check();
	await page.getByRole('radio', { name: 'Meinen Wochenplan' }).check();
	// figure independent of the position: a goalkeeper figure for a field player
	await page.getByRole('radio', { name: /Nico/ }).check();
	await page.getByRole('button', { name: 'Besiegeln und speichern' }).click();

	await expect(page.getByRole('status')).toContainText('Spielerkarte gespeichert.');
	await expect(page.getByRole('heading', { name: 'Testspieler · Verbinder' })).toBeVisible();
	await expect(page.getByText('Bis 30 Min. pro Einheit · Besiegelt')).toBeVisible();

	await page.goto('/profil/karte');
	await expect(page.getByRole('heading', { name: 'Testspieler · Verbinder' })).toBeVisible();
	await expect(page.getByRole('radio', { name: /Nico/ })).toBeChecked();
	await expect(page.getByRole('radio', { name: '30 Min.' })).toBeChecked();

	// the profile position is unchanged, the hint on the overview is gone
	// Paket 19: the questionnaire is folded; the direct link opens it
	await page.goto('/profil?bearbeiten=1');
	await expect(page.getByRole('radio', { name: 'Flügel' })).toBeChecked();
	await page.goto('/');
	await expect(page.getByRole('link', { name: /Spielerkarte ergänzen/ })).toHaveCount(0);
});

test('own type and no seal: nothing is required beyond the answers', async ({
	page,
	startseite
}) => {
	await oeffneKarte(page, startseite);
	await page.getByRole('radio', { name: '20 Min.' }).check();
	for (const antwort of ['Persönlicher Rekord', 'Eine kurze Einheit', 'Tempo', 'Meinen Bestwert']) {
		await page.getByRole('radio', { name: antwort }).check();
	}
	await page.getByLabel(/Typ selbst wählen/).selectOption('anker');
	await page.getByRole('button', { name: 'Ohne Siegel speichern' }).click();

	await expect(page.getByRole('heading', { name: 'Testspieler · Anker' })).toBeVisible();
	await expect(page.getByText('Bis 20 Min. pro Einheit · Ohne Siegel')).toBeVisible();
	await expect(page.getByText('Dein nächster Termin steht.')).toBeVisible();
});

test('card page at 360 px: no horizontal scrolling and no accessibility errors', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await oeffneKarte(page, startseite);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
});
