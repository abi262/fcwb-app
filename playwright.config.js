import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
import { verlangeTestDb } from './scripts/testdb-pruefung.js';

// --- Test database (never the live data) ---------------------------------------------------
// Codex review P4: locally the settings come ONLY from .env.test (never from .env, which may point to
// Atlas). In GitHub Actions the workflow sets them (local MongoDB container, fcwbDB_test).
// Only a MongoDB on this computer and exactly the database fcwbDB_test are accepted; anything else stops
// before the first test (no fallback).
if (existsSync('.env.test')) process.loadEnvFile('.env.test'); // does not overwrite variables already set
verlangeTestDb(process.env);
// Fixed weekday, so "Heute" / "Nächste" can be tested on any day: Wednesday
process.env.FCWB_HEUTE = 'Mi';
// Fixed date for games and team trainings: Wednesday of the first game week (game on Sunday 21.02.2027)
process.env.FCWB_SAISONTAG = '2027-02-17';
// ARDOR XI (A2): trainer code of the test server only (no secret: it only opens the trainer area of the
// server Playwright builds itself against the test database). Locally it may come from .env.test.
process.env.TRAINER_CODE ||= 'e2e-trainer-code';
// Paket 16 (B1): second code for the co-trainer, same rights (test server only, no secret)
process.env.CO_TRAINER_CODE ||= 'e2e-co-trainer-code';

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
		// Paket 28: the film strip of the trace cost about a third of the run time in WebKit (22 s instead of 12 s
		// for one test) and pushed long tests over the limit under load. Steps, page snapshots, network and the
		// screenshot of a failure are still recorded.
		trace: { mode: 'retain-on-failure', screenshots: false },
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
