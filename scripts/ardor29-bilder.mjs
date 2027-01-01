// Paket 29: builds the two new public pictures from files that already exist (no new AI picture):
//   static/ardor29/wappen.webp  the club crest, cut out along the shield and re-encoded. Input is the local
//                               original (static/lokal/, never in git). The president of the club allowed the
//                               crest for the public app (statement of the project owner, README chapter 7).
//   static/ardor29/team.webp    team picture: the eight fictional figures of static/ardor24/ in the kits of
//                               this app in front of static/ardor23/flutlicht.webp. No real person.
// Run: node scripts/ardor29-bilder.mjs   (needs the Chromium of Playwright, only on the own computer)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { FIGUR_BREITE, FIGUR_HOEHE, figurWappen } from '../src/lib/kitBild.js';

const daten = (pfad, art = 'webp') =>
	`data:image/${art};base64,${readFileSync(pfad).toString('base64')}`;
const ZIEL = 'static/ardor29';
mkdirSync(ZIEL, { recursive: true });

const browser = await chromium.launch();
const seite = await browser.newPage();

/** Draws in the page and returns the canvas as WebP */
async function speichern(name, zeichnen, eingabe) {
	const url = await seite.evaluate(
		async ([fn, e]) => {
			const laden = async (src) => {
				const b = new Image();
				b.src = src;
				await b.decode();
				return b;
			};
			const c = await new Function(`return ${fn}`)()(e, laden);
			return c.toDataURL('image/webp', e.guete);
		},
		[zeichnen.toString(), eingabe]
	);
	const datei = Buffer.from(url.split(',')[1], 'base64');
	writeFileSync(`${ZIEL}/${name}`, datei);
	console.log(`${ZIEL}/${name}: ${Math.round(datei.length / 1024)} KB`);
}

const original = 'static/lokal/fcwb/vereinswappen.png';
if (existsSync(original)) {
	await speichern(
		'wappen.webp',
		async (e, laden) => {
			const bild = await laden(e.bild);
			const c = Object.assign(document.createElement('canvas'), { width: 204, height: 238 });
			const x = c.getContext('2d');
			// outline of the shield in the 350 × 345 px original
			x.scale(204 / 300, 238 / 345);
			x.translate(-25, 0);
			x.beginPath();
			x.moveTo(175, 2);
			x.quadraticCurveTo(250, 32, 321, 33);
			x.lineTo(321, 200);
			x.bezierCurveTo(318, 275, 262, 322, 175, 342);
			x.bezierCurveTo(88, 322, 30, 275, 27, 200);
			x.lineTo(27, 33);
			x.quadraticCurveTo(100, 32, 175, 2);
			x.closePath();
			x.clip();
			x.drawImage(bild, 0, 0, 350, 345);
			return c;
		},
		{ bild: daten(original, 'png'), guete: 0.9 }
	);
}

// back row first; x = centre, h = height in the 1200 × 640 picture
const REIHE = [
	{ nr: 8, kit: 'E', x: 200, h: 860 },
	{ nr: 7, kit: 'E', x: 1000, h: 860 },
	{ nr: 5, kit: 'E', x: 445, h: 880 },
	{ nr: 6, kit: 'E', x: 760, h: 880 },
	{ nr: 3, kit: 'E', x: 320, h: 1010 },
	{ nr: 4, kit: 'E', x: 890, h: 1010 },
	{ nr: 1, kit: 'E', x: 605, h: 1100 }
];
await speichern(
	'team.webp',
	async (e, laden) => {
		const c = Object.assign(document.createElement('canvas'), { width: 1200, height: 640 });
		const x = c.getContext('2d');
		const grund = await laden(e.grund);
		const s = Math.max(1200 / grund.naturalWidth, 640 / grund.naturalHeight);
		const [b, h] = [grund.naturalWidth * s, grund.naturalHeight * s];
		x.drawImage(grund, (1200 - b) / 2, 0, b, h);
		const licht = x.createRadialGradient(600, 260, 40, 600, 300, 640);
		licht.addColorStop(0, 'rgba(30,200,255,.55)');
		licht.addColorStop(1, 'rgba(2,20,44,.25)');
		x.fillStyle = licht;
		x.fillRect(0, 0, 1200, 640);
		const emblem = await laden(e.emblem);
		for (const f of e.reihe) {
			const [person, stoff] = [await laden(f.person), await laden(f.stoff)];
			const breite = (f.h * e.b) / e.hoehe;
			const [l, o] = [f.x - breite / 2, 640 - f.h * 0.56];
			x.shadowColor = 'rgba(11,212,228,.75)';
			x.shadowBlur = 26;
			x.drawImage(person, l, o, breite, f.h);
			x.shadowBlur = 0;
			x.drawImage(stoff, l, o, breite, f.h);
			const w = (breite * f.m.w) / 100;
			const wh = (w * emblem.naturalHeight) / emblem.naturalWidth;
			x.drawImage(
				emblem,
				l + (breite * f.m.x) / 100 - w / 2,
				o + (f.h * f.m.y) / 100 - wh / 2,
				w,
				wh
			);
		}
		return c;
	},
	{
		grund: daten('static/ardor23/flutlicht.webp'),
		emblem: daten('static/ardor23/emblem.webp'),
		b: FIGUR_BREITE,
		hoehe: FIGUR_HOEHE,
		guete: 0.8,
		reihe: REIHE.map((f) => ({
			...f,
			person: daten(`static/ardor24/f${f.nr}.webp`),
			stoff: daten(`static/ardor24/f${f.nr}-${f.kit.toLowerCase()}.webp`),
			m: figurWappen(f.nr, f.kit)
		}))
	}
);
await browser.close();
