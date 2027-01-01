// Paket 14: distribution of the main type over ALL 4^12 = 16 777 216 answer combinations, for the
// draft logic (Erwachen.html) and the app logic (src/lib/charaktere.js). Shows the bias of the draft and
// how often the player has to choose because of a tie. Every combination counts once; this is a property
// of the scoring, not a prediction of real answers. Run: node scripts/charakter-verteilung.js
import { FRAGEN, FRAGEN_KURZ, TYP_IDS, auswerten } from '../src/lib/charaktere.js';

// Paket 22: «node scripts/charakter-verteilung.js kurz» counts all 4^9 = 262 144 combinations of the
// short version (a few seconds) and stops there.
if (process.argv[2] === 'kurz') {
	const n = FRAGEN_KURZ.length;
	const typ = Object.fromEntries(TYP_IDS.map((id) => [id, 0]));
	let haupt = 0;
	let neben = 0;
	for (let k = 0; k < 4 ** n; k++) {
		const r = auswerten(
			Array.from({ length: n }, (_, i) => (k >> (2 * i)) & 3),
			FRAGEN_KURZ
		);
		for (const id of r.wahlHaupt ?? [r.haupttyp]) typ[id] += 1 / (r.wahlHaupt?.length ?? 1);
		if (r.wahlHaupt) haupt++;
		else if (r.wahlNeben) neben++;
	}
	const prozent = (x) => `${((x / 4 ** n) * 100).toFixed(2)} %`;
	console.log(`Kurzversion: alle ${4 ** n} Antwortkombinationen (gleich gewichtet)`);
	for (const id of TYP_IDS) console.log(id.padEnd(11), prozent(typ[id]).padStart(8));
	console.log(`Spieler wählt selbst: Haupttyp ${prozent(haupt)}, Nebentyp ${prozent(neben)}`);
	process.exit(0);
}

const N = TYP_IDS.length;
const idx = Object.fromEntries(TYP_IDS.map((id, i) => [id, i]));

// draft mapping: the app mapping with the moved options put back
const entwurf = FRAGEN.map((f) => f.typen.map((t, o) => idx[f.umgehaengt?.[o] ?? t]));

// draft: points / number of questions of the type, ties by list order
const entwurfGelegenheiten = Array(N).fill(0);
entwurf.forEach((typen) => new Set(typen).forEach((t) => entwurfGelegenheiten[t]++));

function entwurfHaupttyp(antworten) {
	const p = Array(N).fill(0);
	for (let i = 0; i < 12; i++) {
		const a = antworten[i];
		if (i < 8) p[entwurf[i][a]] += 3;
		else {
			p[entwurf[i][0]] += 3 - a;
			p[entwurf[i][1]] += a;
		}
	}
	let best = 0;
	for (let t = 1; t < N; t++) {
		if (p[t] / entwurfGelegenheiten[t] > p[best] / entwurfGelegenheiten[best]) best = t;
	}
	return best;
}

const zaehleEntwurf = Array(N).fill(0);
const zaehleApp = Array(N).fill(0);
let wahlHaupt = 0;
let wahlNeben = 0;
const antworten = Array(12).fill(0);
const total = 4 ** 12;
for (let k = 0; k < total; k++) {
	let x = k;
	for (let i = 0; i < 12; i++) {
		antworten[i] = x & 3;
		x >>= 2;
	}
	zaehleEntwurf[entwurfHaupttyp(antworten)]++;
	const r = auswerten(antworten);
	if (r.haupttyp) {
		zaehleApp[idx[r.haupttyp]]++;
		if (r.wahlNeben) wahlNeben++;
	} else {
		wahlHaupt++;
		// a tie is shared equally among the tied types, so the table still adds up to 100 %
		for (const t of r.wahlHaupt) zaehleApp[idx[t]] += 1 / r.wahlHaupt.length;
	}
}

const pct = (n) => ((n / total) * 100).toFixed(2).padStart(6) + ' %';
console.log(`Alle ${total.toLocaleString('de-CH')} Antwortkombinationen (gleich gewichtet)\n`);
console.log('Typ         | Gelegenheiten Entwurf | Entwurf | App (Gleichstand geteilt)');
TYP_IDS.forEach((id, i) =>
	console.log(
		`${id.padEnd(11)} | ${String(entwurfGelegenheiten[i]).padStart(21)} | ${pct(zaehleEntwurf[i])} | ${pct(zaehleApp[i])}`
	)
);
const spanne = (z) => pct(Math.max(...z) - Math.min(...z));
console.log(
	`\nSpanne max–min: Entwurf ${spanne(zaehleEntwurf)}, App ${spanne(zaehleApp)} (ideal 10 % je Typ)`
);
console.log(`Spieler wählt selbst: Haupttyp ${pct(wahlHaupt)}, Nebentyp ${pct(wahlNeben)}`);
