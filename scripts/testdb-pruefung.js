// Codex review P4 (decision of the project owner, 21.12.2026): tests, the seed script and the screenshot
// scripts may only write into the LOCAL test database. One check for all tools outside src/:
//  - database name exactly "fcwbDB_test" (no other "_test" name, never the live "fcwbDB"),
//  - connection string mongodb://localhost or mongodb://127.0.0.1 (never Atlas, no fallback),
//  - a missing or wrong setting stops the tool before it connects.
// Only exception: the build of a Netlify deploy preview seeds its own preview database
// (netlify.toml, DB_NAME "fcwbDB_preview"); it never runs on this computer and never touches live data.
// Pure functions, unit-tested (testdb-pruefung.test.js). Never prints the connection string.

export const TEST_DB = 'fcwbDB_test';
export const PREVIEW_DB = 'fcwbDB_preview';
export const DEMO_DB = 'fcwbDB_demo';

const LOKAL = /^mongodb:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/[^?]*)?(\?.*)?$/;

/** Is the connection string a MongoDB on this computer? */
export function istLokal(uri) {
	return LOKAL.test(String(uri ?? '').trim());
}

/** German reason why these settings must not be used, or null when they are the local test database */
export function testDbProblem(uri, name) {
	if (!uri) return 'DB_URI fehlt. Bitte .env.test mit der lokalen Test-Datenbank anlegen.';
	if (!istLokal(uri)) {
		return 'DB_URI zeigt nicht auf eine MongoDB auf diesem Computer (localhost oder 127.0.0.1). Abbruch.';
	}
	if (name !== TEST_DB) return `DB_NAME muss genau "${TEST_DB}" sein. Abbruch.`;
	return null;
}

/** Is this the build of a Netlify deploy preview with its own preview database? */
export function istDeployPreview(env) {
	return env.NETLIFY === 'true' && env.CONTEXT === 'deploy-preview' && env.DB_NAME === PREVIEW_DB;
}

/** Is this the production build of Netlify with the separate example database? Never the old live data. */
export function istProduktionsDemo(env) {
	return env.NETLIFY === 'true' && env.CONTEXT === 'production' && env.DB_NAME === DEMO_DB;
}

/** Throws when the environment is not the local test database */
export function verlangeTestDb(env = process.env) {
	const problem = testDbProblem(env.DB_URI, env.DB_NAME);
	if (problem) throw new Error(problem);
}
