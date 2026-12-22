// ARDOR XI (A3, A4): player card, extra mission, training generator, free training, season journey
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

async function axe(page) {
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
}

test('Heute: Spielerkarte mit OVR als Vorschlag, Wochenstreifen und Mission ohne Punkte', async ({
	page,
	startseite
}) => {
	await startseite();
	await expect(page.getByText('Vorschlag', { exact: true }).first()).toBeVisible();
	await expect(page.getByText(/Ziel ·/)).toBeVisible();
	const mission = page.getByText('Zusatzmission · freiwillig');
	await expect(mission).toBeVisible();
	await expect(page.getByText(/keine XP, keine Saisonpunkte/)).toBeVisible();

	const knopf = page.getByRole('button', { name: 'Abhaken' });
	await knopf.click();
	await expect(page.getByRole('button', { name: /Abgehakt/ })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await axe(page);
});

test('Training: Generator schlägt vor dem Spiel nur Erholung vor', async ({ page, startseite }) => {
	await startseite();
	await page
		.getByRole('navigation', { name: 'Hauptnavigation' })
		.getByRole('link', { name: 'Training' })
		.click();
	await expect(page.getByRole('heading', { name: 'Training zusammenstellen' })).toBeVisible();

	// week 5: friendly on Sunday → Saturday and Sunday only recovery
	await page.getByLabel('Tag').selectOption('Sa');
	await page.getByRole('button', { name: 'Vorschlag zeigen' }).click();
	await expect(page.getByRole('status').getByText(/Nur Erholung/)).toBeVisible();

	await page.getByLabel('Tag').selectOption('Mi');
	await page.getByRole('button', { name: 'Vorschlag zeigen' }).click();
	await expect(page.getByRole('status').getByText(/^Vorschlag ·/)).toBeVisible();
	await page.getByRole('button', { name: 'Als freiwillige Einheit eintragen' }).click();
	// wait for the new unit, so axe never runs during the page change
	await expect(page).toHaveURL(/\/einheiten\/[0-9a-f]{24}$/);
	await expect(page).not.toHaveURL(/fehler/);
	await axe(page);
});

test('Training: frei trainiert mit echten Minuten, Eingabe geprüft', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.goto('/training');
	await page.getByLabel('Minuten').fill('25');
	await page.getByRole('button', { name: 'Heute eintragen' }).click();
	await expect(page).toHaveURL(/meldung=erledigt/);
	await expect(page.getByText('+25 XP für dein Training')).toBeVisible();
	// skippable completion
	await page.getByRole('button', { name: 'Überspringen' }).click();
	await expect(page.getByRole('button', { name: 'Überspringen' })).toHaveCount(0);
});

test('manipulierte Minuten beim freien Training werden abgewiesen', async ({
	page,
	baseURL,
	startseite
}) => {
	await startseite();
	const antwort = await page.request.post('/training?/frei', {
		headers: { origin: baseURL },
		form: { art: 'antritt', minuten: '999' },
		maxRedirects: 0
	});
	expect(antwort.status()).toBe(400);
});

test('Saisonreise: 12 Etappen, Woche 5 wartet auf die Freigabe', async ({ page, startseite }) => {
	await startseite();
	await page.goto('/training/saisonreise');
	await expect(page.getByText(/^Etappe \d+ ·/)).toHaveCount(12);
	await expect(page.getByText(/Etappe 5 ·/)).toBeVisible();
	await expect(page.getByRole('progressbar', { name: 'Saisonfortschritt' })).toBeVisible();
	await axe(page);
});
