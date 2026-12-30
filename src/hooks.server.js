// ARDOR XI (A2): role check on the server for every request.
// - event.locals.trainer: { rolle: 'trainer' | 'co', name } of a valid session, otherwise null (signed cookie,
//   see src/lib/server/rolle.js; Paket 16: trainer and co-trainer have the same rights)
// - /trainer/** (pages, data requests and form actions) only for trainers; the login page stays open.
//   Pages and data requests are sent to the login, every other method (form actions) gets 403.
//   The check uses the DECODED path and the matched route id, so an encoded path ("/%74rainer") cannot
//   slip through (security review, Paket 23). Every response also carries the security headers below.
// Players still choose themselves (README 4.1.2), so the player pages need no check here.
import { redirect } from '@sveltejs/kit';
import db from '#lib/db.js';
import { dev } from '$app/environment';
import { CO_TRAINER_CODE, TRAINER_CODE } from '$app/env/private';
import {
	TRAINER_COOKIE,
	rollenCodes,
	sicheresZiel,
	tokenRolle,
	trainerAus
} from '#lib/server/rolle.js';

export const ANMELDEN = '/trainer/anmelden';

/** Is this path part of the protected trainer area? */
export function istTrainerPfad(pfad) {
	return (pfad === '/trainer' || pfad.startsWith('/trainer/')) && pfad !== ANMELDEN;
}

/** The request path, percent-decoding undone, so "/%74rainer" cannot slip past the check (security review).
 *  A broken escape sequence falls back to the raw path, which then simply does not match. */
function dekodierterPfad(url) {
	try {
		return decodeURIComponent(url.pathname);
	} catch {
		return url.pathname;
	}
}

/** Security headers for every response. No external resources and no inline styles are used (checked), so a
 *  CSP with 'self' works; 'unsafe-inline' for scripts is still needed for SvelteKit's hydration bootstrap. */
const CSP = [
	"default-src 'self'",
	"img-src 'self' data:",
	"style-src 'self' 'unsafe-inline'",
	"script-src 'self' 'unsafe-inline'",
	"font-src 'self'",
	"connect-src 'self'",
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'"
].join('; ');

const SCHUTZ_HEADER = {
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'DENY',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
	'Strict-Transport-Security': 'max-age=15552000; includeSubDomains'
};

export async function handle({ event, resolve }) {
	const codes = rollenCodes(TRAINER_CODE, CO_TRAINER_CODE);
	event.locals.trainer = trainerAus(tokenRolle(event.cookies.get(TRAINER_COOKIE), codes));

	// Match on the decoded path AND on the matched route id, so neither an encoded path nor a route quirk
	// can reach a trainer page without a trainer session.
	const pfad = dekodierterPfad(event.url);
	const geschuetzt =
		istTrainerPfad(pfad) || (event.route.id ? istTrainerPfad(event.route.id) : false);
	if (geschuetzt && !event.locals.trainer) {
		if (event.request.method !== 'GET' && event.request.method !== 'HEAD') {
			return new Response(
				'Nur für Trainer und Co-Trainer: bitte zuerst mit dem Trainer-Code anmelden.',
				{
					status: 403,
					headers: { 'content-type': 'text/plain; charset=utf-8' }
				}
			);
		}
		redirect(303, `${ANMELDEN}?ziel=${encodeURIComponent(sicheresZiel(pfad))}`);
	}

	await db.verbinden();
	const response = await resolve(event);
	for (const [name, wert] of Object.entries(SCHUTZ_HEADER)) {
		if (!response.headers.has(name)) response.headers.set(name, wert);
	}
	// CSP only in the built app: the Vite dev server (local view) needs eval and a websocket for hot reload,
	// which this policy forbids. The public version is a build, so it is covered.
	if (!dev && !response.headers.has('Content-Security-Policy')) {
		response.headers.set('Content-Security-Policy', CSP);
	}
	return response;
}
