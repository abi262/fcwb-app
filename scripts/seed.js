// Seed script: resets the database and inserts sample data
// (4 sample players, 3 training units for the first one, team goal, exercise library, plan templates).
// Run with: npm run seed   (reads DB_URI and the optional DB_NAME from the .env file)
// Useful before every usability test, so all testers start with the same state.

import {
	bereinigeUri,
	planvorlagen,
	seedDatabase,
	uebungen,
	uriProblem,
	weitereSpieler
} from './seed-data.js';

const uri = bereinigeUri(process.env.DB_URI);
const dbName = (process.env.DB_NAME ?? '').trim() || 'fcwbDB';

const problem = uriProblem(uri);
if (problem) {
	console.error(problem);
	process.exit(1);
}

try {
	const anzahl = await seedDatabase(uri, dbName);
	const anzahlSpieler = 1 + weitereSpieler().length;
	console.log(
		`Beispieldaten in "${dbName}" gespeichert: ${anzahlSpieler} Spieler, 1 Teamziel, ${anzahl} Einheiten, ` +
			`${uebungen.length} Übungen, ${planvorlagen.length} Planvorlagen.`
	);
} catch (error) {
	console.error('Seed fehlgeschlagen: ' + error.message);
	process.exitCode = 1;
}
