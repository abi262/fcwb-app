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
	// Paket 29: OVR is called a simulation (not a rating of the player), the goal «Dein persönlicher Fokus»
	await expect(page.getByText('Simulation', { exact: true }).first()).toBeVisible();
	await expect(page.getByText(/Dein persönlicher Fokus ·/)).toBeVisible();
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

test('Deine Woche: jeder Tag zeigt seine Einträge und ändert nichts (Paket 23)', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 320, height: 700 });
	await startseite();
	const woche = page.getByRole('region', { name: 'Deine Woche' });
	const tag = (name) => woche.getByRole('button', { name });
	await expect(woche.getByRole('button', { name: /tag|woch/ })).toHaveCount(7);
	const vorher = await woche.locator('.tage').innerText();

	// today = Wednesday in the tests: own unit; Thursday: team training; Saturday: free
	await expect(tag(/^Mittwoch, heute/)).toHaveAttribute('aria-current', 'date');
	await tag(/^Donnerstag/).click();
	await expect(tag(/^Donnerstag/)).toHaveAttribute('aria-pressed', 'true');
	await expect(tag(/^Mittwoch, heute/)).toHaveAttribute('aria-pressed', 'false');
	await expect(tag(/^Mittwoch, heute/)).toHaveAttribute('aria-current', 'date');
	await expect(woche.getByRole('heading', { name: /^Morgen · Donnerstag, \d/ })).toBeVisible();
	await expect(woche.getByText('19:30 Uhr · 90 Min.')).toBeVisible();

	await tag(/^Mittwoch, heute/).click();
	await expect(woche.getByRole('heading', { name: /^Heute · Mittwoch/ })).toBeVisible();
	await expect(woche.getByText(/^Pflicht · 15 Min\. · Zuhause/)).toBeVisible();
	await expect(woche.getByRole('link', { name: /^Einheit ansehen/ })).toBeVisible();

	// keyboard, then back to today
	await tag(/^Samstag/).focus();
	await page.keyboard.press('Enter');
	await expect(woche.getByText('Am Tag danach ist Spiel', { exact: false })).toBeVisible();
	await axe(page);
	expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
	await woche.getByRole('button', { name: 'Zurück zu heute' }).click();
	await expect(woche.getByRole('button', { pressed: true })).toHaveCount(0);

	await page.reload();
	expect(await woche.locator('.tage').innerText()).toBe(vorher);
	// without JavaScript the same day comes from the server
	await page.goto('/?tag=So');
	await expect(woche.getByRole('heading', { name: /^Sonntag/ })).toBeVisible();
	await expect(woche.getByRole('link', { name: /^Zum Spieltag/ })).toBeVisible();
});

test('Training: Generator schlägt vor dem Spiel nur Erholung vor', async ({ page, startseite }) => {
	await startseite();
	await page
		.getByRole('navigation', { name: 'Hauptnavigation' })
		.getByRole('link', { name: 'Training' })
		.click();
	// Paket 29: the generator opens with the choice «Training erstellen» and stays open with a result
	await page
		.getByRole('main')
		.getByRole('link', { name: /Training erstellen/ })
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
	await page.getByRole('link', { name: /Aktivität erfassen/ }).click();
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
	// Paket 23: twelve stages on the map; the current one is chosen, a preview explains its condition
	const karte = page.getByRole('region', { name: 'Aufstieg zur Arena' });
	await expect(karte.getByRole('link', { name: /^Etappe \d+:/ })).toHaveCount(12);
	await expect(page.getByRole('heading', { name: /^5\. / })).toBeVisible();
	await expect(page.getByText(/noch nicht freigegeben/)).toBeVisible();
	await karte.getByRole('link', { name: /^Etappe 12:/ }).click();
	await expect(page.getByRole('heading', { name: '12. Himmelsarena' })).toBeVisible();
	await expect(page.getByText(/^Öffnet sich in der Woche ab/)).toBeVisible();
	await expect(karte.getByRole('link', { name: /^Etappe 12:/ })).toHaveAttribute(
		'aria-current',
		'true'
	);
	await axe(page);
	await page.getByRole('link', { name: 'Zur aktuellen Etappe' }).click();
	await expect(page.getByRole('heading', { name: /^5\. / })).toBeVisible();
	await page.getByText('Alle 12 Etappen als Liste').click();
	await expect(page.getByText(/^Etappe \d+ ·/)).toHaveCount(12);
	await expect(page.getByText(/Etappe 5 ·/)).toBeVisible();
	await expect(page.getByRole('progressbar', { name: 'Saisonfortschritt' })).toBeVisible();
	await axe(page);
});
