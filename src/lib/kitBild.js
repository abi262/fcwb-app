// Paket 23: pictures of the eight kits and the geometry to combine them with a figure and a crest.
// The kits were drawn by the project owner with an AI image tool and released on 22.12.2026 for the public
// version WITHOUT the club crest. The files in static/ardor23/kits/ therefore contain no crest; the crest
// is a layer on top: the original one only on this computer (`npm run dev`), else the ARDOR XI emblem.
// All values are percent of the square kit picture.

const PFAD = '/ardor23/kits/';
export const EMBLEM = '/ardor23/emblem.webp';
export const KOEPFE = '/ardor23/koepfe.webp';
export const WAPPEN_LOKAL = '/lokal/fcwb/vereinswappen.png';

// inside of the collar: this part of the kit is open when a figure wears it, so the neck is visible
const KRAGEN = [
	[40.6, 3],
	[40.8, 7],
	[50, 16.6],
	[59.2, 7],
	[59.4, 3]
];
const KRAGEN_HOCH = [
	[40.5, 0],
	[40.3, 5],
	[49.8, 14.8],
	[59.4, 5],
	[59, 0]
];
// SSS: the arc of light above the collar stays behind the head
const KRAGEN_SSS = [
	[39.5, 0],
	[41, 9],
	[50, 17.8],
	[59, 9],
	[60.5, 0]
];

/** x/y: centre of the crest on the left chest (seen from the front on the right), w: its width */
const kit = (datei, wappen, kragen = KRAGEN) => ({ src: `${PFAD}${datei}.webp`, wappen, kragen });
const BRUST = { x: 63, y: 27, w: 8.5 };

export const KIT_BILDER = {
	E: kit('e', BRUST),
	D: kit('d', BRUST),
	C: kit('c', BRUST),
	B: kit('b', BRUST),
	A: kit('a', { x: 64, y: 28, w: 10.5 }, KRAGEN_HOCH),
	S: kit('s', BRUST),
	SS: kit('ss', { x: 64, y: 27.5, w: 10.5 }, KRAGEN_HOCH),
	SSS: kit('sss', { x: 63.7, y: 30.4, w: 9.6 }, KRAGEN_SSS),
	'TW-E': kit('tw-e', BRUST),
	'TW-D': kit('tw-d', BRUST)
};

/** Picture data of a kit id (rank id or goalkeeper kit), E for unknown values */
export const kitBildVon = (id) => KIT_BILDER[id] ?? KIT_BILDER.E;

/** CSS clip-path that opens the collar (outer frame with a hole, evenodd) */
export function kragenOffen(id) {
	const p = kitBildVon(id).kragen;
	const loch = [...p, p[0]].map(([x, y]) => `${x}% ${y}%`).join(', ');
	return `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${loch}, 0% 0%)`;
}

/** Inside of the collar behind the neck */
export function nacken(id) {
	const [links, spitze, rechts] = kitBildVon(id).kragen.slice(1, 4);
	// flat arc from shoulder to shoulder: no straight edge beside the neck on the light kits
	const mitte = (links[0] + rechts[0]) / 2;
	const halb = (rechts[0] - links[0]) / 2;
	const bogen = [-1, -0.7, -0.35, 0, 0.35, 0.7, 1].map((s) => [
		+(mitte + s * halb).toFixed(2),
		+(links[1] + 1.6 * (1 - s * s)).toFixed(2)
	]);
	return `polygon(${[...bogen, spitze].map(([x, y]) => `${x}% ${y}%`).join(', ')})`;
}

/** Position of the figure on its stage (percent of the stage, which is 9 wide and 11 high) */
export const BUEHNE = {
	verhaeltnis: 9 / 11,
	kopf: { links: 19, oben: 3.4, breite: 58 },
	kitOben: 32.6
};

/** Draws the figure in a kit on a canvas (PNG export). Only public pictures: always the emblem, never the
 *  local crest. x, y, breite: stage on the canvas. */
export function zeichneFigur(ctx, { koepfe, trikot, emblem }, figurNr, kitId, x, y, breite) {
	const hoehe = breite / BUEHNE.verhaeltnis;
	const daten = kitBildVon(kitId);
	if (koepfe) {
		const b = koepfe.naturalWidth / 4;
		const h = koepfe.naturalHeight / 2;
		const n = Math.max(0, Math.min(7, figurNr - 1));
		const k = BUEHNE.kopf;
		const kb = (breite * k.breite) / 100;
		ctx.drawImage(
			koepfe,
			(n % 4) * b,
			Math.floor(n / 4) * h,
			b,
			h,
			x + (breite * k.links) / 100,
			y + (hoehe * k.oben) / 100,
			kb,
			kb
		);
	}
	const ky = y + (hoehe * BUEHNE.kitOben) / 100;
	if (trikot) {
		ctx.save();
		ctx.beginPath();
		ctx.rect(x, ky, breite, breite);
		if (koepfe) {
			daten.kragen.forEach(([px, py], i) =>
				ctx[i ? 'lineTo' : 'moveTo'](x + (breite * px) / 100, ky + (breite * py) / 100)
			);
			ctx.closePath();
		}
		ctx.clip('evenodd');
		ctx.drawImage(trikot, x, ky, breite, breite);
		ctx.restore();
	}
	if (emblem) {
		const w = (breite * daten.wappen.w) / 100;
		const h = (w * emblem.naturalHeight) / emblem.naturalWidth;
		ctx.drawImage(
			emblem,
			x + (breite * daten.wappen.x) / 100 - w / 2,
			ky + (breite * daten.wappen.y) / 100 - h / 2,
			w,
			h
		);
	}
}
