// Paket 23: the five areas of the trainer part and the changed pages at every screen width.
import { test, expect } from './fixtures.js';

const BEREICHE = [
	['Planung', 'Training und Planung', 'Teamwochen planen und freigeben'],
	['Mannschaft', 'Mannschaft und Aufgebot', 'Rückmeldungen'],
	['Spieltag', 'Spieltag und Taktik', 'Spielbericht'],
	['Organisation', 'Organisation', 'Einsätze und Helfer']
];

test('Trainer: fünf kurze Bereiche, jede Kachel der Steuerzentrale führt zum Ziel', async ({
	page
}) => {
	test.setTimeout(90_000);
	await page.goto('/trainer');
	const zentrale = page.getByRole('region', { name: 'Steuerzentrale' });
	const ziele = await zentrale.getByRole('link').evaluateAll((l) => l.map((a) => a.href));
	expect(ziele.length).toBeGreaterThanOrEqual(5);
	await expect(zentrale).toContainText('Nächstes Teamtraining');
	await expect(zentrale).toContainText('Aufgebot');
	// the overview has no form any more besides the sign-out
	await expect(page.locator('main form')).toHaveCount(0);

	const nav = page.getByRole('navigation', { name: 'Trainer-Bereich' });
	for (const [punkt, titel, weg] of BEREICHE) {
		await nav.getByRole('link', { name: punkt, exact: true }).click();
		await expect(page.getByRole('heading', { level: 1, name: titel })).toBeVisible();
		await expect(nav.locator('[aria-current="page"]')).toHaveText(punkt);
		await expect(page.getByRole('link', { name: new RegExp(weg) }).first()).toBeVisible();
	}
	for (const url of new Set(ziele)) {
		const antwort = await page.goto(url);
		// 304: the same page again with another #part
		expect([200, 304], url).toContain(antwort.status());
		// a link to one part of a page opens this part
		const ziel = new URL(url).hash;
		if (ziel) await expect(page.locator(ziel)).toBeVisible();
	}
});

test('Trainer-Bereiche ohne Anmeldung bleiben geschlossen', async ({ page, ohneTrainer }) => {
	await ohneTrainer();
	for (const b of ['planung', 'mannschaft', 'spieltag', 'organisation']) {
		await page.goto(`/trainer?bereich=${b}`);
		await expect(page).toHaveURL(/\/trainer\/anmelden/);
	}
});

for (const breite of [320, 390, 430, 768, 1280]) {
	test(`${breite} px: keine Überbreite und kein defektes Bild auf den neuen Seiten`, async ({
		page
	}) => {
		test.setTimeout(120_000);
		await page.setViewportSize({ width: breite, height: 800 });
		await page.emulateMedia({ reducedMotion: 'reduce' });
		for (const pfad of [
			'/',
			'/?tag=Mi',
			'/training',
			'/training/saisonreise?etappe=3',
			'/profil',
			'/profil?ansicht=ganz',
			'/kabine',
			'/kabine/trikots',
			'/team',
			'/trainer',
			'/trainer?bereich=planung',
			'/trainer?bereich=mannschaft',
			'/trainer?bereich=spieltag',
			'/trainer?bereich=organisation',
			'/trainer/team?teil=bericht',
			'/trainer/einsaetze'
		]) {
			await page.goto(pfad);
			await page.waitForLoadState('networkidle');
			const befund = await page.evaluate(() => ({
				breite: document.documentElement.scrollWidth,
				// pictures outside the view load later (loading="lazy"): only finished ones are judged
				defekt: [...document.images]
					.filter((b) => b.complete && !b.naturalWidth)
					.map((b) => b.currentSrc)
			}));
			expect(befund.breite, pfad).toBeLessThanOrEqual(breite);
			expect(befund.defekt, pfad).toEqual([]);
		}
	});
}
