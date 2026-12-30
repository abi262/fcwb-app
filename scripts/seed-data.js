// Sample data and the reset function. Used by:
//  - scripts/seed.js (npm run seed, before usability tests)
//  - tests/e2e/fixtures.js (reset of the test database before every E2E test)
//  - the Netlify deploy previews (own database "fcwbDB_preview")
// The data itself is in src/lib/server/beispieldaten.js (also used by "Testdaten zurücksetzen" in db.js).
// Codex review P7: these are LOCAL tools outside the app (src/ talks to MongoDB only in db.js, which needs
// the SvelteKit environment). Documented exception: they open their own connection, and on this computer
// only to the local test database (scripts/testdb-pruefung.js, checked by seed.js and the E2E fixture).

import { MongoClient } from 'mongodb';
import { beispielSammlungen } from '../src/lib/server/beispieldaten.js';

export {
	SPIELER_IDS,
	beispielKader,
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

/** Empty the listed collections and insert the documents (same order as db.js setzeTestdatenZurueck).
 *  db: a MongoDB Db object (or a fake in the unit test). returns: number of inserted units */
export async function schreibeSammlungen(db, { leeren, dokumente, anzahlEinheiten }) {
	for (const name of leeren) await db.collection(name).deleteMany({});
	for (const [name, docs] of Object.entries(dokumente)) {
		if (docs.length > 0) await db.collection(name).insertMany(docs);
	}
	return anzahlEinheiten;
}

// Delete all data in the given database and insert the sample data again (own connection).
// The callers check the database first (seed.js, tests/e2e/fixtures.js: only the local fcwbDB_test).
// returns: number of inserted units
export async function seedDatabase(uri, dbName, optionen = {}) {
	const client = new MongoClient(uri);
	try {
		await client.connect();
		return await schreibeSammlungen(client.db(dbName), beispielSammlungen(optionen));
	} finally {
		await client.close();
	}
}

/** The plan templates are written last and never changed by the app: if they exist, the first fill was complete */
export async function sindBeispieldatenVollstaendig(db) {
	return (await db.collection('planvorlagen').countDocuments({}, { limit: 1 })) > 0;
}

/** Read-only check for the production build: is the example database filled already? */
export async function beispieldatenVollstaendig(uri, dbName) {
	const client = new MongoClient(uri);
	try {
		await client.connect();
		return await sindBeispieldatenVollstaendig(client.db(dbName));
	} finally {
		await client.close();
	}
}
