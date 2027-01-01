import { describe, expect, it } from 'vitest';
import { spieleDurch } from './spielminuten.js';
import { berichtAusLive, pruefeAblauf } from './live.js';

const ELF = ['A', ...Array.from({ length: 10 }, (_, i) => `s${i + 2}`)];
const wechsel = (minute, raus, rein) => ({ art: 'wechsel', minute, raus, rein });
const karte = (minute, spielerId, farbe) => ({ art: 'karte', minute, spielerId, farbe });
const lauf = (ereignisse, mehr = {}) => spieleDurch({ startelf: ELF, ereignisse, ...mehr });
const summe = (m) => Object.values(m).reduce((a, b) => a + b, 0);

describe('Einsatzminuten (Paket 23)', () => {
	it('Rückwechsel: A 60 raus, 75 wieder rein → A 75, B 15, Summe 990', () => {
		// entered in the wrong order on purpose
		const r = lauf([wechsel(75, 'B', 'A'), wechsel(60, 'A', 'B')]);
		expect(r.minuten).toMatchObject({ A: 75, B: 15 });
		expect(summe(r.minuten)).toBe(990);
	});
	it('ohne Wechsel spielen elf Spieler durch, abweichendes Spielende zählt', () => {
		expect(summe(lauf([]).minuten)).toBe(990);
		expect(lauf([], { ende: 80 }).minuten.A).toBe(80);
		expect(lauf([], { ende: 94 }).minuten.A).toBe(94);
	});
	it('Doppelwechsel und Kette in derselben Minute', () => {
		const r = lauf([wechsel(70, 'A', 'B'), wechsel(70, 's2', 'C'), wechsel(70, 'B', 'D')]);
		expect(r.minuten).toMatchObject({ A: 70, s2: 70, B: 0, C: 20, D: 20 });
		expect(summe(r.minuten)).toBe(990);
	});
	it('Platzverweis beendet den Einsatz, Gelb nicht', () => {
		expect(lauf([karte(30, 'A', 'rot')]).minuten.A).toBe(30);
		expect(lauf([karte(30, 'A', 'gelbrot')]).minuten.A).toBe(30);
		expect(lauf([karte(30, 'A', 'gelb')]).minuten.A).toBe(90);
		expect(lauf([karte(30, 'A', 'rot'), wechsel(40, 'A', 'B')]).fehler).toContain('Platzverweis');
		expect(lauf([karte(30, 'B', 'rot'), wechsel(40, 'A', 'B')]).fehler).toContain('Platzverweis');
	});
	it('ungültige Wechsel ergeben nie geratene Minuten', () => {
		for (const e of [
			[wechsel(20, 'X', 'B')],
			[wechsel(20, 'A', 's2')],
			[wechsel(20, 'A', 'A')],
			[wechsel(20, 'A', null)],
			[wechsel(null, 'A', 'B')],
			[wechsel(95, 'A', 'B')],
			[wechsel(20, 'A', 'B'), wechsel(30, 's2', 'B')]
		]) {
			const r = lauf(e);
			expect(r.fehler).toBeTruthy();
			expect(r.zuverlaessig).toBe(false);
			expect(r.minuten).toEqual({});
		}
	});
	// Paket 29: special cases that really happen in the 4. Liga
	it('Wechsel und Platzverweis in derselben Minute zählen in der eingegebenen Reihenfolge', () => {
		const r = spieleDurch({
			startelf: ELF,
			ereignisse: [
				{ art: 'wechsel', minute: 70, raus: ELF[0], rein: 'x' },
				{ art: 'karte', minute: 70, spielerId: 'x', farbe: 'rot' }
			]
		});
		expect(r).toMatchObject({ fehler: null, zuverlaessig: true });
		expect(r.minuten[ELF[0]]).toBe(70);
		expect(r.minuten.x).toBe(0);
	});

	it('Nachspielzeit, Wechsel mit dem Schlusspfiff und Rot auf der Bank', () => {
		const r = spieleDurch({
			startelf: ELF,
			ereignisse: [
				{ art: 'karte', minute: 30, spielerId: 'bank', farbe: 'rot' },
				{ art: 'wechsel', minute: 95, raus: ELF[1], rein: 'y' }
			],
			ende: 95
		});
		expect(r.fehler).toBeNull();
		expect(r.minuten[ELF[1]]).toBe(95);
		expect(r.minuten.y).toBe(0);
		expect(r.minuten.bank ?? 0).toBe(0);
		// eleven players for 95 minutes, a card on the bench takes nobody off the pitch
		expect(Object.values(r.minuten).reduce((a, m) => a + m, 0)).toBe(11 * 95);
	});

	it('ohne vollständige Startelf sind die Minuten unbekannt', () => {
		expect(spieleDurch({ startelf: null, ereignisse: [wechsel(20, 'A', 'B')] })).toEqual({
			fehler: null,
			minuten: {},
			zuverlaessig: false
		});
		expect(spieleDurch({ startelf: ['A', 'C'] }).zuverlaessig).toBe(false);
		// even without a line-up a player cannot come on twice
		expect(
			spieleDurch({ ereignisse: [wechsel(20, 'A', 'B'), wechsel(30, 'C', 'B')] }).fehler
		).toContain('schon auf dem Feld');
	});
});

describe('Live-Modus nutzt dieselbe Rechnung', () => {
	const live = {
		status: 'beendet',
		spielende: 80,
		ereignisse: [
			{ id: '2', ...wechsel(60, 'A', 'B') },
			{ id: '1', ...wechsel(75, 'B', 'A') }
		]
	};
	it('Rückwechsel und tatsächliches Spielende', () => {
		const b = berichtAusLive(live, ELF);
		expect(b.minuten).toMatchObject({ A: 65, B: 15, s2: 80 });
		expect(b.spielende).toBe(80);
	});
	it('die bestätigte Startelf geht der veröffentlichten Aufstellung vor', () => {
		const elf = ['Z', ...ELF.slice(0, 10)];
		const b = berichtAusLive({ ...live, startelf: elf }, ELF);
		expect(b.minuten.Z).toBe(80);
		expect(b.minuten[ELF[10]]).toBeUndefined();
	});
	it('meldet einen unmöglichen Ablauf', () => {
		expect(pruefeAblauf(live, live.ereignisse, ELF)).toBeNull();
		expect(pruefeAblauf(live, [wechsel(10, 'B', 'A')], ELF)).toBeTruthy();
	});
});
