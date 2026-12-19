// Exercise library (README 4.1.7): text by default; draft clips and missing files show no video.
import { test, expect } from './fixtures.js';

test('library shows the three exercises as text and no video while clips are drafts', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/uebungen');
	await expect(page.getByRole('heading', { level: 2 })).toHaveText([
		'Wandliegestütz',
		'Aufstehen vom Stuhl',
		'Hüftbrücke'
	]);
	await expect(page.getByText('Hände an Wand · Körper bleibt in einer Linie')).toBeVisible();
	await expect(page.locator('video')).toHaveCount(0);
	await expect(page.getByText('noch nicht vom Trainer freigegeben')).toHaveCount(3);
	const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
	expect(ueberlauf).toBeLessThanOrEqual(0);
});

test('the expected video files are not there yet', async ({ request }) => {
	const antwort = await request.head('/videos/uebungen/wandliegestuetz.mp4');
	expect(antwort.ok()).toBe(false);
});
