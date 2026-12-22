import db from '#lib/db.js';
import { figurFuer } from '#lib/aussehen.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { RAENGE, rangVon, vorigerRang } from '#lib/kabine.js';

// Trikot-Show (README 4.1.5): look at every jersey, no player and no points needed.
// The first view is the highest rank (SSS); ?stufe=… selects another one. Viewing changes nothing.
// Paket 21: with a selected player the kits are shown on the own figure (only the figure id is sent).
export async function load({ url, cookies }) {
	const rang = rangVon(url.searchParams.get('stufe')) ?? RAENGE.at(-1);
	const id = cookies.get(SPIELER_COOKIE);
	const spieler = id ? await db.getSpieler(id) : null;
	return {
		rang,
		vorig: vorigerRang(rang.id),
		raenge: RAENGE,
		figur: spieler ? figurFuer(spieler) : 'f1'
	};
}
