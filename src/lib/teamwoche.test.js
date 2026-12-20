import { describe, expect, it } from 'vitest';
import {
	TEAM_WOCHEN,
	freigegebeneTeamwoche,
	pruefeTeamwoche,
	teamWochenNr,
	teamwocheStatus,
	teamwocheZuWerten,
	teamwocheZumBearbeiten,
	spieleDerWoche,
	teamwochenUebersicht,
	vorlage
} from './teamwoche.js';

describe('games in the team weeks (season start 18.01.2027)', () => {
	it('shows the training game in week 5 and league games in weeks 11 and 12', () => {
		expect(spieleDerWoche(5)).toEqual({
			spiele: ['Trainingsspiel: Sonntag, 21.02.2027, 16:30 Uhr, gegen FC Amriswil 3b'],
			spielwoche: false
		});
		expect(spieleDerWoche(11).spiele[0]).toContain('Meisterschaft: Samstag, 03.04.2027');
		expect(spieleDerWoche(11).spielwoche).toBe(true);
		expect(spieleDerWoche(12).spielwoche).toBe(true);
		expect(spieleDerWoche(1)).toEqual({ spiele: [], spielwoche: false });
		expect(teamwochenUebersicht({})[10].spielwoche).toBe(true);
	});
});

const formular = (werte) => new Map(Object.entries(werte));
const gueltig = {
	schwerpunkt: 'Pressing auf Rückpass',
	hinweis: '',
	dienstag: 'Rondo 5 gegen 2\n\n  Spielform 7 gegen 7  ',
	donnerstag: 'Abschlussspiel'
};

describe('templates (Paket 06)', () => {
	it('has 12 weeks with a focus and team trainings on Tuesday and Thursday', () => {
		expect(TEAM_WOCHEN).toBe(12);
		for (let nr = 1; nr <= 12; nr++) {
			const v = vorlage(nr);
			expect(v.schwerpunkt).toBeTruthy();
			expect(v.dienstag.length).toBeGreaterThan(0);
			expect(v.donnerstag.length).toBeGreaterThan(0);
		}
		expect(vorlage(13)).toBeNull();
	});
	it('reads the week number strictly', () => {
		expect(teamWochenNr('12')).toBe(12);
		for (const x of ['0', '13', 'abc', '', undefined]) expect(teamWochenNr(x)).toBeNull();
	});
});

describe('pruefeTeamwoche', () => {
	it('accepts a valid week and turns the lines into lists (empty lines removed)', () => {
		const r = pruefeTeamwoche(formular(gueltig), 5);
		expect(r.gueltig).toBe(true);
		expect(r.inhalt).toMatchObject({
			titel: 'Gemeinsam anlaufen',
			schwerpunkt: 'Pressing auf Rückpass',
			dienstag: ['Rondo 5 gegen 2', 'Spielform 7 gegen 7'],
			donnerstag: ['Abschlussspiel']
		});
	});
	it('shows an error per field and keeps the values', () => {
		const r = pruefeTeamwoche(
			formular({
				schwerpunkt: 'ab',
				hinweis: 'x'.repeat(201),
				dienstag: '',
				donnerstag: 'a\nb\nc\nd\ne\nf'
			}),
			5
		);
		expect(r.gueltig).toBe(false);
		expect(Object.keys(r.fehler).sort()).toEqual([
			'dienstag',
			'donnerstag',
			'hinweis',
			'schwerpunkt'
		]);
		expect(r.werte.schwerpunkt).toBe('ab');
		expect(r.inhalt).toBeNull();
	});
});

describe('release state', () => {
	const entwurf = { schwerpunkt: 'Neu', hinweis: '', dienstag: ['a'], donnerstag: ['b'] };
	const alt = { schwerpunkt: 'Alt', hinweis: '', dienstag: ['a'], donnerstag: ['b'], am: 'x' };

	it('goes from template to draft to released', () => {
		expect(teamwocheStatus({}, 5)).toBe('vorlage');
		expect(teamwocheStatus({ wochen: { 5: { entwurf } } }, 5)).toBe('entwurf');
		expect(
			teamwocheStatus({ wochen: { 5: { entwurf, freigabe: { ...entwurf, am: 'x' } } } }, 5)
		).toBe('freigegeben');
		expect(teamwocheStatus({ wochen: { 5: { entwurf, freigabe: alt } } }, 5)).toBe('geaendert');
	});
	it('shows players only the released version, never the draft', () => {
		expect(freigegebeneTeamwoche({ wochen: { 5: { entwurf } } }, 5)).toBeNull();
		expect(
			freigegebeneTeamwoche({ wochen: { 5: { entwurf, freigabe: alt } } }, 5).schwerpunkt
		).toBe('Alt');
	});
	it('lets the trainer edit the draft first, then the released version, then the template', () => {
		expect(
			teamwocheZumBearbeiten({ wochen: { 5: { entwurf, freigabe: alt } } }, 5).schwerpunkt
		).toBe('Neu');
		expect(teamwocheZumBearbeiten({ wochen: { 5: { freigabe: alt } } }, 5).schwerpunkt).toBe('Alt');
		expect(teamwocheZuWerten(teamwocheZumBearbeiten({}, 1)).dienstag.split('\n').length).toBe(3);
	});
	it('lists all 12 weeks with a readable state', () => {
		const liste = teamwochenUebersicht({ wochen: { 2: { entwurf } } });
		expect(liste).toHaveLength(12);
		expect(liste[1]).toMatchObject({
			nr: 2,
			schwerpunkt: 'Neu',
			statusLabel: 'Entwurf, nicht freigegeben'
		});
		expect(liste[0].statusLabel).toBe('Vorlage');
	});
});
