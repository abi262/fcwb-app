import { describe, expect, it } from 'vitest';
import { UEBUNGEN, bibliothek, url, videoFuer, videoHinweis, zuPruefen } from './uebungsvideos.js';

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
	it('currently: all clips are drafts, so the page shows text only and checks no file', () => {
		expect(zuPruefen()).toEqual([]);
		const b = bibliothek([]);
		expect(b.every((u) => u.video === null && u.kurztext)).toBe(true);
	});
});
