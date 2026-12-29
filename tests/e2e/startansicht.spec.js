// Paket 08.5 / P085-01 (finding B1 of the Codex review, 20.12.2026): on the first screen of «Woche»,
// before any scrolling, both actions of the next task are fully visible above the fixed bottom
// navigation (phone) or below the top navigation (desktop), at least 44 px high and hit in the centre.
// Based on the Codex template 03a; the assertions are unchanged. Paket 29 (decision of the project owner):
// the actions are «Training starten →» and «Andere Aktivität erfassen».
import { test, expect } from './fixtures.js';

const GROESSEN = [
	[360, 640],
	[360, 740],
	[375, 667],
	[390, 844],
	[412, 915],
	[1280, 800]
];

for (const [width, height] of GROESSEN) {
	test(`first screen without scrolling ${width}x${height}`, async ({ page, startseite }) => {
		await page.setViewportSize({ width, height });
		await startseite();
		await page.evaluate(async () => {
			await document.fonts.ready;
		});
		const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
		await expect(nav).toBeVisible();
		for (const name of [/^Training starten/, /^Andere Aktivität erfassen$/]) {
			const link = page.getByRole('link', { name });
			await expect(link).toHaveCount(1);
			await expect(link).toBeVisible();
			const bar = await nav.boundingBox();
			expect(bar).not.toBeNull();
			const a = await link.evaluate((el) => {
				const r = el.getBoundingClientRect();
				const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
				return {
					x: r.left,
					right: r.right,
					y: r.top,
					bottom: r.bottom,
					h: r.height,
					centre: el.contains(hit),
					scroll: window.scrollY
				};
			});
			expect(a.scroll).toBe(0);
			expect(a.x).toBeGreaterThanOrEqual(0);
			expect(a.right).toBeLessThanOrEqual(width);
			expect(a.y).toBeGreaterThanOrEqual(0);
			expect(a.bottom).toBeLessThanOrEqual(height);
			expect(a.h).toBeGreaterThanOrEqual(44);
			if (width < 600) expect(a.bottom).toBeLessThanOrEqual(bar.y - 4);
			else expect(a.y).toBeGreaterThanOrEqual(bar.y + bar.height);
			expect(a.centre).toBe(true);
		}
	});
}

// K1 (AI browser check, 28.12.2026): the very first visit of a sample profile shows a short welcome. It
// pushed both actions under the navigation, because the tests above use a player without the welcome.
for (const [width, height] of [...GROESSEN, [390, 664], [360, 800]]) {
	test(`first visit with welcome ${width}x${height}: both actions free`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await page.goto('/wer-bist-du');
		await page.waitForLoadState('networkidle');
		await page.getByText('App direkt ausprobieren').click();
		await page
			.getByRole('button', { name: /Flügel mit laufender Woche/ })
			.first()
			.click();
		const hinweis = page.getByText('Beginne mit der Karte hier darunter.');
		await expect(hinweis).toBeVisible();
		await page.evaluate(() => document.fonts.ready);
		const bar = await page.getByRole('navigation', { name: 'Hauptnavigation' }).boundingBox();
		// second round with a wide font: system fonts differ (GitHub Actions and some Android phones)
		for (const schrift of [null, 'Verdana, "DejaVu Sans"']) {
			if (schrift) await page.evaluate((s) => (document.body.style.fontFamily = s), schrift);
			expect(await page.evaluate(() => window.scrollY)).toBe(0);
			for (const name of [/^Training starten/, /^Andere Aktivität erfassen$/]) {
				const box = await page.getByRole('link', { name }).boundingBox();
				expect(box.height).toBeGreaterThanOrEqual(44);
				expect(box.y + box.height, `${name} ${schrift ?? 'Systemschrift'}`).toBeLessThanOrEqual(
					width < 600 ? bar.y - 4 : height
				);
			}
		}
	});
}
