// Paket 14: appearance of the character figure. Drawn as SVG (CharakterFigur.svelte), so the public study
// version needs no personalised picture. Rules (order of the project owner):
// - a figure is assigned automatically, the player can change it at any time;
// - the appearance is independent of the personality answers and says nothing about origin or any other
//   personal trait: the assignment only uses a hash of the player id;
// - no photo upload, no face recognition, no external image API (photo-to-anime stays a future idea).
// The descriptions only name visible drawing features (skin tone, hair), never an origin.

export const HAUTTOENE = ['#f6d2b8', '#e9b897', '#c98e66', '#a86b45', '#7d4a2c', '#5a3420'];

export const FIGUREN = [
	{ id: 'f1', haut: 0, frisur: 'kurz', haar: '#2a1c14', bart: false },
	{ id: 'f2', haut: 2, frisur: 'locken', haar: '#1b1410', bart: true },
	{ id: 'f3', haut: 4, frisur: 'fade', haar: '#120d0a', bart: false },
	{ id: 'f4', haut: 1, frisur: 'wuschel', haar: '#b5582a', bart: false },
	{ id: 'f5', haut: 5, frisur: 'zoepfe', haar: '#120d0a', bart: false },
	{ id: 'f6', haut: 3, frisur: 'undercut', haar: '#3b2618', bart: true },
	{ id: 'f7', haut: 2, frisur: 'lang', haar: '#4a3020', bart: false },
	{ id: 'f8', haut: 0, frisur: 'stachel', haar: '#e2c27a', bart: false }
].map((f, i) => ({ ...f, nr: i + 1, hautFarbe: HAUTTOENE[f.haut] }));

export const FIGUR_IDS = FIGUREN.map((f) => f.id);

const FRISUR_TEXT = {
	kurz: 'kurze Haare',
	locken: 'Locken',
	fade: 'kurz rasierte Seiten',
	wuschel: 'wuschelige Haare',
	zoepfe: 'geflochtene Zöpfe',
	undercut: 'Undercut',
	lang: 'längere Haare',
	stachel: 'stachelige Haare'
};
const HAUT_TEXT = ['sehr heller', 'heller', 'mittlerer', 'gebräunter', 'dunkler', 'sehr dunkler'];

/** Figure by id, or null */
export function figurVon(id) {
	return FIGUREN.find((f) => f.id === id) ?? null;
}

/** Short text alternative of a figure (visible drawing features only) */
export function figurBeschreibung(id) {
	const f = figurVon(id);
	if (!f) return 'Figur';
	return `Figur ${f.nr}: ${HAUT_TEXT[f.haut]} Hautton, ${FRISUR_TEXT[f.frisur]}${f.bart ? ', Bart' : ''}`;
}

/** Deterministic assignment from the player id (FNV-1a hash). Same player → same figure; independent of
 *  any answer, profile field or name. */
export function figurZuteilen(spielerId) {
	let h = 0x811c9dc5;
	for (const zeichen of String(spielerId ?? '')) {
		h ^= zeichen.codePointAt(0);
		h = Math.imul(h, 0x01000193) >>> 0;
	}
	return FIGUREN[h % FIGUREN.length].id;
}

/** Figure of a player: the chosen one, otherwise the assigned one */
export function figurFuer(spieler) {
	const gewaehlt = spieler?.ardor?.aussehen?.figur;
	return figurVon(gewaehlt) ? gewaehlt : figurZuteilen(spieler?._id);
}
