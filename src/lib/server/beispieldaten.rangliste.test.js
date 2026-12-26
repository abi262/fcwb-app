// Paket 25: nobody takes part by default, and only the invented squad shows a filled ranking
import { describe, expect, it } from 'vitest';
import { beispielSammlungen } from './beispieldaten.js';
import { demoDokumente } from './demo.js';
import { nimmtTeil } from '../rangliste.js';

describe('Beispieldaten der Rangliste', () => {
	it('die vier Beispielprofile und jede eigene Demo starten ohne Teilnahme', () => {
		expect(beispielSammlungen().dokumente.spieler.some(nimmtTeil)).toBe(false);
		for (const vorlage of ['neu', 'fluegel', 'torwart', 'verteidiger']) {
			const { spieler } = demoDokumente(vorlage, {
				id: '64c000000000000000000001',
				schluesselHash: 'x',
				tag: 'Mi',
				heuteIso: '2027-02-17'
			});
			expect(nimmtTeil(spieler), vorlage).toBe(false);
		}
	});

	it('nur im erfundenen Kader machen einige mit, mit eigenen Einheiten', () => {
		const { dokumente, anzahlEinheiten } = beispielSammlungen({ kader: true });
		const dabei = dokumente.spieler.filter(nimmtTeil);
		expect(dabei).toHaveLength(4);
		expect(dabei.every((s) => s.nurKader && s.name.endsWith('(Beispiel)'))).toBe(true);
		expect(dokumente.einheiten).toHaveLength(anzahlEinheiten);
		const zahl = (id) => dokumente.einheiten.filter((e) => e.spielerId === String(id)).length;
		expect(dabei.map((s) => zahl(s._id)).toSorted()).toEqual([1, 2, 3, 3]);
	});
});
