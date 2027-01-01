import { describe, expect, it } from 'vitest';
import { bereichAus, steuerzentrale } from './trainerbereich.js';
import { einheitGutschrift, wochenGutschrift } from './kabine.js';
import { naechstesTeamtraining } from './tageslage.js';

const kachel = (daten, id) => steuerzentrale(daten).find((k) => k.id === id);
const termin = { terminId: 's1', gegner: 'FC X', aufgebot: ['a', 'b', 'c'] };

describe('Steuerzentrale (Paket 23)', () => {
	it('sagt fehlende Daten in Worten statt als 0', () => {
		const k = steuerzentrale({ kader: 16 });
		expect(k.map((x) => x.id)).toEqual(['training', 'helfer', 'berichte']);
		expect(k.map((x) => x.wert)).toEqual(['Keines geplant', 'Keine erfasst', 'Nichts offen']);
		expect(k.some((x) => x.wichtig)).toBe(false);
	});

	it('verlangt zuerst ein Aufgebot, vorher gibt es keine Antworten', () => {
		const daten = { termin: { ...termin, aufgebot: [] }, kader: 16 };
		expect(kachel(daten, 'aufgebot')).toMatchObject({ wert: 'Noch offen', wichtig: true });
		expect(kachel(daten, 'bestaetigungen')).toBeUndefined();
	});

	it('zählt Zusagen und fehlende Antworten und führt an die richtige Stelle', () => {
		const daten = { termin, zusammenfassung: { dabei: 1, abwesend: 1, offen: 1 }, kader: 16 };
		expect(kachel(daten, 'verfuegbar')).toMatchObject({ wert: '1 zugesagt' });
		expect(kachel(daten, 'bestaetigungen')).toMatchObject({
			wert: '1',
			wichtig: true,
			href: '/trainer/team?spiel=s1#erinnerung-titel'
		});
	});

	it('meldet unbestätigte Berichte und vergangene Spiele ohne Bericht je einmal', () => {
		const daten = {
			berichte: [
				{ terminId: 's1', bestaetigt: false },
				{ terminId: 's2', bestaetigt: true }
			],
			vergangeneSpiele: [{ id: 's1' }, { id: 's2' }, { id: 's3' }]
		};
		expect(kachel(daten, 'berichte')).toMatchObject({ wert: '2 zu prüfen', wichtig: true });
	});

	it('Planung ist nur mit Freigabe erledigt', () => {
		expect(kachel({ woche: { nr: 5, status: 'Entwurf' } }, 'planung').wichtig).toBe(true);
		expect(kachel({ woche: { nr: 5, status: 'Freigegeben' } }, 'planung').wichtig).toBe(false);
	});
});

describe('Bereiche und Termine', () => {
	it('kennt nur die fünf Bereiche; Meldungen erscheinen beim passenden Formular', () => {
		expect(bereichAus('mannschaft')).toBe('mannschaft');
		expect(bereichAus('x')).toBe('uebersicht');
		expect(bereichAus(null, 'erstellt')).toBe('planung');
		expect(bereichAus(null, 'teamziel')).toBe('organisation');
		expect(bereichAus(null, null, true)).toBe('organisation');
	});

	it('nächstes Teamtraining: Dienstag oder Donnerstag, nie vor dem Trainingsstart', () => {
		expect(naechstesTeamtraining('2026-12-22')).toMatchObject({ datum: '2027-01-19', tag: 'Di' });
		expect(naechstesTeamtraining('2027-01-20')).toMatchObject({ datum: '2027-01-21', tag: 'Do' });
		expect(naechstesTeamtraining('2027-01-22')).toMatchObject({ datum: '2027-01-26', tag: 'Di' });
	});
});

describe('Sichtbare Gutschriften', () => {
	const e = (id, status) => ({ _id: id, status, dauer: 20 });

	it('nennt 20 Saisonpunkte nur für die erste gezählte Einheit der Woche', () => {
		expect(einheitGutschrift({}, [e('a', 'erledigt'), e('b', 'offen')], 'a')).toBe(20);
		expect(einheitGutschrift({}, [e('a', 'erledigt'), e('b', 'erledigt')], 'b')).toBe(0);
		expect(einheitGutschrift({}, [e('a', 'ausgelassen')], 'a')).toBe(0);
	});

	it('Rückblick: 10 Punkte, ohne den Spieler zu verändern', () => {
		const spieler = { saison: { rueckblick: { 1: {} }, quiz: { 1: {} } } };
		expect(wochenGutschrift(spieler, [], 'rueckblick', 1)).toMatchObject({
			plus: 10,
			vorher: 10,
			nachher: 20
		});
		expect(spieler.saison.rueckblick[1]).toBeDefined();
	});
});
