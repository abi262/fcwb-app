// Paket 21: introduction, roles in the defence, quiz feedback and days until a date
import { describe, expect, it } from 'vitest';
import { ersatzVorschlaege } from './aufstellung.js';
import {
	STARTPROFIL,
	einfuehrungOffen,
	einfuehrungSchritt,
	willkommenOffen,
	naechsterSchritt
} from './einfuehrung.js';
import { wochenGutschrift } from './kabine.js';
import { positionText } from './planung.js';
import { tageBis } from './trainerbereich.js';
import { pruefeProfil } from './validation.js';

const formular = (werte) => {
	const f = new FormData();
	for (const [k, v] of Object.entries(werte)) for (const x of [v].flat()) f.append(k, x);
	return f;
};

describe('Kurzes Willkommen beim Beispielprofil (F-B1)', () => {
	it('erscheint nur in der Demo eines Beispielprofils und nur bis zum Schliessen', () => {
		expect(willkommenOffen({})).toBe(false);
		expect(willkommenOffen({ demo: { vorlage: 'neu' } })).toBe(false);
		expect(willkommenOffen({ demo: { vorlage: 'fluegel' } })).toBe(true);
		expect(
			willkommenOffen({ demo: { vorlage: 'fluegel' }, ardor: { einfuehrung: { fertig: true } } })
		).toBe(false);
	});
});

describe('Einführung', () => {
	it('zeigt Schritte nach dem Profil erst mit Profil', () => {
		expect(einfuehrungSchritt({ profil: null })).toBe('willkommen');
		expect(einfuehrungSchritt({ profil: null }, 'karte')).toBe('profil');
		expect(einfuehrungSchritt({ profil: STARTPROFIL }, 'karte')).toBe('karte');
		expect(einfuehrungSchritt({ profil: STARTPROFIL }, 'gibt-es-nicht')).toBe('willkommen');
	});
	it('macht beim gespeicherten Schritt weiter und endet nach der Karte', () => {
		const spieler = { profil: STARTPROFIL, ardor: { einfuehrung: { schritt: 'figur' } } };
		expect(einfuehrungSchritt(spieler)).toBe('figur');
		expect(naechsterSchritt('figur')).toBe('karte');
		expect(naechsterSchritt('karte')).toBeNull();
	});
	it('wird nur in einer neuen Demo angeboten', () => {
		const demo = { vorlage: 'neu' };
		expect(einfuehrungOffen({ profil: STARTPROFIL })).toBeNull();
		expect(einfuehrungOffen({ profil: STARTPROFIL, demo: { vorlage: 'torwart' } })).toBeNull();
		expect(einfuehrungOffen({ profil: STARTPROFIL, demo })).toEqual({ nr: 1, anzahl: 6 });
		expect(
			einfuehrungOffen({ profil: STARTPROFIL, demo, ardor: { einfuehrung: { fertig: true } } })
		).toBeNull();
	});
	it('nutzt beim Überspringen ein gültiges Profil', () => {
		expect(pruefeProfil(formular(STARTPROFIL))).toMatchObject({
			gueltig: true,
			profil: STARTPROFIL
		});
	});
});

describe('Rolle in der Abwehr', () => {
	const basis = { orte: 'zuhause', niveau: 'mittel', fokus: 'gemischt' };
	it('ist freiwillig und gilt nur für die Verteidigung', () => {
		const profil = (w) => pruefeProfil(formular({ ...basis, ...w }));
		expect(profil({ position: 'verteidigung', unterrolle: 'innen' }).profil.unterrolle).toBe(
			'innen'
		);
		expect(profil({ position: 'verteidigung' }).gueltig).toBe(true);
		expect(profil({ position: 'verteidigung' }).profil).not.toHaveProperty('unterrolle');
		expect(profil({ position: 'sturm', unterrolle: 'innen' }).profil).not.toHaveProperty(
			'unterrolle'
		);
		expect(profil({ position: 'verteidigung', unterrolle: 'libero' }).gueltig).toBe(false);
	});
	it('erscheint als Text; ältere Profile bleiben gleich', () => {
		expect(positionText({ position: 'verteidigung', unterrolle: 'aussen' })).toBe(
			'Aussenverteidigung'
		);
		expect(positionText({ position: 'verteidigung' })).toBe('Verteidigung');
		expect(positionText({ position: 'sturm', unterrolle: 'innen' })).toBe('Sturm');
		expect(positionText(null)).toBeNull();
	});
	it('ordnet Ersatzvorschläge, schliesst aber niemanden aus', () => {
		const spieler = [
			{ id: 'a', name: 'A', position: 'verteidigung', unterrolle: 'aussen' },
			{ id: 'b', name: 'B', position: 'verteidigung' },
			{ id: 'c', name: 'C', position: 'verteidigung', unterrolle: 'flexibel' },
			{ id: 'd', name: 'D', position: 'verteidigung', unterrolle: 'innen' }
		];
		const reihe = (spotId) =>
			ersatzVorschlaege({
				spotId,
				formation: '4-3-3',
				spots: {},
				spieler,
				aufgebot: ['a', 'b', 'c', 'd'],
				antworten: { a: 'dabei', b: 'dabei', c: 'dabei', d: 'dabei' }
			}).map((v) => v.id);
		expect(reihe('iv1')).toEqual(['d', 'c', 'b', 'a']);
		expect(reihe('lv')).toEqual(['a', 'c', 'b', 'd']);
	});
});

describe('Quiz-Rückmeldung', () => {
	it('zeigt genau die Punkte dieses Quiz aus der einen Quelle', () => {
		const spieler = { verlauf: [], saison: { quiz: { 1: { antworten: {} } } } };
		expect(wochenGutschrift(spieler, [], 'quiz', 1)).toMatchObject({
			plus: 10,
			vorher: 0,
			nachher: 10
		});
		expect(spieler.saison.quiz[1]).toBeDefined();
	});
});

describe('Tage bis zu einem Datum', () => {
	it('nennt heute, morgen und die Anzahl Tage', () => {
		expect(tageBis('2026-12-22', '2026-12-22')).toBe('heute');
		expect(tageBis('2026-12-23', '2026-12-22')).toBe('morgen');
		expect(tageBis('2027-01-02', '2026-12-22')).toBe('in 11 Tagen');
		expect(tageBis('2026-12-21', '2026-12-22')).toBeNull();
	});
});
