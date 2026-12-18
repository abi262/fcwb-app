// Sample data and the reset function. Used by:
//  - scripts/seed.js (npm run seed, before usability tests)
//  - tests/e2e/fixtures.js (reset of the test database before every E2E test)
//  - the Netlify deploy previews (own database "fcwbDB_preview")
// The data itself is in src/lib/server/beispieldaten.js (also used by "Testdaten zurücksetzen").

import { MongoClient } from 'mongodb';
import { schreibeBeispieldaten } from '../src/lib/server/beispieldaten.js';

export {
	SPIELER_IDS,
	einheiten,
	planvorlagen,
	spieler,
	team,
	uebungen,
	weitereSpieler
} from '../src/lib/server/beispieldaten.js';

// Clean up common copy/paste mistakes: spaces, quotes, angle brackets, a duplicated "DB_URI="
export function bereinigeUri(wert) {
	return (wert ?? '')
		.trim()
		.replace(/^["'<]+|["'>]+$/g, '')
		.replace(/^(DB_URI\s*=\s*)+/i, '')
		.trim();
}

// Returns a German hint if the connection string is clearly wrong, otherwise null.
// Never prints any part of the value (it may contain the password).
export function uriProblem(uri) {
	if (!uri) {
		return 'DB_URI fehlt oder ist leer. Öffne .env mit dem Editor und füge den Connection-String hinter "DB_URI=" ein.';
	}
	if (!uri.startsWith('mongodb+srv://') && !uri.startsWith('mongodb://')) {
		if (!uri.includes('mongodb') && !uri.includes('@')) {
			return 'DB_URI hat das falsche Format. Es sieht so aus, als stünde nur das Passwort in .env, nicht der ganze Connection-String.';
		}
		return 'DB_URI hat das falsche Format. Er muss mit "mongodb+srv://" beginnen.';
	}
	if (uri.includes('<') || uri.includes('NEUES-PASSWORT') || uri.includes('HIER_PASSWORT')) {
		return 'Im DB_URI steht noch ein Platzhalter (<db_password>, NEUES-PASSWORT oder HIER_PASSWORT). Bitte durch das echte Passwort ersetzen.';
	}
	return null;
}

// Delete all data in the given database and insert the sample data again (own connection).
// returns: number of inserted units
export async function seedDatabase(uri, dbName = 'fcwbDB', optionen = {}) {
	const client = new MongoClient(uri);
	try {
		await client.connect();
		return await schreibeBeispieldaten(client.db(dbName), optionen);
	} finally {
		await client.close();
	}
}
