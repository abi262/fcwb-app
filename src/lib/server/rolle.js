// ARDOR XI (A2): trainer role with a shared trainer code (decision of the project owner, 21.12.2026).
// The code comes from the environment variable TRAINER_CODE (never in the repository). After a correct
// code the server sets a signed cookie "fcwb_trainer" = "<expiry>.<HMAC>". Only node:crypto, no new
// dependency. Players still choose themselves without a password (prototype, README 4.1.2), so
// everything a player may do stays open; everything only a trainer may do is checked on the server.
// Pure functions (code and time are parameters), so they can be unit-tested and used by the E2E fixture.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const TRAINER_COOKIE = 'fcwb_trainer';
/** A trainer session lasts 12 hours (one training evening), then the code is asked again */
export const TRAINER_DAUER_MS = 12 * 60 * 60 * 1000;

export const TRAINER_COOKIE_OPTIONEN = {
	path: '/',
	httpOnly: true,
	sameSite: 'lax',
	maxAge: TRAINER_DAUER_MS / 1000
};

const signatur = (code, ablauf) =>
	createHmac('sha256', `fcwb-trainer:${code}`).update(String(ablauf)).digest('hex');

function gleich(a, b) {
	const x = Buffer.from(String(a));
	const y = Buffer.from(String(b));
	return x.length === y.length && timingSafeEqual(x, y);
}

/** Is a trainer code configured? Without one, the trainer area stays locked (never open by default). */
export function codeKonfiguriert(code) {
	return typeof code === 'string' && code.trim().length >= 8;
}

/** Does the entered code match the configured one? (constant-time comparison) */
export function codeStimmt(eingabe, code) {
	if (!codeKonfiguriert(code)) return false;
	return gleich(String(eingabe ?? '').trim(), code.trim());
}

/** Cookie value for a trainer session that ends at jetzt + TRAINER_DAUER_MS */
export function trainerToken(code, jetzt = Date.now()) {
	const ablauf = jetzt + TRAINER_DAUER_MS;
	return `${ablauf}.${signatur(code.trim(), ablauf)}`;
}

/** Is the cookie value a valid, not yet expired trainer session for this code? */
export function tokenGueltig(token, code, jetzt = Date.now()) {
	if (!codeKonfiguriert(code) || typeof token !== 'string') return false;
	const [ablaufText, sig] = token.split('.');
	const ablauf = Number(ablaufText);
	if (!Number.isInteger(ablauf) || !sig || ablauf <= jetzt) return false;
	if (ablauf > jetzt + TRAINER_DAUER_MS) return false; // forged expiry far in the future
	return gleich(sig, signatur(code.trim(), ablauf));
}

/** Only relative paths inside the app are allowed as the target after the login (no open redirect) */
export function sicheresZiel(ziel) {
	const text = String(ziel ?? '');
	return text.startsWith('/') && !text.startsWith('//') && !text.includes('\\') ? text : '/trainer';
}
