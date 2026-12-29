// Workflow C: the trainer creates and edits a unit (with server-side validation)
import { test, expect, TEST_SPIELER } from './fixtures.js';

// Wait until Svelte has taken over the page (hydration). On the slower WebKit/iPhone,
// text typed before that is reset (finding from the first test run, see docs/ki-einsatz.md).
async function oeffneFormular(page, pfad) {
	await page.goto(pfad);
	await page.waitForLoadState('networkidle');
}

test('Leeres Formular zeigt verständliche Fehlermeldungen', async ({ page }) => {
	await oeffneFormular(page, '/trainer/neu');
	await page.getByRole('button', { name: 'Einheit speichern' }).click();

	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (6)');
	await expect(page.getByText('Bitte gib einen Titel mit mindestens 3 Zeichen ein.')).toBeVisible();
	await expect(page.getByText('Bitte wähle einen Wochentag.')).toBeVisible();
	await expect(page.getByText('Bitte gib mindestens einen Schritt an.')).toBeVisible();
	// The error is linked to the field for screen readers, and the focus is on the first wrong field
	await expect(page.getByLabel(/Titel/)).toHaveAttribute('aria-invalid', 'true');
	await expect(page.getByLabel(/Titel/)).toBeFocused();
});

test('Fehleingaben bleiben erhalten', async ({ page }) => {
	await oeffneFormular(page, '/trainer/neu');
	await page.getByLabel(/Titel/).fill('Kurzer Test');
	await page.getByLabel(/Dauer/).fill('200');
	await page.getByRole('button', { name: 'Einheit speichern' }).click();

	await expect(
		page.getByText('Bitte gib eine ganze Zahl zwischen 5 und 120 Minuten ein.')
	).toBeVisible();
	await expect(page.getByLabel(/Titel/)).toHaveValue('Kurzer Test');
	await expect(page.getByLabel(/Dauer/)).toHaveValue('200');
});

test('Neue Einheit erfassen und bearbeiten', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: 'Trainer-Bereich' }).click();
	await page.getByRole('link', { name: 'Planung', exact: true }).click();
	await page.getByRole('link', { name: '+ Neue Einheit erfassen' }).click();
	await page.waitForLoadState('networkidle');

	await page.getByLabel(/Titel/).fill('Koordinationsleiter');
	await page.getByLabel(/Wochentag/).selectOption({ label: 'Samstag' });
	await page.getByLabel(/Dauer/).fill('10');
	await page.getByLabel(/^Ort/).fill('Zuhause');
	await page.getByLabel(/Ziel der Einheit/).fill('Schnelle Füsse für enge Situationen.');
	await page
		.getByLabel('Schritt 1 (Pflichtfeld)')
		.fill('3 × 30 Sekunden Skippings auf der Stelle.');
	await page.getByRole('button', { name: 'Einheit speichern' }).click();

	await expect(page).toHaveURL(/\/trainer\?meldung=erstellt/);
	await expect(page.getByRole('status')).toContainText(
		'Die Einheit «Koordinationsleiter» wurde erfasst.'
	);
	await expect(page.getByText('Samstag · 10 Min. · Zuhause')).toBeVisible();

	// Edit: the form is pre-filled, the change is saved
	await page.getByRole('link', { name: /Bearbeiten.*Koordinationsleiter/ }).click();
	await page.waitForLoadState('networkidle');
	await expect(page.getByLabel(/Titel/)).toHaveValue('Koordinationsleiter');
	await page.getByLabel(/Dauer/).fill('15');
	await page.getByRole('button', { name: 'Änderungen speichern' }).click();

	await expect(page.getByRole('status')).toContainText(
		'Die Änderungen an «Koordinationsleiter» wurden gespeichert.'
	);
	await expect(page.getByText('Samstag · 15 Min. · Zuhause')).toBeVisible();

	// The new unit also appears in the player's weekly overview
	await page.getByRole('link', { name: 'Zur Spieleransicht' }).click();
	await expect(page.getByRole('link', { name: /Koordinationsleiter/ })).toBeVisible();
});

test('Einheit löschen nur nach Bestätigung', async ({ page }) => {
	await page.goto('/trainer?bereich=planung');
	await page.getByRole('link', { name: /Bearbeiten.*Antritt und Sprint/ }).click();
	await page.getByRole('link', { name: 'Einheit löschen …' }).click();
	await expect(page.getByRole('heading', { name: /wirklich löschen\?/ })).toBeVisible();

	await page.getByRole('button', { name: 'Ja, endgültig löschen' }).click();

	await expect(page.getByRole('status')).toContainText(
		'Die Einheit «Antritt und Sprint» wurde gelöscht.'
	);
	await expect(page.getByText('Antritt und Sprint', { exact: true })).toHaveCount(0);
});

test('K4: das Formular sagt beim Erfassen und Bearbeiten, für wen die Einheit gilt', async ({
	page
}) => {
	await page.goto('/trainer?bereich=planung');
	await expect(page.getByText(`Einzeln geplant für ${TEST_SPIELER}.`)).toBeVisible();
	await page.getByRole('link', { name: '+ Neue Einheit erfassen' }).click();
	await expect(page.getByText(`Diese Einheit gilt für ${TEST_SPIELER}.`)).toBeVisible();
	await page.goto('/trainer?bereich=planung');
	await page
		.getByRole('link', { name: /^Bearbeiten/ })
		.first()
		.click();
	await expect(page.getByText(`Diese Einheit gilt für ${TEST_SPIELER}.`)).toBeVisible();
});
