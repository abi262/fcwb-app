// Build protection for local pictures (decision of the project owner, 21.12.2026: personalised character
// pictures, the ARDOR logo, the season map and the exercise clips stay on this computer only).
// `static/lokal/` and `static/videos/` are ignored by git, so Netlify never gets them. But a LOCAL
// `vite build` copies everything in static/ into the static outputs; a manual deploy of that folder would
// publish the pictures. This script runs after every `npm run build` (package.json) and
//   1. removes these two folders at the TOP level of the static outputs (where static/ is copied to;
//      a route like /trainer/videos lives elsewhere and is never touched),
//   2. checks that no such file is left and fails the build otherwise.
// In `npm run dev` the pictures are still served from static/ on this computer.
// Run on its own: node scripts/build-schutz.js
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Folders of static/ that must never be published */
export const LOKALE_ORDNER = ['lokal', 'videos'];

/** Static outputs: the publish folder of the Netlify adapter and the client output of SvelteKit
 *  (used by `vite preview` and copied into build/) */
export const AUSGABEN = ['build', join('.svelte-kit', 'output', 'client')];

/** All files of the local folders below `wurzel` (relative paths) */
export function findeLokaleDateien(wurzel, ordner = LOKALE_ORDNER) {
	const treffer = [];
	const gehe = (pfad) => {
		for (const name of readdirSync(pfad)) {
			const voll = join(pfad, name);
			if (statSync(voll).isDirectory()) gehe(voll);
			else treffer.push(relative(wurzel, voll).split(sep).join('/'));
		}
	};
	for (const name of ordner) {
		if (existsSync(join(wurzel, name))) gehe(join(wurzel, name));
	}
	return treffer;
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

/** Clean all static outputs below `projekt`; returns { entfernt, uebrig } */
export function schuetzeBuild(projekt = process.cwd()) {
	const entfernt = [];
	const uebrig = [];
	for (const ausgabe of AUSGABEN) {
		const wurzel = join(projekt, ausgabe);
		const name = ausgabe.split(sep).join('/');
		entfernt.push(...entferneLokaleOrdner(wurzel).map((p) => `${name}/${p}`));
		uebrig.push(...findeLokaleDateien(wurzel).map((p) => `${name}/${p}`));
	}
	return { entfernt, uebrig };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const { entfernt, uebrig } = schuetzeBuild();
	if (uebrig.length) {
		console.error('Build-Schutz: lokale Dateien im Build gefunden:\n' + uebrig.join('\n'));
		process.exit(1);
	}
	console.log(
		entfernt.length
			? `Build-Schutz: lokale Ordner entfernt (${entfernt.join(', ')}).`
			: 'Build-Schutz: keine lokalen Dateien im Build.'
	);
}
