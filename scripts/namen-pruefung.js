// Paket 30: does the old live database still contain real names? Prepared for the project owner, NOT run by the AI.
// Read-only: only listCollections() and find(). Prints numbers only, never a name, a text or an id.
//
//   node --env-file=.env scripts/namen-pruefung.js --nur-lesen
//   node --env-file=.env scripts/namen-pruefung.js --nur-lesen --namen=C:/privat/namen.txt
//
// namen.txt: one real name per line. Keep it outside the repository and delete it afterwards.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { relative, isAbsolute } from 'node:path';
import { MongoClient } from 'mongodb';
import { beispielKader, bereinigeUri, spieler, uriProblem, weitereSpieler } from './seed-data.js';
import { zaehleNamen, zaehleTreffer } from './namen-pruefung-logik.js';

const DB = 'fcwbDB';
const option = (name) =>
	process.argv.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);

function abbruch(text) {
	console.error(text);
	process.exit(1);
}

if (!process.argv.includes('--nur-lesen')) {
	abbruch(`Liest die alte Live-Datenbank "${DB}". Zum Starten bitte --nur-lesen angeben.`);
}
const uri = bereinigeUri(process.env.DB_URI);
if (uriProblem(uri)) abbruch(uriProblem(uri));

const datei = option('namen');
let gesucht = [];
if (datei) {
	if (!existsSync(datei)) abbruch('Die Namensliste wurde nicht gefunden.');
	const weg = relative(realpathSync(process.cwd()), realpathSync(datei));
	if (!weg.startsWith('..') && !isAbsolute(weg)) {
		abbruch('Die Namensliste muss ausserhalb des Projektordners liegen.');
	}
	gesucht = readFileSync(datei, 'utf8')
		.replace(/^\uFEFF/, '')
		.split(/\r?\n/)
		.filter((zeile) => zeile.trim());
}

const client = new MongoClient(uri, { retryWrites: false });
try {
	await client.connect();
	const db = client.db(DB);
	const namen = await db
		.collection('spieler')
		.find({}, { projection: { _id: 0, name: 1 } })
		.toArray();
	const bekannte = [spieler, ...weitereSpieler(), ...beispielKader()].map((s) => s.name);
	const ergebnis = zaehleNamen(
		namen.map((s) => s.name),
		bekannte
	);
	console.log(`Datenbank "${DB}", nur gelesen.`);
	console.log(`Spielerprofile: ${ergebnis.total}`);
	console.log(`davon bekannte Beispielnamen: ${ergebnis.beispiel}`);
	console.log(`davon andere Namen (selbst ansehen): ${ergebnis.unbekannt}`);

	if (gesucht.length > 0) {
		console.log(`Gesuchte Namen aus der Liste: ${gesucht.length}`);
		for (const { name } of await db.listCollections({}, { nameOnly: true }).toArray()) {
			const dokumente = await db.collection(name).find({}).toArray();
			console.log(
				`${name}: ${zaehleTreffer(dokumente, gesucht)} von ${dokumente.length} Einträgen`
			);
		}
	}
} catch (error) {
	// only the kind of error: a driver message could contain the address of the database
	console.error('Prüfung fehlgeschlagen: ' + error.name);
	process.exitCode = 1;
} finally {
	await client.close();
}
