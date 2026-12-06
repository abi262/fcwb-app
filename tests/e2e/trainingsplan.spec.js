// Extension 4.1.2: the trainer assigns a plan, adapts a week, the player trains with it
import AxeBuilder from '@axe-core/playwright';
import { test, expect, SPIELER_IDS } from './fixtures.js';

const VERTEIDIGER = `/trainer/spieler/${SPIELER_IDS.verteidiger}`;
const TORWART = `/trainer/spieler/${SPIELER_IDS.torwart}`;

async function keineAxeFehler(page) {
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
}

async function planZuweisen(page) {
	await page.goto('/trainer');
	await page.getByRole('link', { name: /Verteidiger Test/ }).click();
	await expect(page.getByText('Kein Trainingsplan')).toHaveCount(0);
	await page.waitForLoadState('networkidle');
	// Suggestion for the focus "Antritt/Schnelligkeit"
	await expect(page.getByText('Vorschlag zum Fokus «Antritt/Schnelligkeit»')).toBeVisible();
	await expect(page.getByRole('radio', { name: /Antritt und Schnelligkeit/ })).toBeChecked();
	await page.getByRole('button', { name: 'Plan zuweisen' }).click();
	await expect(page.getByRole('status')).toContainText(
		'Plan «Antritt und Schnelligkeit» ist für Verteidiger Test gespeichert.'
	);
}

test('Trainer weist einen Plan zu, tauscht eine Übung, der Spieler trainiert damit', async ({
	page
}) => {
	await planZuweisen(page);
	await expect(page.getByText('Diese Woche: Woche 1 von 10 · Grundlage')).toBeVisible();
	await expect(page.getByRole('region', { name: 'Diese Woche' }).getByRole('listitem')).toHaveCount(
		3
	);

	// Adapt week 1: replace Monday with the Nordic Hamstring (search in the library)
	await page.getByRole('link', { name: 'Woche 1 anpassen' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Woche 1 anpassen' })).toBeVisible();
	await page.waitForLoadState('networkidle'); // WebKit: type only after hydration
	await page.getByLabel('Suche nach Name oder Ziel').fill('Nordic');
	await page.getByRole('button', { name: 'Suchen' }).click();
	await expect(page.getByText('(1 Treffer)')).toBeVisible();
	await page.waitForLoadState('networkidle');

	// Without a choice: clear messages
	await page.getByRole('button', { name: 'Übernehmen' }).click();
	await expect(page.getByText('Bitte wähle, welche Übung du ersetzen')).toBeVisible();
	await expect(page.getByText('Bitte wähle eine Übung aus der Liste.')).toBeVisible();
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: /Montag ersetzen/ }).check();
	await page.getByRole('radio', { name: /Nordic Hamstring/ }).check();
	await page.getByRole('button', { name: 'Übernehmen' }).click();
	await expect(page.getByRole('status')).toContainText('Woche 1 ist angepasst.');
	await expect(page.getByRole('region', { name: 'Diese Woche' })).toContainText('Nordic Hamstring');

	// The player sees the exchanged exercise in this week and completes it
	await page.goto('/wer-bist-du');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Verteidiger Test' }).click();
	await expect(page.getByText('Trainingsplan: Woche 1 von 10 · Grundlage')).toBeVisible();
	await page.getByRole('link', { name: /Nordic Hamstring/ }).click();
	await expect(page.getByText('Basierend auf:')).toContainText('van der Horst et al. 2015');
	await expect(page.getByText('kein Ersatz für Trainer, Physio oder Arzt')).toBeVisible();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(page.getByRole('status')).toContainText('+15 XP.');
	await expect(page.getByText('1 von 3')).toBeVisible();

	// The trainer sees the status
	await page.goto(VERTEIDIGER);
	await expect(page.getByRole('region', { name: 'Diese Woche' })).toContainText('Erledigt');
});

test('Ohne Gym-Abo keine Gym-Übungen; auf Wunsch mit Warnung sichtbar', async ({ page }) => {
	await page.goto(`${TORWART}/woche/4`);
	await expect(page.getByRole('heading', { level: 1, name: 'Woche 4 anpassen' })).toBeVisible();
	await expect(page.getByText('Kniebeuge und Hüftheben im Gym')).toHaveCount(0);
	// Goalkeeper-specific exercises are in the plan of the goalkeeper
	await expect(page.getByRole('region', { name: /Geplant/ })).toContainText('Torhüter');

	await page.getByRole('checkbox', { name: /nicht zum Trainingsort passen/ }).check();
	await page.getByRole('button', { name: 'Suchen' }).click();
	const gym = page.getByRole('radio', { name: /Kniebeuge und Hüftheben im Gym/ });
	await expect(gym).toBeVisible();
	await expect(page.getByRole('radio', { name: /Kniebeuge.*Passt nicht ganz/ })).toBeVisible();
});

test('Plan entfernen nur nach Bestätigung', async ({ page }) => {
	await page.goto(TORWART);
	await page.getByRole('link', { name: /Anderen Plan wählen/ }).click();
	await expect(page.getByRole('heading', { name: 'Plan wirklich entfernen?' })).toBeVisible();
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Ja, Plan entfernen' }).click();
	await expect(page.getByRole('status')).toContainText(
		'Der Trainingsplan von Torwart Test ist entfernt.'
	);
	await expect(page.getByRole('button', { name: 'Plan zuweisen' })).toBeVisible();
});

test('Trainingsplan-Seiten ohne Barrierefreiheits-Fehler', async ({ page }) => {
	await page.goto(TORWART);
	await keineAxeFehler(page);
	await page.goto(`${TORWART}/woche/4`);
	await keineAxeFehler(page);
	await page.goto(VERTEIDIGER);
	await keineAxeFehler(page);
});
