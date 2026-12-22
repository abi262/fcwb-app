// Weekly quiz, weekly review and season points (Paket 07, README 4.1.8).
// Sample data: the test player has 4 earlier weeks, so the current season week is week 5 and its
// weekly status is already documented (Monday done) = 20 of 40 points; 100 of 480 in the season.
import { test, expect, SPIELER_IDS } from './fixtures.js';

const abschluss = (page) => page.getByRole('region', { name: /Wochenabschluss/ });

async function quizAbsenden(page, request, werte) {
	return request.post('/woche/quiz?/abgeben', {
		form: werte,
		headers: { origin: new URL(page.url()).origin }
	});
}

test('quiz: missing answer is refused, then submitted with explanations and 10 points', async ({
	page,
	startseite
}) => {
	await startseite();
	await expect(abschluss(page)).toContainText('Saisonwoche 5');
	await expect(abschluss(page)).toContainText('20 von 40');

	// links come after the units
	await abschluss(page).getByRole('link', { name: 'Wochenquiz' }).click();
	// the start page also has headings with "Richtungswechsel" (next task, focus): wait for the quiz
	await page.waitForURL(/\/woche\/quiz/);
	await expect(page.getByRole('heading', { name: 'Richtungswechsel' })).toBeVisible();
	const fragen = page.getByRole('radiogroup');
	await expect(fragen).toHaveCount(3);

	await fragen.nth(0).getByRole('radio').first().check();
	await page.getByRole('button', { name: 'Quiz abgeben' }).click();
	await expect(page.getByRole('alert')).toContainText('Beantworte alle drei Fragen');
	await expect(page.getByText('Bitte wähle eine Antwort.')).toHaveCount(2);
	await expect(fragen.nth(0).getByRole('radio').first()).toBeChecked();

	await fragen.nth(1).getByRole('radio').first().check();
	await fragen.nth(2).getByRole('radio').first().check();
	await page.getByRole('button', { name: 'Quiz abgeben' }).click();

	await expect(page.getByRole('status')).toContainText('Quiz gespeichert.');
	await expect(page.getByRole('heading', { name: 'Abgegeben' })).toBeVisible();
	await expect(page.getByText(/von 3 richtig/)).toBeVisible();
	await expect(page.locator('.ergebnisse li')).toHaveCount(3);

	await page.getByRole('link', { name: 'Zurück zur Woche' }).click();
	await expect(abschluss(page)).toContainText('30 von 40');
	await expect(abschluss(page)).toContainText('Abgegeben');
	await page.goto('/kabine');
	await expect(page.getByText('110 von 480 Saisonpunkten')).toBeVisible();
});

test('quiz: double and simultaneous submits credit the points only once', async ({ page }) => {
	await page.goto('/woche/quiz');
	const werte = { woche: '5', 'w05-q1': 'a', 'w05-q2': 'a', 'w05-q3': 'a' };
	// page.request shares the cookie of the page (selected test player)
	const [a, b] = await Promise.all([
		quizAbsenden(page, page.request, werte),
		quizAbsenden(page, page.request, werte)
	]);
	expect([a.ok(), b.ok()]).toEqual([true, true]);
	await quizAbsenden(page, page.request, werte);

	await page.goto('/kabine');
	await expect(page.getByText('110 von 480 Saisonpunkten')).toBeVisible();
	await page.goto('/woche/quiz?meldung=vorhanden');
	await expect(page.getByRole('status')).toContainText('schon abgegeben');
});

test('quiz: a future week or an invalid answer id is not saved', async ({ page }) => {
	await page.goto('/woche/quiz');
	const zukunft = await quizAbsenden(page, page.request, {
		woche: '6',
		'w06-q1': 'a',
		'w06-q2': 'a',
		'w06-q3': 'a'
	});
	expect(await zukunft.text()).toContain('Dieses Quiz ist nicht offen.');
	const ungueltig = await quizAbsenden(page, page.request, {
		woche: '5',
		'w05-q1': 'a',
		'w05-q2': 'z',
		'w05-q3': 'a'
	});
	expect(await ungueltig.text()).toContain('Diese Antwort gibt es nicht.');
	await page.goto('/');
	await expect(abschluss(page)).toContainText('20 von 40');
});

test('review: both choices give 10 points, also without a weekly status', async ({
	page,
	context,
	baseURL
}) => {
	// goalkeeper sample player: no history, nothing done yet in season week 1
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/');
	await expect(abschluss(page)).toContainText('Saisonwoche 1');
	await expect(abschluss(page)).toContainText('Noch kein Wochenstatus');
	await expect(abschluss(page)).toContainText('0 von 40');

	await abschluss(page).getByRole('link', { name: 'Wochenrückblick' }).click();
	await page.getByRole('radio', { name: 'Teilweise' }).check();
	await page.getByRole('button', { name: 'Rückblick speichern' }).click();
	await expect(page.getByRole('alert')).toContainText('Beantworte beide Fragen');
	await expect(page.getByRole('radio', { name: 'Teilweise' })).toBeChecked();

	await page.getByRole('radio', { name: 'Ruhe einplanen' }).check();
	await page.getByRole('button', { name: 'Rückblick speichern' }).click();
	await expect(page.getByRole('status')).toContainText('Rückblick gespeichert.');
	// Paket 23: the earned points are said once, not again after a reload
	await expect(page.getByText('+10 Saisonpunkte')).toBeVisible();
	await page.reload();
	await expect(page.getByText('+10 Saisonpunkte')).toHaveCount(0);
	await expect(page.getByText('Ruhe einplanen')).toBeVisible();

	await page.goto('/');
	await expect(abschluss(page)).toContainText('10 von 40');
	await expect(abschluss(page)).toContainText('Gespeichert');
});

test('skipping a unit is neutral: 0 status points, no praise; undo goes back to open', async ({
	page,
	context,
	baseURL
}) => {
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/');
	await page.locator('.karten-liste a').first().click();
	await page.getByRole('button', { name: /auslassen/i }).click();

	// neutral info, no tick, no XP, no reward card
	const meldung = page.getByRole('status').filter({ hasText: 'ist ausgelassen.' });
	await expect(meldung).toBeVisible();
	await expect(meldung).not.toContainText('✓');
	await expect(meldung).not.toContainText('XP');
	// the level card sums up soberly ("diese Woche +0 XP"); a reward would show more than 0 XP
	await expect(page.getByText(/Stark!|\+[1-9]\d* XP|Neu freigeschaltet/)).toHaveCount(0);
	// trainer decision 20.12.2026: «Ausgelassen» gives 0 status points and deducts nothing
	await expect(abschluss(page)).toContainText('Ausgelassen · keine Statuspunkte');
	await expect(abschluss(page)).toContainText('0 von 40');

	await page.getByRole('button', { name: 'Rückgängig' }).click();
	await expect(abschluss(page)).toContainText('Noch kein Wochenstatus');
	await expect(abschluss(page)).toContainText('0 von 40');
});

test('done plus another unit skipped keeps the 20 points; undo of the skip changes nothing', async ({
	page,
	context,
	baseURL
}) => {
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/');
	const karten = page.locator('.karten-liste a');
	await karten.nth(0).click();
	await page.getByRole('button', { name: /auslassen/i }).click();
	await expect(page.getByRole('status').filter({ hasText: 'ist ausgelassen.' })).toBeVisible();
	await expect(abschluss(page)).toContainText('0 von 40');

	await page.goto('/');
	await page.waitForLoadState('networkidle');
	await karten.nth(1).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(page.getByRole('status').filter({ hasText: 'als erledigt markiert' })).toBeVisible();
	await expect(abschluss(page)).toContainText('Eingetragen');
	await expect(abschluss(page)).toContainText('20 von 40');

	// undo of the skipped unit changes nothing: skipping never added or removed points
	await page.goto('/');
	await page.waitForLoadState('networkidle');
	await karten.nth(0).click();
	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await expect(page.getByText('ist wieder offen.')).toBeVisible();
	await page.goto('/');
	await expect(abschluss(page)).toContainText('20 von 40');
});

test('weekly quiz and review fit a 360 px phone', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 780 });
	for (const pfad of ['/', '/woche/quiz', '/woche/rueckblick']) {
		await page.goto(pfad);
		const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
		expect(ueberlauf, pfad).toBeLessThanOrEqual(0);
	}
});
