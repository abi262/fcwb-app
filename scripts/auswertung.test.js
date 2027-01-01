import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
	bangorAdjektiv,
	bericht,
	durchgang,
	gesamtQuoten,
	kanoAuswertung,
	kanoKategorie,
	kennzahlen,
	pruefeDaten,
	susRohsumme,
	susWert,
	szenarioAuswertung,
	tabelleErfolg,
	tabelleKano,
	tabelleSus,
	zeitFormat,
	zeitInSekunden
} from './auswertung-logik.js';

// ⚠️ BEISPIELDATEN – frei erfunden, nur für diese Tests. Keine echten Testresultate.
const BEISPIEL = {
	testpersonen: [
		{
			id: 'T1',
			rolle: 'Spieler',
			szenarien: {
				S1: { erfolg: 'ja', hilfe: false, zeit: '0:40' },
				S2: { erfolg: 'ja', hilfe: false, zeit: '0:20' }
			},
			sus: [4, 2, 4, 2, 4, 2, 4, 2, 4, 2],
			kano: { K1: { funktional: 1, dysfunktional: 3 }, K6: { funktional: 1, dysfunktional: 5 } }
		},
		{
			id: 'T2',
			rolle: 'Spieler',
			szenarien: {
				S1: { erfolg: 'teilweise', hilfe: true, zeit: '1:20' },
				S2: { erfolg: 'ja', hilfe: false, zeit: '0:30' }
			},
			sus: [5, 1, 5, 1, 5, 1, 5, 1, 5, 1],
			kano: { K1: { funktional: 3, dysfunktional: 3 }, K6: { funktional: 1, dysfunktional: 5 } }
		},
		{
			id: 'T3',
			rolle: 'Trainer',
			szenarien: {
				S1: { erfolg: 'nein', hilfe: true, zeit: '2:00' },
				S7: { erfolg: 'ja', hilfe: false, zeit: '3:10' }
			},
			sus: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3]
		},
		{ id: 'T4', rolle: 'Spieler', szenarien: { S1: { erfolg: '-' } }, sus: Array(10).fill(null) },
		{ id: 'T5', rolle: '', szenarien: { S1: { erfolg: '', hilfe: null, zeit: '' } } }
	]
};
const P = BEISPIEL.testpersonen;

describe('zeit', () => {
	it('reads mm:ss and seconds', () => {
		expect(zeitInSekunden('1:30')).toBe(90);
		expect(zeitInSekunden('12:05')).toBe(725);
		expect(zeitInSekunden(45)).toBe(45);
	});
	it('rejects empty and invalid values', () => {
		expect(zeitInSekunden('')).toBeNull();
		expect(zeitInSekunden('1:75')).toBeNull();
		expect(zeitInSekunden('90')).toBeNull();
		expect(zeitInSekunden(null)).toBeNull();
	});
	it('formats seconds as m:ss', () => {
		expect(zeitFormat(90.4)).toBe('1:30');
		expect(zeitFormat(5)).toBe('0:05');
		expect(zeitFormat(null)).toBe('–');
	});
});

describe('SUS (Brooke 1996)', () => {
	it('computes the standard examples', () => {
		expect(susWert(Array(10).fill(3))).toBe(50);
		expect(susWert([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toBe(100);
		expect(susWert([1, 5, 1, 5, 1, 5, 1, 5, 1, 5])).toBe(0);
		expect(susRohsumme([4, 2, 4, 2, 4, 2, 4, 2, 4, 2])).toBe(30);
		expect(susWert([4, 2, 4, 2, 4, 2, 4, 2, 4, 2])).toBe(75);
	});
	it('returns null for incomplete or invalid answers', () => {
		expect(susWert([3, 3, 3])).toBeNull();
		expect(susWert([...Array(9).fill(3), 6])).toBeNull();
		expect(susWert(Array(10).fill(null))).toBeNull();
		expect(susWert(undefined)).toBeNull();
	});
});

describe('Bangor et al. (2009): nearest adjective', () => {
	it('picks the adjective with the closest mean', () => {
		expect(bangorAdjektiv(74)).toBe('Good');
		expect(bangorAdjektiv(50.9)).toBe('OK');
		expect(bangorAdjektiv(80)).toBe('Excellent');
		expect(bangorAdjektiv(61)).toBe('OK');
		expect(bangorAdjektiv(0)).toBe('Worst Imaginable');
		expect(bangorAdjektiv(100)).toBe('Best Imaginable');
		expect(bangorAdjektiv(null)).toBeNull();
	});
});

describe('Kano (Berger et al. 1993)', () => {
	it('maps answer pairs to categories', () => {
		expect(kanoKategorie(1, 5)).toBe('O');
		expect(kanoKategorie(1, 3)).toBe('A');
		expect(kanoKategorie(2, 5)).toBe('M');
		expect(kanoKategorie(3, 3)).toBe('I');
		expect(kanoKategorie(5, 1)).toBe('R');
		expect(kanoKategorie(1, 1)).toBe('Q');
		expect(kanoKategorie(0, 3)).toBeNull();
		expect(kanoKategorie(null, 3)).toBeNull();
	});
	it('counts per function and joins ties', () => {
		const k1 = kanoAuswertung(P, 'K1');
		expect(k1.antworten).toBe(2);
		expect(k1.zaehler.A).toBe(1);
		expect(k1.zaehler.I).toBe(1);
		expect(k1.kategorie).toBe('A/I');
		expect(kanoAuswertung(P, 'K6').kategorie).toBe('O');
		expect(kanoAuswertung(P, 'K3').kategorie).toBeNull();
		// K7 to K9 were added for round 2
		const neu = [{ id: 'X', kano: { K9: { funktional: 1, dysfunktional: 4 } } }];
		expect(kanoAuswertung(neu, 'K9').kategorie).toBe('A');
		expect(tabelleKano(neu)).toContain('| K9 Reiter unten | 1 | 0 |');
	});
});

describe('scenarios', () => {
	it('ignores runs that were not played', () => {
		expect(durchgang(P[3], 'S1')).toBeNull();
		expect(durchgang(P[4], 'S1')).toBeNull();
		expect(durchgang(P[0], 'S12')).toBeNull();
	});
	it('computes success, help and average time over solved runs', () => {
		const s1 = szenarioAuswertung(P, 'S1');
		expect(s1).toEqual({ szenario: 'S1', gespielt: 3, ja: 1, hilfe: 2, zeit: 60 });
		expect(szenarioAuswertung(P, 'S12').gespielt).toBe(0);
	});
	it('computes the overall rates', () => {
		// S1: 3 played, 1 ja, 2 help · S2: 2 played, 2 ja · S7: 1 played, 1 ja → 4 of 6, help 2 of 6
		expect(gesamtQuoten(P)).toEqual({ gespielt: 6, erfolg: 67, hilfe: 33 });
	});
});

describe('Markdown tables', () => {
	it('shows symbols, rates and times per scenario', () => {
		const t = tabelleErfolg(P);
		expect(t).toContain('| S1 | ✓ | (✓) | ✗ | – | – | 1 / 3 (33 %) | 2 / 3 (67 %) | 1:00 |');
		expect(t).toContain('| S12 | – | – | – | – | – | – | – | – |');
		expect(t).toContain('| **Total** |  |  |  |  |  | 67 % | 33 % | |');
	});
	it('shows SUS per person with mean, range and classification', () => {
		const s = tabelleSus(P);
		expect(s.tabelle).toContain('| T1 | Spieler | 30 | 75 |');
		expect(s.tabelle).toContain('| T4 | Spieler | – | – |');
		expect(s.mittel).toBe(75);
		expect(s.tabelle).toContain('| **Ø** | | | 75 (Spannweite 50–100) |');
		expect(s.einordnung).toContain('über dem Durchschnitt von 68');
		expect(s.einordnung).toContain('«Good»');
	});
	it('shows the Kano counts per function', () => {
		expect(tabelleKano(P)).toContain('| K1 Level-System | 1 | 0 | 0 | 1 | 0 | 0 | A/I | |');
	});
	it('summarises the key figures for README 3.5', () => {
		expect(kennzahlen(P)).toBe(
			'Erfolgsquote gesamt 67 %, Hilfe-Quote 33 % (6 Durchgänge); SUS Ø 75 (n = 3, nächstliegend «Good» nach Bangor et al. 2009); Kano: Level-System A/I, Wochenrückblick O.'
		);
	});
});

describe('input', () => {
	it('warns about invalid values', () => {
		const w = pruefeDaten({
			testpersonen: [
				{
					id: 'T9',
					szenarien: { S1: { erfolg: 'vielleicht', zeit: '90' } },
					sus: [3, 3],
					kano: { K2: { funktional: 7, dysfunktional: 1 } }
				}
			]
		});
		expect(w).toHaveLength(4);
		expect(pruefeDaten({})).toEqual(['"testpersonen" fehlt oder ist keine Liste.']);
		expect(pruefeDaten(BEISPIEL)).toEqual([]);
	});
	it('accepts the data in docs/usability/resultate.json and handles an empty template', () => {
		const daten = JSON.parse(readFileSync('docs/usability/resultate.json', 'utf8'));
		expect(daten.testpersonen.map((p) => p.id)).toEqual(['T1', 'T2', 'T3', 'T4', 'T5']);
		expect(pruefeDaten(daten)).toEqual([]);
		// Empty template: the persons not yet entered (no scenario result and no SUS answer)
		const leer = (p) =>
			Object.values(p.szenarien).every((s) => !s.erfolg) && p.sus.every((a) => a === null);
		const vorlage = { testpersonen: daten.testpersonen.filter(leer) };
		expect(vorlage.testpersonen.length).toBeGreaterThan(0);
		const b = bericht(vorlage);
		expect(b).toContain('### 7.1 Übersicht Erfolg');
		expect(b).toContain('Erfolgsquote: noch keine Daten.');
		expect(b).toContain('noch keine vollständigen SUS-Fragebogen');
	});
});
