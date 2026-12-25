import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import uebungen from '../../data/uebungen.json';
import { UEBUNGSDETAILS, VIDEOQUELLEN, detailsFuer, umfangAus } from './uebungsdetails.js';

describe('Übungsdetails (Paket 23)', () => {
	it('gibt es für jede Übung der Bibliothek vollständig, ohne unbekannte Ids', () => {
		expect(Object.keys(UEBUNGSDETAILS).sort()).toEqual(uebungen.map((u) => u.id).sort());
		for (const d of Object.values(UEBUNGSDETAILS)) {
			for (const feld of ['aufbau', 'leichter', 'schwerer'])
				expect(d[feld].length).toBeGreaterThan(8);
			expect(d.fehler.length).toBeGreaterThanOrEqual(2);
		}
	});

	it('jedes Bild existiert als gezeichnete Bewegung', () => {
		const quelle = readFileSync('src/lib/components/Bewegungsbild.svelte', 'utf8');
		for (const d of Object.values(UEBUNGSDETAILS)) {
			if (d.bild) expect(quelle).toMatch(new RegExp(`\\t\\t${d.bild}: \\[`));
		}
	});

	it('nennt Videos nur mit Anbieter, Original-Adresse und Prüfdatum', () => {
		for (const v of Object.values(VIDEOQUELLEN)) {
			expect(new URL(v.url)).toMatchObject({
				protocol: 'https:',
				hostname: 'www.fifatrainingcentre.com'
			});
			expect(v.geprueft).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(v.zeigt && v.anbieter && v.sprache).toBeTruthy();
		}
		for (const d of Object.values(UEBUNGSDETAILS))
			if (d.video) expect(VIDEOQUELLEN).toHaveProperty(d.video);
	});

	it('liest Sätze und Wiederholungen aus den Schritten und erfindet keine', () => {
		expect(umfangAus(['3 × 8 Ausfallschritte', '2 × 10 pro Seite', '3 × 8 nochmals'])).toEqual([
			'3 × 8',
			'2 × 10'
		]);
		expect(umfangAus(['3 × 30 Sekunden Stütz'])).toEqual(['3 × 30 Sekunden']);
		expect(umfangAus(['Locker laufen.'])).toEqual([]);
	});

	it('kennt Einheiten ohne Übung nicht', () => {
		expect(detailsFuer(null)).toBeNull();
		expect(detailsFuer('einbeinkraft-zuhause').video.anbieter).toBe('FIFA Training Centre');
	});
});
