// Extension 4.1.1: own activity instead of the planned unit (status "Ersetzt")
import AxeBuilder from '@axe-core/playwright';
import { test, expect, wochenstand } from './fixtures.js';

const FREITAG = 'Antritt und Sprint';

// Open the replacement form of the Friday unit and wait for hydration (see trainer.spec.js)
async function oeffneErsatz(page, startseite) {
	await startseite();
	await page.getByRole('link', { name: new RegExp(FREITAG) }).click();
	await page.getByRole('link', { name: 'Stattdessen etwas anderes gemacht?' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Eigene Aktivität' })).toBeVisible();
	await page.waitForLoadState('networkidle');
}

test('Eigene Aktivität eintragen: zählt im Wochenstand, Trainer sieht sie', async ({
	page,
	startseite
}) => {
	await oeffneErsatz(page, startseite);
	// Opening the form is navigation only
	await page.getByRole('link', { name: '← Zur Einheit' }).click();
	await expect(page.getByText('Offen', { exact: true })).toBeVisible();
	await page.getByRole('link', { name: 'Stattdessen etwas anderes gemacht?' }).click();
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Gym' }).check();
	await page.getByLabel(/Dauer/).fill('60');
	await page.getByLabel(/Notiz/).fill('Beine und Rumpf');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	await expect(page).toHaveURL(/\/\?meldung=ersetzt/);
	await expect(page.getByRole('status')).toContainText(
		`Eingetragen: Deine eigene Aktivität ersetzt «${FREITAG}». +60 XP.`
	);
	await expect(wochenstand(page)).toContainText('2 von 3');
	await expect(page.getByRole('link', { name: new RegExp(FREITAG) })).toContainText('Ersetzt');

	await page.goto('/trainer');
	await expect(page.getByText('Stattdessen: Gym, 60 Min. – «Beine und Rumpf»')).toBeVisible();
	await expect(wochenstand(page)).toContainText('2 von 3');
});

test('Ersetzen lässt sich rückgängig machen', async ({ page, startseite }) => {
	await oeffneErsatz(page, startseite);
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('240');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	// Capped at 90 XP per activity
	await expect(page.getByRole('status')).toContainText('+90 XP.');
	await page.getByRole('button', { name: 'Rückgängig' }).click();

	await expect(wochenstand(page)).toContainText('1 von 3');
	await expect(page.getByRole('link', { name: new RegExp(FREITAG) })).toContainText('Offen');
	await page.goto('/trainer');
	await expect(page.getByText('Stattdessen:')).toHaveCount(0);
});

test('Formular prüft die Eingaben und behält sie', async ({ page, startseite }) => {
	await oeffneErsatz(page, startseite);
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (2)');
	await expect(page.getByText('Bitte wähle, was du stattdessen gemacht hast.')).toBeVisible();
	await expect(page.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true');
	await expect(page.getByRole('radio', { name: 'Fussball / Match' })).toBeFocused();
	await page.waitForLoadState('networkidle'); // new page after the error: wait for hydration

	await page.getByRole('radio', { name: 'Etwas anderes' }).check();
	await page.getByLabel(/Dauer/).fill('30');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	await expect(page.getByText('Bitte beschreibe kurz, was du gemacht hast')).toBeVisible();
	await expect(page.getByRole('radio', { name: 'Etwas anderes' })).toBeChecked();
	await expect(page.getByLabel(/Dauer/)).toHaveValue('30');
	await expect(page.getByLabel(/Was genau/)).toBeFocused();
});

test('Ersatz-Formular ohne Barrierefreiheits-Fehler', async ({ page, startseite }) => {
	await oeffneErsatz(page, startseite);
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
});
