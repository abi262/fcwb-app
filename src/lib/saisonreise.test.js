import { describe, expect, it } from 'vitest';
import { ETAPPEN, etappen, reiseProzent, spieleDerEtappe, wochenDaten } from './saisonreise.js';

const freigabe = (nrs) => (nr) => (nrs.includes(nr) ? { titel: `Fokus ${nr}` } : null);

describe('Saisonreise (12 Etappen ab 18.01.2027)', () => {
	it('Woche 1 beginnt am 18.01.2027, Woche 12 endet am 11.04.2027', () => {
		expect(wochenDaten(1)).toEqual({ von: '2027-01-18', bis: '2027-01-24' });
		expect(wochenDaten(12).bis).toBe('2027-04-11');
	});

	it('kennt die Spiele aus dem offiziellen Spielplan', () => {
		expect(spieleDerEtappe(5).map((s) => s.gegner)).toEqual(['FC Amriswil 3b']);
		expect(spieleDerEtappe(11).map((s) => s.datum)).toEqual(['2027-04-03']);
		expect(spieleDerEtappe(12).map((s) => s.datum)).toEqual(['2027-04-10']);
		expect(spieleDerEtappe(2)).toEqual([]);
	});

	it('öffnet eine Etappe nur, wenn die Woche erreicht und freigegeben ist', () => {
		const liste = etappen(3, freigabe([1, 3, 4]));
		expect(liste).toHaveLength(ETAPPEN);
		expect(liste.map((e) => e.zustand).slice(0, 5)).toEqual([
			'archiv',
			'wartet',
			'aktuell',
			'vorschau',
			'vorschau'
		]);
		expect(liste[0].schwerpunkt).toBe('Fokus 1');
		// released in advance, but not reached: still a preview without focus
		expect(liste[3]).toMatchObject({ zustand: 'vorschau', schwerpunkt: null, offen: false });
		expect(liste[1].schwerpunkt).toBeNull();
	});

	it('vor der Saison ist alles Vorschau', () => {
		expect(etappen(null, freigabe([1])).every((e) => e.zustand === 'vorschau')).toBe(true);
		expect(reiseProzent(null)).toBe(0);
		expect(reiseProzent(6)).toBe(50);
		expect(reiseProzent(20)).toBe(100);
	});
});
