import { describe, expect, it } from 'vitest';
import {
	UEBUNGEN,
	bibliothek,
	istUebung,
	mitFreigaben,
	url,
	videoFuer,
	videoHinweis,
	vorhandeneDateien,
	zuPruefen
} from './uebungsvideos.js';

describe('trainer releases from the database', () => {
	it('releases or withdraws single clips, the others keep the state of the file', () => {
		const liste = mitFreigaben({ wandliegestuetz: true, hueftbruecke: false });
		expect(liste.map((u) => u.freigabe)).toEqual(['freigegeben', 'freigegeben', 'entwurf']);
		expect(mitFreigaben(undefined).map((u) => u.freigabe)).toEqual(UEBUNGEN.map((u) => u.freigabe));
	});
	it('looks up only the files of the released clip, poster and clip with the same name', () => {
		const nurStuhl = { stuhl: true, 'stuhl-aufstehen': true, wandliegestuetz: false };
		expect(zuPruefen(mitFreigaben({ ...nurStuhl, hueftbruecke: false }))).toEqual([
			'/videos/uebungen/stuhl-aufstehen.mp4',
			'/videos/uebungen/stuhl-aufstehen.webp'
		]);
	});
	it('a released clip without its file keeps the text and says the video follows', () => {
		const b = bibliothek([], mitFreigaben({ hueftbruecke: true }));
		expect(b[2]).toMatchObject({ video: null, hinweis: 'Video folgt.' });
		expect(b[2].kurztext).toBeTruthy();
	});
	it('accepts only ids from the list', () => {
		expect(istUebung('hueftbruecke')).toBe(true);
		expect(istUebung('$set')).toBe(false);
	});
});

const freigegeben = {
	id: 'test',
	titel: 'Test',
	kurztext: 'Text',
	video: 'videos/uebungen/test.mp4',
	poster: 'videos/uebungen/test.webp',
	freigabe: 'freigegeben'
};

describe('exercise list from package 06', () => {
	it('has three exercises with stable ids and text', () => {
		expect(UEBUNGEN.map((u) => u.id)).toEqual([
			'wandliegestuetz',
			'stuhl-aufstehen',
			'hueftbruecke'
		]);
		for (const u of UEBUNGEN) {
			expect(u.titel).toBeTruthy();
			expect(u.kurztext).toBeTruthy();
			expect(u.video).toBe(`videos/uebungen/${u.id}.mp4`);
		}
	});
	it('makes public URLs from the paths', () => {
		expect(url('videos/uebungen/x.mp4')).toBe('/videos/uebungen/x.mp4');
		expect(url('/videos/x.mp4')).toBe('/videos/x.mp4');
	});
});

describe('video only if released and present', () => {
	it('shows no draft clip, even if the file exists', () => {
		const entwurf = { ...freigegeben, freigabe: 'entwurf' };
		expect(videoFuer(entwurf, ['/videos/uebungen/test.mp4'])).toBeNull();
		expect(videoHinweis(entwurf, ['/videos/uebungen/test.mp4'])).toContain(
			'noch nicht vom Trainer'
		);
	});
	it('shows no released clip whose file is missing', () => {
		expect(videoFuer(freigegeben, [])).toBeNull();
		expect(videoHinweis(freigegeben, [])).toBe('Video folgt.');
	});
	it('shows a released clip with its file, the poster only if present', () => {
		expect(videoFuer(freigegeben, ['/videos/uebungen/test.mp4'])).toEqual({
			src: '/videos/uebungen/test.mp4',
			poster: null
		});
		expect(
			videoFuer(freigegeben, ['/videos/uebungen/test.mp4', '/videos/uebungen/test.webp']).poster
		).toBe('/videos/uebungen/test.webp');
		expect(videoHinweis(freigegeben, ['/videos/uebungen/test.mp4'])).toBeNull();
	});
	it('all three clips are released by the trainer (20.12.2026): clip and poster with the same name', () => {
		expect(UEBUNGEN.every((u) => u.freigabe === 'freigegeben' && u.freigabeNotiz)).toBe(true);
		expect(zuPruefen()).toHaveLength(6);
		for (const u of UEBUNGEN) expect(u.poster).toBe(`videos/uebungen/${u.id}.webp`);
		const alle = zuPruefen();
		expect(bibliothek(alle).every((u) => u.video?.poster && u.hinweis === null)).toBe(true);
	});
	it('without the files (online preview) every clip keeps its text guide', () => {
		const b = bibliothek([]);
		expect(b.every((u) => u.video === null && u.kurztext && u.hinweis === 'Video folgt.')).toBe(
			true
		);
	});
});

describe('clips in a build (local folder removed by the build protection)', () => {
	it('reports no clip and asks nothing when the local folder is not served', async () => {
		const liste = mitFreigaben({ wandliegestuetz: true });
		let anfragen = 0;
		const fetch = async () => {
			anfragen++;
			return { ok: true };
		};
		expect(await vorhandeneDateien(fetch, liste, { lokal: false })).toEqual([]);
		expect(anfragen).toBe(0);
		expect((await vorhandeneDateien(fetch, liste)).length).toBeGreaterThan(0);
	});
});
