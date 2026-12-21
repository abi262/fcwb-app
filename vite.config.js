import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { oeffentlicheKopie } from './scripts/build-schutz.js';

export default defineConfig(({ command }) => ({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode (Svelte 5) for the project, except for libraries.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Codex review P6: a build takes its static files from a copy of static/ WITHOUT the local
			// folders lokal/ and videos/ (scripts/build-schutz.js), so local pictures are never copied into a
			// build or listed in its manifest. `npm run dev` keeps using static/ with the local pictures.
			files: { assets: command === 'build' ? oeffentlicheKopie() : 'static' },
			// Netlify adapter, configured as in the course tutorial (SW07).
			adapter: adapter({
				edge: false,
				split: false,
				publish: 'build'
			})
		})
	]
}));
