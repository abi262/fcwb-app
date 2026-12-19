import { describe, expect, it } from 'vitest';
import {
	RAENGE,
	RANG_IDS,
	PUNKTE_MAX,
	ausgeruestet,
	kabine,
	kitFuer,
	naechsterRang,
	rangAus,
	saisonPunkte,
	trikotZulaessig,
	vorigerRang,
	wochenPunkte
} from './kabine.js';

const GRENZEN = { E: 0, D: 40, C: 80, B: 140, A: 200, S: 260, SS: 320, SSS: 380 };

describe('ranks from the manifest', () => {
	it('has the eight stable ids in order with the draft thresholds', () => {
		expect(RANG_IDS).toEqual(['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS']);
		for (const r of RAENGE) expect(r.ab).toBe(GRENZEN[r.id]);
	});
	it('uses sponsor-free kit files below /fcwb/ and black goalkeeper kits only for E and D', () => {
		for (const r of RAENGE) expect(r.kit).toMatch(/^\/fcwb\/kits\/[a-z]+\.webp$/);
		expect(RAENGE.filter((r) => r.torwartKit).map((r) => r.id)).toEqual(['E', 'D']);
		expect(RAENGE[0].torwartKit).toBe('/fcwb/kits/tw-e.webp');
	});
	it('unlocks each rank exactly at its threshold, not 10 points below', () => {
		for (const r of RAENGE) {
			expect(rangAus(r.ab).id).toBe(r.id);
			expect(trikotZulaessig(r.id, r.ab)).toBe(true);
			if (r.ab > 0) expect(trikotZulaessig(r.id, r.ab - 10)).toBe(false);
		}
	});
	it('knows the previous rank for the comparison', () => {
		expect(vorigerRang('E')).toBeNull();
		expect(vorigerRang('SSS').id).toBe('SS');
		expect(vorigerRang('X')).toBeNull();
	});
});

describe('season points', () => {
	it('gives 20 points for a week with minutes or a rest week, none otherwise', () => {
		expect(wochenPunkte({ erledigt: 1, xp: 25 })).toBe(20);
		expect(wochenPunkte({ erledigt: 0, xp: 0, pause: true })).toBe(20);
		expect(wochenPunkte({ erledigt: 0, xp: 0 })).toBe(0);
		expect(wochenPunkte(undefined)).toBe(0);
	});
	it('counts a week only once however many units were done (no extra points for more clicks)', () => {
		expect(wochenPunkte({ erledigt: 3, xp: 90 })).toBe(20);
	});
	it('sums earlier weeks and the current week and caps at the maximum', () => {
		const woche = { erledigt: 2, xp: 40 };
		expect(saisonPunkte([woche, woche], { erledigt: 0, xp: 0 })).toBe(40);
		expect(saisonPunkte(Array(30).fill(woche), woche)).toBe(PUNKTE_MAX);
	});
	it('names the next rank and the missing points', () => {
		expect(naechsterRang(0)).toEqual({ rang: RAENGE[1], fehlen: 40 });
		expect(naechsterRang(379).fehlen).toBe(1);
		expect(naechsterRang(380)).toBeNull();
	});
});

describe('equipped jersey', () => {
	it('keeps an allowed choice and falls back to the highest rank otherwise', () => {
		expect(ausgeruestet('E', 100).id).toBe('E');
		expect(ausgeruestet('B', 100).id).toBe('C'); // B needs 140
		expect(ausgeruestet(null, 45).id).toBe('D');
		expect(ausgeruestet('unbekannt', 0).id).toBe('E');
	});
	it('shows goalkeepers the black kit for E and D, the shared motif above', () => {
		expect(kitFuer(RAENGE[0], 'torwart')).toBe('/fcwb/kits/tw-e.webp');
		expect(kitFuer(RAENGE[1], 'torwart')).toBe('/fcwb/kits/tw-d.webp');
		expect(kitFuer(RAENGE[2], 'torwart')).toBe(RAENGE[2].kit);
		expect(kitFuer(RAENGE[0], 'verteidigung')).toBe(RAENGE[0].kit);
	});
});

describe('kabine()', () => {
	const verlauf = [
		{ erledigt: 2, geplant: 3, xp: 50 },
		{ erledigt: 0, geplant: 3, xp: 0, pause: true },
		{ erledigt: 0, geplant: 3, xp: 0 }
	];
	const einheiten = [{ _id: '1', status: 'erledigt', dauer: 25 }];

	it('computes points from history and the current week; viewing changes nothing', () => {
		const k = kabine({ verlauf, profil: { position: 'fluegel' } }, einheiten);
		expect(k.punkte).toBe(60);
		expect(k.rang.id).toBe('D');
		expect(k.ausgeruestet.id).toBe('D');
		expect(k.naechster.rang.id).toBe('C');
		expect(k.raenge.filter((r) => r.frei).map((r) => r.id)).toEqual(['E', 'D']);
		expect(k.neuFrei).toBeNull();
	});
	it('replaces a jersey that is no longer allowed after a correction', () => {
		const k = kabine({ verlauf: [], kabine: { trikot: 'D' } }, []);
		expect(k.punkte).toBe(0);
		expect(k.ausgeruestet.id).toBe('E');
	});
	it('offers a rank only if it was unlocked after the jersey was chosen', () => {
		const vorher = kabine({ verlauf, kabine: { trikot: 'E', stand: 'E' } }, einheiten);
		expect(vorher.ausgeruestet.id).toBe('E');
		expect(vorher.neuFrei.id).toBe('D');
		// E chosen on purpose while D was already unlocked: nothing "new"
		const bewusst = kabine({ verlauf, kabine: { trikot: 'E', stand: 'D' } }, einheiten);
		expect(bewusst.neuFrei).toBeNull();
	});
	it('uses the goalkeeper kit for the equipped jersey', () => {
		const k = kabine({ verlauf: [], profil: { position: 'torwart' } }, []);
		expect(k.ausgeruestet.bild).toBe('/fcwb/kits/tw-e.webp');
	});
});
