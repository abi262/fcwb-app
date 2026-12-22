import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RAENGE, figurKit, kabine, rangVon } from './kabine.js';
import { EMBLEM, KIT_BILDER, KOEPFE, kitBildVon, kragenOffen, nacken } from './kitBild.js';

describe('kit pictures', () => {
	it('has an existing public picture for every rank and both goalkeeper kits', () => {
		for (const id of [...RAENGE.map((r) => r.id), 'TW-E', 'TW-D']) {
			expect(KIT_BILDER[id].src).toMatch(/^\/ardor23\/kits\//);
			expect(existsSync(`static${KIT_BILDER[id].src}`)).toBe(true);
		}
		for (const src of [EMBLEM, KOEPFE]) expect(existsSync(`static${src}`)).toBe(true);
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

	it('opens the collar and falls back to E for unknown ids', () => {
		expect(kitBildVon('X')).toBe(KIT_BILDER.E);
		expect(kragenOffen('SSS')).toMatch(/^polygon\(evenodd, .*50% 17\.8%/);
		// the inside starts and ends exactly at the collar and never rises above it
		expect(nacken('E')).toMatch(/^polygon\(40\.8% 7%, .*59\.2% 7%, 50% 16\.6%\)$/);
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
