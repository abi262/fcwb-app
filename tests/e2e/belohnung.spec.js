// Extension 4.1.1: XP, level, weekly streak, badges and pause week
// Seed: 235 XP (level 2 "Aufwärmen"), streak of 2 weeks; the Wednesday unit takes 15 minutes.
import AxeBuilder from '@axe-core/playwright';
import { test, expect, wochenstand } from './fixtures.js';

const MITTWOCH = 'Stabilität für Richtungswechsel';

function levelKarte(page) {
	return page.getByRole('region', { name: /Level \d/ });
}

test('Erledigen gibt XP und feiert den Levelaufstieg, Rückgängig nimmt ihn zurück', async ({
	page,
	startseite
}) => {
	await startseite();
	await expect(levelKarte(page)).toContainText('Level 2 · Aufwärmen');
	await expect(levelKarte(page)).toContainText('135 von 150 XP bis Level 3 «Im Spiel»');
	await expect(levelKarte(page)).toContainText('Serie: 2 Wochen');
	await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '135');

	await page.getByRole('link', { name: new RegExp(MITTWOCH) }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();

	const meldung = page.getByRole('status');
	await expect(meldung).toContainText('+15 XP.');
	await expect(meldung).toContainText('Level 3 erreicht: «Im Spiel»');
	await expect(levelKarte(page)).toContainText('Level 3 · Im Spiel');
	// 2 of 3 done: the running week now counts for the streak
	await expect(levelKarte(page)).toContainText('Serie: 3 Wochen');

	// After a reload the celebration is still true (computed from the data)
	await page.reload();
	await expect(page.getByRole('status')).toContainText('Level 3 erreicht');

	await page.getByRole('button', { name: 'Rückgängig' }).click();
	await expect(levelKarte(page)).toContainText('Level 2 · Aufwärmen');
	await expect(levelKarte(page)).toContainText('135 von 150 XP');
	await expect(page.getByRole('status')).not.toContainText('Level');
});

test('Auslassen gibt keine XP und zieht nichts ab', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: new RegExp(MITTWOCH) }).click();
	await page.getByRole('button', { name: 'Heute auslassen' }).click();

	await expect(page.getByRole('status')).toContainText('ist ausgelassen.');
	await expect(page.getByRole('status')).not.toContainText('XP');
	await expect(wochenstand(page)).toContainText('1 von 3');
	await expect(levelKarte(page)).toContainText('135 von 150 XP');
});

test('Fortschrittsseite zeigt Abzeichen und Pause-Woche', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: 'Mein Fortschritt und Abzeichen' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Mein Fortschritt' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Abzeichen (3 von 6)' })).toBeVisible();
	await expect(page.getByText('Noch offen – Trage einmal eine eigene Aktivität')).toBeVisible();

	await page.getByRole('button', { name: 'Diese Woche Pause (verletzt/krank)' }).click();
	await expect(page.getByRole('status')).toContainText('deine Serie bleibt stehen');
	await expect(levelKarte(page)).toContainText('Serie: 2 Wochen');
	await expect(levelKarte(page)).toContainText('Pause diese Woche');

	await page.getByRole('button', { name: 'Pause beenden' }).click();
	await expect(page.getByRole('status')).toContainText('Pause ist beendet');
	await expect(levelKarte(page)).not.toContainText('Pause diese Woche');
});

test('Fortschrittsseite ohne Barrierefreiheits-Fehler', async ({ page, startseite }) => {
	await startseite();
	await page.goto('/fortschritt');
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
});
