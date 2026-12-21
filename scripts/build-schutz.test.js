import { afterEach, describe, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { findeLokaleDateien, schuetzeBuild } from './build-schutz.js';

let projekt;
const datei = (pfad) => {
	mkdirSync(join(projekt, pfad, '..'), { recursive: true });
	writeFileSync(join(projekt, pfad), 'x');
};

afterEach(() => projekt && rmSync(projekt, { recursive: true, force: true }));

describe('Build-Schutz für lokale Bilder', () => {
	it('entfernt lokal/ und videos/ aus den statischen Ausgaben und lässt den Rest stehen', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		datei('build/lokal/ardor/kabine-e-b.png');
		datei('build/videos/uebungen/a.mp4');
		datei('build/fcwb/kits/e.webp');
		datei('.svelte-kit/output/client/lokal/captain.png');
		const { entfernt, uebrig } = schuetzeBuild(projekt);
		expect(uebrig).toEqual([]);
		expect(entfernt).toEqual(['build/lokal', 'build/videos', '.svelte-kit/output/client/lokal']);
		expect(existsSync(join(projekt, 'build/fcwb/kits/e.webp'))).toBe(true);
		expect(existsSync(join(projekt, 'build/lokal'))).toBe(false);
	});

	it('lässt Routen mit gleichem Namen unangetastet (Fehler im ersten Entwurf: /trainer/videos)', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		datei('.svelte-kit/output/server/entries/pages/trainer/videos/_page.server.js');
		datei('build/_app/immutable/nodes/trainer/videos/x.js');
		schuetzeBuild(projekt);
		expect(
			existsSync(join(projekt, '.svelte-kit/output/server/entries/pages/trainer/videos'))
		).toBe(true);
		expect(existsSync(join(projekt, 'build/_app/immutable/nodes/trainer/videos/x.js'))).toBe(true);
	});

	it('listet alle Dateien eines lokalen Ordners', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		datei('build/lokal/a/b/x.png');
		expect(findeLokaleDateien(join(projekt, 'build'))).toEqual(['lokal/a/b/x.png']);
	});

	it('meldet nichts, wenn es keine Ausgabe gibt', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		expect(schuetzeBuild(projekt)).toEqual({ entfernt: [], uebrig: [] });
	});
});
