import { describe, expect, it } from 'vitest';
import {
	TRAINER_DAUER_MS,
	codeKonfiguriert,
	codeStimmt,
	sicheresZiel,
	tokenGueltig,
	trainerToken
} from './rolle.js';

const CODE = 'beispiel-code-123';
const JETZT = 1_800_000_000_000;

describe('Trainer-Code (ARDOR XI, A2)', () => {
	it('verlangt einen konfigurierten Code mit mindestens 8 Zeichen', () => {
		expect(codeKonfiguriert(undefined)).toBe(false);
		expect(codeKonfiguriert('')).toBe(false);
		expect(codeKonfiguriert('kurz')).toBe(false);
		expect(codeKonfiguriert(CODE)).toBe(true);
	});

	it('akzeptiert nur den richtigen Code', () => {
		expect(codeStimmt(CODE, CODE)).toBe(true);
		expect(codeStimmt(` ${CODE} `, CODE)).toBe(true);
		expect(codeStimmt('falsch', CODE)).toBe(false);
		expect(codeStimmt('', CODE)).toBe(false);
		expect(codeStimmt(CODE, '')).toBe(false);
	});

	it('ein frisches Token ist gültig, ein abgelaufenes nicht', () => {
		const token = trainerToken(CODE, JETZT);
		expect(tokenGueltig(token, CODE, JETZT + 1000)).toBe(true);
		expect(tokenGueltig(token, CODE, JETZT + TRAINER_DAUER_MS + 1)).toBe(false);
	});

	it('lehnt gefälschte und fremde Tokens ab', () => {
		const token = trainerToken(CODE, JETZT);
		const [ablauf, sig] = token.split('.');
		expect(tokenGueltig(`${Number(ablauf) + 1}.${sig}`, CODE, JETZT)).toBe(false);
		expect(tokenGueltig(`${ablauf}.${'0'.repeat(64)}`, CODE, JETZT)).toBe(false);
		expect(tokenGueltig(token, 'anderer-code-456', JETZT)).toBe(false);
		expect(tokenGueltig('kein-token', CODE, JETZT)).toBe(false);
		expect(tokenGueltig(undefined, CODE, JETZT)).toBe(false);
		// expiry far in the future with a matching signature is still refused
		const fern = trainerToken(CODE, JETZT + 10 * TRAINER_DAUER_MS);
		expect(tokenGueltig(fern, CODE, JETZT)).toBe(false);
	});

	it('leitet nach der Anmeldung nur innerhalb der App weiter', () => {
		expect(sicheresZiel('/trainer/woche')).toBe('/trainer/woche');
		expect(sicheresZiel('https://example.org')).toBe('/trainer');
		expect(sicheresZiel('//example.org')).toBe('/trainer');
		expect(sicheresZiel('/\\example.org')).toBe('/trainer');
		expect(sicheresZiel(null)).toBe('/trainer');
	});
});
