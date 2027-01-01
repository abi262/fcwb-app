// Paket 24: builds the full figures in static/ardor24/ from the project's own public pictures.
// Usage: node scripts/figuren-bauen.js [target folder]   (one-off tool, not part of the build; no database)
//        NUR=1 builds only that figure, NUR=0 only the shared pictures (to run parts at the same time)
//
// Why: the portraits (figuren-quellen/portraits.webp) are cut at the top, so the hair of every figure was
// incomplete, and the head was pasted on a flat kit picture. figuren-quellen/kader.webp shows the same eight
// figures complete, from the hair to the boots, but only in the blue base kit. This script combines them:
//   f1.webp … f8.webp        the figure with a plain dark shirt, head sharpened with the portrait
//   f1-e.webp … f8-tw-d.webp the kit that is really worn, laid on the shirt with the folds of the drawing
//   koepfe.webp              the eight heads for small pictures, complete hair
//   sss-fluegel.webp         energy wings of the SSS kit, background effect only
// Nothing is invented: every pixel comes from the three released picture sets.
import { chromium } from '@playwright/test';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const ZIEL = process.argv[2] ?? 'static/ardor24';
const NUR = process.env.NUR;
const Z = 3; // output pixels per pixel of kader.webp

// position of the portrait on the figure, found by correlation of the faces: width, height, left, top
const KOPF = [
	[124.68, 128.88, 97, 15.67],
	[127.98, 130.84, 85.86, 13.39],
	[121.84, 128.6, 92, 13.28],
	[127.07, 130.96, 86.36, 13.73],
	[122.67, 135.23, 92.83, 5.38],
	[126.41, 133.91, 87.88, 10.29],
	[129.46, 134.38, 83.33, 9.1],
	[124.5, 129.5, 93, 12.5]
];

// Landmarks of the shirt: collar point, collar left/right, shoulder l/r, sleeve outside/inside l, sleeve
// inside/outside r, waist l/r, hem l/middle/r. Figures in pixels of kader.webp by pose, kits in percent.
const HAENGEND = [
	[141.4, 131.6],
	[130, 114],
	[187.8, 95.5],
	[88.9, 127],
	[238.6, 117],
	[76.5, 190],
	[104, 196],
	[214, 179],
	[255.6, 171],
	[104, 227],
	[198, 227],
	[93.4, 285],
	[145, 282],
	[209, 277]
];
const VERSCHRAENKT = [
	[149.4, 132],
	[137, 114],
	[193.4, 95.5],
	[97.4, 129],
	[238.6, 115],
	[76.5, 166],
	[111, 172],
	[198, 160],
	[236, 171],
	[110, 219],
	[202, 219],
	[99, 284],
	[148, 279],
	[208.7, 278]
];
const HUEFTE = [
	[145.4, 132],
	[133, 114],
	[190.6, 95.5],
	[91.7, 127],
	[235.8, 113],
	[62.3, 173],
	[93.4, 196],
	[233, 181],
	[267, 148],
	[108.7, 227],
	[193.4, 227],
	[103, 278],
	[145, 277],
	[204.7, 274]
];
const POSE = [
	[VERSCHRAENKT, 149.4, 132],
	[HAENGEND, 141.4, 131.6],
	[HUEFTE, 145.4, 132],
	[HAENGEND, 142.6, 133.5],
	[VERSCHRAENKT, 149, 128],
	[HAENGEND, 144.5, 128.8],
	[HUEFTE, 148, 128],
	[VERSCHRAENKT, 148, 129.5]
];
const SAUM = [0, 0, 0, 2, -1.5, -1, 3, 1]; // hem: vertical shift per figure
const NORMAL = [
	[50, 19.5],
	[41, 6],
	[60, 6],
	[20, 15],
	[81, 15],
	[11.5, 40],
	[27, 46],
	[73, 46],
	[88, 40],
	[30, 60],
	[70, 60],
	[25.5, 89],
	[50, 93.5],
	[75, 89]
];
const HOCH = [
	[50, 17.5],
	[40, 3.5],
	[59.5, 3.5],
	[19, 16],
	[81, 16],
	[10, 41],
	[25, 45.5],
	[75, 45.5],
	[89, 41],
	[30, 60],
	[70, 60],
	[25.5, 91.5],
	[50, 96],
	[74.5, 91.5]
];
const KRISTALL = [
	[50, 20],
	[41, 7],
	[59, 7],
	[20, 17],
	[80, 17],
	[10.5, 41],
	[25, 47],
	[75, 47],
	[89.5, 41],
	[30, 60],
	[70, 60],
	[25, 92],
	[50, 96.5],
	[75, 92]
];
const KITS = {
	e: NORMAL,
	d: NORMAL,
	c: NORMAL,
	b: NORMAL,
	a: HOCH,
	s: NORMAL,
	ss: HOCH,
	sss: KRISTALL,
	'tw-e': NORMAL,
	'tw-d': NORMAL
};

// the prefix is split, so npm run pruefe:repo does not mistake this line for an embedded picture
const bild = (datei) =>
	['data:image/', 'webp;base64,', readFileSync(datei).toString('base64')].join('');

const browser = await chromium.launch();
const seite = await browser.newPage();
await seite.setContent('<!doctype html><title>Figuren</title>');
await seite.evaluate(
	async ({ quellen }) => {
		window.B = {};
		for (const [name, url] of Object.entries(quellen)) {
			const i = new Image();
			i.src = url;
			await i.decode();
			window.B[name] = i;
		}
		window.leinwand = (w, h) => {
			const c = document.createElement('canvas');
			c.width = w;
			c.height = h;
			const x = c.getContext('2d', { willReadFrequently: true });
			x.imageSmoothingQuality = 'high';
			return [c, x];
		};
		window.stufe = (v, a, b) => {
			const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
			return t * t * (3 - 2 * t);
		};
		// thin-plate spline from points a to points b
		window.spline = (a, b) => {
			const n = a.length;
			const u = (r2) => (r2 ? r2 * Math.log(r2) : 0);
			const M = a.map((p, i) => [
				...a.map((q, j) => u((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) + (i === j ? 30 : 0)),
				1,
				p[0],
				p[1],
				b[i][0],
				b[i][1]
			]);
			for (const f of [() => 1, (p) => p[0], (p) => p[1]]) M.push([...a.map(f), 0, 0, 0, 0, 0]);
			const m = n + 3;
			for (let i = 0; i < m; i++) {
				let k = i;
				for (let j = i; j < m; j++) if (Math.abs(M[j][i]) > Math.abs(M[k][i])) k = j;
				[M[i], M[k]] = [M[k], M[i]];
				for (let j = 0; j < m; j++) {
					if (j === i) continue;
					const f = M[j][i] / M[i][i];
					for (let l = i; l < m + 2; l++) M[j][l] -= f * M[i][l];
				}
			}
			const w = M.map((z, i) => [z[m] / z[i], z[m + 1] / z[i]]);
			return (x, y) =>
				[0, 1].map((d) => {
					let s = w[n][d] + w[n + 1][d] * x + w[n + 2][d] * y;
					for (let i = 0; i < n; i++) s += w[i][d] * u((x - a[i][0]) ** 2 + (y - a[i][1]) ** 2);
					return s;
				});
		};
	},
	{
		quellen: {
			kader: bild('scripts/figuren-quellen/kader.webp'),
			portraits: bild('scripts/figuren-quellen/portraits.webp'),
			...Object.fromEntries(
				Object.keys(KITS).map((k) => [k, bild(`static/ardor23/kits/${k}.webp`)])
			)
		}
	}
);

mkdirSync(ZIEL, { recursive: true });
const speichern = (name, url) =>
	writeFileSync(`${ZIEL}/${name}.webp`, Buffer.from(url.split(',')[1], 'base64'));

const wappen = {};
for (let n = 0; n < 8; n++) {
	if (NUR && NUR !== String(n + 1)) continue;
	const [pose, vx, vy] = POSE[n];
	const punkte = pose.map(([x, y], i) => [
		x + vx - pose[0][0],
		i > 10 ? y + SAUM[n] : y + vy - pose[0][1]
	]);
	const erg = await seite.evaluate(
		({ n, Z, kopf, punkte, kits }) => {
			const { B, leinwand, stufe, spline } = window;
			const KW = 313;
			const KH = 627;
			const W = KW * Z;
			const H = KH * Z;
			const [c, x] = leinwand(W, H);
			x.drawImage(B.kader, (n % 4) * 313.5, n > 3 ? 627 : 0, KW, KH, 0, 0, W, H);
			const bildd = x.getImageData(0, 0, W, H);
			const d = bildd.data;

			// 1. cut out the figure: the painted background is a pale haze with a low alpha
			const dichte = d.filter((_, i) => i % 4 === 3);
			for (let i = 0; i < d.length; i += 4) {
				const hell = stufe(Math.min(d[i], d[i + 1], d[i + 2]), 140, 205);
				const haut = d[i] > d[i + 2] + 6;
				const a =
					stufe(d[i + 3], haut ? 178 : 208, haut ? 212 : 238) * (1 - hell) +
					stufe(d[i + 3], 228, 250) * hell;
				if (a < 1 && a > 0) {
					// edge: keep the cyan contour of the drawing, not the pale haze
					d[i] = d[i] * a + 38 * (1 - a);
					d[i + 1] = d[i + 1] * a + 150 * (1 - a);
					d[i + 2] = d[i + 2] * a + 205 * (1 - a);
				}
				d[i + 3] = Math.round(255 * a);
			}

			// 2. shirt area: bluish pixels between the collar and the hem, no skin, no hair
			const V = punkte[0];
			const oben = [
				[0, V[1] + 30],
				[V[0] - 66, V[1] - 2],
				[V[0] - 40, V[1] - 17],
				[V[0] - 11, V[1] - 20],
				[V[0] - 4, V[1] - 8],
				[V[0], V[1] - 9],
				[V[0] + 12, V[1] - 16],
				[V[0] + 38, V[1] - 43],
				[V[0] + 46, V[1] - 42],
				[V[0] + 74, V[1] - 30],
				[V[0] + 99, V[1] - 12],
				[V[0] + 125, V[1] + 14],
				[313, V[1] + 40]
			];
			const linie = (p, X) => {
				for (let i = 1; i < p.length; i++)
					if (X <= p[i][0]) {
						const t = (X - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
						return p[i - 1][1] + t * (p[i][1] - p[i - 1][1]);
					}
				return p.at(-1)[1];
			};
			// hem: above the landmark line everything is shirt; in the strip around it only the bright blue or
			// white fabric, because the shorts are darker
			const [hl, hm, hr] = punkte.slice(11);
			const saumY = (X) => linie([[0, hl[1] + 1], hl, hm, hr, [313, hr[1] - 1]], X);

			const maske = new Float32Array(W * H);
			const schatten = new Float32Array(W * H);
			for (let j = 0; j < H; j++) {
				const Y = j / Z;
				if (Y < V[1] - 50 || Y > 300) continue;
				for (let i = 0; i < W; i++) {
					const q = j * W + i;
					const [r, g, b, a] = [d[q * 4], d[q * 4 + 1], d[q * 4 + 2], d[q * 4 + 3]];
					if (a < 8) continue;
					const X = i / Z;
					const rand = Math.min(stufe(Y - linie(oben, X), -0.7, 0.7), saumY(X) + 9 > Y ? 1 : 0);
					if (!rand) continue;
					// blue fabric or its white streaks; skin and brown hair have more red than blue
					let stoff = Math.max(
						stufe(b - r, 0, 26),
						stufe(Math.min(r, g), 120, 165) * stufe(b - r, -8, 2)
					);
					const weiss = stufe(Math.min(r, g, b), 130, 175); // white streak of the old shirt, not the haze
					stoff *= stufe(dichte[q], 236 - 24 * weiss, 248 - 24 * weiss);
					if (Y > saumY(X) - 5) {
						if (X < hl[0] - 2 || X > hr[0] + 2) continue;
						stoff *= Math.max(stufe(b, 98, 130), stufe(Y - saumY(X) + 1, 0, -2));
					}
					// cyan contour of the drawing stays, it frames the figure
					const kontur =
						stufe(g - r, 45, 90) *
						stufe(g, 105, 165) *
						stufe(b - r, 60, 110) *
						stufe(210 - r, 0, 60);
					maske[q] = rand * stoff * (1 - 0.8 * kontur);
					schatten[q] = b;
				}
			}

			// 3. sharper head: the portrait shows the same drawing in a higher resolution. Its hair is cut at
			//    the top, so the complete hair of kader.webp stays there and fades into the portrait.
			const T = 443.5;
			const [kb, kh, kx, ky] = kopf.map((v) => v * Z);
			const [, y2] = leinwand(W, H);
			y2.drawImage(B.portraits, (n % 4) * T, (n > 3 ? 1 : 0) * T, T, T, kx, ky, kb, kh);
			const p = y2.getImageData(0, 0, W, H).data;
			for (let j = Math.floor(ky); j < V[1] * Z; j++) {
				for (let i = Math.floor(kx); i < kx + kb; i++) {
					const q = (j * W + i) * 4;
					if (!p[q + 3] || !d[q + 3]) continue;
					const u = (i - kx) / kb;
					const v = (j - ky) / kh;
					const seite = Math.min(stufe(u, 0.02, 0.1), stufe(1 - u, 0.02, 0.1));
					const frei = 1 - stufe(j / Z - linie(oben, i / Z), -3.5, -0.5);
					let innen = 1;
					for (const [dx, dy] of [
						[-5, 0],
						[5, 0],
						[0, -5],
						[0, 5],
						[-9, 0],
						[9, 0],
						[0, -9]
					])
						innen = Math.min(innen, (d[((j + dy) * W + i + dx) * 4 + 3] ?? 0) / 255);
					const t = stufe(v, 0.05, 0.13) * seite * frei * innen;
					if (!t) continue;
					for (let k = 0; k < 3; k++) d[q + k] = d[q + k] * (1 - t) + p[q + k] * t;
				}
			}

			// 4. base picture: plain dark shirt, so a missing kit never looks like a wrong kit
			const basis = new ImageData(new Uint8ClampedArray(d), W, H);
			for (let q = 0; q < maske.length; q++) {
				if (!maske[q]) continue;
				const s = Math.min(1, schatten[q] / 205);
				const f = [22 + 26 * s, 34 + 40 * s, 62 + 58 * s];
				for (let k = 0; k < 3; k++)
					basis.data[q * 4 + k] = d[q * 4 + k] * (1 - maske[q]) + f[k] * s * maske[q];
			}
			x.putImageData(basis, 0, 0);
			const bilder = { [`f${n + 1}`]: c.toDataURL('image/webp', 0.86) };

			// 5. the kits: warped to the pose, darkened with the folds and outlines of the drawing
			const wappen = {};
			for (const [name, ziele] of Object.entries(kits)) {
				const M = 640;
				const [, kx2] = leinwand(M, M);
				// trim the ragged cut edge of the kit picture, then continue its colours smoothly outwards:
				// no holes and no second outline at sleeves and hem
				const [rand, rx] = leinwand(M, M);
				rx.drawImage(B[name], 0, 0, M, M);
				const rd = rx.getImageData(0, 0, M, M);
				const alpha = rd.data.filter((_, i) => i % 4 === 3);
				for (let q = 0; q < M * M; q++) {
					let min = alpha[q];
					for (const e of [2, 5, 8])
						for (const o of [-e, e, -e * M, e * M]) min = Math.min(min, alpha[q + o] ?? 0);
					rd.data[q * 4 + 3] = min > 200 ? 255 : 0;
				}
				rx.putImageData(rd, 0, 0);
				for (const g of [10, 20, 40, 80, 160, 320]) {
					const [k, kx] = leinwand(g, g);
					kx.drawImage(rand, 0, 0, g, g);
					const kd = kx.getImageData(0, 0, g, g);
					for (let i = 3; i < kd.data.length; i += 4) kd.data[i] = kd.data[i] > 12 ? 255 : 0;
					kx.putImageData(kd, 0, 0);
					kx2.drawImage(k, 0, 0, M, M);
				}
				kx2.drawImage(rand, 0, 0);
				const kd = kx2.getImageData(0, 0, M, M).data;
				const nach = spline(punkte, ziele);
				const aus = new ImageData(W, H);
				for (let j = 0; j < H; j++)
					for (let i = 0; i < W; i++) {
						const q = j * W + i;
						if (maske[q] < 0.01) continue;
						const [u, v] = nach(i / Z, j / Z).map((w) =>
							Math.min(M - 2, Math.max(0, (w / 100) * M - 0.5))
						);
						const [a, b] = [u | 0, v | 0];
						const [fu, fv] = [u - a, v - b];
						let summe = 0;
						const f = [0, 0, 0];
						for (const [e, g, w] of [
							[0, 0, (1 - fu) * (1 - fv)],
							[1, 0, fu * (1 - fv)],
							[0, 1, (1 - fu) * fv],
							[1, 1, fu * fv]
						]) {
							const o = ((b + g) * M + a + e) * 4;
							const wa = (w * kd[o + 3]) / 255;
							summe += wa;
							for (let k = 0; k < 3; k++) f[k] += wa * kd[o + k];
						}
						const s = Math.min(1.06, schatten[q] / 200);
						const hell = name === 'ss' || name === 'sss'; // light kits: softer folds, never black blots
						const tiefe = hell ? 0.86 : 0.74;
						const roh =
							s < 0.42 ? (s / 0.42) ** 0.75 * tiefe : tiefe + ((s - 0.42) / 0.64) * (1.03 - tiefe);
						const licht = hell ? Math.max(roh, 0.42 + 0.5 * s) : roh;
						for (let k = 0; k < 3; k++)
							aus.data[q * 4 + k] = summe > 0.05 ? (f[k] / summe) * licht : 0;
						aus.data[q * 4 + 3] = 255 * maske[q] * Math.min(1, summe * 1.5);
					}
				x.putImageData(aus, 0, 0);
				bilder[`f${n + 1}-${name}`] = c.toDataURL('image/webp', 0.82);
				// where a point of the kit picture (percent) lies on the figure (percent of the picture)
				const zur = spline(ziele, punkte);
				wappen[name] = (([X, Y]) => [+((X / KW) * 100).toFixed(1), +((Y / KH) * 100).toFixed(1)])(
					zur(
						name === 'sss' ? 63.7 : ['a', 'ss'].includes(name) ? 64 : 63,
						name === 'sss' ? 30.4 : ['a', 'ss'].includes(name) ? 28 : 27
					)
				);
			}
			return { bilder, wappen };
		},
		{ n, Z, kopf: KOPF[n], punkte, kits: KITS }
	);
	for (const [name, url] of Object.entries(erg.bilder)) speichern(name, url);
	wappen[`f${n + 1}`] = erg.wappen;
	console.log(`f${n + 1}`, JSON.stringify(erg.wappen));
}

if (!NUR || NUR === '0') {
	const rest = await seite.evaluate(() => {
		const { B, leinwand, stufe } = window;
		// energy wings: only the light around the SSS shirt (dark parts become transparent)
		const M = 640;
		const [c, x] = leinwand(M, M);
		x.drawImage(B.sss, 0, 0, M, M);
		const b = x.getImageData(0, 0, M, M);
		const [, h] = leinwand(M, M);
		h.filter = 'blur(7px)';
		h.fill(
			new Path2D(
				'M224 28L416 28L520 82L590 290L494 312L470 420L500 600L140 600L170 420L146 312L50 290L120 82Z'
			)
		);
		const innen = h.getImageData(0, 0, M, M).data;
		for (let i = 0; i < b.data.length; i += 4) {
			const hell = Math.max(b.data[i], b.data[i + 1], b.data[i + 2]) / 255;
			for (let k = 0; k < 3; k++)
				b.data[i + k] = Math.min(255, b.data[i + k] / Math.max(hell, 0.05));
			const oben = 1 - stufe(Math.floor(i / 4 / M), 230, 300);
			b.data[i + 3] *= stufe(hell, 0.1, 0.95) * (1 - innen[i + 3] / 255) * oben;
		}
		x.putImageData(b, 0, 0);
		return c.toDataURL('image/webp', 0.86);
	});
	speichern('sss-fluegel', rest);
}

// heads for small pictures: square part of the figures, needs all eight of them
if (Array.from({ length: 8 }, (_, n) => `${ZIEL}/f${n + 1}.webp`).every((f) => existsSync(f))) {
	const figuren = Array.from({ length: 8 }, (_, n) => bild(`${ZIEL}/f${n + 1}.webp`));
	speichern(
		'koepfe',
		await seite.evaluate(async (figuren) => {
			const T = 360;
			const [c, x] = window.leinwand(4 * T, 2 * T);
			for (const [n, url] of figuren.entries()) {
				const i = new Image();
				i.src = url;
				await i.decode();
				x.drawImage(i, 82 * 3, 0, 146 * 3, 146 * 3, (n % 4) * T, n > 3 ? T : 0, T, T);
			}
			return c.toDataURL('image/webp', 0.86);
		}, figuren)
	);
}
await browser.close();
