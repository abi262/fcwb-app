// Screenshots for the README (not part of the normal test run).
// Run: $env:SCREENSHOTS=1; npx playwright test screenshots --project=iphone
import { test, expect, SPIELER_IDS, gemeinsameSpieler } from './fixtures.js';
import { bereinigeUri, seedDatabase } from '../../scripts/seed-data.js';

test.skip(!process.env.SCREENSHOTS, 'only on request (SCREENSHOTS=1)');

const ordner = 'docs/screenshots';

test('Screenshots der wichtigsten Screens', async ({ page }) => {
	// Sample data with the normal player name (still the test database)
	await seedDatabase(bereinigeUri(process.env.DB_URI), process.env.DB_NAME);
	const foto = (name) => page.screenshot({ path: `${ordner}/${name}.png`, fullPage: true });
	// No celebration animation in the pictures (it would be caught half-transparent)
	await page.emulateMedia({ reducedMotion: 'reduce' });

	await page.goto('/');
	await foto('1-wochenuebersicht');

	await page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Stabilität für Richtungswechsel'
	);
	await foto('2-detail-offen');

	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await page.getByRole('status').waitFor();
	await foto('3-meldung-rueckgaengig');

	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.getByRole('button', { name: 'Auslassen', exact: true }).click();
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await expect(page.getByRole('button', { name: 'Wieder als offen markieren' })).toBeVisible();
	await foto('4-detail-ausgelassen');

	await page.goto('/trainer');
	await foto('5-trainer-bereich');

	await page.goto('/trainer/neu');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Einheit speichern' }).click();
	await page.getByRole('alert').waitFor();
	await page.evaluate(() => window.scrollTo(0, 0));
	await foto('6-formular-fehler');

	await page.goto('/gibt-es-nicht');
	await foto('7-fehlerseite');
});

// Extension 4.1.1 (level, own activity, feedback)
test('Screenshots der Erweiterung', async ({ page }) => {
	await seedDatabase(bereinigeUri(process.env.DB_URI), process.env.DB_NAME);
	const foto = (name) => page.screenshot({ path: `${ordner}/${name}.png`, fullPage: true });
	// No celebration animation in the pictures (it would be caught half-transparent)
	await page.emulateMedia({ reducedMotion: 'reduce' });

	// Level-up: completing the Wednesday unit reaches level 3 (seed: 235 XP)
	await page.goto('/');
	await page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(page.getByText('Wow, du bist aufgestiegen!')).toBeVisible();
	await foto('8-levelaufstieg');

	await page.goto('/fortschritt');
	await foto('9-fortschritt');

	await page.goto('/');
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.getByRole('link', { name: 'Andere Aktivität eintragen' }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Gym' }).check();
	await page.getByLabel(/Dauer/).fill('60');
	await page.getByLabel(/Notiz/).fill('Beine und Rumpf');
	await foto('10-eigene-aktivitaet');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	await expect(page.getByRole('status')).toContainText('+60 XP');

	await page.getByRole('link', { name: /Lockerer Ausdauerlauf/ }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Zu schwer' }).check();
	await page.getByLabel(/Kommentar/).fill('Tempo war zu hoch');
	await page.getByRole('button', { name: 'Feedback senden' }).click();
	await expect(page.getByRole('status')).toContainText('Danke!');
	// Viewport only: in a full-page picture the sticky action bar would cover the middle
	await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
	await page.screenshot({ path: `${ordner}/11-feedback.png` });

	await page.goto('/trainer');
	await foto('12-trainer-rueckmeldungen');
});

// Extension 4.1.2 (training plans by profile and position)
test('Screenshots der Trainingspläne', async ({ page, context }) => {
	await seedDatabase(bereinigeUri(process.env.DB_URI), process.env.DB_NAME);
	const foto = (name) => page.screenshot({ path: `${ordner}/${name}.png`, fullPage: true });
	await page.emulateMedia({ reducedMotion: 'reduce' });

	await context.clearCookies();
	await page.goto('/wer-bist-du');
	await gemeinsameSpieler(page);
	await foto('13-wer-bist-du');

	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Stürmer Test' }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Sturm' }).check();
	await page.getByRole('checkbox', { name: 'Draussen' }).check();
	await foto('14-profil');

	await page.goto(`/trainer/spieler/${SPIELER_IDS.verteidiger}`);
	await foto('15-plan-zuweisen');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Plan zuweisen' }).click();
	await page.getByRole('status').waitFor();
	await foto('16-trainingsplan-wochen');

	await page.goto(`/trainer/spieler/${SPIELER_IDS.verteidiger}/woche/1?q=Nordic`);
	await page.getByRole('radio', { name: /Montag ersetzen/ }).check();
	await page.getByRole('radio', { name: /Nordic Hamstring/ }).check();
	await foto('17-uebung-tauschen');

	await page.goto('/wer-bist-du');
	await gemeinsameSpieler(page);
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Torwart Test' }).click();
	await page.getByText('Hallo Torwart Test').waitFor();
	await foto('18-spieler-woche-mit-plan');
	await page
		.getByRole('link', { name: /Reaktion|Sprungkraft|Rumpf|Copenhagen|Stütz/ })
		.first()
		.click();
	await page.getByText('Basierend auf:').waitFor();
	await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
	await page.screenshot({ path: `${ordner}/19-uebung-mit-quelle.png` });
});
