import { fail, redirect } from '@sveltejs/kit';
import { TRAINER_CODE } from '$app/env/private';
import {
	TRAINER_COOKIE,
	TRAINER_COOKIE_OPTIONEN,
	codeKonfiguriert,
	codeStimmt,
	sicheresZiel,
	trainerToken
} from '#lib/server/rolle.js';

// ARDOR XI (A2): login of the trainer with the shared trainer code (README 4.1.15)
export function load({ url, locals }) {
	return {
		ziel: sicheresZiel(url.searchParams.get('ziel')),
		angemeldet: locals.trainer,
		eingerichtet: codeKonfiguriert(TRAINER_CODE)
	};
}

export const actions = {
	anmelden: async ({ request, cookies }) => {
		const daten = await request.formData();
		// the action URL drops ?ziel=, so the target travels in a hidden field and back in fail()
		const ziel = sicheresZiel(daten.get('ziel'));
		if (!codeKonfiguriert(TRAINER_CODE)) {
			return fail(503, {
				fehler: 'Der Trainer-Code ist auf diesem Server nicht eingerichtet.',
				ziel
			});
		}
		const code = String(daten.get('code') ?? '');
		if (code.length > 200 || !codeStimmt(code, TRAINER_CODE)) {
			return fail(400, {
				fehler: 'Der Trainer-Code stimmt nicht. Bitte nochmals versuchen.',
				ziel
			});
		}
		cookies.set(TRAINER_COOKIE, trainerToken(TRAINER_CODE), TRAINER_COOKIE_OPTIONEN);
		redirect(303, ziel);
	},
	abmelden: async ({ cookies }) => {
		cookies.delete(TRAINER_COOKIE, { path: '/' });
		redirect(303, '/profil');
	}
};
