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

/** Kit drawing data of a stage, E as fallback for unknown values */
export const kitVon = (id) => KITS[id] ?? KITS.E;

/** True for kits with a light shirt (dark crest outline and dark number) */
export const hellesKit = (id) => id === 'SS' || id === 'SSS';
