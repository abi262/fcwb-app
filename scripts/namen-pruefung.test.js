import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { zaehleNamen, zaehleTreffer } from './namen-pruefung-logik.js';

describe('check for real names (Paket 30, made-up names)', () => {
	it('counts known example names and others, without returning a name', () => {
		expect(zaehleNamen(['Timo', ' timo ', 'Xaver', undefined], ['Timo', 'Reto'])).toEqual({
			total: 4,
			beispiel: 2,
			unbekannt: 2
		});
	});

	it('finds whole words in nested texts only', () => {
		const dokumente = [
			{ tipp: 'Gut gemacht, Xaver!' },
			{ liste: [{ text: 'xaver' }] },
			{ text: 'Xaverstrasse' },
			{ datum: new Date(), zahl: 3, leer: null }
		];
		expect(zaehleTreffer(dokumente, ['Xaver'])).toBe(2);
		expect(zaehleTreffer(dokumente, ['', ' '])).toBe(0);
	});

	it('the script never writes', () => {
		const quelle = readFileSync(new URL('./namen-pruefung.js', import.meta.url), 'utf8');
		expect(quelle).not.toMatch(
			/insert|update|delete(One|Many)|replace(One)|drop|bulkWrite|aggregate|createIndex/
		);
	});
});
