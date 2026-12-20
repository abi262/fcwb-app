import { describe, expect, it } from 'vitest';
import {
	FIGUREN,
	SPIELERTYP,
	karteZuWerten,
	pruefeSpielerkarte,
	typAusAntworten
} from './spielerkarte.js';

const formular = (werte) => new Map(Object.entries(werte));
const gueltig = { zeit: '30', typ1: '1', typ2: '1', typ3: '0', typ4: '3', typ: '', figur: 'lf' };

describe('player type', () => {
	it('takes the most frequent answer, a tie goes to the earlier type', () => {
		expect(typAusAntworten([1, 1, 0, 3])).toBe('verbinder');
		expect(typAusAntworten([3, 2, 3, 2])).toBe('stratege');
		expect(typAusAntworten([])).toBeNull();
	});
	it('has four cosmetic types with a tip each', () => {
		expect(Object.values(SPIELERTYP).map((t) => t.name)).toEqual([
			'Funke',
			'Verbinder',
			'Stratege',
			'Anker'
		]);
	});
});

describe('pruefeSpielerkarte', () => {
	it('saves time, answers, type, figure and the seal', () => {
		const r = pruefeSpielerkarte(formular({ ...gueltig, siegel: 'ja' }));
		expect(r.gueltig).toBe(true);
		expect(r.karte).toEqual({
			zeit: 30,
			antworten: [1, 1, 0, 3],
			typ: 'verbinder',
			typSelbstGewaehlt: false,
			figur: 'lf',
			siegel: true
		});
	});
	it('lets the player pick the type themselves; the seal stays voluntary', () => {
		const r = pruefeSpielerkarte(formular({ ...gueltig, typ: 'anker' }));
		expect(r.karte).toMatchObject({ typ: 'anker', typSelbstGewaehlt: true, siegel: false });
	});
	it('the figure is free and independent of the position', () => {
		expect(FIGUREN).toHaveLength(10);
		const r = pruefeSpielerkarte(formular({ ...gueltig, figur: 'tw' }));
		expect(r.karte.figur).toBe('tw');
	});
	it('shows an error per missing field and keeps the values', () => {
		const r = pruefeSpielerkarte(
			formular({ zeit: '33', typ1: '4', typ2: '', typ3: '0', typ4: '1', typ: 'held', figur: 'x' })
		);
		expect(r.gueltig).toBe(false);
		expect(Object.keys(r.fehler).sort()).toEqual(['figur', 'typ', 'typ1', 'typ2', 'zeit']);
		expect(r.werte.typ3).toBe('0');
		expect(r.karte).toBeNull();
	});
});

describe('karteZuWerten', () => {
	it('suggests a figure from the position on the first start', () => {
		expect(karteZuWerten(null, 'sturm').figur).toBe('st');
		expect(karteZuWerten(null, undefined).figur).toBe('');
	});
	it('fills the form from a saved card', () => {
		const werte = karteZuWerten(
			{ zeit: 45, antworten: [0, 1, 2, 3], typ: 'funke', figur: 'zm', siegel: true },
			'sturm'
		);
		expect(werte).toMatchObject({ zeit: '45', typ1: '0', typ4: '3', typ: 'funke', figur: 'zm' });
	});
});
