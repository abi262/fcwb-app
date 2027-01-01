import { describe, it, expect } from 'vitest';
import {
	datumInZuerich,
	einheitAusSlot,
	isoWoche,
	istMontag,
	montagVon,
	passendeUebungen,
	phaseFuerWoche,
	planLuecken,
	planWoche,
	planWochenNr,
	vorlageVorschlagen
} from '#lib/planung.js';
import uebungen from '../../data/uebungen.json';
import vorlagen from '../../data/planvorlagen.json';

const gemischt = vorlagen.find((v) => v.id === 'gemischt');
const antritt = vorlagen.find((v) => v.id === 'antritt');

const profil = (extra = {}) => ({
	position: 'mittelfeld',
	orte: ['zuhause', 'draussen'],
	niveau: 'mittel',
	fokus: 'gemischt',
	...extra
});

describe('planLuecken: the real reason for an empty slot (KE-1)', () => {
	const grundFuer = (vorlage, p, nr) =>
		planLuecken(planWoche(vorlage, p, uebungen, nr), vorlage, p, uebungen, nr);
	const wochen = (vorlage, p) =>
		Array.from({ length: vorlage.wochen }, (_, i) => grundFuer(vorlage, p, i + 1));

	it('names the place, never the time, if no time was set', () => {
		for (const vorlage of vorlagen) {
			const gruende = wochen(vorlage, profil({ orte: ['draussen'] })).map((l) => l.grund);
			expect(gruende).not.toContain('zeit');
		}
		expect(wochen(gemischt, profil({ orte: ['draussen'] })).map((l) => l.grund)).toContain('ort');
	});

	it('has no gap in the suggested plans at home or with a second place', () => {
		const saison = vorlagen.filter((v) => v.saisonplan === true);
		expect(saison.length).toBeGreaterThan(0);
		for (const vorlage of saison) {
			for (const orte of [['zuhause'], ['zuhause', 'draussen']]) {
				for (const l of wochen(vorlage, profil({ orte }))) {
					expect(l).toEqual({ anzahl: 0, grund: null });
				}
			}
		}
	});

	it('names neither time nor place if changing them does not help', () => {
		const alle = profil({ orte: ['gym', 'zuhause', 'draussen'], niveau: 'einstieg' });
		expect(wochen(antritt, alle).map((l) => l.grund)).toContain('plan');
		expect(wochen(antritt, alle).map((l) => l.grund)).not.toContain('ort');
	});

	it('names the time only if more time would fill a gap', () => {
		const saison = vorlagen.filter((v) => v.saisonplan === true);
		const knapp = saison.flatMap((v) => wochen(v, profil({ zeit: 5 })));
		expect(knapp.map((l) => l.grund)).toContain('zeit');
		expect(knapp.map((l) => l.grund)).not.toContain('ort');
		// enough time, but only outside: the place is the reason
		const draussen = saison.flatMap((v) => wochen(v, profil({ orte: ['draussen'], zeit: 120 })));
		expect(draussen.map((l) => l.grund)).toContain('ort');
		expect(draussen.map((l) => l.grund)).not.toContain('zeit');
	});
});

describe('Übungsbibliothek (data/uebungen.json)', () => {
	it('every exercise has all fields, 2–4 steps and a source', () => {
		const ids = new Set();
		for (const u of uebungen) {
			expect(u.name && u.ziel && u.material && u.hinweis).toBeTruthy();
			expect(u.schritte.length).toBeGreaterThanOrEqual(2);
			expect(u.schritte.length).toBeLessThanOrEqual(4);
			expect(u.quelle.text).toBeTruthy();
			expect(u.quelle.url).toMatch(/^https:\/\//);
			expect(ids.has(u.id)).toBe(false);
			ids.add(u.id);
		}
	});

	it('never claims a confirmation by professionals', () => {
		expect(JSON.stringify(uebungen)).not.toMatch(/Profis bestätigt/i);
	});
});

describe('passendeUebungen', () => {
	it('never suggests gym exercises without a gym subscription', () => {
		for (const kategorie of ['antritt', 'ausdauer', 'kraft-rumpf', 'praevention']) {
			const liste = passendeUebungen(uebungen, profil(), kategorie);
			expect(liste.every((u) => u.orte.some((o) => o !== 'gym'))).toBe(true);
		}
	});

	it('respects the level and the cap of the phase', () => {
		const fit = profil({ niveau: 'fit', orte: ['gym'] });
		expect(passendeUebungen(uebungen, fit, 'kraft-rumpf').map((u) => u.niveau)).toContain('fit');
		expect(
			passendeUebungen(uebungen, fit, 'kraft-rumpf', 'mittel').some((u) => u.niveau === 'fit')
		).toBe(false);
		const einstieg = profil({ niveau: 'einstieg' });
		expect(
			passendeUebungen(uebungen, einstieg, 'antritt').every((u) => u.niveau === 'einstieg')
		).toBe(true);
	});

	it('gives a goalkeeper other exercises than a striker', () => {
		const torwart = passendeUebungen(uebungen, profil({ position: 'torwart' }), 'antritt');
		const sturm = passendeUebungen(uebungen, profil({ position: 'sturm' }), 'antritt');
		expect(torwart[0].positionen).toEqual(['torwart']);
		expect(sturm.some((u) => u.positionen.includes('torwart'))).toBe(false);
		expect(sturm[0].id).toBe('sturm-tiefe'); // position-specific first
	});

	it('returns an empty list if nothing fits (no invented exercise)', () => {
		const nurGym = profil({ orte: ['gym'], niveau: 'einstieg', position: 'torwart' });
		expect(passendeUebungen(uebungen, nurGym, 'antritt')).toEqual([]);
	});
});

describe('planWoche', () => {
	it('follows the phases: foundation, build-up, specific, deload', () => {
		expect([1, 4, 7, 10].map((nr) => phaseFuerWoche(gemischt, nr).name)).toEqual([
			'Grundlage',
			'Aufbau',
			'Spezifisch',
			'Entlastung'
		]);
		expect(phaseFuerWoche(gemischt, 11)).toBeNull();
		expect(planWoche(gemischt, profil(), uebungen, 0)).toEqual([]);
	});

	it('plans 3 different exercises on Mo, Mi, Fr', () => {
		const woche = planWoche(antritt, profil(), uebungen, 1);
		expect(woche.map((s) => s.wochentag)).toEqual(['Mo', 'Mi', 'Fr']);
		expect(woche.map((s) => s.kategorie)).toEqual(['praevention', 'kraft-rumpf', 'antritt']);
		expect(new Set(woche.map((s) => s.uebung.id)).size).toBe(3);
	});

	it('is deterministic and rotates from week to week', () => {
		const a = planWoche(gemischt, profil(), uebungen, 2).map((s) => s.uebung.id);
		expect(planWoche(gemischt, profil(), uebungen, 2).map((s) => s.uebung.id)).toEqual(a);
		expect(planWoche(gemischt, profil(), uebungen, 3).map((s) => s.uebung.id)).not.toEqual(a);
	});

	it('makes the deload week about 40 % shorter', () => {
		const woche = planWoche(gemischt, profil(), uebungen, 10);
		for (const s of woche) {
			expect(s.dauer).toBeLessThan(s.uebung.dauer);
			expect(s.dauer % 5).toBe(0);
		}
	});

	it('uses trainer changes and additional exercises', () => {
		const plan = {
			anpassungen: [{ woche: 2, slot: 'Mo-0', uebungId: 'nordic-hamstring' }],
			extras: [{ woche: 2, tag: 'Sa', uebungId: 'dauerlauf-locker' }]
		};
		const woche = planWoche(gemischt, profil(), uebungen, 2, plan);
		expect(woche[0].uebung.id).toBe('nordic-hamstring');
		expect(woche.at(-1)).toMatchObject({ wochentag: 'Sa', extra: true });
		expect(woche.at(-1).uebung.id).toBe('dauerlauf-locker');
	});

	it('leaves a slot empty if no exercise fits', () => {
		const nurGym = profil({ orte: ['gym'], niveau: 'einstieg', position: 'torwart' });
		const woche = planWoche(antritt, nurGym, uebungen, 1);
		expect(woche.find((s) => s.kategorie === 'antritt').uebung).toBeNull();
	});
});

describe('einheitAusSlot', () => {
	it('creates a unit with the place from the profile and the source', () => {
		const [slot] = planWoche(gemischt, profil({ orte: ['zuhause'] }), uebungen, 10);
		const einheit = einheitAusSlot(slot, profil({ orte: ['zuhause'] }), {
			spielerId: 'p1',
			woche: '2026-W50'
		});
		expect(einheit).toMatchObject({ spielerId: 'p1', woche: '2026-W50', herkunft: 'plan' });
		expect(einheit.ort).toBe('Zuhause');
		expect(einheit.quelle.url).toMatch(/^https/);
		expect(einheit.hinweis).toMatch(/^Entlastungswoche/);
	});
});

describe('vorlageVorschlagen', () => {
	it('suggests the 12-week season plan: sprint plan for "Antritt", otherwise the mixed plan', () => {
		expect(vorlageVorschlagen(vorlagen, { fokus: 'antritt' }).id).toBe('saison-antritt');
		expect(vorlageVorschlagen(vorlagen, { fokus: 'ausdauer' }).id).toBe('saison-gemischt');
		expect(vorlageVorschlagen(vorlagen, null).id).toBe('saison-gemischt');
		// without season templates (old database) the 10-week templates as before
		const alt = vorlagen.filter((v) => !v.saisonplan);
		expect(vorlageVorschlagen(alt, { fokus: 'antritt' }).id).toBe('antritt');
	});
});

describe('season templates over 12 weeks (Paket 08)', () => {
	const saison = vorlagen.find((v) => v.id === 'saison-gemischt');
	const saisonAntritt = vorlagen.find((v) => v.id === 'saison-antritt');
	const alleWochen = (v, p) =>
		Array.from({ length: 12 }, (_, i) => planWoche(v, p, uebungen, i + 1));

	it('covers weeks 1 to 12 without gaps, one unit plus one voluntary in normal weeks', () => {
		for (const v of [saison, saisonAntritt]) {
			for (const p of [profil(), profil({ position: 'torwart' }), profil({ orte: ['gym'] })]) {
				alleWochen(v, p).forEach((woche, i) => {
					const nr = i + 1;
					expect(woche.length, `${v.id} W${nr}`).toBeGreaterThan(0);
					// never the same exercise twice in a week
					const ids = woche.filter((s) => s.uebung).map((s) => s.uebung.id);
					expect(new Set(ids).size).toBe(ids.length);
					const pflicht = woche.filter((s) => !s.freiwillig);
					if ([5, 11, 12].includes(nr)) {
						// game weeks: recovery as default, only a short voluntary unit
						expect(pflicht).toHaveLength(0);
						expect(woche.every((s) => s.dauer <= 15)).toBe(true);
					} else {
						expect(pflicht).toHaveLength(1);
					}
				});
			}
		}
		expect(planWoche(saison, profil(), uebungen, 13)).toEqual([]);
	});

	it('fits time, place and level: 20 minutes at home', () => {
		const p = profil({ orte: ['zuhause'], niveau: 'einstieg', zeit: 20 });
		for (const woche of alleWochen(saison, p)) {
			for (const s of woche.filter((s) => s.uebung)) {
				expect(s.uebung.orte).toContain('zuhause');
				expect(s.uebung.dauer).toBeLessThanOrEqual(20);
				expect(s.uebung.niveau).toBe('einstieg');
			}
		}
	});

	it('fits a profile with pitch and gym, more time and a higher level differently', () => {
		const zuhause = profil({ orte: ['zuhause'], niveau: 'einstieg', zeit: 20 });
		const gym = profil({ orte: ['draussen', 'gym'], niveau: 'fit', zeit: 60 });
		const a = alleWochen(saison, zuhause).flat();
		const b = alleWochen(saison, gym).flat();
		for (const s of b.filter((s) => s.uebung)) {
			expect(s.uebung.orte.some((o) => ['draussen', 'gym'].includes(o))).toBe(true);
			expect(s.uebung.dauer).toBeLessThanOrEqual(60);
		}
		expect(b.map((s) => s.uebung?.id)).not.toEqual(a.map((s) => s.uebung?.id));
		// time and place of the unit are taken over into the player's unit
		const [slot] = planWoche(saison, gym, uebungen, 1);
		const einheit = einheitAusSlot(slot, gym, { spielerId: 'x', woche: '2027-W03' });
		expect(einheit.material).toBeTruthy();
		expect(['Draussen', 'Gym']).toContain(einheit.ort);
	});

	it('uses the position ideas first: goalkeeper gets the goalkeeper exercises', () => {
		const tw = profil({ position: 'torwart', orte: ['zuhause', 'draussen'], niveau: 'mittel' });
		const ids = alleWochen(saisonAntritt, tw)
			.flat()
			.map((s) => s.uebung?.id);
		expect(ids).toContain('torwart-reaktion');
	});

	it('shows a gap instead of an unsuitable exercise when nothing fits the time', () => {
		const kurz = uebungen.map((u) => ({ ...u, dauer: 30 }));
		const [slot] = planWoche(saison, profil({ zeit: 20 }), kurz, 1);
		expect(slot.uebung).toBeNull();
		expect(slot.dauer).toBe(0);
	});

	it('does not change the exercises of plans with the old 10-week templates', () => {
		const p = profil({ position: 'torwart', zeit: 20 });
		const ohneNeues = profil({ position: 'torwart' });
		for (let nr = 1; nr <= 10; nr++) {
			expect(planWoche(gemischt, p, uebungen, nr).map((s) => s.uebung?.id)).toEqual(
				planWoche(gemischt, ohneNeues, uebungen, nr).map((s) => s.uebung?.id)
			);
		}
	});

	it('marks the voluntary unit and adds the week hint of game weeks', () => {
		const [slot] = planWoche(saison, profil(), uebungen, 5);
		expect(slot.freiwillig).toBe(true);
		const einheit = einheitAusSlot(slot, profil(), { spielerId: 'x', woche: '2027-W07' });
		expect(einheit.freiwillig).toBe(true);
		expect(einheit.hinweis).toMatch(/^Spielwoche: Erholung ist der Standard/);
	});
});

describe('dates', () => {
	it('computes the date in Europe/Zurich (UTC evening = next day in winter)', () => {
		expect(datumInZuerich(new Date('2026-12-06T23:30:00Z'))).toBe('2026-12-07');
		expect(datumInZuerich(new Date('2026-07-01T21:59:00Z'))).toBe('2026-07-01');
	});

	it('finds the Monday and the ISO week, also across the new year', () => {
		expect(montagVon('2026-12-06')).toBe('2026-11-30');
		expect(isoWoche('2026-12-09')).toBe('2026-W50');
		expect(isoWoche('2027-01-01')).toBe('2026-W53');
		expect(isoWoche('2027-01-04')).toBe('2027-W01');
		expect(istMontag('2026-12-07')).toBe(true);
		expect(istMontag('2026-12-08')).toBe(false);
		expect(istMontag('irgendwas')).toBe(false);
	});

	it('counts the plan week from the start Monday', () => {
		expect(planWochenNr('2026-12-07', '2026-12-07')).toBe(1);
		expect(planWochenNr('2026-12-07', '2026-12-13')).toBe(1);
		expect(planWochenNr('2026-12-07', '2026-12-14')).toBe(2);
		expect(planWochenNr('2026-11-16', '2026-12-09')).toBe(4);
		expect(planWochenNr('2026-12-14', '2026-12-09')).toBe(0);
	});
});
