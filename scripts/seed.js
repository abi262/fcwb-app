// Seed script: resets the database and inserts sample data
// (1 player with a personal focus, 3 training units, team goal).
// Run with: npm run seed   (reads DB_URI and the optional DB_NAME from the .env file)
// Useful before every usability test, so all testers start with the same state.

import { bereinigeUri, seedDatabase, uriProblem } from './seed-data.js';

const uri = bereinigeUri(process.env.DB_URI);
const dbName = (process.env.DB_NAME ?? '').trim() || 'fcwbDB';

const problem = uriProblem(uri);
if (problem) {
	console.error(problem);
	process.exit(1);
}

try {
	const anzahl = await seedDatabase(uri, dbName);
	console.log(
		`Beispieldaten in "${dbName}" gespeichert: 1 Spieler, 1 Teamziel, ${anzahl} Einheiten.`
	);
} catch (error) {
	console.error('Seed fehlgeschlagen: ' + error.message);
	process.exitCode = 1;
}
