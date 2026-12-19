// Screenshots of the Anpfiff preview for the README (not part of the normal test run).
// Run: $env:SCREENSHOTS=1; npx playwright test screenshots-anpfiff --project=iphone
// Test database with the sample player "Testspieler"; the Runde-2 pictures in docs/screenshots stay.
import { test, expect } from './fixtures.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots/anpfiff';

test('Screenshots der Anpfiff-Vorschau bei 360 px und am Desktop', async ({ page }) => {
	test.setTimeout(180_000);
	await page.setViewportSize({ width: 360, height: 740 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	const foto = (name, fullPage = true) =>
		page.screenshot({ path: `${ordner}/${name}.png`, fullPage });

	// trainer releases week 5 first (trainer → player flow)
	await page.goto('/trainer/woche/5');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: /Entwurf speichern/ }).click();
	await foto('10-trainer-teamwoche-vorschau');
	await page.getByRole('button', { name: 'Woche 5 freigeben' }).click();
	await page.waitForURL(/meldung=freigegeben/);

	await page.goto('/');
	await foto('01-woche');

	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	const detail = page.url();
	await foto('02-einheit', false); // sticky action bar: screen only
	await page.goto(`${detail}/training`);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Training starten' }).click();
	await page.getByRole('button', { name: 'Pause' }).click();
	await foto('03-timer-pause');
	await page.goto(`${detail}/ersatz`);
	await foto('04-andere-aktivitaet');

	await page.goto('/woche/quiz');
	await foto('05-wochenquiz');
	await page.goto('/kabine');
	await foto('06-kabine', false);
	await page.goto('/profil/karte');
	await foto('07-spielerkarte');
	await page.goto('/mehr');
	await foto('08-mehr');
	await page.goto('/uebungen');
	await expect(page.getByRole('heading', { name: 'Hüftbrücke' })).toBeVisible();
	// before any clip release: the clip pictures stay out of the public repository (E3)
	await foto('09-uebungen');
	await page.goto('/trainer/videos');
	await foto('11-trainer-videos');

	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto('/');
	await foto('12-woche-desktop');
});
