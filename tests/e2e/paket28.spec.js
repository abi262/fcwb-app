// Paket 28: simpler interface and better orientation (follow-up test of 29.12.2026, decision of the project
// owner). Each test names the page and what has to be visible or folded away.
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

const ohneFehler = async (page) => {
	const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
		page.viewportSize().width
	);
};
const vor = async (a, b) =>
	expect((await a.boundingBox()).y).toBeLessThan((await b.boundingBox()).y);

test('Start: Zweck und beide Wege sind ohne Scrollen verständlich', async ({ page, context }) => {
	await context.clearCookies();
	for (const [width, height] of [
		[360, 640],
		[390, 664]
	]) {
		await page.setViewportSize({ width, height });
		await page.goto('/wer-bist-du');
		// Paket 29: new wording of purpose and ways (decision of the project owner)
		await expect(page.getByText(/^Bereite dich individuell vor/)).toBeInViewport();
		await expect(page.getByRole('button', { name: /Meine Reise starten/ })).toContainText(
			'Erstelle dein Spielerprofil'
		);
		await expect(page.locator('summary', { hasText: 'App direkt ausprobieren' })).toContainText(
			'mit einem vorbereiteten Spielerprofil'
		);
		await expect(page.locator('summary', { hasText: 'App direkt ausprobieren' })).toBeInViewport({
			ratio: 1
		});
	}
	await ohneFehler(page);
});

// #54 wanted two equal actions, because a test person overlooked «Andere Aktivität». Paket 29 (decision of
// the project owner): one dominant action. The second one stays a full-width button directly below it.
test('Heute: Material sofort sichtbar, «Andere Aktivität erfassen» direkt unter der Hauptaktion (#54)', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await startseite();
	const karte = page
		.getByRole('region', { name: 'Stabilität für Richtungswechsel' })
		.filter({ has: page.getByRole('link', { name: 'Andere Aktivität erfassen' }) });
	await expect(karte.locator('.btn-primaer')).toHaveCount(1);
	const start = karte.getByRole('link', { name: /^Training starten/ });
	const andere = karte.getByRole('link', { name: 'Andere Aktivität erfassen' });
	const material = await karte.getByText('Matte').elementHandle();
	// the page slides in for 0.28 s: measure everything in the same moment, not one after the other
	const lage = await karte.evaluate(
		(k, [h, z, m]) => {
			const [haupt, zweite, mat] = [h, z, m].map((e) => e.getBoundingClientRect());
			return {
				breite: zweite.width - haupt.width,
				abstand: zweite.top - haupt.bottom,
				hoehe: zweite.height,
				material: mat.top - haupt.top
			};
		},
		[await start.elementHandle(), await andere.elementHandle(), material]
	);
	expect(lage.breite).toBeCloseTo(0, 1);
	expect(lage.abstand).toBeGreaterThan(0);
	expect(lage.abstand).toBeLessThan(20);
	expect(lage.hoehe).toBeGreaterThanOrEqual(44);
	expect(lage.material).toBeLessThan(0);
});

test('Training: die eigene Woche zuerst, Zusätzliches erst auf Wunsch', async ({ page }) => {
	await page.goto('/training');
	await page.waitForLoadState('networkidle');
	await vor(
		page.getByRole('heading', { name: 'Diese Woche' }),
		page.getByRole('link', { name: /Saisonreise/ }).first()
	);
	await expect(page.getByRole('button', { name: 'Vorschlag zeigen' })).toHaveCount(0);
	const wahl = page.getByRole('main').getByRole('link', { name: /Training erstellen/ });
	await wahl.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('button', { name: 'Vorschlag zeigen' })).toBeVisible();
	await ohneFehler(page);
});

test('Team: Termine zuerst, die Rangliste nennt den eigenen Status', async ({ page }) => {
	await page.goto('/team');
	const rangliste = page.getByRole('main').getByRole('link', { name: /Rangliste der Woche/ });
	await expect(rangliste).toContainText('Du machst nicht mit');
	await vor(page.locator('#spiele-titel'), rangliste);
	await vor(rangliste, page.getByRole('heading', { name: '4-3-3', exact: true }));
	await rangliste.click();
	await page.waitForLoadState('networkidle');
	await expect(page.getByText('Das zeigt die Liste nie')).toBeVisible();
	await page.getByRole('button', { name: 'In der Rangliste mitmachen' }).click();
	await expect(page.getByRole('status')).toContainText('Du machst jetzt in der Rangliste mit.');
	await expect(page.getByText('Das sehen andere', { exact: true })).toBeVisible();
	await page.goto('/team');
	await expect(rangliste).toContainText('Du machst mit.');
});

test('XP, Saisonpunkte, Rang und OVR sind in der Hilfe und im Profil erklärt', async ({ page }) => {
	await page.goto('/hilfe');
	await expect(page.getByRole('region', { name: 'Was bedeuten die Zahlen?' })).toContainText(
		'XP zählen dafür nicht.'
	);
	await ohneFehler(page);
	await page.goto('/profil');
	await page.waitForLoadState('networkidle');
	await expect(page.getByText('nicht mit XP', { exact: false })).toBeVisible();
	await page.getByText('Was bedeuten Level, Rang und OVR?').click();
	await expect(page.getByText('Er misst nicht, wie gut du Fussball spielst.')).toBeVisible();
	await ohneFehler(page);
});

test('Trainer: eine Hauptaktion in der Planung, Verlauf und freiwillige Felder auf Wunsch', async ({
	page
}) => {
	await page.goto('/trainer?bereich=planung');
	await expect(page.locator('main .btn-primaer')).toHaveCount(1);
	await expect(page.getByRole('link', { name: /Teamwochen planen und freigeben/ })).toBeVisible();

	await page.goto('/trainer?bereich=mannschaft');
	await page.waitForLoadState('networkidle');
	const tabelle = page.getByRole('table', { name: 'Verlauf Verteidiger Test, letzte 4 Wochen' });
	await expect(tabelle).toBeHidden();
	await page.locator('summary', { hasText: 'Verlauf von Verteidiger Test' }).click();
	await expect(tabelle).toBeVisible();
	await ohneFehler(page);

	await page.goto('/trainer/neu');
	await page.waitForLoadState('networkidle');
	await expect(page.getByLabel(/^Material/)).toBeHidden();
	await page.getByText('Material und Hinweis ergänzen').click();
	await page.getByLabel(/^Material/).fill('Ball');
	await page.getByRole('button', { name: 'Einheit speichern' }).click();
	// after an error the entered value stays visible
	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder');
	await expect(page.getByLabel(/^Material/)).toBeVisible();
	await expect(page.getByLabel(/^Material/)).toHaveValue('Ball');
	await ohneFehler(page);
});
