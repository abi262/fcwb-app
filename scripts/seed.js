// Seed script: resets the database and inserts sample data
// (4 sample players plus 12 for the sample squad of the trainer, 3 training units for the first one, team goal, exercise library, plan templates).
// Run with: npm run seed   (reads DB_URI and DB_NAME from .env.test)
// Useful before every usability test, so all testers start with the same state.
// Codex review P4 (decision of the project owner, 21.12.2026): on this computer the script ONLY writes into
// the local test database fcwbDB_test (scripts/testdb-pruefung.js), never into Atlas or the live data.
// The only other cases are builds on Netlify (netlify.toml), never on this computer: a deploy preview with its
// own preview database, and since Paket 30 the first production build with the empty "fcwbDB_demo".

import {
	beispielKader,
	beispieldatenVollstaendig,
	bereinigeUri,
	planvorlagen,
	seedDatabase,
	uebungen,
	uriProblem,
	weitereSpieler
} from './seed-data.js';
import { istDeployPreview, istProduktionsDemo, testDbProblem } from './testdb-pruefung.js';

const uri = bereinigeUri(process.env.DB_URI);
const dbName = (process.env.DB_NAME ?? '').trim();

const problem =
	uriProblem(uri) ??
	(istDeployPreview(process.env) || istProduktionsDemo(process.env)
		? null
		: testDbProblem(uri, dbName));
if (problem) {
	console.error(problem);
	process.exit(1);
}

try {
	// Paket 30: production keeps its data; only an empty (or half filled) example database is filled
	if (istProduktionsDemo(process.env) && (await beispieldatenVollstaendig(uri, dbName))) {
		console.log(`"${dbName}" enthält schon Beispieldaten, nichts geändert.`);
		process.exit(0);
	}
	const anzahl = await seedDatabase(uri, dbName, { kader: true });
	const anzahlSpieler = 1 + weitereSpieler().length + beispielKader().length;
	console.log(
		`Beispieldaten in "${dbName}" gespeichert: ${anzahlSpieler} Spieler, 1 Teamziel, ${anzahl} Einheiten, ` +
			`${uebungen.length} Übungen, ${planvorlagen.length} Planvorlagen.`
	);
} catch (error) {
	console.error('Seed fehlgeschlagen: ' + error.message);
	process.exitCode = 1;
}
