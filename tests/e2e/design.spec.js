// Dark FCWB design and main navigation (README 4.1.12): every page at 360 px without horizontal
// scrolling and without accessibility errors (axe incl. colour contrast), with the right menu item.
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

const SEITEN = [
	['/', 'Woche'],
	['/fortschritt', 'Verlauf'],
	['/profil', 'Profil'],
	['/profil/karte', 'Profil'],
	['/mehr', 'Mehr'],
	['/kabine', 'Mehr'],
	['/kabine/trikots', 'Mehr'],
	['/team', 'Mehr'],
	['/team/spielplan', 'Mehr'],
	['/uebungen', 'Mehr'],
	['/woche/quiz', 'Woche'],
	['/woche/rueckblick', 'Woche'],
	['/trainer', null],
	['/trainer/woche', null],
	['/trainer/woche/5', null],
	['/gibt-es-nicht', null]
];

test('all pages at 360 px: dark design without contrast errors, no horizontal scrolling', async ({
	page
}) => {
	test.setTimeout(120_000);
	await page.setViewportSize({ width: 360, height: 740 });
	const probleme = [];
	for (const [pfad, aktiv] of SEITEN) {
		await page.goto(pfad);
		const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
		await expect(nav, pfad).toBeVisible();
		if (aktiv) {
			await expect(nav.locator('[aria-current="page"]'), pfad).toHaveText(aktiv);
		}
		const breite = await page.evaluate(() => document.documentElement.scrollWidth);
		if (breite > 360) probleme.push(`${pfad}: ${breite} px breit`);
		const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
		for (const v of violations) probleme.push(`${pfad}: ${v.id} (${v.nodes.length})`);
	}
	// unit detail, timer and replacement form
	await page.goto('/');
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	const detail = page.url();
	for (const pfad of [detail, `${detail}/training`, `${detail}/ersatz`]) {
		await page.goto(pfad);
		const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
		for (const v of violations) probleme.push(`${pfad}: ${v.id} (${v.nodes.length})`);
	}
	expect(probleme).toEqual([]);
});

// Prototype layout (20.12.2026): on the phone the navigation is fixed at the bottom, on the desktop at
// the top. It must never cover the actions of a unit, the timer or the end of a page.
test('360 px: navigation fixed at the bottom, never over the actions; desktop at the top', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await startseite();
	const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
	const unten = async () => {
		const box = await nav.boundingBox();
		expect(box.y + box.height).toBeCloseTo(640, 0);
		expect(box.width).toBe(360);
		return box.y;
	};

	// week overview: the last element of the page ends above the bar
	const navOben = await unten();
	await expect(nav.locator('[aria-current="page"]')).toHaveText('Woche');
	await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
	const letztes = page.getByRole('main').locator(':scope > *').last();
	const box = await letztes.boundingBox();
	expect(box.y + box.height).toBeLessThanOrEqual(navOben);

	// unit page: the three actions sit above the bar, at the top and at the end of the page
	await page.goto('/');
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	const aktionen = page.getByRole('region', { name: 'Status ändern' });
	for (const scroll of [0, 99999]) {
		await page.evaluate((y) => window.scrollTo(0, y), scroll);
		const oben = await unten();
		for (const name of ['Als erledigt markieren', /auslassen/i, 'Andere Aktivität eintragen']) {
			const ziel = aktionen.getByRole(name === 'Andere Aktivität eintragen' ? 'link' : 'button', {
				name
			});
			await expect(ziel).toBeInViewport({ ratio: 1 });
			const b = await ziel.boundingBox();
			expect(b.y + b.height, `${name} bei ${scroll}`).toBeLessThanOrEqual(oben);
		}
	}
	await expect(nav.locator('[aria-current="page"]')).toHaveText('Woche');

	// timer: start button above the bar
	await page.goto(page.url() + '/training');
	const oben = await unten();
	const start = page.getByRole('button', { name: /starten/i }).first();
	await start.scrollIntoViewIfNeeded();
	const s = await start.boundingBox();
	expect(s.y + s.height).toBeLessThanOrEqual(oben);

	// desktop: at the top again
	await page.setViewportSize({ width: 1024, height: 768 });
	await page.goto('/');
	expect((await nav.boundingBox()).y).toBe(0);
});

test('«Mehr» leads to Kabine, Spielplan and Übungen', async ({ page, startseite }) => {
	await startseite();
	const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
	await expect(nav.getByRole('link')).toHaveText(['Woche', 'Verlauf', 'Profil', 'Mehr']);
	for (const [link, titel] of [
		['Kabine', 'Kabine'],
		['Spielplan', 'Spielplan'],
		['Übungen', 'Übungsbibliothek']
	]) {
		await nav.getByRole('link', { name: 'Mehr' }).click();
		await page
			.getByRole('main')
			.getByRole('link', { name: new RegExp(`^${link}`) })
			.click();
		await expect(page.getByRole('heading', { level: 1 })).toContainText(titel);
		await expect(nav.getByRole('link', { name: 'Mehr' })).toHaveAttribute('aria-current', 'page');
	}
});

test('motion can be switched off and on again, it stays after a reload', async ({ page }) => {
	await page.goto('/mehr');
	await expect(page.getByText('Bewegung: an')).toBeVisible();
	await page.getByRole('button', { name: 'Bewegung ausschalten' }).click();
	await expect(page.getByRole('status')).toContainText('Einstellung gespeichert.');
	await page.goto('/');
	await expect(page.locator('.app')).toHaveClass(/ohne-bewegung/);
	await page.goto('/mehr');
	await page.getByRole('button', { name: 'Bewegung einschalten' }).click();
	await expect(page.getByText('Bewegung: an')).toBeVisible();
	await expect(page.locator('.app')).not.toHaveClass(/ohne-bewegung/);
});
