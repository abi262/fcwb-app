// Paket 14 «Das Erwachen»: ten character types and the twelve questions of the playful self-assessment.
// Source: design draft Erwachen.html (Codex, local). Texts of types and questions are taken over unchanged.
// This is a playful self-assessment, NOT a psychological diagnosis. The result never changes training,
// XP, season points or OVR.
//
// Evaluation (decision of the project owner, 21.12.2026: «Ausgleichen + Gleichstand»):
// - Questions 1–8 (scenarios): the chosen option gives 3 points to one type.
// - Questions 9–12 (scales): 3 points are split between two types (3/0, 2/1, 1/2, 0/3).
// - In the draft, Atlas and Prometheus had 5 chances, Chronos and Surya only 3. Three options are moved to a
//   type that fits their meaning (marked «umgehängt» below), so every type has exactly 4 chances and the raw
//   points are comparable without dividing.
// - Ties: the draft took the order of the list (favoured Aether). Now: 1. more points, 2. more points from
//   scenario questions, 3. more points from scale questions, 4. still equal: the player chooses.
// Pure functions, unit-tested (charaktere.test.js); distribution of all 4^12 answer combinations:
// scripts/charakter-verteilung.js.

/** The ten types. `farbe` is the aura colour; `ecken` drives the geometric seal (5 + index corners).
 *  Leitsprüche: the first one is from the draft, the other two are proposals of Claude Code (KI-Vorschlag). */
export const TYPEN = [
	{
		id: 'aether',
		name: 'Aether',
		titel: 'Himmelsläufer',
		element: 'Wind',
		farbe: '#77eeff',
		aura: 'Wind',
		staerke: 'Du entdeckst Räume und gehst sofort in die Tiefe.',
		potenzial: 'Stimme deinen Start mit dem Passgeber ab.',
		faehigkeit: 'Windschritt',
		geschichte: 'Am Rand des Feldes fand er einen Weg, den niemand sah.',
		leitsprueche: [
			'Mein erster Schritt verändert das Spiel.',
			'Wo Raum ist, bin ich schon unterwegs.',
			'Leicht im Kopf, schnell auf den Beinen.'
		]
	},
	{
		id: 'agni',
		name: 'Agni',
		titel: 'Feuerherz',
		element: 'Feuer',
		farbe: '#ff986a',
		aura: 'Feuersturm',
		staerke: 'Du suchst entschlossen das direkte Duell.',
		potenzial: 'Prüfe vor dem Antritt die freie Passoption.',
		faehigkeit: 'Glutstoss',
		geschichte: 'Ein einziger Funke weckte die stille Kurve.',
		leitsprueche: [
			'Ein Funke reicht. Den Rest entfache ich.',
			'Jedes Duell beginnt in meinem Kopf.',
			'Mein Feuer brennt für die Elf.'
		]
	},
	{
		id: 'atlas',
		name: 'Atlas',
		titel: 'Fels der Elf',
		element: 'Erde',
		farbe: '#6aefb0',
		aura: 'Stein',
		staerke: 'Du sicherst die Räume hinter deinen Mitspielern.',
		potenzial: 'Zeig dich nach dem Ballgewinn als erste Anspielstation.',
		faehigkeit: 'Titanenwall',
		geschichte: 'Als die Linie brach, hielt er den letzten Raum.',
		leitsprueche: [
			'Hinter euch stehe ich.',
			'Ich halte, damit ihr fliegen könnt.',
			'Ruhig. Fest. Da.'
		]
	},
	{
		id: 'chronos',
		name: 'Chronos',
		titel: 'Taktgeber',
		element: 'Zeit',
		farbe: '#d8aaff',
		aura: 'Zeitringe',
		staerke: 'Du wechselst geduldig das Spieltempo.',
		potenzial: 'Suche auch mal den direkten Weg.',
		faehigkeit: 'Zeitfenster',
		geschichte: 'Im Lärm der Tribüne hörte er den nächsten Takt.',
		leitsprueche: [
			'Der richtige Moment gehört mir.',
			'Ich gebe dem Spiel seinen Rhythmus.',
			'Geduld ist auch ein Tempo.'
		]
	},
	{
		id: 'indra',
		name: 'Indra',
		titel: 'Donnerstimme',
		element: 'Blitz',
		farbe: '#ffdc80',
		aura: 'Donner',
		staerke: 'Du gibst anderen klare Orientierung.',
		potenzial: 'Frag nach, welche Hilfe dein Team braucht.',
		faehigkeit: 'Donnerzeichen',
		geschichte: 'Ein Ruf im Sturm brachte elf Stimmen zusammen.',
		leitsprueche: [
			'Meine Stimme gibt uns Richtung.',
			'Klar sprechen, gemeinsam handeln.',
			'Wenn es laut wird, werde ich deutlich.'
		]
	},
	{
		id: 'nyx',
		name: 'Nyx',
		titel: 'Schattenläufer',
		element: 'Nacht',
		farbe: '#bcabff',
		aura: 'Schatten',
		staerke: 'Du löst dich unbemerkt von deinem Gegenspieler.',
		potenzial: 'Gib rechtzeitig ein Zeichen für den Pass.',
		faehigkeit: 'Schattenwechsel',
		geschichte: 'Zwischen zwei Blicken verschwand er aus der Deckung.',
		leitsprueche: [
			'Ein Augenblick genügt mir.',
			'Unsichtbar bis zum entscheidenden Schritt.',
			'Ich bin dort, wo man mich nicht erwartet.'
		]
	},
	{
		id: 'surya',
		name: 'Surya',
		titel: 'Sonnenfunke',
		element: 'Licht',
		farbe: '#ffc98a',
		aura: 'Sonne',
		staerke: 'Du gibst anderen nach Fehlern Vertrauen.',
		potenzial: 'Fordere auch selbst Unterstützung ein.',
		faehigkeit: 'Morgenlicht',
		geschichte: 'Nach dem Rückstand reichte er dem Team die Hand.',
		leitsprueche: [
			'Wir stehen zusammen wieder auf.',
			'Mein Licht reicht für zwei.',
			'Nach jedem Fehler kommt der nächste Ball.'
		]
	},
	{
		id: 'varuna',
		name: 'Varuna',
		titel: 'Tiefenwächter',
		element: 'Wasser',
		farbe: '#78caff',
		aura: 'Wellen',
		staerke: 'Du bleibst auch unter Druck ruhig.',
		potenzial: 'Sag deinem Umfeld früh, was du siehst.',
		faehigkeit: 'Stille Flut',
		geschichte: 'Unter der Welle fand er den ruhigen Pass.',
		leitsprueche: [
			'Ich sehe klar, wenn alles tobt.',
			'Ruhiges Wasser trägt weit.',
			'Druck macht mich nur genauer.'
		]
	},
	{
		id: 'vajra',
		name: 'Vajra',
		titel: 'Diamantkern',
		element: 'Kristall',
		farbe: '#dae9ff',
		aura: 'Kristall',
		staerke: 'Du arbeitest verlässlich an den Grundlagen.',
		potenzial: 'Plane bewusste Pausen ein.',
		faehigkeit: 'Kristallfokus',
		geschichte: 'Aus vielen stillen Einheiten entstand ein fester Kern.',
		leitsprueche: [
			'Meine Stärke wächst im Stillen.',
			'Jede Wiederholung schleift meinen Kern.',
			'Verlässlich ist mein Glanz.'
		]
	},
	{
		id: 'prometheus',
		name: 'Prometheus',
		titel: 'Wegbereiter',
		element: 'Blaufeuer',
		farbe: '#64dfff',
		aura: 'Flamme',
		staerke: 'Du probierst überraschende Lösungen aus.',
		potenzial: 'Vereinbare für neue Ideen ein klares Signal.',
		faehigkeit: 'Funkenpass',
		geschichte: 'Aus einer missglückten Finte entstand ein neuer Spielzug.',
		leitsprueche: [
			'Wo der Weg endet, beginnt meine Idee.',
			'Ich bringe das Feuer für neue Wege.',
			'Mut zur Idee ist mein Antritt.'
		]
	}
].map((t, i) => ({ ...t, nr: i, ecken: 5 + i }));

export const TYP_IDS = TYPEN.map((t) => t.id);

/** Type by id, or null */
export function typVon(id) {
	return TYPEN.find((t) => t.id === id) ?? null;
}

const I = Object.fromEntries(TYP_IDS.map((id, i) => [id, i]));

/** The twelve questions. `typen`: target type per option (scenario) or [first, second] (scale).
 *  Moved compared to the draft (umgehängt, KI-Vorschlag, see docs/designentscheide-13-15.md); no type
 *  appears twice in one question:
 *  Q1 D «Einen überraschenden Pass spielen»   Prometheus → Varuna (the calm pass under pressure, 89th minute;
 *                                             weakest fit, to be checked in the follow-up test)
 *  Q6 C «Ich zeige ihm die sichere Option»    Atlas → Chronos   (calming the game, setting the rhythm)
 *  Q7 D «Ich bleibe ruhig, wenn etwas schiefgeht» Varuna → Surya (giving others confidence after a mistake) */
export const FRAGEN = [
	{
		titel: '89. Minute · 1:1',
		frage: 'Du bekommst den Ball am Flügel. Was reizt dich?',
		optionen: [
			'In den freien Raum starten',
			'Das direkte Duell suchen',
			'Das Tempo kurz rausnehmen',
			'Einen überraschenden Pass spielen'
		],
		typen: ['aether', 'agni', 'chronos', 'varuna'],
		umgehaengt: { 3: 'prometheus' }
	},
	{
		titel: 'Nach dem Ballverlust',
		frage: 'Die Mitte ist offen. Was tust du zuerst?',
		optionen: [
			'Den Rückraum absichern',
			'Die Mitspieler ordnen',
			'Ruhig die Passwege lesen',
			'Den nächsten Pass aus dem Schatten abfangen'
		],
		typen: ['atlas', 'indra', 'varuna', 'nyx']
	},
	{
		titel: 'Im Training',
		frage: 'Was macht eine Einheit für dich besonders gut?',
		optionen: [
			'Ein Detail gelingt endlich zuverlässig',
			'Alle ziehen einander mit',
			'Eine neue Variante klappt',
			'Ein schnelles Laufduell'
		],
		typen: ['vajra', 'surya', 'prometheus', 'aether']
	},
	{
		titel: 'Nach einer Niederlage',
		frage: 'Auf dem Heimweg geht dir das Spiel durch den Kopf. Was hilft dir?',
		optionen: [
			'Ein Gespräch mit einem Mitspieler',
			'Eine ruhige Analyse',
			'Ein konkreter Plan für die Woche',
			'Die Vorfreude auf die Revanche'
		],
		typen: ['surya', 'varuna', 'vajra', 'agni']
	},
	{
		titel: 'Vor dem Anpfiff',
		frage: 'Was gibt dir am meisten Sicherheit?',
		optionen: [
			'Eine klare Aufgabenverteilung',
			'Die vertraute Routine',
			'Die Absprache mit der Abwehr',
			'Eine Idee für den ersten Angriff'
		],
		typen: ['indra', 'vajra', 'atlas', 'prometheus']
	},
	{
		titel: 'Dein Mitspieler zögert',
		frage: 'Wie unterstützt du ihn spontan?',
		optionen: [
			'Ich biete mich in seinem Rücken an',
			'Ich starte sichtbar in die Tiefe',
			'Ich zeige ihm die sichere Option',
			'Ich ermutige ihn'
		],
		typen: ['nyx', 'aether', 'chronos', 'surya'],
		umgehaengt: { 2: 'atlas' }
	},
	{
		titel: 'Abseits des Platzes',
		frage: 'Deine Gruppe plant einen Ausflug. Welche Rolle liegt dir?',
		optionen: [
			'Ich koordiniere die Gruppe',
			'Ich suche eine ungewöhnliche Route',
			'Ich behalte die Zeit im Blick',
			'Ich bleibe ruhig, wenn etwas schiefgeht'
		],
		typen: ['indra', 'prometheus', 'chronos', 'surya'],
		umgehaengt: { 3: 'varuna' }
	},
	{
		titel: 'Rückrunde',
		frage: 'Welcher Moment würde dir am meisten bedeuten?',
		optionen: [
			'Ein gewonnenes Duell',
			'Ein verhinderter Konter',
			'Ein unerwarteter Lauf hinter die Linie',
			'Ein Angriff im perfekten Rhythmus'
		],
		typen: ['agni', 'atlas', 'nyx', 'chronos']
	},
	{
		titel: 'Unter Druck',
		frage:
			'Wenn es hektisch wird, gehe ich lieber mutig ins direkte Duell, als das Spiel zu beruhigen.',
		typen: ['agni', 'varuna']
	},
	{
		titel: 'Zusammenspiel',
		frage: 'Ich starte lieber selbst in den freien Raum, als den Lauf eines anderen abzusichern.',
		typen: ['aether', 'atlas']
	},
	{
		titel: 'Meine Rolle',
		frage: 'Ich gebe lieber laut die Richtung vor, als im Stillen eine Lücke zu finden.',
		typen: ['indra', 'nyx']
	},
	{
		titel: 'Trainingsalltag',
		frage: 'Ich probiere lieber neue Lösungen aus, als vertraute Abläufe zu verfeinern.',
		typen: ['prometheus', 'vajra']
	}
].map((f, i) => ({ ...f, nr: i + 1, art: i < 8 ? 'szenario' : 'skala' }));

/** Answers of the four-step scale (questions 9–12) */
export const SKALA = ['Trifft zu', 'Eher ja', 'Eher nein', 'Trifft nicht zu'];

export const ANZAHL_FRAGEN = FRAGEN.length;

/** Paket 22: the short version. Of all subsets of the twelve questions with 4–8, 10 or 11 questions none
 *  gives every type the same number of chances; with nine questions exactly this one does (3 chances per
 *  type, without Q5, Q6 and Q9). Questions, points and tie rules stay the same. */
export const FRAGEN_KURZ = [1, 2, 3, 4, 7, 8, 10, 11, 12].map((nr) => FRAGEN[nr - 1]);

/** Question list of a version: 'kurz' = 9 questions, everything else = all 12 */
export const fragenFuer = (umfang) => (umfang === 'kurz' ? FRAGEN_KURZ : FRAGEN);

/** How many chances (questions) each type has: 4 for every type, never twice in one question */
export function gelegenheiten(fragen = FRAGEN) {
	const n = Object.fromEntries(TYP_IDS.map((id) => [id, 0]));
	for (const f of fragen) for (const id of new Set(f.typen)) n[id] += 1;
	return n;
}

/** Is this a complete, valid set of answers (one number 0–3 per question)? */
export function antwortenGueltig(antworten, fragen = FRAGEN) {
	return (
		Array.isArray(antworten) &&
		antworten.length === fragen.length &&
		antworten.every((a) => Number.isInteger(a) && a >= 0 && a <= 3)
	);
}

/** Points per type, split into scenario and scale points.
 *  returns: { [id]: { gesamt, szenario, skala } } */
export function punkte(antworten, fragen = FRAGEN) {
	const p = Object.fromEntries(TYP_IDS.map((id) => [id, { gesamt: 0, szenario: 0, skala: 0 }]));
	fragen.forEach((f, i) => {
		const a = antworten[i];
		if (!Number.isInteger(a) || a < 0 || a > 3) return;
		if (f.art === 'szenario') {
			const t = p[f.typen[a]];
			t.szenario += 3;
			t.gesamt += 3;
		} else {
			const [erster, zweiter] = f.typen;
			p[erster].skala += 3 - a;
			p[erster].gesamt += 3 - a;
			p[zweiter].skala += a;
			p[zweiter].gesamt += a;
		}
	});
	return p;
}

/** Compare two types by the tie rule (negative: a before b). 0 = still tied after all rules. */
function vergleiche(p, a, b) {
	return p[b].gesamt - p[a].gesamt || p[b].szenario - p[a].szenario || p[b].skala - p[a].skala;
}

/** Order of all types by the tie rule, grouped: types that are still tied stay in one group.
 *  returns: [[id, …], …] best group first */
export function rangfolge(p, ohne = []) {
	const ids = TYP_IDS.filter((id) => !ohne.includes(id));
	const sortiert = [...ids].sort((a, b) => vergleiche(p, a, b) || I[a] - I[b]);
	const gruppen = [];
	for (const id of sortiert) {
		const letzte = gruppen.at(-1);
		if (letzte && vergleiche(p, letzte[0], id) === 0) letzte.push(id);
		else gruppen.push([id]);
	}
	return gruppen;
}

/** Evaluate a complete test.
 *  returns: { haupttyp, nebentyp, wahlHaupt, wahlNeben, punkte }
 *  haupttyp/nebentyp are null when the player has to choose; wahlHaupt/wahlNeben then list the tied
 *  types to choose from (never decided by the order of the list). */
export function auswerten(antworten, fragen = FRAGEN) {
	if (!antwortenGueltig(antworten, fragen)) return null;
	const p = punkte(antworten, fragen);
	const [erste, zweite] = rangfolge(p);
	if (erste.length > 1) {
		// tie for the main type: the player chooses the main type, the other one becomes the second type
		return { haupttyp: null, nebentyp: null, wahlHaupt: erste, wahlNeben: null, punkte: p };
	}
	return {
		haupttyp: erste[0],
		nebentyp: zweite.length === 1 ? zweite[0] : null,
		wahlHaupt: null,
		wahlNeben: zweite.length > 1 ? zweite : null,
		punkte: p
	};
}

/** Second type after a tie for the main type: the strongest type except the chosen main type.
 *  returns: { nebentyp, wahlNeben } */
export function nebentypNach(p, haupttyp) {
	const [gruppe] = rangfolge(p, [haupttyp]);
	return gruppe.length === 1
		? { nebentyp: gruppe[0], wahlNeben: null }
		: { nebentyp: null, wahlNeben: gruppe };
}

/** Paket 29 (decision of the project owner): nobody has to choose the second type. Points, then scenario
 *  points, then scale points decide (rangfolge). If types are still level, the next one after the main type
 *  in the fixed order of the ten types is taken (a circle, so no type is preferred). Same answers, same
 *  result. */
export function nebentypStabil(haupttyp, kandidaten) {
	const start = TYP_IDS.indexOf(haupttyp);
	return (
		TYP_IDS.map((_, i) => TYP_IDS[(start + 1 + i) % TYP_IDS.length]).find((id) =>
			(kandidaten ?? []).includes(id)
		) ?? null
	);
}

/** Repetition of the test later in the season: the original main type (Ursprung) always stays,
 *  the strongest OTHER tendency of the new answers becomes the second type.
 *  returns: { haupttyp: ursprung, nebentyp, wahlNeben } or null */
export function wiederholen(ursprung, antworten, fragen = FRAGEN) {
	if (!typVon(ursprung) || !antwortenGueltig(antworten, fragen)) return null;
	return { haupttyp: ursprung, ...nebentypNach(punkte(antworten, fragen), ursprung) };
}

/** Is `wahl` a valid choice from the offered tied types? (server-side check of a manipulated form) */
export function wahlErlaubt(wahl, angeboten) {
	return Array.isArray(angeboten) && angeboten.includes(wahl) && Boolean(typVon(wahl));
}

/** Short daily impulse of the mentor: strength, potential or quote of the main type, rotating by weekday */
export function tagesimpuls(typId, wochentagIndex) {
	const t = typVon(typId);
	if (!t) return null;
	const auswahl = [t.potenzial, t.leitsprueche[0], 'Deine Pause gehört zum Plan.'];
	return auswahl[(((Number(wochentagIndex) || 0) % 3) + 3) % 3];
}
