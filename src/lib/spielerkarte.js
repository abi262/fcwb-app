// Player card (Spieler-Scan part 2, README 4.1.11): time budget, player type, figure and a
// voluntary symbolic seal. Optional, separate from the profile (position, place, level, goal),
// so the tested profile flow stays the same. Pure functions, unit-tested.
// Source: Paket 06, FCWB-App-04 (Anpfiff prototype). No biometrics, no health data.

/** Minutes per private unit (time budget of the scan) */
export const ZEIT_OPTIONEN = [20, 25, 30, 45, 60];

/** Player types: cosmetic, they only choose the motivation tip (Paket 06 briefing) */
export const SPIELERTYP = {
	funke: { name: 'Funke', tipp: 'Vergleiche dich mit deinem letzten Versuch.' },
	verbinder: { name: 'Verbinder', tipp: 'Dein Rückweg hilft einem Mitspieler.' },
	stratege: { name: 'Stratege', tipp: 'Finde vor der Annahme zwei Lösungen.' },
	anker: { name: 'Anker', tipp: 'Dein nächster Termin steht. Das reicht für heute.' }
};
const TYPEN = Object.keys(SPIELERTYP);

/** Four questions; answer i of each question points to type TYPEN[i] */
export const TYP_FRAGEN = [
	{
		name: 'typ1',
		frage: 'Was zieht dich an?',
		optionen: [
			'Persönlicher Rekord',
			'Ein gemeinsames Ziel',
			'Etwas Neues lernen',
			'Routinen aufbauen'
		]
	},
	{
		name: 'typ2',
		frage: 'Was hilft dir bei wenig Zeit?',
		optionen: [
			'Eine kurze Einheit',
			'Ein Trainingspartner',
			'Eine klare Anleitung',
			'Ein fester Termin'
		]
	},
	{
		name: 'typ3',
		frage: 'Was feierst du?',
		optionen: ['Tempo', 'Eine Torvorlage', 'Eine clevere Lösung', 'Eine Serie']
	},
	{
		name: 'typ4',
		frage: 'Was willst du nach dem Training sehen?',
		optionen: ['Meinen Bestwert', 'Den Teamstand', 'Einen Tipp', 'Meinen Wochenplan']
	}
];

/** Ten figures (Paket 06 manifest). Free choice: a figure never changes the position. */
export const FIGUREN = [
	{ id: 'tw', name: 'Nico', rolle: 'Torwart', tag: 'Rückhalt' },
	{ id: 'iv', name: 'Malik', rolle: 'Innenverteidiger', tag: 'Fels' },
	{ id: 'lv', name: 'Lio', rolle: 'Linksverteidiger', tag: 'Spur' },
	{ id: 'rv', name: 'Elian', rolle: 'Rechtsverteidiger', tag: 'Puls' },
	{ id: 'zdm', name: 'Sami', rolle: 'Defensives Mittelfeld', tag: 'Anker' },
	{ id: 'zm', name: 'Noé', rolle: 'Zentrales Mittelfeld', tag: 'Taktgeber' },
	{ id: 'zom', name: 'Ren', rolle: 'Offensives Mittelfeld', tag: 'Vision' },
	{ id: 'lf', name: 'Jay', rolle: 'Linker Flügel', tag: 'Wirbel' },
	{ id: 'rf', name: 'Ari', rolle: 'Rechter Flügel', tag: 'Blitz' },
	{ id: 'st', name: 'Kian', rolle: 'Sturm', tag: 'Spitze' }
];

/** Suggested figure per profile position (only a preselection, the player can choose any) */
const FIGUR_VORSCHLAG = {
	torwart: 'tw',
	verteidigung: 'iv',
	mittelfeld: 'zm',
	fluegel: 'rf',
	sturm: 'st'
};

export function figur(id) {
	return FIGUREN.find((f) => f.id === id) ?? null;
}

/** Type from the four answers (index 0 … 3): most frequent wins, a tie goes to the earlier type */
export function typAusAntworten(antworten) {
	const zaehler = [0, 0, 0, 0];
	for (const a of antworten ?? []) if (Number.isInteger(a) && a >= 0 && a < 4) zaehler[a]++;
	if (zaehler.every((z) => z === 0)) return null;
	return TYPEN[zaehler.indexOf(Math.max(...zaehler))];
}

export const LEERE_KARTE = { zeit: '', typ1: '', typ2: '', typ3: '', typ4: '', typ: '', figur: '' };

/** Form values from a saved card, or the empty form with the figure suggested by the position */
export function karteZuWerten(karte, position) {
	if (!karte) return { ...LEERE_KARTE, figur: FIGUR_VORSCHLAG[position] ?? '' };
	const werte = { ...LEERE_KARTE, zeit: String(karte.zeit), typ: karte.typ, figur: karte.figur };
	TYP_FRAGEN.forEach((f, i) => (werte[f.name] = String(karte.antworten?.[i] ?? '')));
	return werte;
}

const text = (formData, name) => String(formData.get(name) ?? '').trim();

// Validation like pruefeProfil: { gueltig, werte, fehler, karte }.
// typ: "" = from the answers, otherwise the type the player picked themselves.
// siegel: the pressed button ("ja" = seal, anything else = without seal); never required.
export function pruefeSpielerkarte(formData) {
	const werte = {
		zeit: text(formData, 'zeit'),
		typ: text(formData, 'typ'),
		figur: text(formData, 'figur')
	};
	const fehler = {};
	const zeit = Number(werte.zeit);
	if (!ZEIT_OPTIONEN.includes(zeit))
		fehler.zeit = 'Bitte wähle, wie viel Zeit du pro Einheit hast.';

	const antworten = TYP_FRAGEN.map((f) => {
		werte[f.name] = text(formData, f.name);
		const a = Number(werte[f.name]);
		if (werte[f.name] === '' || !Number.isInteger(a) || a < 0 || a >= f.optionen.length) {
			fehler[f.name] = 'Bitte wähle eine Antwort.';
			return null;
		}
		return a;
	});
	if (werte.typ !== '' && !Object.hasOwn(SPIELERTYP, werte.typ))
		fehler.typ = 'Bitte wähle einen Typ.';
	if (!figur(werte.figur)) fehler.figur = 'Bitte wähle eine Figur.';

	const gueltig = Object.keys(fehler).length === 0;
	const karte = gueltig
		? {
				zeit,
				antworten,
				typ: werte.typ || typAusAntworten(antworten),
				typSelbstGewaehlt: werte.typ !== '',
				figur: werte.figur,
				siegel: text(formData, 'siegel') === 'ja'
			}
		: null;
	return { gueltig, werte, fehler, karte };
}
