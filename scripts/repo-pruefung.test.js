import { describe, expect, it } from 'vitest';
import { hatDatenbild, pruefePfade, trenneAusnahmen } from './repo-pruefung.js';

describe('Repo-Prüfung (Codex-Review P6)', () => {
	it('meldet lokale Ordner, Videos und HTML-Prototypen', () => {
		const funde = pruefePfade([
			'static/lokal/spieler.png',
			'docs/screens/lokal/x.png',
			'static/videos/a.mp4',
			'docs/Profil.html',
			'Heute-Variante.html',
			'Trainer.html',
			'static/fcwb/badges/e.svg',
			'src/routes/trainer/videos/+page.svelte'
		]).map((f) => f.datei);
		expect(funde).toEqual([
			'static/lokal/spieler.png',
			'docs/screens/lokal/x.png',
			'static/videos/a.mp4',
			'docs/Profil.html',
			'Heute-Variante.html',
			'Trainer.html'
		]);
	});

	it('trennt die dokumentierten Lighthouse-Berichte als Hinweis ab', () => {
		const { probleme, hinweise } = trenneAusnahmen([
			{ datei: 'docs/lighthouse/live-2026-12-04-start.html', grund: 'eingebettetes Rasterbild' },
			{ datei: 'docs/entwurf.html', grund: 'eingebettetes Rasterbild' }
		]);
		expect(hinweise.map((h) => h.datei)).toEqual(['docs/lighthouse/live-2026-12-04-start.html']);
		expect(probleme.map((p) => p.datei)).toEqual(['docs/entwurf.html']);
	});

	it('erkennt Rasterbilder als Daten-URI, nicht aber SVG', () => {
		expect(hatDatenbild('src="data:' + 'image/jpeg;base64,/9j/4AAQ"')).toBe(true);
		expect(hatDatenbild('url("data:image/svg+xml,%3Csvg")')).toBe(false);
	});
});
