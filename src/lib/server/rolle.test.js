import { describe, expect, it } from 'vitest';
import {
	TRAINER_DAUER_MS,
	codeKonfiguriert,
	codeStimmt,
	rolleFuerCode,
	rollenCodes,
	sicheresZiel,
	tokenGueltig,
	tokenRolle,
	trainerAus,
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
		const [ablauf, rolle, sig] = token.split('.');
		expect(rolle).toBe('trainer');
		expect(tokenGueltig(`${Number(ablauf) + 1}.${rolle}.${sig}`, CODE, JETZT)).toBe(false);
		expect(tokenGueltig(`${ablauf}.${rolle}.${'0'.repeat(64)}`, CODE, JETZT)).toBe(false);
		// the format of A2 (without role) is no longer accepted: sign in again
		expect(tokenGueltig(`${ablauf}.${sig}`, CODE, JETZT)).toBe(false);
		expect(tokenGueltig(token, 'anderer-code-456', JETZT)).toBe(false);
		expect(tokenGueltig('kein-token', CODE, JETZT)).toBe(false);
		expect(tokenGueltig(undefined, CODE, JETZT)).toBe(false);
		// expiry far in the future with a matching signature is still refused
		const fern = trainerToken(CODE, JETZT + 10 * TRAINER_DAUER_MS);
		expect(tokenGueltig(fern, CODE, JETZT)).toBe(false);
	});

	it('leitet nach der Anmeldung nur innerhalb der App weiter', () => {
		expect(sicheresZiel('/trainer/kader')).toBe('/trainer/kader');
		expect(sicheresZiel('/trainer/woche')).toBe('/trainer/woche');
		expect(sicheresZiel('https://example.org')).toBe('/trainer');
		expect(sicheresZiel('//example.org')).toBe('/trainer');
		expect(sicheresZiel('/\\example.org')).toBe('/trainer');
		expect(sicheresZiel(null)).toBe('/trainer');
		// a control character is refused: a browser can read "/\t/host" as a foreign host (security review)
		expect(sicheresZiel('/\t/example.org')).toBe('/trainer');
		expect(sicheresZiel('/\nexample.org')).toBe('/trainer');
	});
});

const CO = 'co-trainer-code-789';

describe('Trainer und Co-Trainer (Paket 16, B1)', () => {
	it('kennt beide Rollen nur mit konfiguriertem, unterschiedlichem Code', () => {
		expect(rollenCodes(CODE, CO)).toEqual({ trainer: CODE, co: CO });
		expect(rollenCodes(CODE, undefined)).toEqual({ trainer: CODE });
		expect(rollenCodes(CODE, 'kurz')).toEqual({ trainer: CODE });
		// the same code for both would make the role ambiguous: only the trainer
		expect(rollenCodes(CODE, ` ${CODE} `)).toEqual({ trainer: CODE });
		expect(rollenCodes(undefined, CO)).toEqual({ co: CO });
	});

	it('ordnet den eingegebenen Code der richtigen Rolle zu', () => {
		const codes = rollenCodes(CODE, CO);
		expect(rolleFuerCode(CODE, codes)).toBe('trainer');
		expect(rolleFuerCode(` ${CO} `, codes)).toBe('co');
		expect(rolleFuerCode('falsch-falsch', codes)).toBeNull();
		expect(rolleFuerCode(CO, rollenCodes(CODE))).toBeNull();
	});

	it('das Token trägt die Rolle und ist nur mit deren Code gültig', () => {
		const codes = rollenCodes(CODE, CO);
		expect(tokenRolle(trainerToken(CO, JETZT, 'co'), codes, JETZT)).toBe('co');
		expect(tokenRolle(trainerToken(CODE, JETZT), codes, JETZT)).toBe('trainer');
		// role switched in the cookie, signature of the other role: refused
		const [ablauf, , sig] = trainerToken(CO, JETZT, 'co').split('.');
		expect(tokenRolle(`${ablauf}.trainer.${sig}`, codes, JETZT)).toBeNull();
		// co token signed with the trainer code: refused
		expect(tokenRolle(trainerToken(CODE, JETZT, 'co'), codes, JETZT)).toBeNull();
		// unknown role or a role without code
		expect(tokenRolle(trainerToken(CODE, JETZT, 'admin'), codes, JETZT)).toBeNull();
		expect(tokenRolle(trainerToken(CO, JETZT, 'co'), rollenCodes(CODE), JETZT)).toBeNull();
		expect(tokenRolle(trainerToken(CO, JETZT, '__proto__'), codes, JETZT)).toBeNull();
	});

	it('liefert für locals Rolle und Bezeichnung', () => {
		expect(trainerAus('co')).toEqual({ rolle: 'co', name: 'Co-Trainer' });
		expect(trainerAus('trainer')).toEqual({ rolle: 'trainer', name: 'Trainer' });
		expect(trainerAus(null)).toBeNull();
	});
});
