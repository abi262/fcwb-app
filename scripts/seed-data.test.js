import { describe, expect, it } from 'vitest';
import { beispielSammlungen } from '../src/lib/server/beispieldaten.js';
import { sindBeispieldatenVollstaendig } from './seed-data.js';

const dbMit = (anzahl) => ({
	collection: (name) => ({ countDocuments: async () => anzahl[name] ?? 0 })
});

describe('first fill of the example database (Paket 30)', () => {
	it('fills an empty or half filled database and keeps a complete one', async () => {
		expect(await sindBeispieldatenVollstaendig(dbMit({}))).toBe(false);
		expect(await sindBeispieldatenVollstaendig(dbMit({ spieler: 16, einheiten: 3 }))).toBe(false);
		expect(await sindBeispieldatenVollstaendig(dbMit({ spieler: 16, planvorlagen: 7 }))).toBe(true);
	});

	it('writes the plan templates last, so they mark a complete fill', () => {
		expect(Object.keys(beispielSammlungen({ kader: true }).dokumente).at(-1)).toBe('planvorlagen');
	});
});
