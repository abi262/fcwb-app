// ARDOR XI (A2): role check on the server for every request.
// - event.locals.trainer: valid trainer session (signed cookie, see src/lib/server/rolle.js)
// - /trainer/** (pages, data requests and form actions) only for trainers; the login page stays open.
//   Pages and data requests are sent to the login, every other method (form actions) gets 403.
// Players still choose themselves (README 4.1.2), so the player pages need no check here.
import { redirect } from '@sveltejs/kit';
import { TRAINER_CODE } from '$app/env/private';
import { TRAINER_COOKIE, tokenGueltig } from '#lib/server/rolle.js';

export const ANMELDEN = '/trainer/anmelden';

/** Is this path part of the protected trainer area? */
export function istTrainerPfad(pfad) {
	return (pfad === '/trainer' || pfad.startsWith('/trainer/')) && pfad !== ANMELDEN;
}

export async function handle({ event, resolve }) {
	event.locals.trainer = tokenGueltig(event.cookies.get(TRAINER_COOKIE), TRAINER_CODE);

	if (istTrainerPfad(event.url.pathname) && !event.locals.trainer) {
		if (event.request.method !== 'GET' && event.request.method !== 'HEAD') {
			return new Response('Nur für Trainer: bitte zuerst mit dem Trainer-Code anmelden.', {
				status: 403,
				headers: { 'content-type': 'text/plain; charset=utf-8' }
			});
		}
		redirect(303, `${ANMELDEN}?ziel=${encodeURIComponent(event.url.pathname)}`);
	}

	return resolve(event);
}
