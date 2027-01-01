// Exercise library (README 4.1.7): text always; a video only if the clip is released AND its file
// exists. The trainer released all three clips for the preview (20.12.2026), he can still withdraw
// single clips. The clip files are local only (gitignored, decision E3): where they are missing (CI,
// online preview), the test checks that the text guide stays and says "Video folgt."
import { MongoClient } from 'mongodb';
import { test, expect } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

const CLIPS = [
	{ id: 'wandliegestuetz', titel: 'Wandliegestütz' },
	{ id: 'stuhl-aufstehen', titel: 'Aufstehen vom Stuhl' },
	{ id: 'hueftbruecke', titel: 'Hüftbrücke' }
];

test('360 px: all three released clips show with the poster of the same name, or the text', async ({
	page,
	request
}) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/uebungen');
	// Paket 29: the clips are one part of the library now (below the exercises with instructions)
	await expect(
		page.getByRole('list', { name: 'Kurzübungen mit Video' }).getByRole('heading')
	).toHaveText(CLIPS.map((c) => c.titel));
	await expect(page.getByText('Hände an Wand · Körper bleibt in einer Linie')).toBeVisible();
	await expect(page.getByText('noch nicht vom Trainer freigegeben')).toHaveCount(0);
	let dateien = 0;
	for (const c of CLIPS) {
		const karte = page.locator(`#${c.id}`);
		const dateiDa = (await request.head(`/videos/uebungen/${c.id}.mp4`)).ok();
		if (dateiDa) {
			dateien++;
			const video = karte.getByLabel(`Video: ${c.titel}`);
			await expect(video).toBeVisible();
			await expect(video).toHaveAttribute('poster', `/videos/uebungen/${c.id}.webp`);
			await expect(video.locator('source')).toHaveAttribute('src', `/videos/uebungen/${c.id}.mp4`);
		} else {
			await expect(karte.locator('video')).toHaveCount(0);
			await expect(karte.getByText('Video folgt.')).toBeVisible();
		}
	}
	await expect(page.locator('video')).toHaveCount(dateien);
	const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
	expect(ueberlauf).toBeLessThanOrEqual(0);
});

test('the trainer withdraws one clip: text only for it, the others stay; release again', async ({
	page
}) => {
	await page.goto('/trainer/videos');
	await expect(page.getByText('✓ Freigegeben')).toHaveCount(3);
	const karte = page.locator('li.clip', { hasText: 'Hüftbrücke' });
	await karte.getByRole('button', { name: 'Freigabe zurückziehen' }).click();
	await expect(page.getByRole('status')).toContainText('wieder ein Entwurf');

	await page.goto('/uebungen');
	await expect(page.locator('#hueftbruecke video')).toHaveCount(0);
	await expect(page.getByText('noch nicht vom Trainer freigegeben')).toHaveCount(1);
	await expect(page.getByText('Füsse bleiben am Boden · Hüfte ruhig absenken')).toBeVisible();

	await page.goto('/trainer/videos');
	await page.getByRole('button', { name: '«Hüftbrücke» freigeben' }).click();
	await expect(page.getByRole('status')).toContainText('«Hüftbrücke» ist freigegeben.');
	await page.goto('/uebungen');
	await expect(page.getByText('noch nicht vom Trainer freigegeben')).toHaveCount(0);
});

test('Übung im Detail: Aufbau, Fehler, Varianten und Videolink ohne Anfrage vor dem Tippen', async ({
	page
}) => {
	const extern = [];
	page.on('request', (r) => /fifatrainingcentre/.test(r.url()) && extern.push(r.url()));
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('einheiten')
			.updateOne(
				{ titel: 'Stabilität für Richtungswechsel' },
				{ $set: { uebungId: 'stabilitaet-richtungswechsel' } }
			);
	} finally {
		await client.close();
	}
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('/');
	await page
		.getByRole('link', { name: /Stabilität für Richtungswechsel/ })
		.last()
		.click();
	const details = page.getByRole('region', { name: 'Übung im Detail' });
	for (const text of ['Aufbau', 'Umfang', 'Typische Fehler', 'Leichter', 'Schwerer']) {
		await expect(details.getByText(text, { exact: true })).toBeVisible();
	}
	await expect(details.getByText('2. Hüfte heben')).toBeVisible();
	await expect(details.getByText('Entwurf: vom Trainer noch nicht geprüft.')).toBeVisible();
	const link = details.getByRole('link', { name: /Video beim FIFA Training Centre/ });
	await expect(link).toHaveAttribute('rel', /noopener/);
	await expect(page.locator('iframe')).toHaveCount(0);
	expect(extern).toEqual([]);
	expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
});
