import { describe, expect, it } from 'vitest';
import {
	abstimmungErgebnis,
	bestaetigungNoetig,
	countdown,
	darfAntworten,
	pruefeAnkuendigung,
	pruefeAufstellung,
	pruefeRueckmeldung,
	pruefeSpielbericht,
	pruefeZeitaenderung,
	reaktionenZaehlen,
	sichtbareRueckmeldung,
	statistik,
	umfrageErgebnis,
	waehlerSchluessel,
	berichtNachKorrektur,
	TRAINERTEAM,
	zusammenfassung
} from './teamlogik.js';

const form = (werte) => {
	const f = new FormData();
	for (const [k, v] of Object.entries(werte)) {
		for (const x of [v].flat()) f.append(k, x);
	}
	return f;
};

describe('Aufgebot und Rückmeldung', () => {
	it('Teamtraining für alle, Spiel nur mit Aufgebot', () => {
		expect(darfAntworten({ art: 'training' }, 'a')).toBe(true);
		expect(darfAntworten({ art: 'spiel', aufgebot: ['a'] }, 'a')).toBe(true);
		expect(darfAntworten({ art: 'spiel', aufgebot: ['a'] }, 'b')).toBe(false);
		expect(darfAntworten({ art: 'spiel', aufgebot: null }, 'a')).toBe(false);
		expect(darfAntworten(null, 'a')).toBe(false);
	});

	it('verlangt Uhrzeit bei verspätet und Grund bei abwesend', () => {
		expect(pruefeRueckmeldung(form({ antwort: 'dabei' })).gueltig).toBe(true);
		expect(pruefeRueckmeldung(form({ antwort: 'vielleicht' })).gueltig).toBe(false);
		// inherited names of every object are no valid choice
		expect(pruefeRueckmeldung(form({ antwort: 'toString' })).gueltig).toBe(false);
		expect(pruefeRueckmeldung(form({ antwort: 'abwesend', grund: 'constructor' })).gueltig).toBe(
			false
		);
		expect(pruefeRueckmeldung(form({ antwort: 'verspaetet', uhrzeit: '25:00' })).gueltig).toBe(
			false
		);
		expect(
			pruefeRueckmeldung(form({ antwort: 'verspaetet', uhrzeit: '19:45' })).rueckmeldung
		).toEqual({
			antwort: 'verspaetet',
			uhrzeit: '19:45',
			grund: null
		});
		expect(pruefeRueckmeldung(form({ antwort: 'abwesend' })).gueltig).toBe(false);
		expect(pruefeRueckmeldung(form({ antwort: 'abwesend', grund: 'Knie kaputt' })).gueltig).toBe(
			false
		);
		expect(
			pruefeRueckmeldung(form({ antwort: 'abwesend', grund: 'arbeit' })).rueckmeldung.grund
		).toBe('arbeit');
	});

	it('Absagegrund nur für Trainer sichtbar', () => {
		const r = { spielerId: 'a', antwort: 'abwesend', grund: 'gesundheit' };
		expect(sichtbareRueckmeldung(r)).not.toHaveProperty('grund');
		expect(JSON.stringify(sichtbareRueckmeldung(r))).not.toContain('gesundheit');
		expect(sichtbareRueckmeldung(r, { trainer: true })).toMatchObject({
			grund: 'gesundheit',
			grundLabel: 'Gesundheit (ohne Details)'
		});
	});

	it('nach einer Terminänderung erneut bestätigen', () => {
		expect(bestaetigungNoetig({ antwort: 'dabei', version: 1 }, 2)).toBe(true);
		expect(bestaetigungNoetig({ antwort: 'dabei', version: 2 }, 2)).toBe(false);
		expect(bestaetigungNoetig(null, 2)).toBe(false);
		const z = zusammenfassung(
			[
				{ spielerId: 'a', antwort: 'dabei', version: 2 },
				{ spielerId: 'b', antwort: 'abwesend', version: 2 },
				{ spielerId: 'c', antwort: 'dabei', version: 1 }
			],
			['a', 'b', 'c', 'd'],
			2
		);
		expect(z).toMatchObject({ dabei: 1, abwesend: 1, erneut: 1, offen: 1, offenIds: ['c', 'd'] });
	});

	it('prüft Zeitänderungen', () => {
		expect(pruefeZeitaenderung(form({ zeit: '17:00', grund: 'Platz belegt' })).gueltig).toBe(true);
		expect(pruefeZeitaenderung(form({ zeit: '17', grund: 'x' })).gueltig).toBe(false);
		expect(pruefeZeitaenderung(form({ zeit: '17:00', grund: ' ' })).gueltig).toBe(false);
	});
});

describe('Ankündigungen', () => {
	it('Text nötig, Umfrage mit 2 bis 4 Antworten, Längen begrenzt', () => {
		expect(pruefeAnkuendigung(form({ text: '' })).gueltig).toBe(false);
		expect(pruefeAnkuendigung(form({ text: 'x', frage: 'Wann?', option: ['A'] })).gueltig).toBe(
			false
		);
		const ok = pruefeAnkuendigung(
			form({ text: 'a'.repeat(900), frage: 'Wann?', option: ['A', 'B', '', 'C', 'D', 'E'] })
		);
		expect(ok.ankuendigung.text).toHaveLength(500);
		expect(ok.ankuendigung.umfrage.optionen).toEqual(['A', 'B', 'C', 'D']);
	});

	it('zählt Stimmen und Reaktionen ohne Namen', () => {
		const a = { umfrage: { optionen: ['Di', 'Do'] }, stimmen: { x: 0, y: 1, z: 1, w: 7 } };
		expect(umfrageErgebnis(a)).toEqual([
			{ option: 'Di', stimmen: 1 },
			{ option: 'Do', stimmen: 2 }
		]);
		expect(reaktionenZaehlen({ x: '👍', y: '👍', z: '<script>' })['👍']).toBe(2);
	});
});

describe('Aufstellung', () => {
	it('nur aufgebotene Spieler, keiner doppelt, Rest auf die Bank', () => {
		const aufgebot = ['a', 'b', 'c'];
		expect(pruefeAufstellung(form({ 'spot-tw': 'x' }), aufgebot).gueltig).toBe(false);
		expect(pruefeAufstellung(form({ 'spot-tw': 'a', 'spot-st': 'a' }), aufgebot).gueltig).toBe(
			false
		);
		const ok = pruefeAufstellung(
			form({ 'spot-tw': 'a', 'spot-st': 'b', 'aufgabe-st': 'Tief gehen' }),
			aufgebot
		);
		expect(ok.entwurf).toMatchObject({
			spots: { tw: 'a', st: 'b' },
			bank: ['c'],
			aufgaben: { st: 'Tief gehen' }
		});
	});
});

describe('Spielbericht und Statistik', () => {
	it('prüft Resultat, Spieler und Minuten', () => {
		expect(pruefeSpielbericht(form({ toreFuer: 'x', toreGegen: '0' }), ['a']).gueltig).toBe(false);
		expect(
			pruefeSpielbericht(form({ toreFuer: '1', toreGegen: '0', tor: 'z' }), ['a']).gueltig
		).toBe(false);
		expect(
			pruefeSpielbericht(form({ toreFuer: '0', toreGegen: '0', tor: 'a' }), ['a']).gueltig
		).toBe(false);
		expect(
			pruefeSpielbericht(form({ toreFuer: '1', toreGegen: '0', 'minuten-a': '200' }), ['a']).gueltig
		).toBe(false);
		const ok = pruefeSpielbericht(
			form({
				toreFuer: '2',
				toreGegen: '1',
				tor: 'a',
				assist: 'b',
				'minuten-a': '90',
				bestaetigt: 'ja'
			}),
			['a', 'b']
		);
		expect(ok.bericht).toMatchObject({ toreFuer: 2, bestaetigt: true, minuten: { a: 90 } });
	});

	it('rechnet die Minuten aus Startelf, Wechseln und Spielende (Paket 23)', () => {
		const ids = [...'abcdefghijklmn'];
		const basis = { toreFuer: '1', toreGegen: '0', startelf: ids.slice(0, 11) };
		const r = pruefeSpielbericht(
			form({
				...basis,
				tor: ['a', ''],
				'tor-assist': ['b', ''],
				'tor-minute': ['12', ''],
				'wechsel-minute': ['60', '75', ''],
				'wechsel-raus': ['a', 'l', ''],
				'wechsel-rein': ['l', 'a', ''],
				'minuten-a': '3'
			}),
			ids
		);
		expect(r.bericht.minuten).toMatchObject({ a: 75, l: 15, b: 90 });
		expect(r.bericht.minutenQuelle).toBe('berechnet');
		expect(r.bericht.tore).toEqual([{ spielerId: 'a', assistId: 'b', minute: 12 }]);
		expect(r.bericht.ereignisse).toEqual([
			{ art: 'tor', spielerId: 'a', minute: 12 },
			{ art: 'assist', spielerId: 'b', minute: 12 }
		]);
		// a minute after the end, a player from the bench going off, 12 starters: refused
		const falsch = (w) => pruefeSpielbericht(form({ ...basis, ...w }), ids).gueltig;
		expect(
			falsch({ spielende: '80', 'wechsel-minute': '85', 'wechsel-raus': 'a', 'wechsel-rein': 'l' })
		).toBe(false);
		expect(falsch({ 'wechsel-minute': '20', 'wechsel-raus': 'l', 'wechsel-rein': 'm' })).toBe(
			false
		);
		expect(falsch({ startelf: ids.slice(0, 12) })).toBe(false);
		expect(falsch({ tor: ['a'], 'tor-assist': ['a'] })).toBe(false);
	});

	it('ein geänderter Wechsel verlangt eine neue Bestätigung, ein alter Bericht bleibt gültig', () => {
		const alt = { toreFuer: 1, toreGegen: 0, ereignisse: [], minuten: { a: 90 }, bestaetigt: true };
		expect(berichtNachKorrektur(alt, { ...alt, startelf: [], wechsel: [] }).bestaetigt).toBe(true);
		const neu = { ...alt, wechsel: [{ minute: 60, raus: 'a', rein: 'b' }] };
		expect(berichtNachKorrektur(alt, neu)).toMatchObject({ bestaetigt: false, korrigiert: true });
	});

	it('zählt nur bestätigte Spielberichte, mit Basis', () => {
		const s = statistik([
			{
				bestaetigt: true,
				toreFuer: 2,
				toreGegen: 1,
				ereignisse: [{ art: 'tor', spielerId: 'a' }],
				minuten: { a: 90, b: 0 }
			},
			{
				bestaetigt: false,
				toreFuer: 5,
				toreGegen: 0,
				ereignisse: [{ art: 'tor', spielerId: 'a' }],
				minuten: { a: 90 }
			}
		]);
		expect(s.spiele).toBe(1);
		expect(s.team).toEqual({ toreFuer: 2, toreGegen: 1 });
		expect(s.spieler.a).toMatchObject({ tor: 1, minuten: 90, einsaetze: 1 });
		expect(s.spieler.b.einsaetze).toBe(0);
		expect(statistik([]).spiele).toBe(0);
	});
});

describe('Spieler des Spiels (Demo)', () => {
	it('Trainerstimme zählt doppelt, erst ab 5 Spielerstimmen, Gleichstand geteilt', () => {
		const spieler = (fuer) => ({ fuer, gewicht: 1 });
		const wenige = abstimmungErgebnis([spieler('a'), spieler('a'), { fuer: 'b', gewicht: 2 }]);
		expect(wenige).toMatchObject({ gueltig: false, gewinner: [], punkte: {} });
		const r = abstimmungErgebnis([
			spieler('a'),
			spieler('a'),
			spieler('a'),
			spieler('b'),
			spieler('c'),
			{ fuer: 'b', gewicht: 2 }
		]);
		expect(r.punkte).toEqual({ a: 3, b: 3, c: 1 });
		expect(r.gewinner).toEqual(['a', 'b']);
		// a manipulated weight never counts more than a player vote
		expect(abstimmungErgebnis([{ fuer: 'a', gewicht: 50 }], { min: 0 }).punkte.a).toBe(1);
	});
});

describe('Countdown', () => {
	it('rechnet mit Schweizer Zeit', () => {
		expect(countdown('2027-02-21', '16:30', new Date('2027-02-20T15:30:00Z'))).toEqual({
			tage: 1,
			stunden: 0,
			minuten: 0
		});
		expect(countdown('2027-04-03', '17:00', new Date('2027-04-03T14:00:00Z'))).toEqual({
			tage: 0,
			stunden: 1,
			minuten: 0
		});
		expect(countdown('2027-02-21', '16:30', new Date('2027-03-01T00:00:00Z'))).toBeNull();
	});
});

describe('gemeinsame Trainerstimme (Paket 16, B1)', () => {
	it('fasst die alte Trainerstimme und die neue Trainerteam-Stimme zusammen', () => {
		expect(TRAINERTEAM).toBe('trainerteam');
		expect(waehlerSchluessel(TRAINERTEAM)).toEqual(['trainerteam', 'trainer']);
	});
	it('ändert nichts an den Schlüsseln der Spieler', () => {
		expect(waehlerSchluessel('65a000000000000000000001')).toEqual(['65a000000000000000000001']);
	});
});

describe('Spielbericht korrigieren (Paket 16, Entscheid 2a/5)', () => {
	const alt = {
		terminId: 's1',
		toreFuer: 2,
		toreGegen: 1,
		ereignisse: [{ art: 'tor', spielerId: 'a' }],
		minuten: {},
		bestaetigt: true
	};

	it('eine Korrektur nach der Bestätigung verlangt eine neue Bestätigung', () => {
		const neu = berichtNachKorrektur(alt, { ...alt, toreFuer: 3, bestaetigt: true });
		expect(neu.bestaetigt).toBe(false);
		expect(neu.korrigiert).toBe(true);
		// it no longer counts until it is confirmed again
		expect(statistik([neu]).spiele).toBe(0);
	});

	it('speichern ohne inhaltliche Änderung lässt die Bestätigung stehen', () => {
		const gleich = berichtNachKorrektur(alt, { ...alt, bestaetigt: false });
		expect(gleich.bestaetigt).toBe(true);
	});

	it('ein unbestätigter Bericht darf beim Speichern bestätigt werden', () => {
		expect(berichtNachKorrektur({ ...alt, bestaetigt: false }, { ...alt }).bestaetigt).toBe(true);
		expect(berichtNachKorrektur(null, { ...alt, bestaetigt: false }).bestaetigt).toBe(false);
	});

	it('ein Spiel zählt nie doppelt, auch wenn es zwei bestätigte Berichte gäbe', () => {
		const s = statistik([
			{ ...alt, gespeichertAm: '2027-03-06T18:00:00Z' },
			{ ...alt, toreFuer: 4, gespeichertAm: '2027-03-06T19:00:00Z' },
			{ ...alt, terminId: 's2', toreFuer: 1, toreGegen: 0, ereignisse: [] }
		]);
		expect(s.spiele).toBe(2);
		expect(s.team).toEqual({ toreFuer: 5, toreGegen: 1 });
	});
});
