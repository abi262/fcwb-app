import { ohneBewegung } from '#lib/server/einstellungen.js';

// Motion setting for every page (README 4.1.12); the trainer role only for the navigation (Paket 21), the
// access check itself stays in hooks.server.js
export function load({ cookies, locals }) {
	return { ohneBewegung: ohneBewegung(cookies), trainerName: locals.trainer?.name ?? null };
}
