// Screenshots of Paket 19 (final check of every main tab, first view at 360 × 740) for the documentation.
// Not part of the normal test run. Run: $env:SCREENSHOTS=1; npx playwright test screenshots-paket19 --project=iphone
// Production build, local test database fcwbDB_test, sample players only (no personal data or pictures).
import { test } from './fixtures.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots/ardor-xi-19';
const SEITEN = [
	['01-heute', '/'],
	['02-training', '/training'],
	['03-saisonreise', '/training/saisonreise'],
	['04-team', '/team'],
	['05-team-spieltag', '/team?bereich=spieltag'],
	['06-profil', '/profil'],
	['07-kabine', '/kabine'],
	['08-trainer', '/trainer'],
	['09-trainer-woche', '/trainer/woche'],
	['10-trainer-aufstellung', '/trainer/aufstellung'],
	['11-trainer-einsaetze', '/trainer/einsaetze'],
	['12-trainer-live', '/trainer/live']
];

test('Screenshots Paket 19: erste Ansicht jedes Hauptreiters bei 360 px', async ({ page }) => {
	test.setTimeout(240_000);
	await page.setViewportSize({ width: 360, height: 740 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	for (const [name, pfad] of SEITEN) {
		await page.goto(pfad);
		await page.waitForLoadState('networkidle');
		await page.screenshot({ path: `${ordner}/${name}.png` });
	}
});
