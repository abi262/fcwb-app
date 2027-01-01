import db from '#lib/db.js';
import { figurFuer } from '#lib/aussehen.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { RAENGE, kabine, rangVon, vorigerRang } from '#lib/kabine.js';
import { einheitenDerWoche } from '#lib/server/spieler.js';
import { datumInZuerich, isoWoche } from '#lib/planung.js';

// Trikot-Show (README 4.1.5): look at every jersey, no player and no points needed.
// The first view is the highest rank (SSS); ?stufe=… selects another one. Viewing changes nothing.
// Paket 21: with a selected player the kits are shown on the own figure (only the figure id is sent).
export async function load({ url, cookies }) {
	const rang = rangVon(url.searchParams.get('stufe')) ?? RAENGE.at(-1);
	const id = cookies.get(SPIELER_COOKIE);
	const spieler = id ? await db.getSpieler(id) : null;
	// Paket 29: own state of this kit (reads only; without a profile there is just the condition)
	const k = spieler?.profil
		? kabine(spieler, (await einheitenDerWoche(spieler, isoWoche(datumInZuerich()))) ?? [])
		: null;
	const eigen = k?.raenge.find((r) => r.id === rang.id);
	return {
		stand: eigen
			? { frei: eigen.frei, fehlen: eigen.fehlen, angelegt: k.ausgeruestet.id === rang.id }
			: null,
		kit: eigen?.figurKit ?? rang.id,
		rang,
		vorig: vorigerRang(rang.id),
		raenge: RAENGE,
		figur: spieler ? figurFuer(spieler) : 'f1'
	};
}
