// ARDOR XI (A2) and Paket 16 (B1): trainer roles with shared codes (decisions of the project owner,
// 21.12.2026). Two codes from the environment (never in the repository): TRAINER_CODE for the trainer and
// the optional CO_TRAINER_CODE for the co-trainer. Both roles have the SAME rights; the role is only shown
// ("Freigegeben von Co-Trainer") and stored with releases. Without CO_TRAINER_CODE only the trainer exists.
// After a correct code the server sets a signed cookie "fcwb_trainer" = "<expiry>.<role>.<HMAC>", signed
// with the code of that role (so a changed code ends its sessions). Only node:crypto, no new dependency.
// Players still choose themselves without a password (prototype, README 4.1.2), so everything a player may
// do stays open; everything only a trainer may do is checked on the server.
// Pure functions (codes and time are parameters), so they can be unit-tested and used by the E2E fixture.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const TRAINER_COOKIE = 'fcwb_trainer';
/** A trainer session lasts 12 hours (one training evening), then the code is asked again */
export const TRAINER_DAUER_MS = 12 * 60 * 60 * 1000;

/** The two roles and their labels (same rights) */
export const ROLLEN = { trainer: 'Trainer', co: 'Co-Trainer' };

export const TRAINER_COOKIE_OPTIONEN = {
	path: '/',
	httpOnly: true,
	sameSite: 'lax',
	maxAge: TRAINER_DAUER_MS / 1000
};

const signatur = (code, rolle, ablauf) =>
	createHmac('sha256', `fcwb-trainer:${code}`).update(`${rolle}:${ablauf}`).digest('hex');

function gleich(a, b) {
	const x = Buffer.from(String(a));
	const y = Buffer.from(String(b));
	return x.length === y.length && timingSafeEqual(x, y);
}

/** Is a code configured? Without one, the role does not exist (never open by default). */
export function codeKonfiguriert(code) {
	return typeof code === 'string' && code.trim().length >= 8;
}

/** Does the entered code match the configured one? (constant-time comparison) */
export function codeStimmt(eingabe, code) {
	if (!codeKonfiguriert(code)) return false;
	return gleich(String(eingabe ?? '').trim(), code.trim());
}

/** The configured codes per role. A co-trainer code equal to the trainer code is ignored (the role would
 *  be ambiguous). returns: { trainer?: code, co?: code } */
export function rollenCodes(trainerCode, coCode) {
	const codes = {};
	if (codeKonfiguriert(trainerCode)) codes.trainer = trainerCode.trim();
	if (codeKonfiguriert(coCode) && coCode.trim() !== codes.trainer) codes.co = coCode.trim();
	return codes;
}

/** Which role does the entered code open? returns: 'trainer' | 'co' | null */
export function rolleFuerCode(eingabe, codes) {
	for (const rolle of Object.keys(ROLLEN)) {
		if (codeStimmt(eingabe, codes[rolle])) return rolle;
	}
	return null;
}

/** Cookie value for a session of `rolle` that ends at jetzt + TRAINER_DAUER_MS */
export function trainerToken(code, jetzt = Date.now(), rolle = 'trainer') {
	const ablauf = jetzt + TRAINER_DAUER_MS;
	return `${ablauf}.${rolle}.${signatur(code.trim(), rolle, ablauf)}`;
}

/** The role of a valid, not yet expired session, or null (forged, expired, unknown or unconfigured role) */
export function tokenRolle(token, codes, jetzt = Date.now()) {
	if (typeof token !== 'string') return null;
	const teile = token.split('.');
	if (teile.length !== 3) return null;
	const [ablaufText, rolle, sig] = teile;
	const ablauf = Number(ablaufText);
	if (!Object.hasOwn(ROLLEN, rolle) || !codeKonfiguriert(codes?.[rolle])) return null;
	if (!Number.isInteger(ablauf) || !sig || ablauf <= jetzt) return null;
	if (ablauf > jetzt + TRAINER_DAUER_MS) return null; // forged expiry far in the future
	return gleich(sig, signatur(codes[rolle].trim(), rolle, ablauf)) ? rolle : null;
}

/** Is the cookie value a valid trainer session for this single trainer code? (kept for callers with one code) */
export function tokenGueltig(token, code, jetzt = Date.now()) {
	return tokenRolle(token, { trainer: code }, jetzt) === 'trainer';
}

/** Value of event.locals.trainer: { rolle, name } or null */
export function trainerAus(rolle) {
	return rolle ? { rolle, name: ROLLEN[rolle] } : null;
}

/** Only relative paths inside the app are allowed as the target after the login (no open redirect).
 *  A control character such as a tab is refused too: a browser can read "/\t/host" as a foreign host. */
export function sicheresZiel(ziel) {
	const text = String(ziel ?? '');
	// eslint-disable-next-line no-control-regex -- control characters are exactly what must be rejected here
	if (!text.startsWith('/') || text.startsWith('//') || /[\\\u0000-\u001f\u007f]/.test(text)) {
		return '/trainer';
	}
	return text;
}
