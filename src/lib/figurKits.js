// Paket 15: drawing data of the eight kits for the SVG figure (CharakterFigur.svelte). Neutral study
// version: no sponsor, no photo, only the FCWB crest as a simple shield. The stage ids are the rank ids of
// kabine.js (E … SSS); which kit a player may wear is decided there (trikotZulaessig), not here.

export const KITS = {
	E: {
		grund: '#1a56dc',
		schatten: '#103a9e',
		kragen: '#ffffff',
		hose: '#f4f8ff',
		stutzen: '#1a56dc',
		muster: 'schlicht',
		rand: '#94caff'
	},
	D: {
		grund: '#1d4fc2',
		schatten: '#12347f',
		kragen: '#d2ecff',
		hose: '#e6eef8',
		stutzen: '#1d4fc2',
		muster: 'silber',
		rand: '#d2ecff'
	},
	C: {
		grund: '#0f2f6e',
		schatten: '#091c45',
		kragen: '#44ddff',
		hose: '#0f2f6e',
		stutzen: '#0f2f6e',
		muster: 'blitz',
		rand: '#44ddff'
	},
	B: {
		grund: '#0d3f66',
		schatten: '#082840',
		kragen: '#84fff4',
		hose: '#0d3f66',
		stutzen: '#84fff4',
		muster: 'kristall',
		rand: '#84fff4'
	},
	A: {
		grund: '#1840b8',
		schatten: '#0e2878',
		kragen: '#ffdb80',
		hose: '#f4f8ff',
		stutzen: '#1840b8',
		muster: 'krone',
		rand: '#ffdb80'
	},
	S: {
		grund: '#161226',
		schatten: '#07060f',
		kragen: '#de8eff',
		hose: '#161226',
		stutzen: '#161226',
		muster: 'obsidian',
		rand: '#de8eff'
	},
	SS: {
		grund: '#e9f6ff',
		schatten: '#a9cbe8',
		kragen: '#6fd7ff',
		hose: '#e9f6ff',
		stutzen: '#e9f6ff',
		muster: 'strahlen',
		rand: '#dffbff'
	},
	SSS: {
		grund: '#fff8e4',
		schatten: '#d9b763',
		kragen: '#ffcf4a',
		hose: '#fff8e4',
		stutzen: '#ffcf4a',
		muster: 'apotheose',
		rand: '#ffdf83'
	}
};

export const KIT_IDS = Object.keys(KITS);

// Goalkeeper logic (Paket 06, kabine.js torwartKit): black goalkeeper kits for E and D. Since the kit
// photos stay local (rights not cleared, 21.12.2026), the public version draws them as SVG too.
export const TORWART_KITS = {
	'TW-E': { ...KITS.E, grund: '#15171c', schatten: '#050608', stutzen: '#15171c', hose: '#15171c' },
	'TW-D': {
		...KITS.D,
		grund: '#1b1e26',
		schatten: '#08090d',
		stutzen: '#1b1e26',
		hose: '#1b1e26',
		muster: 'silber'
	}
};

/** Kit drawing data of a stage (or a goalkeeper kit), E as fallback for unknown values */
export const kitVon = (id) => KITS[id] ?? TORWART_KITS[id] ?? KITS.E;

/** True for kits with a light shirt (dark crest outline and dark number) */
export const hellesKit = (id) => id === 'SS' || id === 'SSS';
