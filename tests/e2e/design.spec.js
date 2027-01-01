// Dark FCWB design and main navigation (README 4.1.12): every page at 360 px without horizontal
// scrolling and without accessibility errors (axe incl. colour contrast), with the right menu item.
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

const SEITEN = [
	['/', 'Heute'],
	['/training', 'Training'],
	['/training/saisonreise', 'Training'],
	['/uebungen', 'Training'],
	['/team', 'Team'],
	['/team?bereich=spieltag', 'Team'],
	['/team?bereich=kader', 'Team'],
	['/team?bereich=statistik', 'Team'],
	['/team?bereich=trophaeen', 'Team'],
	['/team/spielplan', 'Team'],
	['/team/rangliste', 'Team'],
	['/profil', 'Profil'],
	['/profil/karte', 'Profil'],
	// ARDOR XI Pakete 13 and 15
	['/profil?ansicht=ganz', 'Profil'],
	['/profil?ansicht=team', 'Profil'],
	['/profil/entwicklung', 'Profil'],
	['/profil/ziele', 'Profil'],
	['/profil/sichtbarkeit', 'Profil'],
	['/profil/bild', 'Profil'],
	['/kabine?bereich=aura', 'Profil'],
	['/kabine?bereich=sammlung', 'Profil'],
	['/fortschritt', 'Profil'],
	['/mehr', 'Profil'],
	['/hilfe', 'Profil'],
	['/kabine', 'Profil'],
	['/kabine/trikots', 'Profil'],
	['/woche/quiz', 'Heute'],
	['/woche/rueckblick', 'Heute'],
	['/trainer/anmelden', 'Profil'],
	['/trainer', 'Übersicht'],
	['/trainer?bereich=planung', 'Planung'],
	['/trainer?bereich=mannschaft', 'Mannschaft'],
	['/trainer?bereich=spieltag', 'Spieltag'],
	['/trainer?bereich=organisation', 'Organisation'],
	['/trainer/woche', 'Planung'],
	['/trainer/woche/5', 'Planung'],
	// Paket 16: trainer area
	['/trainer/einsaetze', 'Organisation'],
	['/trainer/aufstellung', 'Spieltag'],
	['/trainer/aufstellung?wahl=lv', 'Spieltag'],
	['/trainer/live', 'Spieltag'],
	['/trainer/team', 'Mannschaft'],
	['/gibt-es-nicht', null]
];

test('all pages at 360 px: dark design without contrast errors, no horizontal scrolling', async ({
	page
}) => {
	// ARDOR XI: more pages (training, season journey, five team tabs, login): axe on WebKit needs longer
	test.setTimeout(300_000);
	await page.setViewportSize({ width: 360, height: 740 });
	const probleme = [];
	for (const [pfad, aktiv] of SEITEN) {
		await page.goto(pfad);
		// Paket 21: the trainer area has its own navigation instead of the player navigation (never both)
		const trainer = /^\/trainer(?!\/anmelden)/.test(pfad);
		const nav = page.getByRole('navigation', {
			name: trainer ? 'Trainer-Bereich' : 'Hauptnavigation'
		});
		await expect(nav, pfad).toBeVisible();
		await expect(
			page.getByRole('navigation', { name: trainer ? 'Hauptnavigation' : 'Trainer-Bereich' }),
			pfad
		).toHaveCount(0);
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
	await expect(nav.locator('[aria-current="page"]')).toHaveText('Heute');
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
	await expect(nav.locator('[aria-current="page"]')).toHaveText('Heute');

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

// ARDOR XI (A1, brief of 21.12.2026): four areas; the earlier pages are reached from their new area
// (changed requirement: the former tabs Woche, Verlauf, Profil, Mehr)
test('Heute, Training, Team, Profil lead to all earlier pages', async ({ page, startseite }) => {
	await startseite();
	const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
	await expect(nav.getByRole('link')).toHaveText(['Heute', 'Training', 'Team', 'Profil']);
	for (const [bereich, link, titel] of [
		['Profil', 'Trainingsverlauf', 'Mein Fortschritt'],
		['Profil', 'Kabine', 'Kabine'],
		['Profil', 'Einstellungen', 'Mehr'],
		['Training', 'Übungsbibliothek', 'Übungsbibliothek'],
		['Team', 'Spielplan und Tabelle', 'Spielplan']
	]) {
		await nav.getByRole('link', { name: bereich }).click();
		await page
			.getByRole('main')
			.getByRole('link', { name: new RegExp(`^${link}`) })
			.first()
			.click();
		await expect(page.getByRole('heading', { level: 1 })).toContainText(titel);
		await expect(nav.getByRole('link', { name: bereich })).toHaveAttribute('aria-current', 'page');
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

test('P24: 200 % Text bei 360 px ragt auf Team und Spielerkarte nicht hinaus', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	for (const pfad of ['/team', '/profil/karte']) {
		await page.goto(pfad);
		await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
		expect(await page.evaluate(() => document.documentElement.scrollWidth), pfad).toBe(360);
	}
});

test('P24: der Name auf der Karte bricht nicht mitten im Wort', async ({ page }) => {
	for (const breite of [320, 360, 390, 430]) {
		await page.setViewportSize({ width: breite, height: 740 });
		for (const pfad of ['/profil', '/profil/sichtbarkeit']) {
			await page.goto(pfad);
			const zeilen = await page.locator('.profilkarte h2').evaluate((h) => {
				const bereich = document.createRange();
				bereich.selectNodeContents(h);
				return new Set([...bereich.getClientRects()].map((r) => Math.round(r.top))).size;
			});
			expect(zeilen, `${pfad} ${breite} px`).toBe(1);
		}
	}
});

test('P27: Navigation und Aufgebot des Trainers brechen nicht mitten im Wort', async ({ page }) => {
	const breiten = [360, 390, 768, 1280];
	// second round with a wide font: system fonts differ (GitHub Actions and some Android phones)
	const faelle = [null, 'Verdana, "DejaVu Sans"'].flatMap((s) => breiten.map((b) => [b, s]));
	for (const [breite, schrift] of faelle) {
		await page.setViewportSize({ width: breite, height: 800 });
		await page.goto('/trainer/team');
		if (schrift) await page.evaluate((s) => (document.body.style.fontFamily = s), schrift);
		const gebrochen = await page
			.locator('.trainer-nav a span, fieldset:has(legend) .haken')
			.evaluateAll((teile) => {
				const funde = [];
				for (const teil of teile) {
					const lauf = document.createTreeWalker(teil, NodeFilter.SHOW_TEXT);
					for (let n = lauf.nextNode(); n; n = lauf.nextNode()) {
						for (const wort of n.data.matchAll(/[\p{L}\d]+/gu)) {
							const bereich = document.createRange();
							bereich.setStart(n, wort.index);
							bereich.setEnd(n, wort.index + wort[0].length);
							const zeilen = new Set([...bereich.getClientRects()].map((r) => Math.round(r.top)));
							if (zeilen.size > 1) funde.push(wort[0]);
						}
					}
				}
				return funde;
			});
		expect(gebrochen, `${breite} px, ${schrift ?? 'Systemschrift'}`).toEqual([]);
	}
});
