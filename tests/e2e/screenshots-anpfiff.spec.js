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

	// Paket 08 (20.12.2026)
	await page.goto('/');
	await foto('13-naechste-aufgabe', false); // first screen only
	await page.goto('/team');
	await foto('14-team');
	await page.goto('/fortschritt');
	await foto('15-verlauf-tagebuch');
	await page.goto('/profil');
	await foto('16-profil', false);
	await page.goto('/trainer/woche/1');
	await page.getByText('Frühere Vorlage Paket 06', { exact: true }).click();
	await foto('17-trainer-vorschlaege');
	await page.goto('/trainer');
	await foto('18-trainer-verlauf');
	await page.goto(`${detail}/training`);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Nächster Schritt' }).click();
	await expect(page.locator('.schritte li').nth(1)).toHaveAttribute('aria-current', 'step');
	await page.waitForTimeout(300); // let the browser repaint before the picture
	await foto('19-timer-schritte', false);
	await page.goto(`${detail}/ersatz`);
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('35');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	await page.waitForURL(/meldung=ersetzt/);
	await page.goto('/');
	await page.getByText('Ersetzt · Privates Turnier · 35 Min.').scrollIntoViewIfNeeded();
	await foto('20-ersetzt-turnier', false);

	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto('/');
	await foto('12-woche-desktop');
});
