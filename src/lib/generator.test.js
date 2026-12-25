import { describe, expect, it } from 'vitest';
import uebungen from '../../data/uebungen.json' with { type: 'json' };
import { kurzDauer, ohneGeraet, trainingVorschlag } from './generator.js';

const basis = {
	uebungen,
	profil: { position: 'fluegel', niveau: 'fit' },
	kategorie: 'antritt',
	dauer: 30,
	ort: 'draussen',
	tag: 'Mi'
};

describe('Trainingsgenerator', () => {
	it('stellt eine passende freiwillige Einheit zusammen', () => {
		const r = trainingVorschlag(basis);
		expect(r.modus).toBe('normal');
		expect(r.uebung.kategorie).toBe('antritt');
		expect(r.uebung.orte).toContain('draussen');
		expect(r.dauer).toBeLessThanOrEqual(30);
	});

	it('vor dem Spiel und am Spieltag nur Erholung', () => {
		for (const tag of ['Sa', 'So']) {
			const r = trainingVorschlag({ ...basis, tag, spieleTage: [{ tag: 'So' }] });
			expect(r.modus).toBe('erholung');
			expect(r.uebung.kategorie).toBe('praevention');
			expect(r.uebung.niveau).toBe('einstieg');
			expect(r.dauer).toBeLessThanOrEqual(15);
		}
		expect(trainingVorschlag({ ...basis, tag: 'Do', spieleTage: [{ tag: 'So' }] }).modus).toBe(
			'normal'
		);
	});

	it('nach zwei freiwilligen Einheiten keine weitere', () => {
		const r = trainingVorschlag({ ...basis, freiwilligDieseWoche: 2 });
		expect(r).toMatchObject({ modus: 'genug', uebung: null });
	});

	it('ohne Material nur Übungen ohne Geräte, sonst ein klarer Hinweis', () => {
		const r = trainingVorschlag({
			...basis,
			kategorie: 'kraft-rumpf',
			ort: 'zuhause',
			material: 'ohne'
		});
		expect(r.uebung && ohneGeraet(r.uebung)).toBe(true);
		const leer = trainingVorschlag({
			...basis,
			ort: 'gym',
			kategorie: 'antritt',
			dauer: 10,
			material: 'ohne'
		});
		expect(['leer', 'normal']).toContain(leer.modus);
		if (leer.modus === 'leer') expect(leer.grund).toMatch(/keine Übung/);
	});

	it('Kurzversion halbiert die Dauer', () => {
		expect(kurzDauer(20)).toBe(10);
		expect(kurzDauer(15)).toBe(10);
		expect(kurzDauer(5)).toBe(5);
	});
});
