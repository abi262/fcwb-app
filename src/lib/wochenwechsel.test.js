// Week change: progress stays, nothing counts twice, the year change and existing profiles work.
import { describe, expect, it } from 'vitest';
import { fortschritt } from './belohnung.js';
import { aktuelleSaisonWoche, saisonPunkte, saisonWochen } from './kabine.js';
import { letzteWochen, tagebuch } from './tagebuch.js';
import { saisonKategorien } from './entwicklung.js';
import { istDieseWoche, mitFrueherenWochen, wocheDerEinheit } from './wochenwechsel.js';
import { einheiten as musterEinheiten, spieler as muster } from './server/beispieldaten.js';

const am = (datum) => new Date(`${datum}T18:00:00+01:00`);
let nr = 0;
/** Unit of a plan week */
const plan = (woche, status, felder = {}) => ({
	_id: `p${++nr}`,
	woche,
	herkunft: 'plan',
	titel: 'Stabilität Rumpf',
	dauer: 15,
	status,
	...felder
});
/** Unit planned by hand: no stored week */
const hand = (status, gesetzt = null, felder = {}) => ({
	_id: `h${++nr}`,
	titel: 'Ausdauerlauf',
	dauer: 30,
	status,
	erstelltAm: am('2026-12-28'),
	...(gesetzt ? { statusGeaendertAm: am(gesetzt) } : {}),
	...felder
});
const neu = (felder = {}) => ({ _id: 's1', verlauf: [], pauseDieseWoche: false, ...felder });

/** What the pages compute in a week: the player and only the units of this week */
function stand(spieler, einheiten, woche) {
	const s = mitFrueherenWochen(spieler, einheiten, woche);
	const diese = einheiten.filter((e) => istDieseWoche(e, woche));
	return {
		s,
		diese,
		xp: fortschritt(s, diese).level.xp,
		xpWoche: fortschritt(s, diese).xpWoche,
		serie: fortschritt(s, diese).serie.wochen,
		punkte: saisonPunkte(s, diese),
		nr: aktuelleSaisonWoche(s)
	};
}

describe('Wochenwechsel', () => {
	const w53 = [
		plan('2026-W53', 'erledigt'),
		plan('2026-W53', 'ersetzt', { ersatz: { art: 'laufen', dauer: 40 } }),
		plan('2026-W53', 'ausgelassen')
	];

	it('behält XP und Saisonpunkte, auch über den Jahreswechsel (2026-W53 → 2027-W01)', () => {
		const vorher = stand(neu(), w53, '2026-W53');
		expect(vorher).toMatchObject({ xp: 55, punkte: 20, nr: 1 });

		const nachher = stand(neu(), [...w53, plan('2027-W01', 'offen')], '2027-W01');
		expect(nachher).toMatchObject({ xp: 55, xpWoche: 0, punkte: 20, nr: 2, serie: 1 });
		expect(nachher.diese).toHaveLength(1);
		expect(nachher.s.verlauf[0]).toMatchObject({
			woche: '2026-W53',
			geplant: 3,
			erledigt: 2,
			ersetzt: 1,
			ausgelassen: 1,
			xp: 55,
			minuten: 55
		});
	});

	it('zählt in der neuen Woche weiter und nie doppelt', () => {
		const alle = [...w53, plan('2027-W01', 'erledigt')];
		expect(stand(neu(), alle, '2027-W01')).toMatchObject({ xp: 70, xpWoche: 15, punkte: 40 });
		expect(stand(neu(), alle, '2027-W02')).toMatchObject({ xp: 70, xpWoche: 0, punkte: 40, nr: 3 });
		// reading again gives the same, the stored player is not changed
		const spieler = neu();
		stand(spieler, alle, '2027-W02');
		expect(spieler.verlauf).toEqual([]);
	});

	it('nur ausgelassen gibt 0 Punkte und zieht nichts ab', () => {
		const alle = [plan('2026-W53', 'erledigt'), plan('2027-W01', 'ausgelassen')];
		expect(stand(neu(), alle, '2027-W02')).toMatchObject({ xp: 15, punkte: 20, nr: 3 });
	});

	it('leere Wochen dazwischen zählen mit: die Serie bleibt ehrlich', () => {
		const alle = [plan('2026-W52', 'erledigt'), plan('2027-W02', 'offen')];
		const r = stand(neu(), alle, '2027-W02');
		expect(r.s.verlauf.map((w) => w.woche)).toEqual(['2026-W52', '2026-W53', '2027-W01']);
		expect(r).toMatchObject({ xp: 15, serie: 0, nr: 4 });
	});

	it('Rückgängig in der neuen Woche ändert keine frühere', () => {
		const neueWoche = plan('2027-W01', 'erledigt');
		const mit = stand(neu(), [...w53, neueWoche], '2027-W01');
		const ohne = stand(neu(), [...w53, { ...neueWoche, status: 'offen' }], '2027-W01');
		expect(mit.xp - ohne.xp).toBe(15);
		expect(ohne.s.verlauf).toEqual(mit.s.verlauf);
	});

	it('nach zwölf Wochen bleiben die Punkte stehen, XP gehen nicht verloren', () => {
		const alle = Array.from({ length: 14 }, (_, i) =>
			plan(`2027-W${String(i + 1).padStart(2, '0')}`, 'erledigt')
		);
		const r = stand(neu(), alle, '2027-W15');
		expect(r).toMatchObject({ xp: 14 * 15, punkte: 12 * 20, nr: null });
		expect(tagebuch(r.s, []).wochen).toHaveLength(12);
	});
});

describe('Von Hand geplante Einheiten (ohne gespeicherte Woche)', () => {
	it('zählen genau in der Woche, in der sie abgeschlossen wurden', () => {
		const alle = [
			hand('erledigt', '2026-12-30'),
			hand('ersetzt', '2027-01-05', { ersatz: { dauer: 20 } })
		];
		expect(alle.map(wocheDerEinheit)).toEqual(['2026-W53', '2027-W01']);
		expect(stand(neu(), alle, '2027-W01')).toMatchObject({ xp: 50, xpWoche: 20, punkte: 40 });
		expect(stand(neu(), alle, '2027-W02')).toMatchObject({ xp: 50, xpWoche: 0, punkte: 40 });
	});

	it('Sonntag spät zählt noch zur alten, Montag früh zur neuen Woche (Schweizer Zeit)', () => {
		const e = (zeit) => wocheDerEinheit(hand('erledigt', null, { statusGeaendertAm: zeit }));
		expect(e(new Date('2027-01-03T22:59:00Z'))).toBe('2026-W53');
		expect(e(new Date('2027-01-03T23:01:00Z'))).toBe('2027-W01');
	});

	it('offene wandern mit, eine einzelne erledigte macht die alte Woche nicht komplett', () => {
		const alle = [hand('erledigt', '2026-12-30'), hand('offen'), hand('erledigt', '2027-01-05')];
		const r = stand(neu(), alle, '2027-W01');
		expect(r.diese).toHaveLength(2);
		expect(r.s.verlauf[0]).toMatchObject({ geplant: 3, erledigt: 1 });
		const komplett = fortschritt(r.s, r.diese).abzeichen.find((a) => a.id === 'woche-komplett');
		expect(komplett.erreicht).toBe(false);
	});

	it('wieder geöffnet und neu erledigt: nur einmal gezählt', () => {
		const e = hand('erledigt', '2026-12-30');
		const offen = { ...e, status: 'offen', statusGeaendertAm: am('2027-01-05') };
		const nochmals = { ...e, statusGeaendertAm: am('2027-01-06') };
		const andere = plan('2026-W53', 'erledigt');
		expect(stand(neu(), [andere, offen], '2027-W01').xp).toBe(15);
		expect(stand(neu(), [andere, nochmals], '2027-W01').xp).toBe(45);
	});
});

describe('Pause, Quiz und Rückblick', () => {
	it('die Pause gilt für ihre Kalenderwoche und hält die Serie', () => {
		const spieler = neu({ pauseWochen: { '2027-W01': true } });
		const alle = [plan('2026-W53', 'erledigt'), plan('2027-W02', 'erledigt')];
		expect(stand(spieler, alle, '2027-W01').s.pauseDieseWoche).toBe(true);
		const danach = stand(spieler, alle, '2027-W02');
		expect(danach.s.pauseDieseWoche).toBe(false);
		// week 1 done, week 2 pause (20 points), week 3 done
		expect(danach).toMatchObject({ serie: 2, punkte: 60, nr: 3 });
	});

	it('der frühere Schalter ohne Woche gilt weiter, bis er geändert wird', () => {
		const alt = neu({ pauseDieseWoche: true });
		expect(mitFrueherenWochen(alt, [], '2027-W01').pauseDieseWoche).toBe(true);
		const aus = { ...alt, pauseDieseWoche: false, pauseWochen: { '2027-W01': false } };
		expect(mitFrueherenWochen(aus, [], '2027-W01').pauseDieseWoche).toBe(false);
	});

	it('Quiz und Rückblick bleiben, die neue Woche hat eigene: höchstens 40 pro Woche', () => {
		const eintrag = { antworten: {}, am: am('2026-12-30') };
		const spieler = neu({ saison: { quiz: { 1: eintrag }, rueckblick: { 1: eintrag } } });
		const alle = [plan('2026-W53', 'erledigt'), plan('2026-W53', 'erledigt')];
		expect(stand(spieler, alle, '2026-W53').punkte).toBe(40);
		const r = stand(spieler, alle, '2027-W01');
		expect(r).toMatchObject({ punkte: 40, nr: 2 });
		expect(saisonWochen(r.s, r.diese).at(-1)).toMatchObject({ nr: 2, punkte: 0 });
		// also without any unit: the entry alone moves the season week on
		expect(stand(spieler, [], '2027-W01')).toMatchObject({ punkte: 20, nr: 2 });
	});

	it('eine ganze Saison ergibt höchstens 480 Punkte', () => {
		const wochen = Array.from({ length: 12 }, (_, i) => i + 1);
		const alle = wochen.map((n) => plan(`2027-W${String(n + 2).padStart(2, '0')}`, 'erledigt'));
		const eintraege = Object.fromEntries(wochen.map((n) => [n, { am: am('2027-01-20') }]));
		const spieler = neu({ saison: { quiz: eintraege, rueckblick: eintraege } });
		expect(stand(spieler, alle, '2027-W20').punkte).toBe(480);
	});
});

describe('Bestehende Profile', () => {
	const einheiten = musterEinheiten.map((e, i) => ({
		...e,
		_id: `m${i}`,
		erstelltAm: am('2026-12-30')
	}));

	it('Beispielprofil: in der laufenden Woche unverändert (Saisonwoche 5)', () => {
		const alt = fortschritt(muster, einheiten);
		const r = stand(muster, einheiten, '2026-W53');
		expect(r.s.verlauf).toEqual(muster.verlauf);
		expect(r).toMatchObject({ xp: alt.level.xp, nr: 5 });
		expect(r.xp).toBe(235);
	});

	it('Beispielprofil: am Montag bleibt der Stand, die Saisonwoche geht weiter', () => {
		const vorher = stand(muster, einheiten, '2026-W53');
		const nachher = stand(muster, einheiten, '2027-W01');
		expect(nachher).toMatchObject({ xp: vorher.xp, punkte: vorher.punkte, nr: 6, xpWoche: 0 });
	});

	it('gespeicherte Wochen werden nicht nochmals gezählt', () => {
		const spieler = neu({ verlauf: [{ woche: '2026-W53', geplant: 1, erledigt: 1, xp: 15 }] });
		const alle = [plan('2026-W53', 'erledigt'), plan('2027-W01', 'erledigt')];
		expect(stand(spieler, alle, '2027-W02')).toMatchObject({ xp: 30, punkte: 40, nr: 3 });
	});

	it('Profil ohne Einträge bleibt in seiner Woche', () => {
		expect(mitFrueherenWochen(neu(), [], '2027-W05').verlauf).toEqual([]);
		expect(mitFrueherenWochen(neu(), [plan('2027-W05', 'offen')], '2027-W05').verlauf).toEqual([]);
	});

	it('Trainerübersicht und Entwicklung lesen dieselben Wochen', () => {
		const alle = [
			plan('2026-W53', 'erledigt', {
				uebungId: 'u1',
				notiz: 'privat',
				feedback: { kommentar: 'x' }
			}),
			plan('2027-W01', 'offen')
		];
		const { s, diese } = stand(neu(), alle, '2027-W01');
		expect(letzteWochen(s, diese)).toEqual([
			{ nr: 1, einheiten: 1, minuten: 15, aktuell: false, status: 'Trainiert' },
			{ nr: 2, einheiten: 0, minuten: 0, aktuell: true, status: 'Offen' }
		]);
		expect(saisonKategorien(s, diese, { u1: { kategorie: 'antritt' } }).frueher).toEqual([
			['antritt']
		]);
		// no note and no comment in the summary
		expect(JSON.stringify(s.verlauf)).not.toMatch(/privat|kommentar/);
	});
});
