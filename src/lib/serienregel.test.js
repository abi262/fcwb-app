// Paket 08.5 (P085-04, finding B2): proposed streak rule for weeks with explicitly voluntary units.
// Uses the real unit fields (status, freiwillig) and the real functions; the Codex extra test
// (Belege-08/zusatz.test.js) is the starting point, not copied blindly.
import { describe, it, expect } from 'vitest';
import {
	SERIENREGEL_VORSCHLAG,
	aktuelleWoche,
	fortschritt,
	pflichtRegelGilt,
	wocheZaehlt,
	wochenSerie
} from '#lib/belohnung.js';
import { wochenPunkte } from '#lib/kabine.js';

const pflicht = (status) => ({ status, dauer: 20 });
const frei = (status) => ({ status, dauer: 15, freiwillig: true });

describe('proposed rule: the compulsory unit is enough for the streak', () => {
	it('is switched on in the preview (proposal, trainer confirmation open)', () => {
		expect(SERIENREGEL_VORSCHLAG).toBe(true);
	});

	it('B2: compulsory done, voluntary open → the week counts (failed before 08.5)', () => {
		expect(wocheZaehlt(aktuelleWoche([pflicht('erledigt'), frei('offen')]))).toBe(true);
	});

	it('compulsory done or replaced, voluntary skipped → counts', () => {
		expect(wocheZaehlt(aktuelleWoche([pflicht('erledigt'), frei('ausgelassen')]))).toBe(true);
		expect(wocheZaehlt(aktuelleWoche([pflicht('ersetzt'), frei('ausgelassen')]))).toBe(true);
	});

	it('the order of the units does not matter', () => {
		expect(wocheZaehlt(aktuelleWoche([frei('offen'), pflicht('erledigt')]))).toBe(true);
		expect(wocheZaehlt(aktuelleWoche([frei('erledigt'), pflicht('offen')]))).toBe(false);
	});

	it('voluntary alone never replaces the compulsory unit', () => {
		expect(wocheZaehlt(aktuelleWoche([pflicht('offen'), frei('erledigt')]))).toBe(false);
		expect(wocheZaehlt(aktuelleWoche([pflicht('ausgelassen'), frei('erledigt')]))).toBe(false);
	});

	it('the running week never breaks the streak, and a pause protects it', () => {
		const verlauf = [
			{ geplant: 3, erledigt: 2 },
			{ geplant: 3, erledigt: 3 }
		];
		const offen = aktuelleWoche([pflicht('offen'), frei('offen')]);
		expect(wochenSerie(verlauf, offen).wochen).toBe(2);
		const pause = aktuelleWoche([pflicht('offen'), frei('offen')], true);
		expect(wochenSerie(verlauf, pause)).toMatchObject({ wochen: 2, pause: true });
	});

	it('a marked game week without compulsory units is neutral, also in the history', () => {
		const spielwoche = aktuelleWoche([frei('offen')]);
		expect(wocheZaehlt(spielwoche)).toBe(false);
		const verlauf = [{ geplant: 3, erledigt: 2 }, spielwoche, { geplant: 3, erledigt: 2 }];
		expect(wochenSerie(verlauf, aktuelleWoche([])).wochen).toBe(2);
	});

	it('undo: back to open removes the week from the streak again', () => {
		const vorher = aktuelleWoche([pflicht('erledigt'), frei('offen')]);
		const nachher = aktuelleWoche([pflicht('offen'), frei('offen')]);
		expect(wochenSerie([], vorher).wochen).toBe(1);
		expect(wochenSerie([], nachher).wochen).toBe(0);
	});
});

describe('old plans and stored history keep the previous rule', () => {
	it('without the marker 2 of 3 units are still needed', () => {
		const woche = aktuelleWoche([pflicht('erledigt'), pflicht('offen'), pflicht('offen')]);
		expect(pflichtRegelGilt(woche)).toBe(false);
		expect(wocheZaehlt(woche)).toBe(false);
	});

	it('history entries without the marker are counted as before', () => {
		const verlauf = [
			{ geplant: 3, erledigt: 3 },
			{ geplant: 3, erledigt: 1 },
			{ geplant: 3, erledigt: 2 }
		];
		expect(wochenSerie(verlauf, aktuelleWoche([])).wochen).toBe(1);
	});

	it('with the switch off, a marked week uses the previous rule (no hidden migration)', () => {
		const woche = aktuelleWoche([pflicht('erledigt'), frei('offen')]);
		expect(wocheZaehlt(woche, false)).toBe(false);
	});
});

describe('season points and XP stay independent of the streak rule', () => {
	it('compulsory done gives 20 status points, the open voluntary unit changes nothing', () => {
		const woche = aktuelleWoche([pflicht('erledigt'), frei('offen')]);
		expect(wochenPunkte(woche, { quiz: false, rueckblick: false })).toBe(20);
	});

	it('only skipped gives 0, never a deduction', () => {
		const woche = aktuelleWoche([pflicht('ausgelassen'), frei('ausgelassen')]);
		expect(wochenPunkte(woche, { quiz: false, rueckblick: false })).toBe(0);
	});

	it('XP stays 1 per minute, the streak text knows which rule applies', () => {
		const r = fortschritt({ verlauf: [] }, [pflicht('erledigt'), frei('offen')]);
		expect(r.xpWoche).toBe(20);
		expect(r.serie).toMatchObject({ wochen: 1, pflichtRegel: true });
	});
});
