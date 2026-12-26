import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RAENGE, figurKit, kabine, rangVon } from './kabine.js';
import {
	AUSSCHNITT,
	EMBLEM,
	FIGUR_BREITE,
	FIGUR_HOEHE,
	FLUEGEL,
	KIT_BILDER,
	KOEPFE,
	figurBild,
	figurKitBild,
	figurWappen,
	kitBildVon
} from './kitBild.js';

describe('kit pictures', () => {
	it('has an existing public picture for every rank and both goalkeeper kits', () => {
		for (const id of [...RAENGE.map((r) => r.id), 'TW-E', 'TW-D']) {
			expect(KIT_BILDER[id].src).toMatch(/^\/ardor23\/kits\//);
			expect(existsSync(`static${KIT_BILDER[id].src}`)).toBe(true);
		}
		for (const src of [EMBLEM, KOEPFE, FLUEGEL]) expect(existsSync(`static${src}`)).toBe(true);
	});

	it('uses the same picture as the rank list', () => {
		for (const r of RAENGE) expect(KIT_BILDER[r.id].src).toBe(r.kit);
	});

	it('places exactly one crest on the left chest (right side of the picture)', () => {
		for (const k of Object.values(KIT_BILDER)) {
			expect(k.wappen.x).toBeGreaterThan(55);
			expect(k.wappen.x).toBeLessThan(70);
			expect(k.wappen.w).toBeLessThanOrEqual(11);
		}
	});

	it('falls back to E for unknown ids', () => {
		expect(kitBildVon('X')).toBe(KIT_BILDER.E);
		expect(figurKitBild(2, 'X')).toBe(figurKitBild(2, 'E'));
	});
});

describe('figure in the kit', () => {
	it('has a picture for all eight figures in all ten kits, no kit replaced by another one', () => {
		const alle = new Set();
		for (let nr = 1; nr <= 8; nr++) {
			expect(existsSync(`static${figurBild(nr)}`)).toBe(true);
			for (const id of Object.keys(KIT_BILDER)) {
				const src = figurKitBild(nr, id);
				expect(src).toBe(`/ardor24/f${nr}-${id.toLowerCase()}.webp`);
				expect(existsSync(`static${src}`), src).toBe(true);
				alle.add(src);
			}
		}
		expect(alle.size).toBe(80);
	});

	it('shows the complete hair in every part and the whole figure in the full view', () => {
		for (const a of Object.values(AUSSCHNITT)) {
			expect(a.y).toBe(0);
			expect(a.x + a.b).toBeLessThanOrEqual(FIGUR_BREITE);
		}
		expect(AUSSCHNITT.koerper).toEqual({ x: 0, y: 0, b: FIGUR_BREITE, h: FIGUR_HOEHE });
	});

	it('keeps the crest on the left chest of every figure', () => {
		for (let nr = 1; nr <= 8; nr++)
			for (const id of Object.keys(KIT_BILDER)) {
				const w = figurWappen(nr, id);
				expect(w.x).toBeGreaterThan(55);
				expect(w.x).toBeLessThan(64);
				expect(w.y).toBeGreaterThan(19);
				expect(w.y).toBeLessThan(25);
			}
	});
});

describe('kit of the figure', () => {
	it('goalkeepers wear their own colours for E and D only', () => {
		expect(figurKit(rangVon('E'), 'torwart')).toBe('TW-E');
		expect(figurKit(rangVon('D'), 'torwart')).toBe('TW-D');
		expect(figurKit(rangVon('C'), 'torwart')).toBe('C');
		expect(figurKit(rangVon('E'), 'fluegel')).toBe('E');
		expect(kabine({ profil: { position: 'torwart' } }, []).ausgeruestet.figurKit).toBe('TW-E');
	});
});
