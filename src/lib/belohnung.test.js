import { describe, it, expect } from 'vitest';
import {
	XP_MAX_PRO_AKTIVITAET,
	abzeichen,
	aktuelleWoche,
	belohnungFuer,
	fortschritt,
	neueAbzeichen,
	gesamtXp,
	levelAufstieg,
	levelAus,
	wochenSerie,
	xpFuerEinheit
} from '#lib/belohnung.js';

const einheit = (status, dauer = 20, extra = {}) => ({
	_id: extra._id ?? 'x',
	status,
	dauer,
	...extra
});

describe('xpFuerEinheit', () => {
	it('gives 1 XP per minute for a completed unit', () => {
		expect(xpFuerEinheit(einheit('erledigt', 15))).toBe(15);
	});

	it('uses the own duration for a replaced unit and caps it', () => {
		expect(xpFuerEinheit(einheit('ersetzt', 20, { ersatz: { art: 'gym', dauer: 60 } }))).toBe(60);
		expect(xpFuerEinheit(einheit('ersetzt', 20, { ersatz: { art: 'turnier', dauer: 240 } }))).toBe(
			XP_MAX_PRO_AKTIVITAET
		);
	});

	it('gives nothing (but never a deduction) for open or skipped units', () => {
		expect(xpFuerEinheit(einheit('offen'))).toBe(0);
		expect(xpFuerEinheit(einheit('ausgelassen'))).toBe(0);
		expect(xpFuerEinheit(undefined)).toBe(0);
	});
});

describe('levelAus', () => {
	it('starts at level 1 with 0 XP', () => {
		expect(levelAus(0)).toMatchObject({ nr: 1, name: 'Anpfiff', imLevel: 0, prozent: 0 });
	});

	it('reaches the next level exactly at the threshold', () => {
		expect(levelAus(99).nr).toBe(1);
		expect(levelAus(100)).toMatchObject({ nr: 2, name: 'Aufwärmen', imLevel: 0, spanne: 150 });
	});

	it('shows the progress to the next level', () => {
		expect(levelAus(175)).toMatchObject({ nr: 2, imLevel: 75, prozent: 50 });
		expect(levelAus(175).naechstes).toMatchObject({ nr: 3, name: 'Im Spiel', ab: 250 });
	});

	it('has no next level at the top', () => {
		expect(levelAus(5000)).toMatchObject({ nr: 6, naechstes: null, prozent: 100 });
	});
});

describe('wochenSerie', () => {
	const woche = (erledigt, extra = {}) => ({ erledigt, geplant: 3, ...extra });

	it('counts weeks with at least 2 of 3 units in a row', () => {
		const verlauf = [woche(3), woche(1), woche(2), woche(3)];
		expect(wochenSerie(verlauf, woche(0)).wochen).toBe(2);
	});

	it('does not break the streak in a pause week (injured/ill)', () => {
		const verlauf = [woche(2), woche(0, { pause: true }), woche(3)];
		expect(wochenSerie(verlauf, woche(0)).wochen).toBe(2);
	});

	it('never breaks the streak because of the running week, but can add to it', () => {
		const verlauf = [woche(2), woche(2)];
		expect(wochenSerie(verlauf, woche(1)).wochen).toBe(2);
		expect(wochenSerie(verlauf, woche(2))).toMatchObject({ wochen: 3, aktuellZaehlt: true });
	});

	it('remembers the best streak', () => {
		const verlauf = [woche(2), woche(2), woche(3), woche(0)];
		expect(wochenSerie(verlauf, woche(0))).toMatchObject({ wochen: 0, beste: 3 });
	});
});

describe('aktuelleWoche, gesamtXp and abzeichen', () => {
	const einheiten = [
		einheit('erledigt', 25, { _id: 'a' }),
		einheit('ersetzt', 15, {
			_id: 'b',
			ersatz: { art: 'gym', dauer: 45 },
			feedback: { bewertung: 'passend' }
		}),
		einheit('ausgelassen', 20, { _id: 'c' })
	];

	it('counts "ersetzt" as done, "ausgelassen" not', () => {
		expect(aktuelleWoche(einheiten)).toMatchObject({ erledigt: 2, geplant: 3, ersetzt: 1, xp: 70 });
	});

	it('adds earlier weeks to the total XP', () => {
		expect(gesamtXp([{ xp: 60 }, { xp: 40 }], einheiten)).toBe(170);
	});

	it('awards badges from all weeks', () => {
		const aktuell = aktuelleWoche(einheiten);
		const liste = abzeichen([{ erledigt: 3, geplant: 3 }], aktuell, { wochen: 2, beste: 2 });
		const erreicht = liste.filter((a) => a.erreicht).map((a) => a.id);
		expect(erreicht).toEqual([
			'erste-einheit',
			'fuenf-einheiten',
			'woche-komplett',
			'eigene-initiative',
			'erstes-feedback'
		]);
	});
});

describe('levelAufstieg', () => {
	const spieler = { verlauf: [{ xp: 90 }] };

	it('returns the new level if this unit crossed a threshold', () => {
		const einheiten = [einheit('erledigt', 15, { _id: 'a' })];
		expect(levelAufstieg(spieler, einheiten, 'a')).toMatchObject({ nr: 2, name: 'Aufwärmen' });
	});

	it('returns null if the level did not change or the unit gives no XP', () => {
		expect(levelAufstieg(spieler, [einheit('erledigt', 5, { _id: 'a' })], 'a')).toBeNull();
		expect(levelAufstieg(spieler, [einheit('offen', 50, { _id: 'a' })], 'a')).toBeNull();
	});
});

describe('belohnungFuer', () => {
	// earlier weeks: 2 of 3 and 3 of 3 (streak 2, "Woche komplett" already earned)
	const spieler = {
		verlauf: [
			{ erledigt: 2, geplant: 3, xp: 40 },
			{ erledigt: 3, geplant: 3, xp: 30 }
		]
	};

	it('shows the XP of this training, the level-up and new badges', () => {
		const einheiten = [
			einheit('erledigt', 20, { _id: 'a' }),
			einheit('erledigt', 15, { _id: 'b' })
		];
		const result = belohnungFuer(spieler, einheiten, 'b');
		expect(result.xp).toBe(15);
		expect(result.aufstieg).toMatchObject({ nr: 2 }); // 70 + 20 + 15 = 105 XP
		// the 2nd unit makes the running week count: 3 weeks in a row
		expect(result.abzeichen).toEqual(['3 Wochen in Serie']);
	});

	it('does not repeat badges that were already earned', () => {
		const einheiten = [einheit('erledigt', 5, { _id: 'a' }), einheit('offen', 20, { _id: 'b' })];
		expect(belohnungFuer(spieler, einheiten, 'a')).toEqual({
			xp: 5,
			aufstieg: null,
			abzeichen: []
		});
	});

	it('gives no reward for skipped or open units', () => {
		expect(belohnungFuer(spieler, [einheit('ausgelassen', 20, { _id: 'a' })], 'a')).toBeNull();
		expect(neueAbzeichen(spieler, [einheit('offen', 20, { _id: 'a' })], 'a')).toEqual([]);
	});
});

describe('fortschritt', () => {
	it('returns the XP of the current week', () => {
		expect(fortschritt({ verlauf: [{ xp: 100 }] }, [einheit('erledigt', 30)]).xpWoche).toBe(30);
	});

	it('combines level, streak and badges', () => {
		const result = fortschritt({ verlauf: [], pauseDieseWoche: true }, [einheit('erledigt', 30)]);
		expect(result.level.xp).toBe(30);
		// only 1 unit planned and done: the week counts, even in a pause week
		expect(result.serie).toMatchObject({ wochen: 1, pause: true });
		expect(result.abzeichen).toHaveLength(6);
	});
});
