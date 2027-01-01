import { describe, expect, it } from 'vitest';
import {
	FORMATIONEN,
	ersatzVorschlaege,
	positionsfremd,
	setzeSpieler,
	spotsVon,
	tauscheSpots,
	wechsleFormation
} from './aufstellung.js';

describe('Formationen (Paket 16, B5)', () => {
	it('jede Formation hat 11 Positionen mit eindeutigen Ids und genau einen Torwart', () => {
		for (const [name, spots] of Object.entries(FORMATIONEN)) {
			expect(spots, name).toHaveLength(11);
			expect(new Set(spots.map((s) => s.id)).size, name).toBe(11);
			expect(
				spots.filter((s) => s.gruppe === 'torwart'),
				name
			).toHaveLength(1);
		}
		expect(Object.keys(FORMATIONEN)).toEqual(['4-3-3', '4-4-2', '4-2-3-1', '3-5-2']);
		expect(spotsVon('5-5-0')).toBe(FORMATIONEN['4-3-3']);
	});

	it('behält beim Formationswechsel die passenden Positionen', () => {
		const spots = { tw: 'a', lf: 'b', st: 'c', zm3: 'd' };
		expect(wechsleFormation(spots, '4-4-2')).toEqual({ tw: 'a', st: 'c' });
		expect(wechsleFormation(spots, '4-2-3-1')).toEqual(spots);
	});

	it('tauscht zwei Positionen und setzt Spieler ohne Doppelbelegung', () => {
		expect(tauscheSpots({ tw: 'a', st: 'b' }, 'tw', 'st')).toEqual({ tw: 'b', st: 'a' });
		expect(tauscheSpots({ tw: 'a' }, 'tw', 'st')).toEqual({ st: 'a' });
		expect(setzeSpieler({ tw: 'a', st: 'b' }, 'tw', 'b')).toEqual({ tw: 'b', st: 'a' });
		expect(setzeSpieler({ st: 'b' }, 'tw', 'b')).toEqual({ tw: 'b' });
		expect(setzeSpieler({ tw: 'a' }, 'tw', '')).toEqual({});
		expect(setzeSpieler({}, 'lv', 'x')).toEqual({ lv: 'x' });
	});
});

describe('Ersatzvorschläge', () => {
	const spieler = [
		{ id: 'v1', name: 'Vera', position: 'verteidigung' },
		{ id: 'v2', name: 'Ben', position: 'verteidigung' },
		{ id: 'v3', name: 'Aldo', position: 'verteidigung' },
		{ id: 'm1', name: 'Mia', position: 'mittelfeld' },
		{ id: 'v4', name: 'Noah', position: 'verteidigung' },
		{ id: 'f1', name: 'Fritz', position: 'fluegel' },
		{ id: 'x1', name: 'Xaver', position: 'verteidigung' }
	];
	const aufgebot = ['v1', 'v2', 'v3', 'm1', 'v4', 'f1'];

	it('schlägt zuerst Bankspieler mit passender Stammposition vor, Abwesende nie', () => {
		const v = ersatzVorschlaege({
			spotId: 'lv',
			formation: '4-3-3',
			spots: { lv: 'v1', iv1: 'v4', zm1: 'm1' },
			spieler,
			aufgebot,
			antworten: { v1: 'abwesend', v2: 'dabei', v3: 'unsicher', v4: 'dabei', f1: 'dabei' }
		});
		expect(v.map((x) => `${x.name}:${x.stufe}:${x.hinweis ?? ''}`)).toEqual([
			'Ben:passt:',
			'Aldo:passt:unsicher',
			'Fritz:positionsfremd:',
			'Noah:eingesetzt:'
		]);
		// not called up: never suggested
		expect(v.some((x) => x.id === 'x1')).toBe(false);
		// a midfielder already on the pitch is not suggested for a defender spot
		expect(v.some((x) => x.id === 'm1')).toBe(false);
	});

	it('kennt unbekannte Positionen nicht', () => {
		expect(ersatzVorschlaege({ spotId: 'xx', formation: '4-3-3', spieler, aufgebot })).toEqual([]);
	});

	it('markiert positionsfremde Spieler auf dem Feld', () => {
		expect(
			positionsfremd({ lv: 'f1', tw: 'v1', st: 'zz' }, '4-3-3', {
				f1: 'fluegel',
				v1: 'verteidigung'
			})
		).toEqual(['tw', 'lv']);
	});
});
