import { describe, expect, it } from 'vitest';
import { berichtAusLive, pruefeLiveEreignis, spielMinute, trainingsHinweis } from './live.js';

const form = (werte) => {
	const f = new FormData();
	for (const [k, v] of Object.entries(werte)) f.append(k, v);
	return f;
};
const T0 = new Date('2027-03-06T15:00:00Z');
const plus = (min) => new Date(T0.getTime() + min * 60000);

describe('Spieluhr aus Server-Zeitstempeln (Paket 16, B6)', () => {
	it('rechnet die Minute aus dem Start, auch nach dem Neuladen', () => {
		const live = { abschnitte: [{ nr: 1, start: T0, ende: null }] };
		expect(spielMinute(live, plus(0)).text).toBe("1'");
		expect(spielMinute(live, plus(22.5)).text).toBe("23'");
		expect(spielMinute(live, plus(46)).text).toBe("45+2'");
		expect(spielMinute(null)).toBeNull();
	});

	it('die zweite Halbzeit beginnt bei 46, die Pause zählt nicht', () => {
		const live = {
			abschnitte: [
				{ nr: 1, start: T0, ende: plus(46) },
				{ nr: 2, start: plus(61), ende: null }
			]
		};
		expect(spielMinute(live, plus(61)).text).toBe("46'");
		expect(spielMinute(live, plus(106)).text).toBe("90+1'");
	});
});

describe('Live-Ereignisse prüfen', () => {
	const aufgebot = ['a', 'b', 'c'];
	it('nimmt die Serverminute, wenn keine angegeben ist', () => {
		expect(
			pruefeLiveEreignis(form({ art: 'tor', spieler: 'a', assist: 'b' }), aufgebot, 12)
		).toEqual({
			ereignis: { art: 'tor', minute: 12, spielerId: 'a', assistId: 'b' }
		});
		expect(
			pruefeLiveEreignis(form({ art: 'gegentor', minute: '80' }), aufgebot, 12).ereignis.minute
		).toBe(80);
	});
	it('lehnt fremde Spieler und unsinnige Eingaben ab', () => {
		expect(pruefeLiveEreignis(form({ art: 'tor', spieler: 'x' }), aufgebot, 1).fehler).toBeTruthy();
		expect(
			pruefeLiveEreignis(form({ art: 'tor', spieler: 'a', assist: 'a' }), aufgebot, 1).fehler
		).toBeTruthy();
		expect(
			pruefeLiveEreignis(form({ art: 'wechsel', raus: 'a' }), aufgebot, 1).fehler
		).toBeTruthy();
		expect(
			pruefeLiveEreignis(form({ art: 'karte', spieler: 'a', farbe: 'blau' }), aufgebot, 1).fehler
		).toBeTruthy();
		expect(pruefeLiveEreignis(form({ art: 'beobachtung' }), aufgebot, 1).fehler).toBeTruthy();
		expect(
			pruefeLiveEreignis(form({ art: 'gegentor', minute: '0' }), aufgebot, 1).fehler
		).toBeTruthy();
		expect(pruefeLiveEreignis(form({ art: 'feuerwerk' }), aufgebot, 1).fehler).toBeTruthy();
	});
});

describe('Spielbericht aus dem Live-Modus', () => {
	const startelf = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11'];
	const live = {
		status: 'beendet',
		ereignisse: [
			{ id: '1', art: 'gegentor', minute: 10 },
			{ id: '2', art: 'tor', minute: 30, spielerId: 's9', assistId: 's7' },
			{ id: '3', art: 'wechsel', minute: 60, raus: 's9', rein: 'b1' },
			{ id: '4', art: 'tor', minute: 88, spielerId: 'b1', standard: 'ecke' },
			{ id: '5', art: 'beobachtung', minute: 70, text: 'Pressing gut' }
		]
	};

	it('zählt Tore, Vorbereiter, Standards und den Verlauf', () => {
		const b = berichtAusLive(live, startelf);
		expect([b.toreFuer, b.toreGegen]).toEqual([2, 1]);
		expect(b.ereignisse).toEqual([
			{ art: 'tor', spielerId: 's9', minute: 30 },
			{ art: 'assist', spielerId: 's7', minute: 30 },
			{ art: 'tor', spielerId: 'b1', minute: 88 },
			{ art: 'standard', spielerId: 'b1', minute: 88 }
		]);
		expect(b.verlauf).toBe('aufgeholt');
		expect(b.zuNull).toBe(false);
		expect(b.gegentoreMinuten).toEqual([10]);
	});

	it('Einsatzminuten nur mit Startelf und allen Wechseln', () => {
		const b = berichtAusLive(live, startelf);
		expect(b.zuverlaessig).toBe(true);
		expect(b.minuten.s9).toBe(60);
		expect(b.minuten.b1).toBe(30);
		expect(b.minuten.s1).toBe(90);
		expect(berichtAusLive(live, null).zuverlaessig).toBe(false);
		expect(berichtAusLive(live, null).minuten).toEqual({});
		expect(berichtAusLive({ ...live, status: 'laeuft' }, startelf).zuverlaessig).toBe(false);
	});

	it('erkennt ein verspieltes Spiel', () => {
		const b = berichtAusLive({
			ereignisse: [
				{ id: '1', art: 'tor', minute: 5 },
				{ id: '2', art: 'gegentor', minute: 80 }
			]
		});
		expect(b.verlauf).toBe('verspielt');
	});
});

describe('Trainingshinweis nur mit genug bestätigten Daten', () => {
	it('sagt «Zu wenige Daten» unter der Mindestmenge', () => {
		const h = trainingsHinweis([{ bestaetigt: true, gegentoreMinuten: [80, 85, 88] }]);
		expect(h.hinweis).toBe(false);
		expect(h.text).toContain('Zu wenige Daten');
		expect(h.grundlage).toBe('1 bestätigte Bericht, 3 Gegentore mit Minute');
	});
	it('zählt unbestätigte Berichte nicht', () => {
		const b = { bestaetigt: false, gegentoreMinuten: [80, 85, 88] };
		expect(trainingsHinweis([b, b, b]).hinweis).toBe(false);
	});
	it('nennt späte Gegentore mit der Grundlage', () => {
		const h = trainingsHinweis([
			{ bestaetigt: true, gegentoreMinuten: [80] },
			{ bestaetigt: true, gegentoreMinuten: [85, 20] },
			{ bestaetigt: true, gegentoreMinuten: [90] }
		]);
		expect(h.hinweis).toBe(true);
		expect(h.text).toContain('3 von 4 Gegentoren fielen nach der 75. Minute');
		expect(h.grundlage).toBe('3 bestätigte Berichte, 4 Gegentore mit Minute');
	});
});
