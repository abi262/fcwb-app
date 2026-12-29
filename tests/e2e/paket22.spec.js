// Paket 22: start page after the approved draft (variant D), orientation on request, glute bridge in
// pictures. Test database only.
import AxeBuilder from '@axe-core/playwright';
import { MongoClient, ObjectId } from 'mongodb';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { test, expect, SPIELER_IDS } from './fixtures.js';

const keineAxeFehler = async (page) => {
	const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(violations.map((v) => `${v.id} (${v.nodes.length})`)).toEqual([]);
};

const breite = (page) => page.evaluate(() => document.documentElement.scrollWidth);

// The width of the system font differs per device. Verdana is as wide as the font of the Linux CI, so a line
// that only wraps there is found on every computer (CI failure of 29.12.2026).
for (const breiteSchrift of [false, true])
	test(`Startseite: Bild, Slogan und beide Wege in der ersten Ansicht auf kleinen Handys${breiteSchrift ? ', breite Schrift' : ''}`, async ({
		page,
		context
	}) => {
		await context.clearCookies();
		await page.emulateMedia({ reducedMotion: 'reduce' });
		for (const [w, h] of [
			[320, 568],
			[360, 640],
			[390, 844]
		]) {
			await page.setViewportSize({ width: w, height: h });
			await page.goto('/wer-bist-du');
			if (breiteSchrift)
				await page.addStyleTag({
					content: 'body, button { font-family: Verdana, "DejaVu Sans", sans-serif !important; }'
				});
			for (const ziel of [
				page.getByRole('heading', { level: 1, name: 'Dein Spiel. Dein Aufstieg.' }),
				page.getByRole('button', { name: 'Meine Reise starten' }),
				page.locator('summary', { hasText: 'App direkt ausprobieren' }),
				page.getByRole('link', { name: 'Trainer-Bereich' })
			]) {
				await expect(ziel).toBeInViewport({ ratio: 1 });
			}
			// slogan in exactly two lines
			const zeilen = await page.locator('h1 .zeile').evaluateAll((l) =>
				l.map((z) => {
					const r = document.createRange();
					r.selectNodeContents(z);
					return new Set([...r.getClientRects()].map((b) => Math.round(b.top))).size;
				})
			);
			expect(zeilen, `${w} px`).toEqual([1, 1]);
			expect(await breite(page)).toBe(w);
		}
		const bild = page.locator('img[src="/ardor22/start-spieler.webp"]').first();
		expect(await bild.evaluate((b) => b.complete && b.naturalWidth)).toBe(852);
	});

test('Startseite: Bewegung endet nach höchstens 5 Sekunden und ist abschaltbar', async ({
	page,
	context
}) => {
	const bewegung = () =>
		page.evaluate(() => {
			const alle = document
				.querySelector('main')
				.getAnimations({ subtree: true })
				.map((a) => a.effect.getComputedTiming());
			return { anzahl: alle.length, ende: Math.max(0, ...alle.map((t) => Number(t.endTime))) };
		});
	await context.clearCookies();
	await page.goto('/wer-bist-du', { waitUntil: 'commit' });
	await page.locator('.partikel').first().waitFor({ state: 'attached' });
	// the elements can exist before their styles are applied: wait until the animations have started
	let an;
	await expect(async () => {
		an = await bewegung();
		expect(an.anzahl).toBeGreaterThan(5);
	}).toPass({ timeout: 4000, intervals: [50] });
	expect(an.ende).toBeLessThanOrEqual(5000);
	// usable at once, while the light still moves
	await expect(page.getByRole('button', { name: 'Meine Reise starten' })).toBeEnabled();

	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/wer-bist-du');
	expect((await bewegung()).anzahl).toBe(0);
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await context.addCookies([
		{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: page.url().split('/wer')[0] }
	]);
	await page.goto('/mehr');
	await page.getByRole('button', { name: 'Bewegung ausschalten' }).click();
	await expect(page.getByText('Bewegung: aus')).toBeVisible();
	await page.goto('/wer-bist-du');
	expect((await bewegung()).anzahl).toBe(0);
});

test('Startseite: Tastatur, 200 % Text und axe mit geöffneten Beispielprofilen', async ({
	page,
	context
}) => {
	await context.clearCookies();
	await page.setViewportSize({ width: 360, height: 740 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/wer-bist-du');
	await page.waitForLoadState('networkidle');
	const profile = page.locator('summary', { hasText: 'App direkt ausprobieren' });
	await profile.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('button', { name: /Torwart mit Trainingsplan/ })).toBeVisible();
	await keineAxeFehler(page);
	await page.addStyleTag({ content: 'html { font-size: 200% }' });
	expect(await breite(page)).toBe(360);
	await page.getByRole('button', { name: 'Meine Reise starten' }).focus();
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/einfuehrung/);
});

test('Startseite: mit eigener Demo kommt «Fortsetzen» zuerst, nichts wird zurückgesetzt', async ({
	page,
	context
}) => {
	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await page.waitForLoadState('networkidle');
	await page.getByText('App direkt ausprobieren').click();
	await page.getByRole('button', { name: /Torwart mit Trainingsplan/ }).click();
	await expect(page).toHaveURL(/\/$/);
	const id = (await context.cookies()).find((c) => c.name === 'fcwb_spieler').value;

	await page.goto('/wer-bist-du');
	await expect(page.locator('main button:visible').first()).toHaveText(/Demo fortsetzen/);
	await expect(page.getByRole('button', { name: 'Meine Reise starten' })).toBeHidden();
	await page.locator('summary', { hasText: 'Neue Demo starten' }).click();
	await expect(page.getByText('Deine bisherige Demo wird dabei gelöscht.')).toBeVisible();
	await page.getByRole('button', { name: 'Demo fortsetzen' }).click();
	await expect(page).toHaveURL(/\/$/);
	expect((await context.cookies()).find((c) => c.name === 'fcwb_spieler').value).toBe(id);
});

test('«Wo finde ich was?» öffnet sich nur auf Wunsch und führt zu allen Bereichen', async ({
	page,
	startseite
}) => {
	await startseite();
	await expect(page.getByRole('heading', { name: 'Wo finde ich was?' })).toHaveCount(0);
	await page.getByRole('link', { name: 'Wo finde ich was?' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Wo finde ich was?' })).toBeVisible();
	const ziele = await page
		.getByRole('main')
		.getByRole('link')
		.evaluateAll((l) => l.map((a) => a.getAttribute('href')));
	expect(ziele.length).toBeGreaterThan(10);
	for (const ziel of ziele) expect((await page.request.get(ziel)).status(), ziel).toBe(200);
});

test('Hüftheben in drei Bildern bei der Einheit, im Timer, in der Bibliothek und beim Trainer', async ({
	page
}) => {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	let id;
	try {
		const einheiten = client.db(process.env.DB_NAME).collection('einheiten');
		const e = await einheiten.findOne({ spielerId: SPIELER_IDS.fluegel, status: 'offen' });
		id = String(e._id);
		await einheiten.updateOne(
			{ _id: new ObjectId(id) },
			{
				$set: {
					uebungId: 'einbeinkraft-zuhause',
					schritte: ['3 × 12 Hüftheben auf dem Rücken, oben 2 Sekunden halten.', 'Dehnen']
				}
			}
		);
	} finally {
		await client.close();
	}
	const bilder = page.getByRole('img', { name: /^Seitenansicht: / });
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto(`/einheiten/${id}`);
	await expect(page.getByRole('heading', { name: 'Hüftheben in 3 Bildern' })).toBeVisible();
	await expect(bilder).toHaveCount(3);
	await expect(page.getByText('Die Haltung prüft der Trainer noch.')).toBeVisible();
	expect(await breite(page)).toBe(320);
	await keineAxeFehler(page);

	await page.goto(`/einheiten/${id}/training`);
	await page.getByText('Bewegung in 3 Bildern').click();
	await expect(bilder.first()).toBeVisible();
	await page.goto('/uebungen');
	await expect(bilder).toHaveCount(3);
	await page.goto('/trainer/videos');
	await page.getByText('Bildfolge der Spieler ansehen').click();
	await expect(bilder.first()).toBeVisible();
	await keineAxeFehler(page);
});
