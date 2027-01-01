// Paket 08: team page with 4-3-3, own role, released focus only and the games of the week
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

test('team page: 4-3-3, role of the own position, no draft, game of the week', async ({
	page,
	startseite
}) => {
	await startseite();
	// ARDOR XI (A1): Team is a tab of the main navigation now (before: «Mehr» → Team)
	await page
		.getByRole('navigation', { name: 'Hauptnavigation' })
		.getByRole('link', { name: 'Team' })
		.click();
	await expect(page.getByRole('heading', { level: 1, name: 'Team' })).toBeVisible();
	await expect(page.getByRole('heading', { name: '4-3-3', exact: true })).toBeVisible();
	// the test player plays on the wing
	await expect(page.getByText('Deine Rolle im 4-3-3 · Flügel')).toBeVisible();
	// week 5 is not released in the sample data: no draft content for players
	await expect(
		page.getByText('Teamwoche 5: Reto hat den Schwerpunkt noch nicht freigegeben.')
	).toBeVisible();
	await expect(page.getByText('Rückpass als gemeinsames Pressingsignal')).toHaveCount(0);
	// Paket 29: the game of the week is a poster
	const spiel = page.getByRole('region', { name: 'Spiel dieser Woche' });
	await expect(spiel).toContainText('Trainingsspiel');
	await expect(spiel).toContainText(/Sonntag, 21\.02\.2027/);
	await expect(page.getByText('Spielwoche · Erholung als Standard')).toBeVisible();

	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
});
