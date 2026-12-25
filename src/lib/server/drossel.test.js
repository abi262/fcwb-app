import { describe, expect, it } from 'vitest';
import { DROSSEL_GRENZE, entsperre, istGedrosselt, merkeFehlversuch } from './drossel.js';

const T = 1_800_000_000_000;

describe('Login-Bremse (security review, Paket 23)', () => {
	it('bremst erst nach der Grenze an Fehlversuchen', () => {
		const key = 'a1';
		for (let i = 0; i < DROSSEL_GRENZE; i++) {
			expect(istGedrosselt(key, T + i)).toBe(false);
			merkeFehlversuch(key, T + i);
		}
		expect(istGedrosselt(key, T + DROSSEL_GRENZE)).toBe(true);
	});

	it('vergisst alte Versuche nach dem Zeitfenster', () => {
		const key = 'a2';
		for (let i = 0; i < DROSSEL_GRENZE + 2; i++) merkeFehlversuch(key, T + i);
		expect(istGedrosselt(key, T + DROSSEL_GRENZE + 2)).toBe(true);
		// a good six minutes later the window is empty again
		expect(istGedrosselt(key, T + 6 * 60 * 1000)).toBe(false);
	});

	it('ein richtiger Code entsperrt den Schlüssel sofort', () => {
		const key = 'a3';
		for (let i = 0; i < DROSSEL_GRENZE + 1; i++) merkeFehlversuch(key, T + i);
		expect(istGedrosselt(key, T + DROSSEL_GRENZE + 1)).toBe(true);
		entsperre(key);
		expect(istGedrosselt(key, T + DROSSEL_GRENZE + 1)).toBe(false);
	});

	it('zählt verschiedene Schlüssel getrennt', () => {
		for (let i = 0; i < DROSSEL_GRENZE + 1; i++) merkeFehlversuch('b1', T + i);
		expect(istGedrosselt('b1', T + DROSSEL_GRENZE + 1)).toBe(true);
		expect(istGedrosselt('b2', T + DROSSEL_GRENZE + 1)).toBe(false);
	});
});
