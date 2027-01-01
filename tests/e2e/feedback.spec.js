// Extension 4.1.1: feedback on a completed unit, visible for the trainer
import { test, expect } from './fixtures.js';

const MONTAG = 'Lockerer Ausdauerlauf'; // already "erledigt" in the seed

async function oeffneErledigteEinheit(page, startseite) {
	await startseite();
	await page.getByRole('link', { name: new RegExp(MONTAG) }).click();
	await expect(page.getByText('Als erledigt markiert')).toBeVisible();
	await page.waitForLoadState('networkidle');
}

test('Feedback geben: Trainer sieht Bewertung und Kommentar', async ({ page, startseite }) => {
	await oeffneErledigteEinheit(page, startseite);

	// Without a rating: clear message, comment is kept
	await page.getByLabel(/Kommentar/).fill('Tempo war zu hoch');
	await page.getByRole('button', { name: 'Feedback senden' }).click();
	await expect(page.getByText('Bitte wähle, wie die Übung für dich war.')).toBeVisible();
	await expect(page.getByLabel(/Kommentar/)).toHaveValue('Tempo war zu hoch');
	// The error answer is a new page: wait for hydration before the next click (WebKit, see trainer.spec.js)
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Zu schwer' }).check();
	await page.getByRole('button', { name: 'Feedback senden' }).click();
	await expect(page.getByRole('status')).toContainText(`Danke! Dein Feedback zu «${MONTAG}»`);
	await expect(page.getByRole('radio', { name: 'Zu schwer' })).toBeChecked();

	await page.goto('/trainer?bereich=planung');
	await expect(page.getByText('Feedback: Zu schwer – «Tempo war zu hoch»')).toBeVisible();
});

test('Feedback-Link in der Meldung nach dem Erledigen', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await page.getByRole('link', { name: 'Wie war die Übung? Feedback geben' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Antritt und Sprint' })).toBeVisible();
	await expect(page.getByRole('radiogroup', { name: 'Wie war die Übung für dich?' })).toBeVisible();
});

test('Wieder offen: Feedback verschwindet, kein Formular bei offenen Einheiten', async ({
	page,
	startseite
}) => {
	await oeffneErledigteEinheit(page, startseite);
	await page.getByRole('radio', { name: 'Passend' }).check();
	await page.getByRole('button', { name: 'Feedback senden' }).click();
	await expect(page.getByRole('status')).toContainText('Danke!');

	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await page.getByRole('link', { name: new RegExp(MONTAG) }).click();
	// wait for the unit page: the check below is also true on the start page, and the next goto
	// interrupted the open navigation in WebKit
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	await expect(page.getByRole('button', { name: 'Feedback senden' })).toHaveCount(0);
	await page.goto('/trainer?bereich=planung');
	await expect(page.getByText('Feedback:')).toHaveCount(0);
});
