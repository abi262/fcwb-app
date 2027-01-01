// Shared setup for all E2E tests:
//  - resets the test database to the sample data before EVERY test (tests are independent)
//  - `startseite()` opens the weekly overview and makes sure the test database is used
import { test as base, expect } from '@playwright/test';
import { SPIELER_IDS, bereinigeUri, seedDatabase } from '../../scripts/seed-data.js';
import { TRAINER_COOKIE, trainerToken } from '../../src/lib/server/rolle.js';
import { verlangeTestDb } from '../../scripts/testdb-pruefung.js';

export const TEST_SPIELER = 'Testspieler';
export { SPIELER_IDS, TRAINER_COOKIE };

export const test = base.extend({
	// The test player is selected by default (cookie), like after "Wer bist du?" (README 4.1.2).
	// ARDOR XI (A2): the trainer is signed in by default too (signed cookie with the test code), so the
	// earlier trainer tests stay as they are. Tests of the role check remove the trainer cookie
	// (ohneTrainer). Tests for the selection itself clear the cookies first.
	context: async ({ context, baseURL }, use) => {
		await context.addCookies([
			{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: baseURL },
			{ name: TRAINER_COOKIE, value: trainerToken(process.env.TRAINER_CODE), url: baseURL }
		]);
		await use(context);
	},

	// Removes the trainer session: the page is seen like a player sees it
	ohneTrainer: async ({ context }, use) => {
		await use(() => context.clearCookies({ name: TRAINER_COOKIE }));
	},

	resetDatenbank: [
		// eslint-disable-next-line no-empty-pattern -- Playwright requires the object pattern here
		async ({}, use) => {
			// only the local fcwbDB_test (Codex review P4), checked again before every reset
			verlangeTestDb(process.env);
			await seedDatabase(bereinigeUri(process.env.DB_URI), process.env.DB_NAME, {
				spielerName: TEST_SPIELER
			});
			await use();
		},
		{ auto: true }
	],

	startseite: async ({ page }, use) => {
		await use(async () => {
			await page.goto('/');
			// Safety net: the live database greets "Flügel Test". Stop before any click changes data.
			await expect(page.getByText(`Hallo ${TEST_SPIELER}`)).toBeVisible();
		});
	}
});

export { expect };

// Helper: the progress text "x von n Einheiten erledigt"
export function wochenstand(page) {
	return page.getByRole('region', { name: 'Wochenstand' });
}

/** Paket 21: the shared sample players are folded below the own demo on «Wer bist du?» */
export async function gemeinsameSpieler(page) {
	await page.locator('summary', { hasText: 'Gemeinsame Beispielspieler' }).click();
}
