import { RAENGE, rangVon, vorigerRang } from '#lib/kabine.js';

// Trikot-Show (README 4.1.5): look at every jersey, no player and no points needed.
// The first view is the highest rank (SSS); ?stufe=… selects another one. Viewing changes nothing.
export function load({ url }) {
	const rang = rangVon(url.searchParams.get('stufe')) ?? RAENGE.at(-1);
	return { rang, vorig: vorigerRang(rang.id), raenge: RAENGE };
}
