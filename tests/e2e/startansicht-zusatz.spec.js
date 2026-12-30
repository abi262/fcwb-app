// Paket 08.5, test plan B1a and B3 (03-Tests): small screen, larger text, keyboard focus and an
// overdue unit. Scrolling is allowed here; nothing may be cut off or hidden behind the navigation.
import { MongoClient } from 'mongodb';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { test, expect } from './fixtures.js';

// the focused element must not sit under the fixed bottom navigation (phone layout)
async function fokusFrei(page) {
	return page.evaluate(() => {
		const el = document.activeElement;
		const nav = document.querySelector('nav.haupt-navigation, nav[aria-label="Hauptnavigation"]');
		if (!el || el === document.body) return { ok: true, leer: true };
		const r = el.getBoundingClientRect();
		const n = nav?.getBoundingClientRect();
		const imNav = nav?.contains(el);
		const untenFix = n && n.top > window.innerHeight / 2;
		const verdeckt = !imNav && untenFix && r.bottom > n.top + 1;
		return { ok: !verdeckt && r.top >= 0, text: el.textContent?.trim().slice(0, 40) };
	});
}

test('B1a: 320 × 568, no horizontal overflow, both actions reachable by scrolling', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await startseite();
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
	for (const name of [/^Training starten/, /^Andere Aktivität erfassen$/]) {
		const link = page.getByRole('link', { name });
		await link.scrollIntoViewIfNeeded();
		await expect(link).toBeInViewport({ ratio: 1 });
	}
});

test('B1a: 200 % text, no horizontal overflow on the start page', async ({ page, startseite }) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await startseite();
	await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
	// The document can fit while a card silently clips its title.
	for (const card of await page.locator('.einheit-karte').all()) {
		expect(await card.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
	}
	const link = page.getByRole('link', { name: /^Training starten/ });
	await link.scrollIntoViewIfNeeded();
	await expect(link).toBeInViewport({ ratio: 1 });
});

test('B1a: keyboard, the first 12 tab stops on the start page are never hidden by the navigation', async ({
	page,
	startseite,
	browserName
}) => {
	// WebKit skips links on Tab by default (macOS setting), so the keyboard walk runs in Chromium
	test.skip(browserName === 'webkit', 'Tab skips links in WebKit by default');
	await page.setViewportSize({ width: 360, height: 640 });
	await startseite();
	for (let i = 0; i < 12; i++) {
		await page.keyboard.press('Tab');
		const r = await fokusFrei(page);
		expect(r.ok, `tab stop ${i + 1}: ${r.text}`).toBe(true);
	}
});

test('B3: overdue unit shows «Nachholen», a crystal and no play symbol; the card opens the details', async ({
	page,
	startseite
}) => {
	const dbName = process.env.DB_NAME;
	if (!dbName?.endsWith('_test')) throw new Error('Refusing to change a non-test database.');
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		const einheiten = client.db(dbName).collection('einheiten');
		await einheiten.updateMany(
			{ titel: 'Stabilität für Richtungswechsel' },
			{ $set: { wochentag: 'Mo' } }
		);
		await einheiten.updateMany({ titel: 'Antritt und Sprint' }, { $set: { wochentag: 'Di' } });
	} finally {
		await client.close();
	}
	await startseite();
	const karte = page.locator('a.einheit-karte.hervorgehoben');
	await expect(karte).toHaveCount(1);
	await expect(karte).toContainText('Nachholen · war am Montag geplant');
	await expect(karte.locator('.icon-naechste svg')).toHaveCount(1);
	await expect(page.getByRole('button', { name: /abspielen|wiedergeben|play/i })).toHaveCount(0);
	await karte.click();
	await expect(page).toHaveURL(/\/einheiten\/[0-9a-f]{24}$/);
});
