// Paket 23: pictures of the eight kits and the geometry to combine them with a figure and a crest.
// The kits were drawn by the project owner with an AI image tool and released on 22.12.2026 for the public
// version WITHOUT the club crest. The files in static/ardor23/kits/ therefore contain no crest; the crest
// is a layer on top: the original one only on this computer (`npm run dev`), else the ARDOR XI emblem.
// All values are percent of the square kit picture.

const PFAD = '/ardor23/kits/';
export const EMBLEM = '/ardor23/emblem.webp';
export const KOEPFE = '/ardor24/koepfe.webp';
export const FLUEGEL = '/ardor24/sss-fluegel.webp';
export const WAPPEN_LOKAL = '/lokal/fcwb/vereinswappen.png';

/** x/y: centre of the crest on the left chest (seen from the front on the right), w: its width */
const kit = (datei, wappen) => ({
	src: `${PFAD}${datei}.webp`,
	klein: `${PFAD}${datei}-480.webp`, // for cards and lists, scripts/kits-verkleinern.js
	wappen
});
const BRUST = { x: 63, y: 27, w: 8.5 };

export const KIT_BILDER = {
	E: kit('e', BRUST),
	D: kit('d', BRUST),
	C: kit('c', BRUST),
	B: kit('b', BRUST),
	A: kit('a', { x: 64, y: 28, w: 10.5 }),
	S: kit('s', BRUST),
	SS: kit('ss', { x: 64, y: 27.5, w: 10.5 }),
	SSS: kit('sss', { x: 63.7, y: 30.4, w: 9.6 }),
	'TW-E': kit('tw-e', BRUST),
	'TW-D': kit('tw-d', BRUST)
};

/** Picture data of a kit id (rank id or goalkeeper kit), E for unknown values */
export const kitBildVon = (id) => KIT_BILDER[id] ?? KIT_BILDER.E;

// Paket 24: the figure really wears the kit. scripts/figuren-bauen.js lays every kit on each of the eight
// full figures (hair to boots); both pictures have the same size, so they are simply drawn on each other.
// Shorts, socks, boots and the goalkeepers' bare hands belong to the drawing and never change.
export const FIGUR_BREITE = 313;
export const FIGUR_HOEHE = 627;

/** Full figure 1–8 with a plain dark shirt */
export const figurBild = (nr) => `/ardor24/f${nr}.webp`;

/** The kit on this figure, unknown kits as E like kitBildVon() */
export const figurKitBild = (nr, id) =>
	`/ardor24/f${nr}-${(id in KIT_BILDER ? id : 'E').toLowerCase()}.webp`;

// centre of the crest on the left chest per figure, pixels of the figure (printed by the script)
const FIGUR_WAPPEN = [
	[180, 131],
	[181.5, 140],
	[191.5, 142],
	[183, 142],
	[179.5, 127.5],
	[184.5, 137],
	[194, 138],
	[178.5, 128.5]
];

/** Crest on the figure in percent of its picture; the crests of A, SS and SSS sit a little lower */
export function figurWappen(nr, id) {
	const [x, y] = FIGUR_WAPPEN[nr - 1] ?? FIGUR_WAPPEN[0];
	const { w } = kitBildVon(id).wappen;
	return {
		x: (x / FIGUR_BREITE) * 100,
		y: ((y + (w > 9 ? 5 : 0)) / FIGUR_HOEHE) * 100,
		w: w * 0.72
	};
}

/** Part of the figure that is shown (pixels of the figure), always with the complete hair */
export const AUSSCHNITT = {
	koerper: { x: 0, y: 0, b: FIGUR_BREITE, h: FIGUR_HOEHE },
	ganz: { x: 16, y: 0, b: 270, h: 330 },
	bueste: { x: 52, y: 0, b: 198, h: 242 }
};

/** Draws the figure in a kit on a canvas (PNG export). Only public pictures: always the emblem, never the
 *  local crest. x, y, breite: place on the canvas, height 11/9 of the width. */
export function zeichneFigur(ctx, { figur, kit, emblem, fluegel }, figurNr, kitId, x, y, breite) {
	const a = AUSSCHNITT.ganz;
	const hoehe = (breite * a.h) / a.b;
	const s = breite / a.b;
	ctx.save();
	ctx.beginPath();
	ctx.rect(x, y, breite, hoehe);
	ctx.clip();
	const voll = [x - a.x * s, y - a.y * s, FIGUR_BREITE * s, FIGUR_HOEHE * s];
	if (fluegel) ctx.drawImage(fluegel, x, y + hoehe * 0.12, breite, breite);
	if (figur) ctx.drawImage(figur, ...voll);
	if (kit) ctx.drawImage(kit, ...voll);
	if (emblem && kit) {
		const m = figurWappen(figurNr, kitId);
		const w = (voll[2] * m.w) / 100;
		const h = (w * emblem.naturalHeight) / emblem.naturalWidth;
		ctx.drawImage(
			emblem,
			voll[0] + (voll[2] * m.x) / 100 - w / 2,
			voll[1] + (voll[3] * m.y) / 100 - h / 2,
			w,
			h
		);
	}
	ctx.restore();
}
