// Smaller copies of the kit pictures for cards and lists (Paket 29): 640 px → 480 px.
// Usage: node scripts/kits-verkleinern.js   (one-off tool, not part of the build; no database)
// The cards show a kit at most 202 px wide (151 px on a phone), so 480 px are enough for screens with a
// pixel ratio of 3 on a phone. The originals stay untouched and are still used wherever a kit is shown large.
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';

const ORDNER = 'static/ardor23/kits/';
const BREITE = 480;

const browser = await chromium.launch();
const seite = await browser.newPage();
for (const datei of readdirSync(ORDNER).filter((d) => /^[a-z-]+\.webp$/.test(d))) {
	const quelle = [
		'data:image/',
		'webp;base64,',
		readFileSync(ORDNER + datei).toString('base64')
	].join('');
	const bild = await seite.evaluate(
		async ([src, breite]) => {
			const img = new Image();
			img.src = src;
			await img.decode();
			const c = document.createElement('canvas');
			c.width = c.height = breite;
			const ctx = c.getContext('2d');
			ctx.imageSmoothingQuality = 'high';
			ctx.drawImage(img, 0, 0, breite, breite);
			return c.toDataURL('image/webp', 0.86);
		},
		[quelle, BREITE]
	);
	const ziel = ORDNER + datei.replace('.webp', `-${BREITE}.webp`);
	writeFileSync(ziel, Buffer.from(bild.split(',')[1], 'base64'));
	console.log(ziel, statSync(ORDNER + datei).size, '→', statSync(ziel).size);
}
await browser.close();
