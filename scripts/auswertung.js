// CLI: evaluate the usability test results and print Markdown tables.
// Usage: npm run auswertung [-- pfad/zu/resultate.json]   (default: docs/usability/resultate.json)
// Only Node built-ins, no dependencies. Copy the output into docs/usability-test.md (section 7) and README 3.5.
import { readFileSync } from 'node:fs';
import { bericht, pruefeDaten } from './auswertung-logik.js';

const pfad = process.argv[2] ?? 'docs/usability/resultate.json';

let daten;
try {
	daten = JSON.parse(readFileSync(pfad, 'utf8'));
} catch (e) {
	console.error(`Konnte ${pfad} nicht lesen: ${e.message}`);
	process.exit(1);
}

for (const w of pruefeDaten(daten)) console.error(`Hinweis: ${w}`);
console.log(bericht(daten));
