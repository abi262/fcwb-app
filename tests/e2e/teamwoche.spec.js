// Trainer → player (README 4.1.9): the trainer edits the team week, checks the preview and releases
// it; a separate player session sees nothing before and the released focus after the release.
// Sample data: the test player is in season week 5.
import { test, expect } from './fixtures.js';

const SCHWERPUNKT = 'Gemeinsam auf Rückpass anlaufen';

test('trainer releases week 5, a separate player session sees it only afterwards', async ({
	page,
	browser,
	baseURL
}) => {
	// separate player session (own cookies), like a second phone
	const spielerKontext = await browser.newContext({ baseURL });
	await spielerKontext.addCookies([
		{ name: 'fcwb_spieler', value: '64b000000000000000000001', url: baseURL }
	]);
	const spieler = await spielerKontext.newPage();
	await spieler.goto('/');
	await expect(
		spieler.getByText('Teamwoche 5: Reto hat den Schwerpunkt noch nicht freigegeben.')
	).toBeVisible();

	// trainer: overview → week 5 → edit with a validation error → save the draft
	await page.goto('/trainer?bereich=planung');
	await page.getByRole('link', { name: 'Teamwochen planen und freigeben' }).click();
	await page.getByRole('link', { name: /Woche 5/ }).click();
	await expect(page.getByRole('textbox', { name: /Schwerpunkt/ })).toHaveValue(
		'Rückpass als gemeinsames Pressingsignal'
	);
	await page.getByRole('textbox', { name: /Schwerpunkt/ }).fill('ab');
	await page.getByRole('button', { name: /Entwurf speichern/ }).click();
	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (1)');
	await expect(page.getByRole('textbox', { name: /Schwerpunkt/ })).toBeFocused();

	await page.getByRole('textbox', { name: /Schwerpunkt/ }).fill(SCHWERPUNKT);
	await page.getByRole('textbox', { name: /Hinweis/ }).fill('Ruf «Block» bei offenem Gegner.');
	await page.getByRole('button', { name: /Entwurf speichern/ }).click();

	// preview: exactly what the players will see, marked as not released
	await expect(page.getByRole('heading', { name: 'Vorschau vor Freigabe' })).toBeVisible();
	await expect(page.getByRole('heading', { name: SCHWERPUNKT })).toBeVisible();
	await expect(page.getByText(/noch nicht freigegeben/i).first()).toBeVisible();

	// the draft is not visible to the player yet
	await spieler.reload();
	await expect(spieler.getByText(SCHWERPUNKT)).toHaveCount(0);

	await page.getByRole('button', { name: 'Woche 5 freigeben' }).click();
	await expect(page.getByRole('status')).toContainText('Woche 5 ist freigegeben.');
	await expect(page.getByRole('link', { name: /Woche 5/ })).toContainText('Freigegeben');

	// player: released focus with the hint, the team trainings behind a summary
	// Paket 29 (decision of the project owner): «Heute» has one line, the whole focus is in «Team»
	await spieler.reload();
	await spieler.getByRole('link', { name: SCHWERPUNKT }).click();
	await expect(spieler.getByRole('heading', { name: SCHWERPUNKT })).toBeVisible();
	await expect(spieler.getByText('Ruf «Block» bei offenem Gegner.')).toBeVisible();
	await spieler.getByText('Mannschaftstrainings Dienstag und Donnerstag').click();
	await expect(spieler.getByRole('heading', { name: 'Donnerstag', exact: true })).toBeVisible();
	await spielerKontext.close();
});

test('a changed draft keeps the released version for players until the next release', async ({
	page
}) => {
	await page.goto('/trainer/woche/5');
	await page.getByRole('button', { name: /Entwurf speichern/ }).click();
	await page.getByRole('button', { name: 'Woche 5 freigeben' }).click();
	await page.waitForURL(/meldung=freigegeben/);

	await page.goto('/trainer/woche/5');
	await page.waitForLoadState('networkidle'); // wait for hydration before typing
	await page.getByRole('textbox', { name: /Schwerpunkt/ }).fill('Neuer Entwurf');
	await page.getByRole('button', { name: /Entwurf speichern/ }).click();
	await expect(page.getByText('Bis zur Freigabe sehen sie weiterhin')).toBeVisible();

	await page.goto('/');
	await expect(
		page.getByRole('link', { name: 'Rückpass als gemeinsames Pressingsignal' })
	).toBeVisible();
	await expect(page.getByText('Neuer Entwurf')).toHaveCount(0);
});

test('Paket 08: the trainer can copy the earlier proposal into the draft, players see nothing yet', async ({
	page
}) => {
	await page.goto('/trainer/woche/1');
	await expect(page.getByRole('heading', { name: 'Vorschläge' })).toBeVisible();
	await page.getByText('Frühere Vorlage Paket 06', { exact: true }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: /«Frühere Vorlage Paket 06» in den Entwurf/ }).click();
	await expect(page.getByRole('heading', { name: 'Vorschau vor Freigabe' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Orientierung und Grundordnung' })).toBeVisible();
	await page.goto('/trainer/woche');
	await expect(page.getByRole('link', { name: /Woche 1 ·/ })).toContainText('Entwurf');
	// game weeks are marked in the overview
	await expect(page.getByRole('link', { name: /Woche 11 ·/ })).toContainText(
		'Spielwoche · Erholung als Standard'
	);
});

test('an unknown week gives a friendly 404', async ({ page }) => {
	const antwort = await page.goto('/trainer/woche/13');
	expect(antwort.status()).toBe(404);
	await expect(page.getByText('Die Saison hat die Wochen 1 bis 12.')).toBeVisible();
});
