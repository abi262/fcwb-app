import { describe, expect, it } from 'vitest';
import { datumInZuerich, montagVon } from './planung.js';
import {
	SAISONSTART,
	SPIELE,
	TABELLE,
	TRAININGSSTART,
	datumKurz,
	naechstesSpiel,
	spieleInWoche,
	spielWoche,
	spielplan,
	wochentagVon
} from './spielplan.js';

describe('OFV schedule data', () => {
	it('has the ten listed games with unique OFV numbers in date order', () => {
		expect(SPIELE).toHaveLength(10);
		expect(new Set(SPIELE.map((s) => s.id)).size).toBe(10);
		const daten = SPIELE.map((s) => s.datum);
		expect([...daten].sort()).toEqual(daten);
	});
	it('keeps the ranking after nine games consistent', () => {
		expect(TABELLE.siege + TABELLE.unentschieden + TABELLE.niederlagen).toBe(TABELLE.nachSpielen);
		expect(TABELLE.siege * 3 + TABELLE.unentschieden).toBe(TABELLE.punkte);
	});
});

describe('dates', () => {
	it('names the weekday independent of the time zone', () => {
		expect(wochentagVon('2027-01-18')).toBe('Montag');
		expect(wochentagVon('2027-01-19')).toBe('Dienstag');
		expect(wochentagVon('2027-01-21')).toBe('Donnerstag');
		expect(wochentagVon('2027-02-21')).toBe('Sonntag');
		expect(wochentagVon('2027-04-03')).toBe('Samstag');
		expect(datumKurz('2027-05-02')).toBe('02.05.2027');
	});
	it('counts the training week from the season start on Monday 18 January 2027', () => {
		expect(montagVon(TRAININGSSTART)).toBe(SAISONSTART);
		expect(spielWoche('2027-01-18')).toBe(1); // Monday of the start week
		expect(spielWoche('2027-01-19')).toBe(1); // first training
		expect(spielWoche('2027-01-21')).toBe(1);
		expect(spielWoche('2027-01-17')).toBe(0); // before the start
		expect(spielWoche('2027-02-21')).toBe(5); // training game
		expect(spielWoche('2027-04-03')).toBe(11); // first league game
		expect(spielWoche('2027-04-10')).toBe(12);
		expect(spielWoche('2027-05-02')).toBe(15); // Sunday game
	});
	it('keeps the weeks across the change to summer time (Sunday 28.03.2027, Europe/Zurich)', () => {
		expect(spielWoche('2027-03-28')).toBe(10);
		expect(spielWoche('2027-03-29')).toBe(11);
		// 21:30 UTC on Sunday is 23:30 in Zurich (summer time), still Sunday of week 10
		expect(spielWoche(datumInZuerich(new Date('2027-03-28T21:30:00Z')))).toBe(10);
		expect(spielWoche(datumInZuerich(new Date('2027-03-28T22:30:00Z')))).toBe(11);
	});
	it('uses the real date, so another start moves the weeks', () => {
		expect(spielWoche('2027-02-21', '2027-01-12')).toBe(6);
	});
	it('lists the games of a training week', () => {
		expect(spieleInWoche(5).map((s) => s.id)).toEqual(['711975']);
		expect(spieleInWoche(11).map((s) => s.gegner)).toEqual(['FC Eschlikon 1']);
		expect(spieleInWoche(12).map((s) => s.wochentag)).toEqual(['Samstag']);
		expect(spieleInWoche(1)).toEqual([]);
	});
});

describe('next game and page data', () => {
	it('finds the next game, including a game today, and none after the season', () => {
		expect(naechstesSpiel('2026-12-19').id).toBe('711975');
		expect(naechstesSpiel('2027-04-03').id).toBe('120126');
		expect(naechstesSpiel('2027-04-04').id).toBe('120128');
		expect(naechstesSpiel('2027-06-13')).toBeNull();
	});
	it('marks past games, the Sunday games and no current week before the start', () => {
		const vorher = spielplan('2026-12-19');
		expect(vorher.aktuelleWoche).toBeNull();
		expect(vorher.spiele.filter((s) => s.sonntag).map((s) => s.datum)).toEqual([
			'2027-02-21',
			'2027-05-02'
		]);
		const mai = spielplan('2027-05-02');
		expect(mai.aktuelleWoche).toBe(15);
		expect(mai.naechstesId).toBe('120144');
		expect(mai.spiele.find((s) => s.id === '120144').heute).toBe(true);
		expect(mai.spiele.filter((s) => s.vorbei)).toHaveLength(5);
	});
});
