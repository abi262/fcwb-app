// P1 (#53): after every action the message is completely visible on a small phone (360 × 740) without
// scrolling and stays at the top while scrolling. Before, seven of them were up to 1682 px below.
import { test, expect } from './fixtures.js';

const OFFEN = 'Antritt und Sprint';

test.beforeEach(async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
});

async function pruefeOben(page, text) {
	const meldung = page.getByRole('status').filter({ hasText: text });
	await expect(meldung).toBeInViewport({ ratio: 1 });
	const nav = await page.getByRole('navigation', { name: 'Hauptnavigation' }).boundingBox();
	for (const y of [0, 600]) {
		await page.evaluate((ziel) => window.scrollTo(0, ziel), y);
		await expect(meldung, `${text} bei ${y}`).toBeInViewport({ ratio: 1 });
		const box = await meldung.boundingBox();
		expect(box.y, `${text} bei ${y}`).toBeLessThanOrEqual(1);
		expect(box.y + box.height).toBeLessThan(nav.y);
	}
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
	return meldung;
}

async function oeffne(page, startseite, titel = OFFEN) {
	await startseite();
	await page.getByRole('link', { name: new RegExp(titel) }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	await page.waitForLoadState('networkidle');
}

test('erledigt, rückgängig, ausgelassen: Meldung immer oben', async ({ page, startseite }) => {
	await oeffne(page, startseite);
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	const erledigt = await pruefeOben(page, 'ist als erledigt markiert');
	await expect(erledigt.getByRole('link', { name: /Wie war die Übung/ })).toBeVisible();
	await erledigt.getByRole('button', { name: 'Rückgängig' }).click();
	await pruefeOben(page, 'Rückgängig gemacht');

	await oeffne(page, startseite);
	await page.getByRole('button', { name: 'Auslassen' }).click();
	await pruefeOben(page, 'ist ausgelassen');
});

test('andere Aktivität: Meldung oben, keine Frage nach der geplanten Übung', async ({
	page,
	startseite
}) => {
	await oeffne(page, startseite);
	await page.goto(page.url() + '/ersatz');
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('35');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	const meldung = await pruefeOben(page, '+35 XP');
	await expect(meldung.getByRole('button', { name: 'Rückgängig' })).toBeVisible();
	await expect(meldung.getByRole('link', { name: /Wie war die Übung/ })).toHaveCount(0);
});

test('Termin, Zusatzmission, Feedback und wieder offen: Meldung oben', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.waitForLoadState('networkidle');
	await page.getByText('Termin ändern').click();
	await page.getByLabel('Wann passt es dir?').selectOption('Do');
	await page.getByRole('button', { name: 'Termin speichern' }).click();
	await pruefeOben(page, 'Termin gespeichert');

	await page.getByRole('button', { name: 'Abhaken' }).click();
	await page.waitForURL(/mission/);
	await pruefeOben(page, /./);

	await oeffne(page, startseite, 'Lockerer Ausdauerlauf');
	await page.getByRole('radio', { name: 'Passend' }).check();
	await page.getByRole('button', { name: 'Feedback senden' }).click();
	await pruefeOben(page, 'Danke! Dein Feedback');

	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await pruefeOben(page, 'ist wieder offen');
});

test('Fehler weiter unten im Formular steht ebenfalls oben', async ({ page }) => {
	await page.goto('/training?wahl=erfassen');
	await page.waitForLoadState('networkidle');
	const minuten = page.getByLabel('Minuten', { exact: true });
	await minuten.evaluate((feld) => (feld.form.noValidate = true));
	await minuten.fill('200');
	await page.getByRole('button', { name: 'Heute eintragen' }).click();
	await expect(page.getByRole('alert')).toBeInViewport({ ratio: 1 });
});

test.describe('ohne JavaScript', () => {
	test.use({ javaScriptEnabled: false });
	test('Rückgängig funktioniert', async ({ page }) => {
		await page.goto('/');
		await page.getByRole('link', { name: new RegExp(OFFEN) }).click();
		await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
		await page.getByRole('button', { name: 'Rückgängig' }).click();
		await expect(page.getByRole('status')).toContainText('ist wieder offen');
	});
});

// Findings 1 to 4 of the code review (25.12.2026)
test('Befund 1: Fehler steht auch beim Feld und ist mit ihm verbunden', async ({ page }) => {
	await page.goto('/training?wahl=erfassen');
	await page.waitForLoadState('networkidle');
	const frei = page.getByRole('region', { name: 'Frei trainiert?' });
	const minuten = frei.getByLabel('Minuten', { exact: true });
	await minuten.evaluate((feld) => (feld.form.noValidate = true));
	await minuten.fill('200');
	await frei.getByRole('button', { name: 'Heute eintragen' }).click();
	await expect(frei.getByText('ganze Zahl von 5 bis 90')).toBeVisible();
	await expect(minuten).toHaveAccessibleDescription(/ganze Zahl von 5 bis 90/);
});

test('Befund 1: Fehler zum Teamziel steht beim Feld', async ({ page }) => {
	await page.goto('/trainer?bereich=organisation');
	await page.waitForLoadState('networkidle');
	const teamziel = page.getByRole('region', { name: 'Teamziel' });
	await teamziel.getByRole('textbox').fill('   ');
	await teamziel.getByRole('button', { name: 'Teamziel speichern' }).click();
	await expect(teamziel.getByText('Teamziel mit 1 bis')).toBeVisible();
	await expect(teamziel.getByRole('textbox')).toHaveAccessibleDescription(/Teamziel mit 1 bis/);
});

test('Befund 2: Meldung schliessen behält die Scrollposition', async ({ page, startseite }) => {
	// the reward card slides in by 6 px, which moves the scroll position too
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await oeffne(page, startseite);
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await page.waitForURL(/meldung=erledigt/);
	await page.waitForLoadState('networkidle');
	await page.evaluate(() => window.scrollTo(0, 900));
	// click the visible spot like a person: locator.click() would scroll the page itself first
	const schliessen = page.getByRole('link', { name: 'Meldung schliessen' });
	const kreuz = await schliessen.boundingBox();
	const hoehe = (await page.getByRole('status').first().boundingBox()).height;
	expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(800);
	// Paket 29: the reward card is now above the visible part. When it goes, the browser corrects scrollY so
	// that the visible part stays. The test therefore measures what a person sees: a heading on the screen.
	const marke = await page.evaluateHandle(() =>
		[...document.querySelectorAll('main h2')].find((h) => {
			const { top, bottom } = h.getBoundingClientRect();
			return top > innerHeight * 0.25 && bottom < innerHeight * 0.95;
		})
	);
	const lage = () => marke.evaluate((h) => h.isConnected && h.getBoundingClientRect().top);
	const vorher = await lage();
	await page.mouse.click(kreuz.x + kreuz.width / 2, kreuz.y + kreuz.height / 2);
	await expect(schliessen).toHaveCount(0);
	// the page may move by the height of the closed message, not more
	const nachher = await lage();
	expect(nachher).not.toBe(false);
	expect(Math.abs(vorher - nachher)).toBeLessThanOrEqual(hoehe + 1);
});

for (const [adresse, navigation] of [
	['/trainer?meldung=teamziel', 'Trainer-Bereich'],
	['/mehr?meldung=bewegung', 'Hauptnavigation']
]) {
	test(`Befund 3: Meldung liegt bei 200 % Schrift unter der Navigation (${navigation})`, async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 600 });
		await page.goto(adresse);
		await page.waitForLoadState('networkidle');
		await page.addStyleTag({ content: 'html { font-size: 200% } body { min-height: 300vh }' });
		await page.evaluate(() => window.scrollTo(0, 500));
		const nav = page.getByRole('navigation', { name: navigation });
		const meldung = page.getByRole('status').filter({ hasText: 'gespeichert' });
		await expect
			.poll(async () => {
				const [n, m] = await Promise.all([nav.boundingBox(), meldung.boundingBox()]);
				return Math.abs(m.y - (n.y + n.height));
			})
			.toBeLessThanOrEqual(1);
	});
}

test('Befund 4: Fehlermeldung lässt sich schliessen, die Eingabe bleibt', async ({ page }) => {
	await page.goto('/training?wahl=erfassen');
	await page.waitForLoadState('networkidle');
	const minuten = page.getByLabel('Minuten', { exact: true });
	await minuten.evaluate((feld) => (feld.form.noValidate = true));
	await minuten.fill('200');
	await page.getByRole('button', { name: 'Heute eintragen' }).click();
	const fehler = page.getByRole('alert');
	await expect(fehler).toBeVisible();
	await page.waitForLoadState('networkidle');
	await minuten.fill('20');
	await fehler.getByRole('button', { name: 'Meldung schliessen' }).click();
	await expect(fehler).toHaveCount(0);
	await expect(minuten).toHaveValue('20');
});
