// Seed script: resets the database and inserts sample data
// (1 player with a personal focus, 3 training units, team goal).
// Run with: npm run seed   (reads DB_URI from the .env file)
// Useful before every usability test, so all testers start with the same state.

import { MongoClient } from 'mongodb';

// Clean up common copy/paste mistakes: spaces, quotes, angle brackets, a duplicated "DB_URI="
let uri = (process.env.DB_URI ?? '').trim().replace(/^["'<]+|["'>]+$/g, '').replace(/^(DB_URI\s*=\s*)+/i, '').trim();
if (!uri) {
	console.error('DB_URI fehlt oder ist leer. Öffne .env mit dem Editor und füge den Connection-String hinter "DB_URI=" ein.');
	process.exit(1);
}
if (!uri.startsWith('mongodb+srv://') && !uri.startsWith('mongodb://')) {
	// Give hints without printing any part of the value (it may contain the password)
	console.error('DB_URI hat das falsche Format. Er muss mit "mongodb+srv://" beginnen.');
	if (!uri.includes('mongodb') && !uri.includes('@')) {
		console.error('Hinweis: Es sieht so aus, als stünde nur das Passwort in .env, nicht der ganze Connection-String.');
	} else if (uri.includes('mongodb')) {
		console.error('Hinweis: "mongodb" kommt vor, aber nicht am Anfang. Steht davor noch Text oder ein Zeichen?');
	} else {
		console.error('Hinweis: Der Teil "mongodb+srv://" am Anfang fehlt.');
	}
	process.exit(1);
}
if (uri.includes('<') || uri.includes('NEUES-PASSWORT') || uri.includes('HIER_PASSWORT')) {
	console.error('Im DB_URI steht noch ein Platzhalter (<db_password>, NEUES-PASSWORT oder HIER_PASSWORT). Bitte durch das echte Passwort ersetzen.');
	process.exit(1);
}

const spieler = {
	name: 'Abilasan',
	fokus: {
		titel: 'Stabilität für Richtungswechsel',
		tipp: 'Lieber langsam und sauber als schnell – das Knie bleibt über dem Fuss.'
	}
};

const team = {
	teamziel: 'Gemeinsam fit in die Rückrunde starten',
	trainer: 'Aaron'
};

// Sample content written for the prototype (no external source)
const einheiten = [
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

const client = new MongoClient(uri);

try {
	await client.connect();
	const db = client.db('fcwbDB');

	await db.collection('spieler').deleteMany({});
	await db.collection('team').deleteMany({});
	await db.collection('einheiten').deleteMany({});

	await db.collection('spieler').insertOne(spieler);
	await db.collection('team').insertOne(team);
	await db.collection('einheiten').insertMany(einheiten.map((e) => ({ ...e, erstelltAm: new Date() })));

	console.log('Beispieldaten gespeichert: 1 Spieler, 1 Teamziel, ' + einheiten.length + ' Einheiten.');
} catch (error) {
	console.error('Seed fehlgeschlagen: ' + error.message);
	process.exitCode = 1;
} finally {
	await client.close();
}
