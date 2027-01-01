import { afterEach, describe, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import {
	findeLokaleDateien,
	lokaleHashes,
	oeffentlicheKopie,
	pruefeDateien,
	schuetzeBuild
} from './build-schutz.js';

let projekt;
// built at runtime, so this test file itself contains no raster data URI (npm run pruefe:repo)
const RASTER = (art) => ['data:image/', art, ';base64,'].join('');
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
		expect(schuetzeBuild(projekt)).toEqual({ entfernt: [], uebrig: [], funde: [] });
	});
});

describe('Build-Schutz vorher und nachher (Codex-Review P6)', () => {
	const mitInhalt = (pfad, inhalt) => {
		mkdirSync(join(projekt, pfad, '..'), { recursive: true });
		writeFileSync(join(projekt, pfad), inhalt);
	};

	it('kopiert static/ ohne lokal/ und videos/ und lässt die Originale stehen', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		mitInhalt('static/favicon.svg', '<svg/>');
		mitInhalt('static/fcwb/badges/e.svg', '<svg/>');
		mitInhalt('static/lokal/spieler.png', 'PNG-persoenlich');
		mitInhalt('static/videos/a.mp4', 'MP4');
		const ziel = oeffentlicheKopie(projekt);
		expect(existsSync(join(ziel, 'favicon.svg'))).toBe(true);
		expect(existsSync(join(ziel, 'fcwb/badges/e.svg'))).toBe(true);
		expect(existsSync(join(ziel, 'lokal'))).toBe(false);
		expect(existsSync(join(ziel, 'videos'))).toBe(false);
		// the originals stay untouched
		expect(existsSync(join(projekt, 'static/lokal/spieler.png'))).toBe(true);
		expect(existsSync(join(projekt, 'static/videos/a.mp4'))).toBe(true);
	});

	it('findet eine umbenannte Kopie eines lokalen Bildes irgendwo in den Ausgaben', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		mitInhalt('static/lokal/fcwb/vereinswappen.png', 'WAPPEN-BYTES');
		mitInhalt('.netlify/functions-internal/x/bild-123.png', 'WAPPEN-BYTES');
		mitInhalt('build/_app/immutable/assets/anders.png', 'ANDERES-BILD');
		const { funde } = schuetzeBuild(projekt);
		expect(funde).toEqual([
			{
				datei: '.netlify/functions-internal/x/bild-123.png',
				grund: 'gleicher Inhalt wie static/lokal/fcwb/vereinswappen.png'
			}
		]);
	});

	it('findet eingebettete Rasterbilder, erlaubt aber SVG-Daten-URIs', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		mitInhalt('build/index.html', '<img src="' + RASTER('png') + 'iVBORw0KGgo">');
		mitInhalt('build/_app/a.css', 'x{background:url("data:image/svg+xml,%3Csvg%3E")}');
		mitInhalt('.svelte-kit/output/server/b.js', 'const b = "' + RASTER('webp') + 'UklGR"');
		const funde = schuetzeBuild(projekt).funde.map((f) => f.datei);
		expect(funde).toEqual(['build/index.html', '.svelte-kit/output/server/b.js']);
	});

	it('kennt die Hashes aller lokalen Dateien', () => {
		projekt = mkdtempSync(join(tmpdir(), 'fcwb-build-'));
		mitInhalt('static/lokal/a.png', 'A');
		mitInhalt('static/videos/b.mp4', 'B');
		mitInhalt('static/lokal/leer.png', '');
		expect([...lokaleHashes(projekt).values()].sort()).toEqual([
			'static/lokal/a.png',
			'static/videos/b.mp4'
		]);
		expect(pruefeDateien([], lokaleHashes(projekt), projekt)).toEqual([]);
	});
});
