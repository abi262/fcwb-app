// Navigation, "Heute" label and error pages
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

test('Zurück-Link führt zur Wochenübersicht, ohne den Status zu ändern', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await expect(page).toHaveURL(/\/einheiten\//);

	await page.getByRole('link', { name: '← Zur Wochenübersicht' }).click();

	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole('link', { name: /Antritt und Sprint/ })).toContainText('Offen');
});

// Finding R1-1 (peer test 16.12.): the link was at the bottom of the page and hard to find
test('Trainer-Bereich ist ohne Scrollen erreichbar (R1-1)', async ({ page, startseite }) => {
	const link = page.getByRole('link', { name: 'Trainer-Bereich' });
	for (const breite of [null, 320]) {
		if (breite) await page.setViewportSize({ width: breite, height: 568 });
		for (const pfad of ['/', '/wer-bist-du']) {
			if (pfad === '/') await startseite();
			else await page.goto(pfad);
			await expect(link).toHaveCount(1);
			await expect(link).toBeInViewport({ ratio: 1 });
			expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(44);
		}
	}
	await link.click();
	await expect(page.getByRole('heading', { level: 1, name: 'Trainer-Bereich' })).toBeVisible();
});

test('«Heute» nur bei der Einheit für den heutigen Wochentag', async ({ page, startseite }) => {
	// The test server runs with FCWB_HEUTE=Mi (see playwright.config.js)
	await startseite();
	const heute = page.getByRole('link', { name: /Stabilität für Richtungswechsel/ });
	await expect(heute).toContainText('Heute');
	await expect(page.getByRole('link', { name: /Antritt und Sprint/ })).not.toContainText('Heute');

	// Once Wednesday is done, the next open unit is Friday: "Nächste · Freitag"
	await heute.click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(page.getByRole('link', { name: /Antritt und Sprint/ })).toContainText(
		'Nächste · Freitag'
	);
	// ARDOR XI: «Heute» is also the name of the first tab; only the unit cards in main count
	await expect(page.getByRole('main').getByText('Heute', { exact: true })).toHaveCount(0);
});

test('Unbekannte Adresse zeigt die deutsche Fehlerseite', async ({ page }) => {
	const antwort = await page.goto('/gibt-es-nicht');
	expect(antwort?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1, name: 'Seite nicht gefunden' })).toBeVisible();
	await page.getByRole('link', { name: 'Zur Wochenübersicht' }).last().click();
	await expect(page).toHaveURL(/\/$/);
});

test('Ungültige Einheit-ID zeigt eine verständliche Meldung', async ({ page }) => {
	const antwort = await page.goto('/einheiten/123');
	expect(antwort?.status()).toBe(404);
	await expect(page.getByText('Diese Einheit gibt es nicht (mehr).')).toBeVisible();
});

test('Status einer gelöschten Einheit ändern ergibt eine klare Meldung', async ({ page }) => {
	// Valid id format, but no such unit (e.g. deleted by the trainer while the page was open)
	const antwort = await page.request.post('/einheiten/0123456789abcdef01234567?/erledigt', {
		form: {},
		headers: { origin: 'http://localhost:4173' }
	});
	expect(antwort.status()).toBe(404);
	expect(await antwort.text()).toContain('Diese Einheit gibt es nicht (mehr).');
});

test('Keine automatisch erkennbaren Barrierefreiheits-Fehler', async ({ page, startseite }) => {
	for (const pfad of ['/', '/wer-bist-du', '/trainer', '/trainer/neu']) {
		if (pfad === '/') await startseite();
		else await page.goto(pfad);
		const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
		expect(ergebnis.violations, `${pfad}: ${ergebnis.violations.map((v) => v.id)}`).toEqual([]);
	}
});
