// Shared setup for all E2E tests:
//  - resets the test database to the sample data before EVERY test (tests are independent)
//  - `startseite()` opens the weekly overview and makes sure the test database is used
import { test as base, expect } from '@playwright/test';
import { bereinigeUri, seedDatabase } from '../../scripts/seed-data.js';

export const TEST_SPIELER = 'Testspieler';

export const test = base.extend({
	resetDatenbank: [
		// eslint-disable-next-line no-empty-pattern -- Playwright requires the object pattern here
		async ({}, use) => {
			const dbName = process.env.DB_NAME;
			if (!dbName?.endsWith('_test')) throw new Error('Refusing to reset a non-test database.');
			await seedDatabase(bereinigeUri(process.env.DB_URI), dbName, { spielerName: TEST_SPIELER });
			await use();
		},
		{ auto: true }
	],

	startseite: async ({ page }, use) => {
		await use(async () => {
			await page.goto('/');
			// Safety net: the live database greets "Abilasan". Stop before any click changes data.
			await expect(page.getByText(`Hallo ${TEST_SPIELER}`)).toBeVisible();
		});
	}
});

export { expect };

// Helper: the progress text "x von n Einheiten erledigt"
export function wochenstand(page) {
	return page.getByRole('region', { name: 'Wochenstand' });
}
