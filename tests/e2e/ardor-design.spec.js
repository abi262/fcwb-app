// ARDOR XI Pakete 13–15, cross-cutting checks: the Erwachen steps (no main navigation) with axe, the new
// pages at 320/360/375/390/412 px and on the desktop, 200 % text, keyboard use and reduced motion.
// Test database and sample data only.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function mitCharakter() {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne(
				{ _id: new ObjectId(SPIELER_IDS.fluegel) },
				{
					$set: {
						ardor: {
							charakter: { haupttyp: 'indra', nebentyp: 'aether', ursprung: 'indra' },
							erwachen: { status: 'fertig' },
							aussehen: { figur: 'f4', selbstGewaehlt: true },
							pakt: { besiegelt: true, art: 'klick' }
						}
					}
				}
			);
	} finally {
		await client.close();
	}
}

const NEUE_SEITEN = [
	'/profil',
	'/profil?ansicht=ganz',
	'/profil/entwicklung',
	'/profil/ziele',
	'/profil/sichtbarkeit',
	'/profil/bild',
	'/kabine',
	'/kabine?bereich=aura',
	'/kabine?bereich=sammlung',
	'/erwachen'
];

async function axe(page, pfad, probleme) {
	const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	for (const v of violations) probleme.push(`${pfad}: ${v.id} (${v.nodes.length})`);
}

test('all Erwachen steps without accessibility errors at 360 px', async ({ page }) => {
	test.setTimeout(240_000);
	await page.setViewportSize({ width: 360, height: 740 });
	const probleme = [];
	for (const s of [
		'',
		'?schritt=geschichte',
		'?schritt=szene',
		'?schritt=frage',
		'?schritt=spaeter'
	]) {
		await page.goto(`/erwachen${s}`);
		await axe(page, `/erwachen${s}`, probleme);
	}
	await mitCharakter();
	for (const s of ['figur', 'pakt', 'enthuellung', 'kraefte', 'evolution', 'mission']) {
		await page.goto(`/erwachen?schritt=${s}`);
		await expect(page.getByRole('heading', { level: 1 }).first(), s).toBeVisible();
		await axe(page, `/erwachen?schritt=${s}`, probleme);
	}
	expect(probleme).toEqual([]);
});

test('new pages fit 320, 375, 390 and 412 px and the desktop without horizontal scrolling', async ({
	page
}) => {
	test.setTimeout(240_000);
	await mitCharakter();
	const probleme = [];
	for (const breite of [320, 375, 390, 412, 1280]) {
		await page.setViewportSize({ width: breite, height: 800 });
		for (const pfad of NEUE_SEITEN) {
			await page.goto(pfad);
			// wait for hydration (SvelteKit's history update would interrupt the next goto)
			await page.waitForLoadState('networkidle');
			const b = await page.evaluate(() => document.documentElement.scrollWidth);
			if (b > breite) probleme.push(`${pfad} bei ${breite}: ${b} px`);
		}
	}
	expect(probleme).toEqual([]);
});

test('200 % text: the new pages stay readable without horizontal scrolling at 360 px', async ({
	page
}) => {
	test.setTimeout(180_000);
	await mitCharakter();
	await page.setViewportSize({ width: 360, height: 800 });
	const probleme = [];
	for (const pfad of NEUE_SEITEN) {
		await page.goto(pfad);
		await page.waitForLoadState('networkidle');
		await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
		const b = await page.evaluate(() => document.documentElement.scrollWidth);
		if (b > 360) probleme.push(`${pfad}: ${b} px`);
		await expect(page.getByRole('heading', { level: 1 }).first(), pfad).toBeAttached();
	}
	expect(probleme).toEqual([]);
});

test('keyboard: an aura is chosen and saved with Tab, arrows and Enter', async ({ page }) => {
	await page.goto('/kabine?bereich=aura');
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: /^Aether/ }).focus();
	await page.keyboard.press('ArrowDown');
	await expect(page.getByRole('radio', { name: /^Agni/ })).toBeChecked();
	await expect(page.getByRole('radio', { name: /^Agni/ })).toBeFocused();
	await page.getByRole('button', { name: 'Aura speichern' }).focus();
	await page.keyboard.press('Enter');
	await expect(page.getByText('Aura gespeichert.')).toBeVisible();
	await expect(page.getByRole('radio', { name: /^Agni/ })).toBeChecked();
});

test('reduced motion and «Effekte aus» stop the crystals and auras', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/kabine');
	const kristall = page.locator('.kristalle span').first();
	await expect(kristall).toBeAttached();
	expect(await kristall.evaluate((e) => getComputedStyle(e).animationName)).toBe('none');

	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto('/kabine?bereich=aura');
	await page.getByRole('radio', { name: 'Aus' }).check();
	await page.getByRole('button', { name: 'Effekte speichern' }).click();
	await expect(page.getByText('Effekte gespeichert.')).toBeVisible();
	await expect(page.locator('.kristalle')).toHaveCount(0);
});

test('without the local pictures every page shows a figure or drawing and no broken image', async ({
	page
}) => {
	test.setTimeout(120_000);
	await page.route('**/lokal/**', (r) => r.abort());
	await mitCharakter();
	const probleme = [];
	for (const pfad of [
		'/',
		...NEUE_SEITEN,
		'/erwachen?schritt=enthuellung',
		'/team?bereich=kader'
	]) {
		await page.goto(pfad);
		await page.waitForLoadState('networkidle');
		const kaputt = await page.evaluate(() =>
			[...document.images]
				.filter((i) => i.checkVisibility() && i.complete && i.naturalWidth === 0)
				.map((i) => i.src)
		);
		if (kaputt.length) probleme.push(`: ${kaputt.join(', ')}`);
		// a figure is a public picture (Paket 18 and 23, not local) or a drawing (SVG)
		const figuren =
			(await page.locator('svg').count()) +
			(await page.locator('.figur img, .motiv[data-quelle="illustration"] img').count());
		if (figuren === 0) probleme.push(`: keine Figur`);
	}
	expect(probleme).toEqual([]);
});
