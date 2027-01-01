// Official OFV schedule (README 4.1.6). The page uses the real date, so the test only checks parts that
// hold for every date in the test period (before the start of the second half of the season).
import { test, expect } from './fixtures.js';

test('schedule shows team, ten games, the Sunday games and the OFV ranking with sources', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/team/spielplan');
	await expect(page.getByText('FC Weinfelden-Bürglen 2a · 4. Liga, Gruppe 7')).toBeVisible();
	await expect(page.locator('.spiel')).toHaveCount(10);
	await expect(page.getByText('Sonntagsspiel')).toHaveCount(2);
	await expect(page.getByText('Sonntag, 21.02.2027 · 16:30 Uhr')).toBeVisible();
	await expect(page.getByText('Samstag, 03.04.2027 · 17:00 Uhr')).toBeVisible();
	// season start 18.01.2027 (Reto): training game in week 5, first league game in week 11
	const woche = (datum) => page.locator('.spiel', { hasText: datum }).locator('.wann .leise');
	await expect(woche('21.02.2027')).toHaveText('Woche 5');
	await expect(woche('03.04.2027')).toHaveText('Woche 11');
	await expect(woche('10.04.2027')).toHaveText('Woche 12');
	// the test server runs on 17.02.2027 (FCWB_SAISONTAG), the calculation before the season is covered in spielplan.test.js
	await expect(page.getByText('Heute ist Saisonwoche 5 der Rückrunde.')).toBeVisible();
	await expect(
		page.getByRole('heading', { name: 'Tabelle: OFV-Stand nach 9 Spielen' })
	).toBeVisible();
	await expect(page.getByRole('link', { name: 'OFV-Rangliste' })).toHaveAttribute(
		'href',
		/matchcenter\.ofv\.swiss/
	);
	await expect(page.getByText('Der Spielplan oben ändert keine Einheiten.')).toBeVisible();
	const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
	expect(ueberlauf).toBeLessThanOrEqual(0);
});
