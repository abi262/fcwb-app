import { describe, expect, it } from 'vitest';
import {
	anzahlInWoche,
	einheitenText,
	nimmtTeil,
	plaetze,
	ranglisteFuer,
	zaehltInWoche
} from './rangliste.js';

const HEUTE = '2027-02-17'; // Wednesday, ISO week 7
const am = (iso) => new Date(iso);
const t = (id, anzahl, name = id) => ({ id, name, anzahl });

describe('Teilnahme', () => {
	it('ist ohne eigene Zustimmung immer aus', () => {
		for (const s of [null, {}, { ardor: {} }, { ardor: { rangliste: {} } }]) {
			expect(nimmtTeil(s)).toBe(false);
		}
		expect(nimmtTeil({ ardor: { rangliste: { an: false } } })).toBe(false);
		expect(nimmtTeil({ ardor: { rangliste: { an: 'ja' } } })).toBe(false);
		expect(nimmtTeil({ ardor: { rangliste: { an: true } } })).toBe(true);
	});
});

describe('Was zählt', () => {
	const plan = { woche: '2027-W07', herkunft: 'plan' };

	it('erledigt und ersetzt zählen gleich, offen und ausgelassen nicht', () => {
		expect(zaehltInWoche({ ...plan, status: 'erledigt' }, HEUTE)).toBe(true);
		expect(zaehltInWoche({ ...plan, status: 'ersetzt' }, HEUTE)).toBe(true);
		expect(zaehltInWoche({ ...plan, status: 'offen' }, HEUTE)).toBe(false);
		expect(zaehltInWoche({ ...plan, status: 'ausgelassen' }, HEUTE)).toBe(false);
	});

	it('die freiwillige Einheit des Plans zählt, selbst eingetragenes Training nicht', () => {
		expect(zaehltInWoche({ ...plan, status: 'erledigt', freiwillig: true }, HEUTE)).toBe(true);
		for (const herkunft of ['frei', 'generator']) {
			expect(
				zaehltInWoche({ status: 'erledigt', woche: '2027-W07', herkunft, freiwillig: true }, HEUTE)
			).toBe(false);
		}
	});

	it('beginnt am Montag neu, nach Schweizer Zeit', () => {
		expect(zaehltInWoche({ ...plan, woche: '2027-W06', status: 'erledigt' }, HEUTE)).toBe(false);
		const vonHand = { status: 'erledigt' };
		// Sunday 23:30 UTC is already Monday 00:30 in Switzerland
		const montag = { ...vonHand, statusGeaendertAm: am('2027-02-14T23:30:00Z') };
		const sonntag = { ...vonHand, statusGeaendertAm: am('2027-02-14T22:30:00Z') };
		expect(zaehltInWoche(montag, HEUTE)).toBe(true);
		expect(zaehltInWoche(sonntag, HEUTE)).toBe(false);
		expect(zaehltInWoche({ ...vonHand, erstelltAm: am('2027-02-16T08:00:00Z') }, HEUTE)).toBe(true);
		expect(zaehltInWoche(vonHand, HEUTE)).toBe(false);
	});

	it('zählt die Einheiten, nicht Minuten oder Feedback', () => {
		const einheiten = [
			{ ...plan, status: 'erledigt', dauer: 90, feedback: {} },
			{ ...plan, status: 'ersetzt', dauer: 5 }
		];
		expect(anzahlInWoche(einheiten, HEUTE)).toBe(2);
		expect(anzahlInWoche(null, HEUTE)).toBe(0);
	});
});

describe('Plätze', () => {
	it('gleich viele Einheiten ergeben den gleichen Platz, danach alphabetisch', () => {
		const r = plaetze([t('c', 2), t('b', 3), t('a', 3), t('d', 1), t('ä', 2)]);
		expect(r.map((x) => [x.name, x.platz])).toEqual([
			['a', 1],
			['b', 1],
			['ä', 3],
			['c', 3],
			['d', 5]
		]);
	});

	it('ohne Einheit gibt es keinen Platz', () => {
		expect(plaetze([t('a', 0)])).toEqual([]);
		expect(ranglisteFuer([t('a', 0)], 'a')).toEqual({ oben: [], eigene: null, zusammen: 0 });
	});

	it('ein Platz ab 4 geht nur an die Person selbst', () => {
		const alle = [t('a', 5), t('b', 4), t('c', 3), t('d', 2), t('e', 1)];
		expect(ranglisteFuer(alle, 'a').eigene).toBeNull();
		expect(ranglisteFuer(alle, 'd').eigene).toMatchObject({ id: 'd', platz: 4 });
		const fremd = ranglisteFuer(alle, 'niemand');
		expect(fremd.oben.map((x) => x.id)).toEqual(['a', 'b', 'c']);
		expect(JSON.stringify(fremd)).not.toMatch(/"(d|e)"/);
		expect(fremd.zusammen).toBe(15);
	});

	it('Einzahl und Mehrzahl', () => {
		expect(einheitenText(1)).toBe('1 Einheit');
		expect(einheitenText(3)).toBe('3 Einheiten');
	});
});
