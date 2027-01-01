// Extension 4.1.1: XP, level, weekly streak, badges and pause week
// Seed: 235 XP (level 2 "Aufwärmen"), streak of 2 weeks; the Wednesday unit takes 15 minutes.
import AxeBuilder from '@axe-core/playwright';
import { test, expect, wochenstand } from './fixtures.js';

const MITTWOCH = 'Stabilität für Richtungswechsel';

function levelKarte(page) {
	return page.getByRole('region', { name: /Level \d/ });
}

// Paket 29: «Heute» shows level and XP in the player card; the full level card (total XP, streak) is on
// «Mein Fortschritt». Same values as before, read there in a second tab so the page under test stays open.
async function fortschritt(page, texte) {
	const tab = await page.context().newPage();
	await tab.goto('/fortschritt');
	for (const text of texte) await expect(levelKarte(tab)).toContainText(text);
	await tab.close();
}

// Reward after a completed unit: in the top card of the overview (design "Trikot", README 4.1.3)
function belohnung(page) {
	return page.getByRole('region', { name: 'Belohnung' });
}

test('Erledigen gibt XP und feiert den Levelaufstieg, Rückgängig nimmt ihn zurück', async ({
	page,
	startseite
}) => {
	await startseite();
	await fortschritt(page, [
		'Level 2 · Aufwärmen',
		'235 XP gesamt · diese Woche +25 XP',
		'Noch 15 XP bis Level 3 «Im Spiel»',
		'Serie: 2 Wochen'
	]);
	await expect(page.getByText('235 / 250 XP')).toBeVisible();
	await expect(belohnung(page)).toHaveCount(0);

	await page.getByRole('link', { name: new RegExp(MITTWOCH) }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();

	await expect(page.getByRole('status')).toContainText('+15 XP.');
	// Reward at the top of the page: XP, level-up and the new badge
	await expect(belohnung(page)).toContainText('+15 XP für dein Training');
	await expect(belohnung(page)).toContainText(
		'Wow, du bist aufgestiegen! Jetzt Level 3 «Im Spiel»'
	);
	// 2 of 3 done: the running week now counts for the streak (3 weeks in a row)
	await expect(belohnung(page)).toContainText('Neues Abzeichen: «3 Wochen in Serie»');
	await fortschritt(page, [
		'Level 3 · Im Spiel',
		'250 XP gesamt · diese Woche +40 XP',
		'Serie: 3 Wochen'
	]);

	// After a reload the reward is still true (computed from the data)
	await page.reload();
	await expect(belohnung(page)).toContainText('Wow, du bist aufgestiegen!');

	await page.getByRole('button', { name: 'Rückgängig' }).click();
	await fortschritt(page, ['Level 2 · Aufwärmen', '235 XP gesamt']);
	await expect(belohnung(page)).toHaveCount(0);
});

test('Jede erledigte Einheit zeigt ihren Bonus, die Summe stimmt', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: /Antritt und Sprint/ }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	// Friday (20 min): 235 + 20 = 255 XP, level 3
	await expect(belohnung(page)).toContainText('+20 XP für dein Training');
	await expect(belohnung(page)).toContainText('aufgestiegen');
	await fortschritt(page, ['255 XP gesamt · diese Woche +45 XP']);

	// Wednesday afterwards: bonus only, no second level-up and no badge already earned
	await page.getByRole('link', { name: new RegExp(MITTWOCH) }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(belohnung(page)).toContainText('+15 XP für dein Training');
	await expect(belohnung(page)).not.toContainText('aufgestiegen');
	await expect(belohnung(page)).not.toContainText('Neues Abzeichen');
	await fortschritt(page, ['270 XP gesamt · diese Woche +60 XP', 'Noch 180 XP bis Level 4']);
});

test('Auslassen gibt keine XP und zieht nichts ab', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: new RegExp(MITTWOCH) }).click();
	await page.getByRole('button', { name: 'Heute auslassen' }).click();

	await expect(page.getByRole('status')).toContainText('ist ausgelassen.');
	await expect(page.getByRole('status')).not.toContainText('XP');
	await expect(wochenstand(page)).toContainText('1 von 3');
	await fortschritt(page, ['235 XP gesamt']);
	await expect(belohnung(page)).toHaveCount(0);
});

test('Fortschrittsseite zeigt Abzeichen und Pause-Woche', async ({ page, startseite }) => {
	await startseite();
	await page.getByRole('link', { name: 'Mein Fortschritt und Abzeichen' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Mein Fortschritt' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Abzeichen (3 von 6)' })).toBeVisible();
	await expect(page.getByText('Noch offen – Trage einmal eine andere Aktivität')).toBeVisible();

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
