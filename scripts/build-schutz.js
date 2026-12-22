// Build protection for local pictures (decisions of the project owner, 21.12.2026): personalised character
// pictures, original photos, the club crest (public release not settled), the picture originals and the exercise
// clips stay on this computer only. Paket 23 (22.12.2026): the fictional kits without crest, the coach, the ARDOR
// logo and the season map are public as re-encoded copies in static/ardor23/.
// They live in the git-ignored folders static/lokal/ and static/videos/, so Netlify never gets them.
// Codex review P6: they are now kept out of a build BEFORE anything is copied, and checked afterwards:
//   1. vorher: vite.config.js calls oeffentlicheKopie() for `vite build`. SvelteKit then takes its static
//      files from .svelte-kit/static-oeffentlich/, a COPY of static/ without lokal/ and videos/ (the
//      originals are never moved or deleted). So these files are neither copied nor listed in the server
//      manifest of the build.
//   2. nachher (this script after every `npm run build`): removes such folders at the top level of the
//      static outputs (second safety net) and checks ALL outputs (build/, .svelte-kit/output/, .netlify/):
//        - paths below lokal/ or videos/ at the top level of a static output,
//        - a file with the same content (SHA-256) as any local file, also when renamed or copied elsewhere,
//        - a raster picture embedded as base64 data URI in HTML, JS, CSS or JSON (the app itself only uses
//          SVG data URIs; a raster data URI is most likely a copied picture).
//      Any finding fails the build.
// In `npm run dev` the local pictures are still served from static/ on this computer.
// Run on its own: node scripts/build-schutz.js
import { createHash } from 'node:crypto';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Folders of static/ that must never be published */
export const LOKALE_ORDNER = ['lokal', 'videos'];

/** Static outputs: the publish folder of the Netlify adapter and the client output of SvelteKit */
export const AUSGABEN = ['build', join('.svelte-kit', 'output', 'client')];

/** All outputs that are searched for copies (static, server and Netlify functions) */
export const ALLE_AUSGABEN = ['build', join('.svelte-kit', 'output'), '.netlify'];

/** Where the public copy of static/ is written for a build */
export const OEFFENTLICH = join('.svelte-kit', 'static-oeffentlich');

/** A raster picture as base64 data URI (SVG data URIs of the app itself are allowed) */
export const DATENBILD = /data:image\/(png|jpe?g|webp|gif|avif|bmp);base64,/i;
const TEXT_ENDUNGEN = new Set([
	'.html',
	'.js',
	'.mjs',
	'.cjs',
	'.css',
	'.json',
	'.svg',
	'.txt',
	'.map'
]);

const posix = (pfad) => pfad.split(sep).join('/');

/** All files below `wurzel` as absolute paths (empty when the folder does not exist) */
export function alleDateien(wurzel) {
	const treffer = [];
	if (!existsSync(wurzel)) return treffer;
	const gehe = (pfad) => {
		for (const name of readdirSync(pfad)) {
			const voll = join(pfad, name);
			if (statSync(voll).isDirectory()) gehe(voll);
			else treffer.push(voll);
		}
	};
	gehe(wurzel);
	return treffer;
}

/** All files of the local folders below `wurzel` (relative paths) */
export function findeLokaleDateien(wurzel, ordner = LOKALE_ORDNER) {
	return ordner.flatMap((name) =>
		alleDateien(join(wurzel, name)).map((voll) => posix(relative(wurzel, voll)))
	);
}

/** Remove the local folders at the top level of `wurzel`; returns the removed folder names */
export function entferneLokaleOrdner(wurzel, ordner = LOKALE_ORDNER) {
	return ordner.filter((name) => {
		const voll = join(wurzel, name);
		if (!existsSync(voll)) return false;
		rmSync(voll, { recursive: true, force: true });
		return true;
	});
}

/** 1. vorher: copy static/ without the local folders into the public folder; returns its path */
export function oeffentlicheKopie(projekt = process.cwd()) {
	const quelle = join(projekt, 'static');
	const ziel = join(projekt, OEFFENTLICH);
	rmSync(ziel, { recursive: true, force: true });
	cpSync(quelle, ziel, {
		recursive: true,
		filter: (pfad) => {
			const teil = posix(relative(quelle, pfad)).split('/')[0];
			return !LOKALE_ORDNER.includes(teil);
		}
	});
	return ziel;
}

const hash = (datei) => createHash('sha256').update(readFileSync(datei)).digest('hex');

/** SHA-256 of every local file below static/ (key: hash, value: relative path) */
export function lokaleHashes(projekt = process.cwd()) {
	const hashes = new Map();
	for (const ordner of LOKALE_ORDNER) {
		for (const datei of alleDateien(join(projekt, 'static', ordner))) {
			// empty files would match every empty output file: they hold no picture
			if (statSync(datei).size > 0) hashes.set(hash(datei), posix(relative(projekt, datei)));
		}
	}
	return hashes;
}

/** Search files for copies of local files and for embedded raster pictures.
 *  returns: [{ datei, grund }] with paths relative to `projekt` */
export function pruefeDateien(dateien, hashes, projekt = process.cwd()) {
	const funde = [];
	for (const datei of dateien) {
		const name = posix(relative(projekt, datei));
		if (statSync(datei).size === 0) continue;
		const kopieVon = hashes.get(hash(datei));
		if (kopieVon) funde.push({ datei: name, grund: `gleicher Inhalt wie ${kopieVon}` });
		if (TEXT_ENDUNGEN.has(extname(datei).toLowerCase())) {
			if (DATENBILD.test(readFileSync(datei, 'utf8'))) {
				funde.push({ datei: name, grund: 'eingebettetes Rasterbild (data:image …;base64)' });
			}
		}
	}
	return funde;
}

/** 2. nachher: clean the static outputs and check all outputs below `projekt`.
 *  returns: { entfernt, uebrig, funde } */
export function schuetzeBuild(projekt = process.cwd()) {
	const entfernt = [];
	const uebrig = [];
	for (const ausgabe of AUSGABEN) {
		const wurzel = join(projekt, ausgabe);
		const name = posix(ausgabe);
		entfernt.push(...entferneLokaleOrdner(wurzel).map((p) => `${name}/${p}`));
		uebrig.push(...findeLokaleDateien(wurzel).map((p) => `${name}/${p}`));
	}
	const hashes = lokaleHashes(projekt);
	const dateien = ALLE_AUSGABEN.flatMap((a) => alleDateien(join(projekt, a)));
	const funde = pruefeDateien(dateien, hashes, projekt);
	return { entfernt, uebrig, funde };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const { entfernt, uebrig, funde } = schuetzeBuild();
	const probleme = [
		...uebrig.map((p) => `${p} (lokaler Ordner)`),
		...funde.map((f) => `${f.datei} (${f.grund})`)
	];
	if (probleme.length) {
		console.error('Build-Schutz: lokale Bilder im Build gefunden:\n' + probleme.join('\n'));
		process.exit(1);
	}
	console.log(
		(entfernt.length
			? `Build-Schutz: lokale Ordner entfernt (${entfernt.join(', ')}). `
			: 'Build-Schutz: ') +
			'keine lokalen Bilder, keine Kopien und keine eingebetteten Rasterbilder in den Ausgaben.'
	);
}
