// Pure functions for the usability test evaluation (docs/usability-test.md, section 7).
// No I/O here: scripts/auswertung.js reads the JSON file and prints the Markdown.

export const SZENARIEN = [
	'S1',
	'S2',
	'S3',
	'S4',
	'S5',
	'S6',
	'S7',
	'S8',
	'S9',
	'S10',
	'S11',
	'S12'
];

export const KANO_FUNKTIONEN = [
	{ id: 'K1', name: 'Level-System' },
	{ id: 'K2', name: 'Pläne n. Position' },
	{ id: 'K3', name: 'Feedback' },
	{ id: 'K4', name: 'Ersatz-Aktivität' },
	{ id: 'K5', name: 'Taktik-Tipps' },
	{ id: 'K6', name: 'Wochenrückblick' },
	// added for round 2 (ideas from round 1 and informal feedback)
	{ id: 'K7', name: 'Rangliste' },
	{ id: 'K8', name: 'Bonus-Training' },
	{ id: 'K9', name: 'Reiter unten' }
];

// Bangor, Kortum & Miller (2009), table 3: mean SUS score per adjective (n = 959)
export const BANGOR = [
	{ adjektiv: 'Worst Imaginable', mittel: 12.5 },
	{ adjektiv: 'Awful', mittel: 20.3 },
	{ adjektiv: 'Poor', mittel: 35.7 },
	{ adjektiv: 'OK', mittel: 50.9 },
	{ adjektiv: 'Good', mittel: 71.4 },
	{ adjektiv: 'Excellent', mittel: 85.5 },
	{ adjektiv: 'Best Imaginable', mittel: 90.9 }
];

// Average SUS score according to Sauro (2011)
export const SUS_DURCHSCHNITT = 68;

const ERFOLG = ['ja', 'teilweise', 'nein'];
const SYMBOL = { ja: '✓', teilweise: '(✓)', nein: '✗' };

// Kano evaluation table (Berger et al. 1993): row = functional answer 1–5, column = dysfunctional answer 1–5
const KANO_MATRIX = [
	['Q', 'A', 'A', 'A', 'O'],
	['R', 'I', 'I', 'I', 'M'],
	['R', 'I', 'I', 'I', 'M'],
	['R', 'I', 'I', 'I', 'M'],
	['R', 'R', 'R', 'R', 'Q']
];
export const KANO_KATEGORIEN = ['A', 'O', 'M', 'I', 'R', 'Q'];

/** "mm:ss" (or a number of seconds) → seconds; null if empty or invalid */
export function zeitInSekunden(wert) {
	if (typeof wert === 'number') return Number.isFinite(wert) && wert >= 0 ? wert : null;
	if (typeof wert !== 'string') return null;
	const m = wert.trim().match(/^(\d{1,3}):([0-5]\d)$/);
	return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/** seconds → "m:ss" */
export function zeitFormat(sekunden) {
	if (sekunden === null || sekunden === undefined) return '–';
	const s = Math.round(sekunden);
	return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function prozent(teil, ganz) {
	return ganz === 0 ? null : Math.round((teil / ganz) * 100);
}

function quote(teil, ganz) {
	if (ganz === 0) return '–';
	return `${teil} / ${ganz} (${prozent(teil, ganz)} %)`;
}

/** Normalised result of one person in one scenario: { erfolg, hilfe, zeit } or null if not played */
export function durchgang(person, szenario) {
	const d = person?.szenarien?.[szenario];
	if (!d || !ERFOLG.includes(d.erfolg)) return null;
	return { erfolg: d.erfolg, hilfe: d.hilfe === true, zeit: zeitInSekunden(d.zeit) };
}

/**
 * Per scenario: played, successes ("ja"), help, average time over the solved runs ("ja" + "teilweise").
 * "teilweise" means solved with help or a big detour, so it counts as solved for the time but not as success.
 */
export function szenarioAuswertung(personen, szenario) {
	let gespielt = 0;
	let ja = 0;
	let hilfe = 0;
	const zeiten = [];
	for (const p of personen) {
		const d = durchgang(p, szenario);
		if (!d) continue;
		gespielt++;
		if (d.erfolg === 'ja') ja++;
		if (d.hilfe) hilfe++;
		if (d.erfolg !== 'nein' && d.zeit !== null) zeiten.push(d.zeit);
	}
	const zeit = zeiten.length ? zeiten.reduce((a, b) => a + b, 0) / zeiten.length : null;
	return { szenario, gespielt, ja, hilfe, zeit };
}

/** SUS score 0–100 from ten answers 1–5; null if incomplete or invalid (Brooke 1996) */
export function susWert(antworten) {
	const roh = susRohsumme(antworten);
	return roh === null ? null : roh * 2.5;
}

/** SUS raw sum 0–40: odd items answer − 1, even items 5 − answer */
export function susRohsumme(antworten) {
	if (!Array.isArray(antworten) || antworten.length !== 10) return null;
	if (!antworten.every((a) => Number.isInteger(a) && a >= 1 && a <= 5)) return null;
	return antworten.reduce((summe, a, i) => summe + (i % 2 === 0 ? a - 1 : 5 - a), 0);
}

/** Adjective of Bangor et al. (2009) whose mean is closest to the score */
export function bangorAdjektiv(sus) {
	if (sus === null || sus === undefined) return null;
	let best = BANGOR[0];
	for (const b of BANGOR) if (Math.abs(b.mittel - sus) < Math.abs(best.mittel - sus)) best = b;
	return best.adjektiv;
}

/** Kano category (A, O, M, I, R, Q) from a functional and a dysfunctional answer 1–5; null if invalid */
export function kanoKategorie(funktional, dysfunktional) {
	const ok = (x) => Number.isInteger(x) && x >= 1 && x <= 5;
	if (!ok(funktional) || !ok(dysfunktional)) return null;
	return KANO_MATRIX[funktional - 1][dysfunktional - 1];
}

/** Counts per category for one function and the category with most answers (ties joined with "/") */
export function kanoAuswertung(personen, funktionId) {
	const zaehler = Object.fromEntries(KANO_KATEGORIEN.map((k) => [k, 0]));
	let antworten = 0;
	for (const p of personen) {
		const a = p?.kano?.[funktionId];
		const k = a ? kanoKategorie(a.funktional, a.dysfunktional) : null;
		if (!k) continue;
		zaehler[k]++;
		antworten++;
	}
	const max = Math.max(...Object.values(zaehler));
	const kategorie =
		antworten === 0 ? null : KANO_KATEGORIEN.filter((k) => zaehler[k] === max).join('/');
	return { funktionId, zaehler, antworten, kategorie };
}

/** Plausibility warnings for the input (wrong values are ignored in the evaluation) */
export function pruefeDaten(daten) {
	const warnungen = [];
	const personen = daten?.testpersonen;
	if (!Array.isArray(personen)) return ['"testpersonen" fehlt oder ist keine Liste.'];
	for (const p of personen) {
		const id = p?.id ?? '?';
		for (const s of SZENARIEN) {
			const d = p?.szenarien?.[s];
			if (!d) continue;
			if (d.erfolg && d.erfolg !== '-' && !ERFOLG.includes(d.erfolg))
				warnungen.push(`${id} ${s}: Erfolg «${d.erfolg}» ist nicht ja/teilweise/nein/-.`);
			if (d.zeit && zeitInSekunden(d.zeit) === null)
				warnungen.push(`${id} ${s}: Zeit «${d.zeit}» ist nicht im Format mm:ss.`);
		}
		const sus = p?.sus;
		if (Array.isArray(sus) && sus.some((a) => a !== null) && susWert(sus) === null)
			warnungen.push(`${id}: SUS unvollständig oder ungültig (10 Antworten 1–5 nötig).`);
		for (const { id: k } of KANO_FUNKTIONEN) {
			const a = p?.kano?.[k];
			if (!a || (a.funktional == null && a.dysfunktional == null)) continue;
			if (kanoKategorie(a.funktional, a.dysfunktional) === null)
				warnungen.push(`${id} ${k}: Kano-Antworten müssen beide 1–5 sein.`);
		}
	}
	return warnungen;
}

const zahl = (x) => (x === null || x === undefined ? '–' : String(Math.round(x * 10) / 10));

/** Markdown table 7.1: success per scenario */
export function tabelleErfolg(personen) {
	const ids = personen.map((p) => p.id);
	const kopf = `| Szenario | ${ids.join(' | ')} | Erfolgsquote (ja / gespielt) | Hilfe-Quote | Ø Zeit |`;
	const trenn = `| --- | ${ids.map(() => '---').join(' | ')} | --- | --- | --- |`;
	const zeilen = [];
	for (const s of SZENARIEN) {
		const a = szenarioAuswertung(personen, s);
		const zellen = personen.map((p) => {
			const d = durchgang(p, s);
			return d ? SYMBOL[d.erfolg] : '–';
		});
		zeilen.push(
			`| ${s} | ${zellen.join(' | ')} | ${quote(a.ja, a.gespielt)} | ${quote(a.hilfe, a.gespielt)} | ${zeitFormat(a.zeit)} |`
		);
	}
	const g = gesamtQuoten(personen);
	const total = (p) => (p === null ? '–' : `${p} %`);
	zeilen.push(
		`| **Total** | ${ids.map(() => '').join(' | ')} | ${total(g.erfolg)} | ${total(g.hilfe)} | |`
	);
	return [kopf, trenn, ...zeilen].join('\n');
}

/** Overall success and help rate in percent over all played runs (null if nothing played) */
export function gesamtQuoten(personen) {
	let ja = 0;
	let gespielt = 0;
	let hilfe = 0;
	for (const s of SZENARIEN) {
		const a = szenarioAuswertung(personen, s);
		ja += a.ja;
		gespielt += a.gespielt;
		hilfe += a.hilfe;
	}
	return { gespielt, erfolg: prozent(ja, gespielt), hilfe: prozent(hilfe, gespielt) };
}

/** One line of key figures for README 3.5 «Kennzahlen & Beobachtungen» */
export function kennzahlen(personen) {
	const g = gesamtQuoten(personen);
	const sus = tabelleSus(personen);
	const teile = [];
	teile.push(
		g.gespielt === 0
			? 'Erfolgsquote: noch keine Daten'
			: `Erfolgsquote gesamt ${g.erfolg} %, Hilfe-Quote ${g.hilfe} % (${g.gespielt} Durchgänge)`
	);
	if (sus.mittel !== null)
		teile.push(
			`SUS Ø ${zahl(sus.mittel)} (n = ${sus.anzahl}, nächstliegend «${bangorAdjektiv(sus.mittel)}» nach Bangor et al. 2009)`
		);
	const kano = KANO_FUNKTIONEN.map(({ id, name }) => [name, kanoAuswertung(personen, id).kategorie])
		.filter(([, k]) => k)
		.map(([name, k]) => `${name} ${k}`);
	if (kano.length) teile.push(`Kano: ${kano.join(', ')}`);
	return teile.join('; ') + '.';
}

/** Markdown table 7.2: SUS per person, mean, range and classification */
export function tabelleSus(personen) {
	const zeilen = [
		'| Testperson | Rolle | Rohsumme (0–40) | SUS (× 2.5) |',
		'| --- | --- | --- | --- |'
	];
	const werte = [];
	for (const p of personen) {
		const roh = susRohsumme(p.sus);
		const sus = roh === null ? null : roh * 2.5;
		if (sus !== null) werte.push(sus);
		zeilen.push(`| ${p.id} | ${p.rolle || '–'} | ${zahl(roh)} | ${zahl(sus)} |`);
	}
	const mittel = werte.length ? werte.reduce((a, b) => a + b, 0) / werte.length : null;
	const spanne = werte.length
		? ` (Spannweite ${zahl(Math.min(...werte))}–${zahl(Math.max(...werte))})`
		: '';
	zeilen.push(`| **Ø** | | | ${zahl(mittel)}${spanne} |`);
	let einordnung = 'Einordnung: noch keine vollständigen SUS-Fragebogen.';
	if (mittel !== null) {
		const vergleich =
			mittel > SUS_DURCHSCHNITT ? 'über' : mittel < SUS_DURCHSCHNITT ? 'unter' : 'gleich';
		einordnung =
			`Einordnung des Mittelwerts (n = ${werte.length}): ${zahl(mittel)} liegt ${vergleich} dem Durchschnitt von ` +
			`${SUS_DURCHSCHNITT} (Sauro 2011) · nächstliegendes Adjektiv nach Bangor et al. (2009): «${bangorAdjektiv(mittel)}».`;
	}
	return { tabelle: zeilen.join('\n'), einordnung, mittel, anzahl: werte.length };
}

/** Markdown table 7.3: Kano result per function */
export function tabelleKano(personen) {
	const kopf = `| Funktion | ${KANO_KATEGORIEN.join(' | ')} | Kategorie | Folgerung |`;
	const trenn = `| --- | ${KANO_KATEGORIEN.map(() => '---').join(' | ')} | --- | --- |`;
	const zeilen = KANO_FUNKTIONEN.map(({ id, name }) => {
		const a = kanoAuswertung(personen, id);
		return `| ${id} ${name} | ${KANO_KATEGORIEN.map((k) => a.zaehler[k]).join(' | ')} | ${a.kategorie ?? '–'} | |`;
	});
	return [kopf, trenn, ...zeilen].join('\n');
}

/** Complete Markdown report for docs/usability-test.md (section 7) and README 3.5 */
export function bericht(daten) {
	const personen = (daten?.testpersonen ?? []).filter((p) => p && p.id);
	const sus = tabelleSus(personen);
	const teile = [
		'### 7.1 Übersicht Erfolg',
		'',
		tabelleErfolg(personen),
		'',
		'Legende: ✓ = ja (ohne Hilfe) · (✓) = teilweise (mit Hilfe oder grossem Umweg) · ✗ = nein · – = nicht gespielt. ' +
			'Ø Zeit nur über die gelösten Durchgänge (ja und teilweise).',
		'',
		'### 7.2 SUS pro Person',
		'',
		sus.tabelle,
		'',
		sus.einordnung,
		'',
		'### 7.3 Kano-Ergebnis',
		'',
		tabelleKano(personen),
		'',
		'A = Begeisterung · O = Leistung · M = Basis · I = indifferent · R = Rückweisung · Q = fragwürdig. ' +
			'Kategorie = meiste Nennungen, bei Gleichstand beide. Spalte «Folgerung» von Hand ausfüllen.',
		'',
		'### Kennzahlen für README 3.5',
		'',
		kennzahlen(personen)
	];
	return teile.join('\n');
}
