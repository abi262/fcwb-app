import { describe, expect, it } from 'vitest';
import regeln from './daten/saisonpunkte.json';
import {
	RAENGE,
	RANG_IDS,
	PUNKTE,
	PUNKTE_MAX,
	PUNKTE_PRO_WOCHE,
	aktuelleSaisonWoche,
	ausgeruestet,
	kabine,
	kitFuer,
	naechsterRang,
	rangAus,
	saisonPunkte,
	saisonWochen,
	trikotZulaessig,
	vorigerRang,
	wochenPunkte,
	wochenstatusErfasst
} from './kabine.js';

const GRENZEN = { E: 0, D: 40, C: 80, B: 140, A: 200, S: 260, SS: 320, SSS: 380 };

describe('ranks from the manifest', () => {
	it('has the eight stable ids in order with the draft thresholds', () => {
		expect(RANG_IDS).toEqual(['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS']);
		for (const r of RAENGE) expect(r.ab).toBe(GRENZEN[r.id]);
	});
	it('uses sponsor-free kit files below /lokal/fcwb/ (local only since 21.12.2026) and black goalkeeper kits only for E and D', () => {
		for (const r of RAENGE) expect(r.kit).toMatch(/^\/lokal\/fcwb\/kits\/[a-z]+\.webp$/);
		expect(RAENGE.filter((r) => r.torwartKit).map((r) => r.id)).toEqual(['E', 'D']);
		expect(RAENGE[0].torwartKit).toBe('/lokal/fcwb/kits/tw-e.webp');
	});
	it('unlocks each rank exactly at its threshold, not 10 points below', () => {
		for (const r of RAENGE) {
			expect(rangAus(r.ab).id).toBe(r.id);
			expect(trikotZulaessig(r.id, r.ab)).toBe(true);
			if (r.ab > 0) expect(trikotZulaessig(r.id, r.ab - 10)).toBe(false);
		}
	});
	it('knows the previous rank for the comparison', () => {
		expect(vorigerRang('E')).toBeNull();
		expect(vorigerRang('SSS').id).toBe('SS');
		expect(vorigerRang('X')).toBeNull();
	});
});

// Trainer decision of 20.12.2026: «Ausgelassen» gives 0 status points and never deducts points.
// The four cases the trainer asked to check, computed from the units of the current week.
describe('season points: skipped units (decision 20.12.2026)', () => {
	const e = (id, status, extra = {}) => ({ _id: id, status, dauer: 20, ...extra });
	const saison = (quiz, rueckblick) => ({
		quiz: quiz ? { 1: { am: 'x' } } : {},
		rueckblick: rueckblick ? { 1: { am: 'x' } } : {}
	});
	const punkte = (einheiten, s = saison(false, false), pause = false) =>
		saisonPunkte({ verlauf: [], saison: s, pauseDieseWoche: pause }, einheiten);

	it('only skipped: 0 points, shown as a neutral state', () => {
		expect(punkte([e('a', 'ausgelassen'), e('b', 'ausgelassen')])).toBe(0);
		const [woche] = saisonWochen({ verlauf: [] }, [e('a', 'ausgelassen')]);
		expect(woche).toMatchObject({ status: false, nurAusgelassen: true, punkte: 0 });
	});
	it('done and another unit skipped: the 20 points of the week stay', () => {
		expect(punkte([e('a', 'erledigt'), e('b', 'ausgelassen')])).toBe(20);
		expect(punkte([e('a', 'ersetzt', { ersatz: { dauer: 35 } }), e('b', 'ausgelassen')])).toBe(20);
		const [woche] = saisonWochen({ verlauf: [] }, [e('a', 'erledigt'), e('b', 'ausgelassen')]);
		expect(woche.nurAusgelassen).toBe(false);
	});
	it('skipped with quiz and review: 20 points from quiz and review only', () => {
		expect(punkte([e('a', 'ausgelassen')], saison(true, true))).toBe(20);
		expect(punkte([e('a', 'ausgelassen')], saison(true, false))).toBe(10);
	});
	it('Pause: 20 points, also with skipped units, 40 with quiz and review', () => {
		expect(punkte([], saison(false, false), true)).toBe(20);
		expect(punkte([e('a', 'ausgelassen')], saison(false, false), true)).toBe(20);
		expect(punkte([e('a', 'ausgelassen')], saison(true, true), true)).toBe(40);
	});
	it('skipping never lowers the points: same total with or without the skipped unit', () => {
		const ohne = punkte([e('a', 'erledigt'), e('b', 'offen')], saison(true, true));
		const mit = punkte([e('a', 'erledigt'), e('b', 'ausgelassen')], saison(true, true));
		expect([ohne, mit]).toEqual([40, 40]);
	});
	it('rank thresholds stay: 0 E, 40 D, 80 C, 140 B, 200 A, 260 S, 320 SS, 380 SSS', () => {
		expect([0, 40, 80, 140, 200, 260, 320, 380].map((p) => rangAus(p).id)).toEqual(RANG_IDS);
		expect([39, 79, 139, 199, 259, 319, 379].map((p) => rangAus(p).id)).toEqual(
			RANG_IDS.slice(0, 7)
		);
		expect(regeln.qualifyingWeekStatuses).toEqual(['completed', 'replaced', 'paused']);
	});
});

// Acceptance cases from Paket 07 (03-ABNAHME.md)
describe('season points (Paket 07)', () => {
	const offen = { erledigt: 0, ersetzt: 0, ausgelassen: 0, xp: 0, pause: false };
	const voll = { erledigt: 1, xp: 25 };

	it('uses the rule file: 20 + 10 + 10, at most 40 a week and 480 a season, ranks like the manifest', () => {
		expect(PUNKTE).toEqual({ status: 20, quiz: 10, rueckblick: 10 });
		expect(PUNKTE_PRO_WOCHE).toBe(40);
		expect(PUNKTE_MAX).toBe(480);
		expect(regeln.ranks.map((r) => [r.id, r.minPoints])).toEqual(RAENGE.map((r) => [r.id, r.ab]));
	});
	it('gives 0 points when status, quiz and review are open', () => {
		expect(wochenPunkte(offen)).toBe(0);
		expect(wochenPunkte(undefined)).toBe(0);
	});
	it('gives 20 points for erledigt, ersetzt or Pause as the weekly status', () => {
		expect(wochenPunkte({ ...offen, erledigt: 1, xp: 25 })).toBe(20);
		expect(wochenPunkte({ ...offen, erledigt: 1, ersetzt: 1, xp: 90 })).toBe(20);
		expect(wochenPunkte({ ...offen, pause: true })).toBe(20);
	});
	it('gives at most 20 status points for several statuses in one week', () => {
		expect(wochenPunkte({ erledigt: 3, ersetzt: 1, ausgelassen: 2, xp: 90, pause: true })).toBe(20);
	});
	it('adds 10 for the quiz and 10 for the review, also in a pause or skipped week', () => {
		expect(wochenPunkte(offen, { quiz: true })).toBe(10);
		expect(wochenPunkte({ ...offen, pause: true }, { rueckblick: true })).toBe(30);
	});
	it('reaches exactly 480 and SSS with 40 points in each of the 12 weeks', () => {
		const nr = Array.from({ length: 12 }, (_, i) => i + 1);
		const alle = Object.fromEntries(nr.map((n) => [n, { am: 'x' }]));
		const spieler = { verlauf: Array(11).fill(voll), saison: { quiz: alle, rueckblick: alle } };
		const einheiten = [{ _id: '1', status: 'erledigt', dauer: 20 }];
		expect(saisonPunkte(spieler, einheiten)).toBe(480);
		expect(rangAus(saisonPunkte(spieler, einheiten)).id).toBe('SSS');
	});
	it('has SSS at 380 and SS at 370, the closest reachable value below', () => {
		expect(rangAus(380).id).toBe('SSS');
		expect(rangAus(370).id).toBe('SS');
	});
	it('ignores weeks after week 12 and quiz entries for weeks that do not exist yet', () => {
		const spieler = {
			verlauf: Array(14).fill(voll),
			saison: { quiz: { 13: { am: 'x' }, 14: { am: 'x' } } }
		};
		expect(aktuelleSaisonWoche(spieler)).toBeNull();
		expect(saisonPunkte(spieler, [])).toBe(240);
		expect(saisonPunkte({ verlauf: [], saison: { quiz: { 2: { am: 'x' } } } }, [])).toBe(0);
	});
	it('drops the status part on undo of the last qualifying entry, quiz and review stay', () => {
		const saison = { quiz: { 1: { am: 'x' } }, rueckblick: { 1: { am: 'x' } } };
		const mit = saisonPunkte({ verlauf: [], saison }, [
			{ _id: 'a', status: 'erledigt', dauer: 20 }
		]);
		const ohne = saisonPunkte({ verlauf: [], saison }, [{ _id: 'a', status: 'offen' }]);
		expect([mit, ohne]).toEqual([40, 20]);
	});
	it('lists the weeks with their parts; the current week follows the history', () => {
		const wochen = saisonWochen({ verlauf: [voll, offen], saison: { quiz: { 3: {} } } }, []);
		expect(wochen).toEqual([
			{ nr: 1, status: true, nurAusgelassen: false, quiz: false, rueckblick: false, punkte: 20 },
			{ nr: 2, status: false, nurAusgelassen: false, quiz: false, rueckblick: false, punkte: 0 },
			{ nr: 3, status: false, nurAusgelassen: false, quiz: true, rueckblick: false, punkte: 10 }
		]);
		expect(aktuelleSaisonWoche({ verlauf: [voll, offen] })).toBe(3);
		expect(wochenstatusErfasst(offen)).toBe(false);
	});
	it('names the next rank and the missing points', () => {
		expect(naechsterRang(0)).toEqual({ rang: RAENGE[1], fehlen: 40 });
		expect(naechsterRang(379).fehlen).toBe(1);
		expect(naechsterRang(380)).toBeNull();
	});
});

describe('equipped jersey', () => {
	it('keeps an allowed choice and falls back to the highest rank otherwise', () => {
		expect(ausgeruestet('E', 100).id).toBe('E');
		expect(ausgeruestet('B', 100).id).toBe('C'); // B needs 140
		expect(ausgeruestet(null, 45).id).toBe('D');
		expect(ausgeruestet('unbekannt', 0).id).toBe('E');
	});
	it('shows goalkeepers the black kit for E and D, the shared motif above', () => {
		expect(kitFuer(RAENGE[0], 'torwart')).toBe('/lokal/fcwb/kits/tw-e.webp');
		expect(kitFuer(RAENGE[1], 'torwart')).toBe('/lokal/fcwb/kits/tw-d.webp');
		expect(kitFuer(RAENGE[2], 'torwart')).toBe(RAENGE[2].kit);
		expect(kitFuer(RAENGE[0], 'verteidigung')).toBe(RAENGE[0].kit);
	});
});

describe('kabine()', () => {
	const verlauf = [
		{ erledigt: 2, geplant: 3, xp: 50 },
		{ erledigt: 0, geplant: 3, xp: 0, pause: true },
		{ erledigt: 0, geplant: 3, xp: 0 }
	];
	const einheiten = [{ _id: '1', status: 'erledigt', dauer: 25 }];

	it('computes points from history and the current week; viewing changes nothing', () => {
		const k = kabine({ verlauf, profil: { position: 'fluegel' } }, einheiten);
		expect(k.punkte).toBe(60);
		expect(k.rang.id).toBe('D');
		expect(k.ausgeruestet.id).toBe('D');
		expect(k.naechster.rang.id).toBe('C');
		expect(k.raenge.filter((r) => r.frei).map((r) => r.id)).toEqual(['E', 'D']);
		expect(k.neuFrei).toBeNull();
	});
	it('replaces a jersey that is no longer allowed after a correction', () => {
		const k = kabine({ verlauf: [], kabine: { trikot: 'D' } }, []);
		expect(k.punkte).toBe(0);
		expect(k.ausgeruestet.id).toBe('E');
	});
	it('offers a rank only if it was unlocked after the jersey was chosen', () => {
		const vorher = kabine({ verlauf, kabine: { trikot: 'E', stand: 'E' } }, einheiten);
		expect(vorher.ausgeruestet.id).toBe('E');
		expect(vorher.neuFrei.id).toBe('D');
		// E chosen on purpose while D was already unlocked: nothing "new"
		const bewusst = kabine({ verlauf, kabine: { trikot: 'E', stand: 'D' } }, einheiten);
		expect(bewusst.neuFrei).toBeNull();
	});
	it('uses the goalkeeper kit for the equipped jersey', () => {
		const k = kabine({ verlauf: [], profil: { position: 'torwart' } }, []);
		expect(k.ausgeruestet.bild).toBe('/lokal/fcwb/kits/tw-e.webp');
	});
});
