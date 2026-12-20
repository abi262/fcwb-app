import { ohneBewegung } from '#lib/server/einstellungen.js';

// Motion setting for every page (README 4.1.12)
export function load({ cookies }) {
	return { ohneBewegung: ohneBewegung(cookies) };
}
