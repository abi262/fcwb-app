import { describe, expect, it } from 'vitest';
import { eigenerStand, freiePlaetze, konflikteFuer, offeneAnfragen } from './trainerbereich.js';

const einsatz = {
	_id: '1',
	titel: 'Bälle vorbereiten',
	datum: '2027-01-19',
	von: '19:00',
	bis: '19:30',
	plaetze: 3,
	zusagen: [{ spielerId: 'a' }],
	anfragen: [
		{ spielerId: 'b', status: 'offen' },
		{ spielerId: 'c', status: 'abgelehnt' }
	]
};

describe('Ämtliplan: Anfragen (Paket 23)', () => {
	it('eine offene Anfrage reserviert den Platz, eine Absage gibt ihn frei', () => {
		expect(offeneAnfragen(einsatz)).toHaveLength(1);
		expect(freiePlaetze(einsatz)).toBe(1);
	});
	it('eine Anfrage ist keine Zusage', () => {
		expect(['a', 'b', 'c', 'd'].map((id) => eigenerStand(einsatz, id))).toEqual([
			'zugesagt',
			'angefragt',
			'abgelehnt',
			null
		]);
	});
	it('ältere Einsätze ohne Anfragen bleiben gültig', () => {
		expect(freiePlaetze({ plaetze: 2, zusagen: [] })).toBe(2);
	});
	it('eine offene Anfrage zählt nur beim Anfragen als Terminkonflikt', () => {
		const neu = { ...einsatz, _id: '2', von: '19:15', bis: '20:00' };
		expect(konflikteFuer('b', neu, [einsatz])).toHaveLength(0);
		expect(konflikteFuer('b', neu, [einsatz], [], { mitAnfragen: true })).toHaveLength(1);
		expect(konflikteFuer('c', neu, [einsatz], [], { mitAnfragen: true })).toHaveLength(0);
	});
});
