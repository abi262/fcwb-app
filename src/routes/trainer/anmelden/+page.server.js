import { fail, redirect } from '@sveltejs/kit';
import { CO_TRAINER_CODE, TRAINER_CODE } from '$app/env/private';
import {
	TRAINER_COOKIE,
	TRAINER_COOKIE_OPTIONEN,
	rolleFuerCode,
	rollenCodes,
	sicheresZiel,
	trainerToken
} from '#lib/server/rolle.js';

// ARDOR XI (A2) and Paket 16 (B1): login of the trainer or co-trainer with the shared code of the role
// (README 4.1.15). Both roles have the same rights; the code decides which one is shown.
export function load({ url, locals }) {
	const codes = rollenCodes(TRAINER_CODE, CO_TRAINER_CODE);
	return {
		ziel: sicheresZiel(url.searchParams.get('ziel')),
		angemeldet: locals.trainer,
		eingerichtet: Object.keys(codes).length > 0,
		mitCo: Boolean(codes.co)
	};
}

export const actions = {
	anmelden: async ({ request, cookies }) => {
		const daten = await request.formData();
		// the action URL drops ?ziel=, so the target travels in a hidden field and back in fail()
		const ziel = sicheresZiel(daten.get('ziel'));
		const codes = rollenCodes(TRAINER_CODE, CO_TRAINER_CODE);
		if (!Object.keys(codes).length) {
			return fail(503, {
				fehler: 'Der Trainer-Code ist auf diesem Server nicht eingerichtet.',
				ziel
			});
		}
		const code = String(daten.get('code') ?? '');
		const rolle = code.length > 200 ? null : rolleFuerCode(code, codes);
		if (!rolle) {
			return fail(400, {
				fehler: 'Der Trainer-Code stimmt nicht. Bitte nochmals versuchen.',
				ziel
			});
		}
		cookies.set(
			TRAINER_COOKIE,
			trainerToken(codes[rolle], Date.now(), rolle),
			TRAINER_COOKIE_OPTIONEN
		);
		redirect(303, ziel);
	},
	abmelden: async ({ cookies }) => {
		cookies.delete(TRAINER_COOKIE, { path: '/' });
		redirect(303, '/profil');
	}
};
