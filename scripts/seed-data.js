// Sample data and the reset function. Used by:
//  - scripts/seed.js (npm run seed, before usability tests)
//  - tests/e2e/fixtures.js (reset of the test database before every E2E test)
//  - the Netlify deploy previews (own database "fcwbDB_preview")

import { MongoClient } from 'mongodb';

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

export const spieler = {
	name: 'Abilasan',
	fokus: {
		titel: 'Stabilität für Richtungswechsel',
		tipp: 'Lieber langsam und sauber als schnell – das Knie bleibt über dem Fuss.'
	},
	// Earlier weeks (the prototype has no automatic week change, see README 3.4.2).
	// Chosen so that the demo shows a streak of 2 weeks and 235 XP (level 2): completing the
	// Wednesday unit (15 min.) reaches level 3 "Im Spiel" and a 3-week streak.
	verlauf: [
		{ woche: '2026-W46', geplant: 3, erledigt: 3, ersetzt: 0, feedback: 0, xp: 70, pause: false },
		{ woche: '2026-W47', geplant: 3, erledigt: 1, ersetzt: 0, feedback: 0, xp: 20, pause: false },
		{ woche: '2026-W48', geplant: 3, erledigt: 3, ersetzt: 0, feedback: 0, xp: 65, pause: false },
		{ woche: '2026-W49', geplant: 3, erledigt: 2, ersetzt: 0, feedback: 0, xp: 55, pause: false }
	],
	pauseDieseWoche: false
};

export const team = {
	teamziel: 'Gemeinsam fit in die Rückrunde starten',
	trainer: 'Aaron'
};

// Sample content written for the prototype (no external source)
export const einheiten = [
	{
		titel: 'Lockerer Ausdauerlauf',
		wochentag: 'Mo',
		reihenfolge: 1,
		dauer: 25,
		ort: 'Draussen',
		material: 'Laufschuhe',
		ziel: 'Grundlagenausdauer aufbauen, damit du im Spiel länger frisch bleibst.',
		schritte: [
			'5 Minuten locker einlaufen.',
			'15 Minuten ruhig laufen – du solltest dabei noch sprechen können.',
			'5 Minuten auslaufen und Waden sowie Oberschenkel dehnen.'
		],
		hinweis: 'Das Tempo ist bewusst ruhig. Wer schneller läuft, trainiert etwas anderes.',
		status: 'erledigt'
	},
	{
		titel: 'Stabilität für Richtungswechsel',
		wochentag: 'Mi',
		reihenfolge: 1,
		dauer: 15,
		ort: 'Zuhause',
		material: 'Matte',
		ziel: 'Knie und Hüfte stabilisieren, damit Richtungswechsel sicherer und schneller werden.',
		schritte: [
			'2 × 10 einbeinige Kniebeugen pro Seite, langsam nach unten.',
			'3 × 30 Sekunden Seitstütz pro Seite.',
			'2 × 8 seitliche Sprünge pro Seite, jede Landung 2 Sekunden halten.'
		],
		hinweis: 'Achte bei der Landung darauf, dass das Knie nicht nach innen kippt.',
		status: 'offen'
	},
	{
		titel: 'Antritt und Sprint',
		wochentag: 'Fr',
		reihenfolge: 1,
		dauer: 20,
		ort: 'Sportplatz oder Wiese',
		material: '4 Hütchen oder Markierungen',
		ziel: 'Die ersten Meter schneller machen – wichtig für Zweikämpfe und Konter.',
		schritte: [
			'8 Minuten aufwärmen mit Lauf-ABC (Skippings, Anfersen, Seitgalopp).',
			'6 × 10 Meter Antritt aus dem Stand, zurück gehen.',
			'4 × 20 Meter Steigerungslauf, dazwischen 1 Minute Pause.'
		],
		hinweis: 'Volle Pausen machen: Jeder Antritt soll maximal schnell sein.',
		status: 'offen'
	}
];

// Delete all data in the given database and insert the sample data again.
// spielerName: the E2E tests use "Testspieler", so a test notices at once if the app
// would show the live database ("Hallo Abilasan") instead of the test database.
// returns: number of inserted units
export async function seedDatabase(uri, dbName = 'fcwbDB', { spielerName = spieler.name } = {}) {
	const client = new MongoClient(uri);
	try {
		await client.connect();
		const db = client.db(dbName);

		await db.collection('spieler').deleteMany({});
		await db.collection('team').deleteMany({});
		await db.collection('einheiten').deleteMany({});

		// Copies, so that MongoDB does not add an _id to the shared sample objects
		await db.collection('spieler').insertOne({ ...structuredClone(spieler), name: spielerName });
		await db.collection('team').insertOne(structuredClone(team));
		await db
			.collection('einheiten')
			.insertMany(einheiten.map((e) => ({ ...structuredClone(e), erstelltAm: new Date() })));

		return einheiten.length;
	} finally {
		await client.close();
	}
}
