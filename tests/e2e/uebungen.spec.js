// Exercise library (README 4.1.7): text by default; a video only after the trainer's release AND
// when its file exists. The clip files are local only (gitignored, decision E3): where they are
// missing (CI), the release test checks that the text stays and says "Video folgt."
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
	// drafts never show a video, even if the file is there
	await expect(page.locator('video')).toHaveCount(0);
	await expect(page.getByText('noch nicht vom Trainer freigegeben')).toHaveCount(3);
	const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
	expect(ueberlauf).toBeLessThanOrEqual(0);
});

test('360 px: after the release of one clip, its poster and clip show; the others stay text', async ({
	page,
	request
}) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto('/trainer/videos');
	await page.getByRole('button', { name: '«Hüftbrücke» freigeben' }).click();
	await expect(page.getByRole('status')).toContainText('«Hüftbrücke» ist freigegeben.');

	await page.goto('/uebungen');
	const karte = page.locator('#hueftbruecke');
	await expect(karte.getByText('Füsse bleiben am Boden · Hüfte ruhig absenken')).toBeVisible();
	const dateiDa = (await request.head('/videos/uebungen/hueftbruecke.mp4')).ok();
	if (dateiDa) {
		const video = karte.getByLabel('Video: Hüftbrücke');
		await expect(video).toBeVisible();
		await expect(video).toHaveAttribute('poster', '/videos/uebungen/hueftbruecke.webp');
		await expect(video.locator('source')).toHaveAttribute(
			'src',
			'/videos/uebungen/hueftbruecke.mp4'
		);
	} else {
		await expect(karte.locator('video')).toHaveCount(0);
		await expect(karte.getByText('Video folgt.')).toBeVisible();
	}
	await expect(page.locator('video')).toHaveCount(dateiDa ? 1 : 0);
	await expect(page.getByText('noch nicht vom Trainer freigegeben')).toHaveCount(2);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);

	// withdraw: text only again
	await page.goto('/trainer/videos');
	await page.getByRole('button', { name: 'Freigabe zurückziehen' }).click();
	await expect(page.getByRole('status')).toContainText('wieder ein Entwurf');
	await page.goto('/uebungen');
	await expect(page.locator('video')).toHaveCount(0);
});
