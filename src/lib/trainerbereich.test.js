import { describe, expect, it } from 'vitest';
import {
	antwortBalken,
	aufgabenListe,
	beteiligung,
	erinnerungsText,
	freiePlaetze,
	konflikteFuer,
	pruefeEinsatz,
	revAus,
	spielZeitraum,
	ueberschneidung
} from './trainerbereich.js';

const form = (werte) => {
	const f = new FormData();
	for (const [k, v] of Object.entries(werte)) f.append(k, v);
	return f;
};

const TERMIN = {
	terminId: '711975',
	gegner: 'FC Beispiel',
	datum: '2027-03-06',
	zeit: '16:00',
	aufgebot: ['a', 'b', 'c']
};

describe('Versionen (gleichzeitige Änderungen)', () => {
	it('liest die Version aus dem Formular, ungültig = 0', () => {
		expect(revAus(form({ rev: '3' }))).toBe(3);
		expect(revAus(form({}))).toBe(0);
		expect(revAus(form({ rev: '-1' }))).toBe(0);
		expect(revAus(form({ rev: 'x' }))).toBe(0);
		expect(revAus(form({ rev: '1.5' }))).toBe(0);
	});
});

describe('Dashboard (Paket 16, B2)', () => {
	it('berechnet die Trainingsbeteiligung nur mit Daten', () => {
		expect(beteiligung([])).toBeNull();
		expect(beteiligung([{ erledigt: 0, total: 0 }])).toBeNull();
		expect(
			beteiligung([
				{ erledigt: 1, total: 3 },
				{ erledigt: 2, total: 3 }
			])
		).toEqual({
			erledigt: 3,
			total: 6,
			prozent: 50
		});
	});

	it('fasst die Antworten für den Balken zusammen', () => {
		expect(
			antwortBalken({ dabei: 2, verspaetet: 1, unsicher: 1, abwesend: 1, offen: 2, erneut: 1 })
		).toEqual({ zugesagt: 3, unsicher: 1, abgesagt: 1, offen: 3, total: 8 });
		expect(antwortBalken(null)).toBeNull();
	});

	it('listet nur echte offene Aufgaben', () => {
		const ohneAufgebot = aufgabenListe({ termin: { ...TERMIN, aufgebot: null } });
		expect(ohneAufgebot.map((a) => a.id)).toEqual(['aufgebot']);

		const liste = aufgabenListe({
			termin: TERMIN,
			zusammenfassung: { offenIds: ['b', 'c'] },
			erinnert: { b: '2027-03-01' },
			aufstellung: { entwurf: { spots: { tw: 'a' } } },
			einsaetze: [{ plaetze: 3, zusagen: [{ spielerId: 'a' }] }]
		});
		expect(liste.map((a) => a.text)).toEqual([
			'2 Antworten offen · 1 noch nicht erinnert',
			'Aufstellung: 10 von 11 Positionen offen',
			'2 Plätze bei Einsätzen unbesetzt'
		]);
	});

	it('meldet eine komplette, nicht veröffentlichte Aufstellung', () => {
		const spots = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [`s${i}`, `p${i}`]));
		const liste = aufgabenListe({ termin: TERMIN, aufstellung: { entwurf: { spots } } });
		expect(liste.map((a) => a.id)).toEqual(['veroeffentlichen']);
		expect(
			aufgabenListe({
				termin: TERMIN,
				aufstellung: { entwurf: { spots }, veroeffentlicht: { spots } }
			})
		).toEqual([]);
	});
});

describe('Erinnerung vorbereiten (B3, kein Versand)', () => {
	it('erzeugt einen Text zum Kopieren', () => {
		const t = erinnerungsText(TERMIN, ['Ana', 'Ben']);
		expect(t).toContain('Hallo Ana, Ben');
		expect(t).toContain('16:00 gegen FC Beispiel');
		expect(t).toContain('Sa., 06.03.');
		expect(erinnerungsText(TERMIN, [])).toBe('');
	});
});

describe('Einsätze (B4)', () => {
	const gueltig = {
		titel: 'Grillstand Juniorenturnier',
		art: 'helfer',
		datum: '2027-03-06',
		von: '09:00',
		bis: '11:00',
		ort: 'Sportplatz',
		plaetze: '3',
		hinweis: ''
	};

	it('prüft das Formular auf dem Server', () => {
		expect(pruefeEinsatz(form(gueltig)).fehler).toEqual({});
		expect(pruefeEinsatz(form(gueltig)).werte.plaetze).toBe(3);
		const { fehler } = pruefeEinsatz(
			form({ ...gueltig, titel: ' ', art: 'x', datum: '', von: '9', bis: '08:00', plaetze: '0' })
		);
		expect(Object.keys(fehler).sort()).toEqual(['art', 'datum', 'plaetze', 'titel', 'von']);
		expect(pruefeEinsatz(form({ ...gueltig, bis: '09:00' })).fehler.bis).toBe(
			'Das Ende muss nach dem Start liegen.'
		);
		expect(pruefeEinsatz(form({ ...gueltig, plaetze: '31' })).fehler.plaetze).toBeTruthy();
	});

	it('zählt freie Plätze nie negativ', () => {
		expect(freiePlaetze({ plaetze: 2, zusagen: [{}, {}, {}] })).toBe(0);
		expect(freiePlaetze({ plaetze: 3, zusagen: [] })).toBe(3);
	});

	it('erkennt Überschneidungen, nicht aber aneinandergrenzende Zeiten', () => {
		const a = { datum: '2027-03-06', von: '09:00', bis: '11:00' };
		expect(ueberschneidung(a, { datum: '2027-03-06', von: '10:30', bis: '12:00' })).toBe(true);
		expect(ueberschneidung(a, { datum: '2027-03-06', von: '08:00', bis: '13:00' })).toBe(true);
		expect(ueberschneidung(a, { datum: '2027-03-06', von: '11:00', bis: '12:00' })).toBe(false);
		expect(ueberschneidung(a, { datum: '2027-03-07', von: '09:00', bis: '11:00' })).toBe(false);
	});

	it('ein Spiel blockiert vom Treffpunkt bis nach dem Spiel', () => {
		expect(spielZeitraum({ datum: '2027-03-06', zeit: '16:00' })).toEqual({
			datum: '2027-03-06',
			von: '15:00',
			bis: '18:00'
		});
		expect(spielZeitraum({ datum: '2027-03-06', zeit: '00:30' }).von).toBe('00:00');
	});

	it('findet Konflikte mit anderen Einsätzen und mit dem Spielaufgebot', () => {
		const neu = { _id: 'n', titel: 'Kasse', datum: '2027-03-06', von: '15:30', bis: '17:00' };
		const andere = [
			{
				_id: 'g',
				titel: 'Grill',
				datum: '2027-03-06',
				von: '16:30',
				bis: '18:00',
				zusagen: [{ spielerId: 'a' }]
			},
			{
				_id: 'h',
				titel: 'Aufbau',
				datum: '2027-03-06',
				von: '08:00',
				bis: '09:00',
				zusagen: [{ spielerId: 'a' }]
			},
			{
				_id: 'n',
				titel: 'Kasse',
				datum: '2027-03-06',
				von: '15:30',
				bis: '17:00',
				zusagen: [{ spielerId: 'a' }]
			}
		];
		const k = konflikteFuer('a', neu, andere, [TERMIN]);
		expect(k.map((x) => x.art + ':' + x.id)).toEqual(['einsatz:g', 'spiel:711975']);
		expect(konflikteFuer('z', neu, andere, [TERMIN])).toEqual([]);
	});
});
