import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

// --- Test database (never the live data) ---------------------------------------------------
// Locally the connection string comes from .env.test (if present) or .env.
// In GitHub Actions it is set by the workflow (local MongoDB container).
for (const datei of ['.env.test', '.env']) {
	if (existsSync(datei)) process.loadEnvFile(datei); // does not overwrite variables already set
}
process.env.DB_NAME ||= 'fcwbDB_test';
// Paket 08.5: with FCWB_NUR_LOKAL=1 (e.g. in .env.test) only a MongoDB on this computer is accepted,
// so a missing or wrong setting can never fall back to the cloud cluster
if (
	process.env.FCWB_NUR_LOKAL === '1' &&
	!/^mongodb:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/.test(process.env.DB_URI ?? '')
) {
	throw new Error('FCWB_NUR_LOKAL=1: DB_URI must point to a MongoDB on 127.0.0.1.');
}
if (!process.env.DB_NAME.endsWith('_test')) {
	throw new Error(
		`E2E tests only run against a database ending in "_test" (got "${process.env.DB_NAME}").`
	);
}
// Fixed weekday, so "Heute" / "Nächste" can be tested on any day: Wednesday
process.env.FCWB_HEUTE = 'Mi';
// ARDOR XI (A2): trainer code of the test server only (no secret: it only opens the trainer area of the
// server Playwright builds itself against the test database). Locally it may come from .env.test.
process.env.TRAINER_CODE ||= 'e2e-trainer-code';

const PORT = 4173;
const CI = !!process.env.CI;

export default defineConfig({
	testDir: 'tests/e2e',
	// All tests share one database and reset it before every test: run them one after another
	fullyParallel: false,
	workers: 1,
	forbidOnly: CI,
	retries: CI ? 1 : 0,
	reporter: CI
		? [['github'], ['html', { open: 'never' }]]
		: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: `http://localhost:${PORT}`,
		locale: 'de-CH',
		timezoneId: 'Europe/Zurich',
		trace: 'retain-on-failure',
		screenshot: 'only-on-failure'
	},
	projects: [
		// Main target group: players on their phone
		{ name: 'iphone', use: { ...devices['iPhone 13'] } },
		{ name: 'desktop', use: { ...devices['Desktop Chrome'] } }
	],
	webServer: {
		// Test the production build, like on Netlify
		command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
		// A static file: the pages themselves need data, which every test seeds itself
		url: `http://localhost:${PORT}/favicon.svg`,
		// Always start a fresh server with the test env (an already running server might use live data)
		reuseExistingServer: false,
		timeout: 180_000
	}
});
