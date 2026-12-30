// Games and team trainings follow the real calendar date, never the number of stored weeks of a profile.
import { describe, expect, it, vi } from 'vitest';
import { SPIELE, aktuellesSpielId } from './spielplan.js';
import {
	naechstesTeamtraining,
	spieleDieserWoche,
	tagesDetails,
	tageslage,
	teamTageDerWoche,
	wochenStreifen
} from './tageslage.js';

vi.mock('#lib/db.js', () => ({ default: {} }));
const { trainingTermin } = await import('./server/team.js');

const TESTSPIEL = '711975'; // Sunday 21.02.2027
const lage = (heute, iso) =>
	tageslage({ heute, spieleTage: spieleDieserWoche(iso), teamTage: teamTageDerWoche(iso) }).art;

describe('Spiele nach echtem Datum', () => {
	it.each([
		['2026-12-30', TESTSPIEL],
		['2027-01-19', TESTSPIEL],
		['2027-01-31', TESTSPIEL],
		['2027-02-21', TESTSPIEL],
		['2027-02-22', '120126'],
		['2027-06-12', SPIELE.at(-1).id],
		// Sunday after the last game: still the same game (report, vote), from Monday on none
		['2027-06-13', SPIELE.at(-1).id],
		['2027-06-14', null]
	])('%s: gleiches Spiel für alle', (iso, id) => {
		expect(aktuellesSpielId(iso)).toBe(id);
	});

	it('jedes Spiel ist an seinem eigenen Datum das aktuelle', () => {
		for (const s of SPIELE) expect(aktuellesSpielId(s.datum)).toBe(s.id);
	});

	it('Spieltag und Vortag nur am wirklichen Datum', () => {
		expect(lage('So', '2027-01-03')).toBe('ruhetag');
		expect(lage('So', '2027-01-31')).toBe('ruhetag');
		expect(lage('Sa', '2027-02-20')).toBe('spielvortag');
		expect(lage('So', '2027-02-21')).toBe('spieltag');
		expect(lage('So', '2027-02-28')).toBe('ruhetag');
	});

	it('ein Spiel steht nur in seiner Kalenderwoche', () => {
		expect(spieleDieserWoche('2026-12-30')).toEqual([]);
		expect(spieleDieserWoche('2027-02-14')).toEqual([]);
		expect(spieleDieserWoche('2027-02-15').map((s) => s.id)).toEqual([TESTSPIEL]);
		expect(spieleDieserWoche('2027-02-22')).toEqual([]);
	});
});

describe('Teamtrainings nach echtem Datum', () => {
	it('keine vor dem ersten Teamtraining am 19.01.2027', () => {
		expect(teamTageDerWoche('2026-12-30')).toEqual([]);
		expect(teamTageDerWoche('2027-01-17')).toEqual([]);
		expect(teamTageDerWoche('2027-01-18')).toEqual(['Di', 'Do']);
		expect(lage('Do', '2026-12-31')).toBe('ruhetag');
		expect(lage('Di', '2027-01-19')).toBe('teamtraining');
	});

	it('Streifen und Tagesansicht zeigen vor der Saison weder Training noch Spiel', () => {
		const iso = '2026-12-30';
		const info = {
			heute: 'Mi',
			einheiten: [],
			spieleTage: spieleDieserWoche(iso),
			teamTage: teamTageDerWoche(iso)
		};
		expect(new Set(wochenStreifen(info).map((t) => t.art))).toEqual(new Set(['frei']));
		const tage = tagesDetails({ ...info, montag: '2026-12-28' });
		expect(JSON.stringify(tage)).not.toMatch(/Teamtraining|Amriswil/);
	});

	it.each(['2026-12-30', '2027-01-19', '2027-01-20', '2027-01-31', '2027-02-21'])(
		'%s: Spieler und Trainer sehen denselben Termin',
		(iso) => {
			const trainer = naechstesTeamtraining(iso);
			expect(trainingTermin(iso)).toMatchObject({ ...trainer, art: 'training', version: 1 });
			expect(trainingTermin(iso).terminId).toBe(`training-${trainer.datum}`);
		}
	);

	it('am Freitag kommt das Training der nächsten Woche', () => {
		expect(trainingTermin('2027-01-22')).toMatchObject({ datum: '2027-01-26', tag: 'Di' });
	});
});
