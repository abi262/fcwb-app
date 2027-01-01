import { describe, expect, it } from 'vitest';
import {
	ANZAHL,
	antwortSetzen,
	charakterSpeichern,
	einladung,
	entwurf,
	ergebnis,
	fortsetzen,
	frageErlaubt,
	umfangWechseln
} from './erwachen.js';
import { auswerten, nebentypStabil, TYP_IDS } from './charaktere.js';

const mit = (erwachen, extra = {}) => ({ _id: 'x', ardor: { erwachen, ...extra } });

// find answer sets with a given property by a small deterministic search
function suche(bedingung) {
	for (let k = 0; k < 4 ** 12; k += 7919) {
		const a = Array.from({ length: 12 }, (_, i) => Math.floor(k / 4 ** i) % 4);
		if (bedingung(auswerten(a))) return a;
	}
	throw new Error('kein Beispiel gefunden');
}

describe('Erwachen: Entwurf und Antworten', () => {
	it('liefert für einen neuen Spieler einen leeren Entwurf', () => {
		expect(entwurf({})).toEqual({
			status: 'offen',
			aim: null,
			antworten: [],
			modus: 'erst',
			gewaehlterHaupt: null,
			missionAm: null
		});
	});

	it('nimmt Antworten nur der Reihe nach an und erlaubt Zurückgehen', () => {
		const e = entwurf({});
		expect(antwortSetzen(e, '1', '2')).toEqual({ gueltig: true, antworten: [2] });
		expect(antwortSetzen(e, '2', '0').gueltig).toBe(false); // skipping ahead
		const e2 = entwurf(mit({ antworten: [1, 2, 3] }));
		expect(antwortSetzen(e2, '2', '0').antworten).toEqual([1, 0, 3]); // back: later answers stay
		expect(antwortSetzen(e2, '4', '1').antworten).toEqual([1, 2, 3, 1]);
	});

	it('weist manipulierte Werte ab', () => {
		const e = entwurf({});
		for (const [f, w] of [
			['0', '1'],
			['13', '1'],
			['1', '4'],
			['1', '-1'],
			['1', '1.5'],
			['eins', '1'],
			['1', '']
		]) {
			expect(antwortSetzen(e, f, w).gueltig, `${f}/${w}`).toBe(false);
		}
	});
});

describe('Erwachen: Ergebnis, Gleichstand und Wiederholung', () => {
	it('gibt ohne zwölf Antworten kein Ergebnis', () => {
		expect(ergebnis(entwurf(mit({ antworten: [0, 1] })))).toBeNull();
	});

	it('übernimmt ein eindeutiges Ergebnis', () => {
		const a = suche((r) => r.haupttyp && r.nebentyp);
		const r = auswerten(a);
		expect(ergebnis(entwurf(mit({ antworten: a })))).toEqual({
			haupttyp: r.haupttyp,
			nebentyp: r.nebentyp
		});
	});

	it('lässt bei Gleichstand um den Haupttyp den Spieler wählen, danach den Nebentyp bestimmen', () => {
		const a = suche((r) => r.wahlHaupt);
		const angebot = auswerten(a).wahlHaupt;
		const offen = ergebnis(entwurf(mit({ antworten: a })));
		expect(offen).toEqual({ wahl: { art: 'haupt', typen: angebot } });
		const gewaehlt = ergebnis(entwurf(mit({ antworten: a, gewaehlterHaupt: angebot[1] })));
		// the chosen type is the main type and never set as second type; no second question (Paket 29)
		expect(gewaehlt.haupttyp).toBe(angebot[1]);
		expect(gewaehlt.nebentyp).toBeTruthy();
		expect(gewaehlt.nebentyp).not.toBe(angebot[1]);
	});

	// Paket 29, decision of the project owner: the second type is never a question
	it('entscheidet einen Gleichstand um den Nebentyp selbst, immer gleich', () => {
		const a = suche((r) => r.haupttyp && r.wahlNeben);
		const r = ergebnis(entwurf(mit({ antworten: a })));
		expect(r.wahl).toBeUndefined();
		expect(r.haupttyp).toBe(auswerten(a).haupttyp);
		expect(auswerten(a).wahlNeben).toContain(r.nebentyp);
		expect(ergebnis(entwurf(mit({ antworten: [...a] })))).toEqual(r);
	});

	it('nimmt bei Gleichstand den nächsten Typ im Kreis nach dem Haupttyp', () => {
		const [a, b, c, d] = TYP_IDS;
		const letzter = TYP_IDS.at(-1);
		expect(nebentypStabil(a, [d, c])).toBe(c);
		expect(nebentypStabil(c, [d, b])).toBe(d);
		// after the last type the circle starts again; the order of the candidates does not matter
		expect(nebentypStabil(letzter, [c, b])).toBe(b);
		expect(nebentypStabil(b, [a, letzter])).toBe(letzter);
		expect(nebentypStabil(a, [])).toBeNull();
	});

	it('behält bei der Wiederholung den Ursprung als Haupttyp', () => {
		const a = suche((r) => r.haupttyp === 'agni' && r.nebentyp);
		const r = ergebnis(entwurf(mit({ antworten: a, modus: 'wiederholung' })), 'nyx');
		expect(r.haupttyp ?? 'nyx').toBe('nyx');
		if (r.nebentyp) expect(r.nebentyp).not.toBe('nyx');
	});

	it('speichert keine Rohantworten und behält den Ursprung bei Wiederholungen', () => {
		const jetzt = new Date('2027-02-01');
		const erst = charakterSpeichern(null, 'aether', 'chronos', jetzt);
		expect(erst).toEqual({
			haupttyp: 'aether',
			nebentyp: 'chronos',
			ursprung: 'aether',
			testAm: jetzt,
			wiederholungen: []
		});
		expect(JSON.stringify(erst)).not.toContain('antworten');
		const zweit = charakterSpeichern(erst, 'agni', 'surya', jetzt);
		expect(zweit.haupttyp).toBe('aether');
		expect(zweit.ursprung).toBe('aether');
		expect(zweit.nebentyp).toBe('surya');
		expect(zweit.wiederholungen).toHaveLength(1);
		expect(erst.wiederholungen).toHaveLength(0); // no mutation
	});
});

describe('Erwachen: 9 oder 12 Fragen (Paket 22)', () => {
	const kurz = (antworten) => entwurf(mit({ umfang: 'kurz', antworten }));

	it('endet in der Kurzversion nach neun Fragen und setzt richtig fort', () => {
		expect(frageErlaubt(kurz(Array(8).fill(0)), 9)).toBe(true);
		expect(frageErlaubt(kurz(Array(9).fill(0)), 10)).toBe(false);
		expect(ergebnis(kurz(Array(8).fill(0)))).toBeNull();
		expect(ergebnis(kurz(Array(9).fill(0)))).not.toBeNull();
		expect(fortsetzen(mit({ umfang: 'kurz', antworten: Array(9).fill(0) }))).toBe('wahl');
		expect(einladung(mit({ umfang: 'kurz', antworten: [0, 0] })).text).toBe(
			'Du warst bei Frage 3 von 9.'
		);
	});

	it('behält beim Wechsel nur Antworten auf dieselben Fragen', () => {
		const sechs = [1, 2, 3, 0, 1, 2];
		expect(umfangWechseln(kurz(sechs), 'kurz')).toEqual({ umfang: 'kurz', antworten: sechs });
		expect(umfangWechseln(kurz(sechs), 'voll')).toEqual({
			umfang: 'voll',
			antworten: [1, 2, 3, 0]
		});
		expect(umfangWechseln(entwurf(mit({ antworten: sechs })), 'kurz').antworten).toHaveLength(4);
	});

	it('lässt laufende Entwürfe ohne Angabe bei zwölf Fragen', () => {
		expect(einladung(mit({ antworten: Array(9).fill(0) })).text).toBe(
			'Du warst bei Frage 10 von 12.'
		);
		expect(ergebnis(entwurf(mit({ antworten: Array(9).fill(0) })))).toBeNull();
	});
});

describe('Erwachen: Fortsetzen und Einladung', () => {
	it('setzt an der richtigen Stelle fort', () => {
		expect(fortsetzen({})).toBe('start');
		expect(fortsetzen(mit({ aim: 1 }))).toBe('frage');
		expect(fortsetzen(mit({ antworten: [1, 2] }))).toBe('frage');
		expect(fortsetzen(mit({ antworten: Array(ANZAHL).fill(0) }))).toBe('wahl');
		const getestet = { charakter: { haupttyp: 'aether' } };
		expect(fortsetzen(mit({}, getestet))).toBe('figur');
		expect(fortsetzen(mit({}, { ...getestet, aussehen: { figur: 'f2' } }))).toBe('mission');
		expect(fortsetzen(mit({ modus: 'wiederholung' }, getestet))).toBe('frage');
	});

	it('lädt nur ein, solange der Test offen ist, und nennt keine Nachteile', () => {
		expect(einladung({}).text).toMatch(/keine Nachteile/);
		expect(einladung(mit({ antworten: [0, 0, 0] })).text).toBe('Du warst bei Frage 4 von 12.');
		expect(einladung(mit({}, { charakter: { haupttyp: TYP_IDS[0] } }))).toBeNull();
	});
});
