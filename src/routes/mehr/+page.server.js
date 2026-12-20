import { redirect } from '@sveltejs/kit';
import { BEWEGUNG_COOKIE } from '#lib/server/einstellungen.js';

// Page "Mehr" (README 4.1.12): further areas and the motion setting
export function load({ url }) {
	return { gespeichert: url.searchParams.get('meldung') === 'bewegung' };
}

export const actions = {
	// One year, only for this browser; no personal data
	default: async ({ request, cookies }) => {
		const aus = (await request.formData()).get('bewegung') === 'aus';
		cookies.set(BEWEGUNG_COOKIE, aus ? 'aus' : 'an', {
			path: '/',
			maxAge: 60 * 60 * 24 * 365,
			httpOnly: true,
			sameSite: 'lax'
		});
		redirect(303, '/mehr?meldung=bewegung');
	}
};
