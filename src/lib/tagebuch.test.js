import { describe, expect, it } from 'vitest';
import { letzteWochen, minutenVon, tagebuch } from './tagebuch.js';
import { ersatzText } from './status.js';

const einheit = (extra) => ({
	_id: 'x',
	titel: 'T',
	wochentag: 'Mo',
	dauer: 20,
	ort: 'Zuhause',
	...extra
});

describe('training diary (Paket 08)', () => {
	it('counts real minutes: timer, planned duration, own activity; open and skipped count 0', () => {
		expect(minutenVon(einheit({ status: 'erledigt', istDauer: 17 }))).toBe(17);
		expect(minutenVon(einheit({ status: 'erledigt' }))).toBe(20);
		expect(minutenVon(einheit({ status: 'ersetzt', ersatz: { art: 'turnier', dauer: 35 } }))).toBe(
			35
		);
		expect(minutenVon(einheit({ status: 'ausgelassen' }))).toBe(0);
		expect(minutenVon(einheit({ status: 'offen' }))).toBe(0);
	});

	it('shows 12 weeks: earlier weeks from the history, the current week live, later weeks open', () => {
		const spieler = { verlauf: [{ xp: 40 }, { xp: 0, pause: true }] };
		const t = tagebuch(spieler, [
			einheit({ status: 'erledigt', istDauer: 15, feedback: { bewertung: 'zu-leicht' } }),
			einheit({ _id: 'y', status: 'ersetzt', ersatz: { art: 'turnier', dauer: 35 } })
		]);
		expect(t.wochen).toHaveLength(12);
		expect(t.wochen.slice(0, 4).map((w) => [w.minuten, w.status])).toEqual([
			[40, 'vorbei'],
			[0, 'vorbei'],
			[50, 'aktuell'],
			[0, 'offen']
		]);
		expect(t.wochen[1].pause).toBe(true);
		expect(t.summe).toBe(90);
		expect(t.eintraege.map((e) => [e.text, e.feedback])).toEqual([
			['15 Min. · Zuhause', 'Leicht'],
			['Ersetzt · Privates Turnier · 35 Min.', null]
		]);
	});

	it('gives the trainer the last 4 weeks with status, units and minutes only', () => {
		const spieler = {
			verlauf: [
				{ erledigt: 2, xp: 50 },
				{ erledigt: 0, ausgelassen: 1, xp: 0 },
				{ erledigt: 0, xp: 0, pause: true },
				{ erledigt: 1, xp: 20 }
			],
			saison: { rueckblick: { 1: { text: 'privat' } } }
		};
		const wochen = letzteWochen(spieler, [
			einheit({ status: 'ersetzt', ersatz: { art: 'turnier', dauer: 35, notiz: 'privat' } })
		]);
		expect(wochen).toEqual([
			{ nr: 2, status: 'Ausgelassen', einheiten: 0, minuten: 0, aktuell: false },
			{ nr: 3, status: 'Pause', einheiten: 0, minuten: 0, aktuell: false },
			{ nr: 4, status: 'Trainiert', einheiten: 1, minuten: 20, aktuell: false },
			{ nr: 5, status: 'Trainiert', einheiten: 1, minuten: 35, aktuell: true }
		]);
		expect(JSON.stringify(wochen)).not.toContain('privat');
		expect(letzteWochen({}, [])).toEqual([
			{ nr: 1, status: 'Offen', einheiten: 0, minuten: 0, aktuell: true }
		]);
	});

	it('writes the own activity for the overview as «Privates Turnier · 35 Min.»', () => {
		expect(ersatzText({ art: 'turnier', dauer: 35 }, ' · ')).toBe('Privates Turnier · 35 Min.');
		expect(ersatzText({ art: 'gym', dauer: 60 })).toBe('Gym, 60 Min.');
	});
});
