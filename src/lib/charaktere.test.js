import { describe, expect, it } from 'vitest';
import {
	FRAGEN,
	FRAGEN_KURZ,
	TYPEN,
	TYP_IDS,
	antwortenGueltig,
	auswerten,
	gelegenheiten,
	nebentypNach,
	punkte,
	rangfolge,
	tagesimpuls,
	typVon,
	wahlErlaubt,
	wiederholen
} from './charaktere.js';

// Build answers that choose the option leading to `typ` wherever possible; scales: 1 = «Eher ja»
function antwortenFuer(wunsch, skala = 3) {
	return FRAGEN.map((f) => {
		if (f.art === 'skala') {
			if (f.typen[0] === wunsch) return 0;
			if (f.typen[1] === wunsch) return 3;
			return skala;
		}
		const i = f.typen.indexOf(wunsch);
		return i >= 0 ? i : 0;
	});
}

describe('Charaktertypen (Paket 14)', () => {
	it('hat zehn Typen mit allen Angaben und drei Leitsprüchen', () => {
		expect(TYPEN).toHaveLength(10);
		expect(TYP_IDS).toEqual([
			'aether',
			'agni',
			'atlas',
			'chronos',
			'indra',
			'nyx',
			'surya',
			'varuna',
			'vajra',
			'prometheus'
		]);
		for (const t of TYPEN) {
			for (const feld of [
				'titel',
				'element',
				'farbe',
				'aura',
				'staerke',
				'potenzial',
				'faehigkeit',
				'geschichte'
			]) {
				expect(t[feld], `${t.id}.${feld}`).toBeTruthy();
			}
			expect(t.leitsprueche).toHaveLength(3);
			expect(t.ecken).toBeGreaterThanOrEqual(5);
		}
	});

	it('hat zwölf Fragen: 8 Szenarien mit 4 Optionen, 4 Skalen mit 2 Typen', () => {
		expect(FRAGEN).toHaveLength(12);
		FRAGEN.slice(0, 8).forEach((f) => {
			expect(f.art).toBe('szenario');
			expect(f.optionen).toHaveLength(4);
			expect(f.typen).toHaveLength(4);
		});
		FRAGEN.slice(8).forEach((f) => {
			expect(f.art).toBe('skala');
			expect(f.typen).toHaveLength(2);
		});
	});

	it('gibt jedem Typ genau 4 Gelegenheiten und keinem Typ zwei Optionen in derselben Frage', () => {
		expect(Object.values(gelegenheiten())).toEqual(Array(10).fill(4));
		for (const f of FRAGEN) expect(new Set(f.typen).size).toBe(f.typen.length);
	});

	it('dokumentiert die umgehängten Optionen: im Entwurf hatten Atlas/Prometheus 5, Chronos/Surya 3', () => {
		const entwurf = FRAGEN.map((f) => ({
			typen: f.typen.map((t, o) => f.umgehaengt?.[o] ?? t)
		}));
		const g = gelegenheiten(entwurf);
		expect(g).toMatchObject({ atlas: 5, prometheus: 5, chronos: 3, surya: 3 });
		expect(FRAGEN.filter((f) => f.umgehaengt).length).toBe(3);
	});
});

describe('Kurzversion mit neun Fragen (Paket 22)', () => {
	it('nimmt neun bestehende Fragen und gibt jedem Typ genau 3 Gelegenheiten', () => {
		expect(FRAGEN_KURZ).toHaveLength(9);
		for (const f of FRAGEN_KURZ) expect(FRAGEN).toContain(f);
		expect(Object.values(gelegenheiten(FRAGEN_KURZ))).toEqual(Array(10).fill(3));
	});

	it('hält den Anteil je Typ über alle Antwortkombinationen zwischen 8 und 12 Prozent', () => {
		const anteil = Object.fromEntries(TYP_IDS.map((id) => [id, 0]));
		const total = 4 ** 9;
		for (let k = 0; k < total; k++) {
			const a = Array.from({ length: 9 }, (_, i) => (k >> (2 * i)) & 3);
			const r = auswerten(a, FRAGEN_KURZ);
			for (const id of r.wahlHaupt ?? [r.haupttyp]) anteil[id] += 1 / (r.wahlHaupt?.length ?? 1);
		}
		for (const id of TYP_IDS) {
			expect(anteil[id] / total, id).toBeGreaterThan(0.08);
			expect(anteil[id] / total, id).toBeLessThan(0.12);
		}
	}, 30_000);

	it('verlangt genau neun Antworten; ohne Angabe gelten weiter zwölf', () => {
		expect(auswerten(Array(9).fill(0), FRAGEN_KURZ)).not.toBeNull();
		expect(auswerten(Array(9).fill(0))).toBeNull();
		expect(auswerten(Array(12).fill(0), FRAGEN_KURZ)).toBeNull();
		expect(wiederholen('nyx', Array(9).fill(0), FRAGEN_KURZ).haupttyp).toBe('nyx');
	});
});

describe('Auswertung', () => {
	it('prüft die Antworten (12 Zahlen 0–3)', () => {
		expect(antwortenGueltig(Array(12).fill(0))).toBe(true);
		expect(antwortenGueltig(Array(11).fill(0))).toBe(false);
		expect(antwortenGueltig([...Array(11).fill(0), 4])).toBe(false);
		expect(antwortenGueltig([...Array(11).fill(0), '1'])).toBe(false);
		expect(antwortenGueltig(null)).toBe(false);
		expect(auswerten(Array(5).fill(1))).toBeNull();
	});

	it('verteilt 3 Punkte pro Frage, auf der Skala 3/0, 2/1, 1/2, 0/3', () => {
		for (const a of [0, 1, 2, 3]) {
			const p = punkte(Array(12).fill(a));
			const summe = Object.values(p).reduce((s, t) => s + t.gesamt, 0);
			expect(summe).toBe(36);
		}
		const p = punkte([0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]);
		expect(p.agni.skala).toBe(2); // Q9 «Eher ja»: Agni 2, Varuna 1
		expect(p.varuna.skala).toBe(1);
	});

	it.each(TYP_IDS)('findet %s als Haupttyp, wenn die Antworten dorthin zeigen', (id) => {
		const r = auswerten(antwortenFuer(id));
		expect(r.haupttyp).toBe(id);
		expect(r.nebentyp === null || r.nebentyp !== id).toBe(true);
	});

	it('entscheidet einen Gleichstand nie nach der Reihenfolge der Liste, sondern lässt wählen', () => {
		// search a real tie for the main type among the answer combinations
		let gefunden = null;
		for (let k = 0; k < 4 ** 12 && !gefunden; k += 9973) {
			const a = Array.from({ length: 12 }, (_, i) => (k >> (2 * i)) & 3);
			const r = auswerten(a);
			if (r.wahlHaupt) gefunden = r;
		}
		expect(gefunden).not.toBeNull();
		expect(gefunden.haupttyp).toBeNull();
		expect(gefunden.wahlHaupt.length).toBeGreaterThan(1);
		// tied types really have the same total, scenario and scale points
		const [a, b] = gefunden.wahlHaupt;
		expect(gefunden.punkte[a]).toEqual(gefunden.punkte[b]);
	});

	it('löst Gleichstand zuerst über Szenario-, dann über Skalenpunkte', () => {
		const p = Object.fromEntries(TYP_IDS.map((id) => [id, { gesamt: 0, szenario: 0, skala: 0 }]));
		p.aether = { gesamt: 6, szenario: 3, skala: 3 };
		p.prometheus = { gesamt: 6, szenario: 6, skala: 0 };
		expect(rangfolge(p)[0]).toEqual(['prometheus']);
		expect(rangfolge(p)[1]).toEqual(['aether']);
		p.aether = { gesamt: 6, szenario: 6, skala: 0 };
		expect(rangfolge(p)[0]).toEqual(['aether', 'prometheus']);
	});

	it('bestimmt nach der Wahl des Haupttyps den Nebentyp ohne den Haupttyp', () => {
		const p = punkte(antwortenFuer('indra'));
		const { nebentyp, wahlNeben } = nebentypNach(p, 'indra');
		expect(nebentyp ?? wahlNeben[0]).not.toBe('indra');
	});

	it('akzeptiert nur angebotene Typen als Wahl (manipuliertes Formular)', () => {
		expect(wahlErlaubt('nyx', ['nyx', 'atlas'])).toBe(true);
		expect(wahlErlaubt('agni', ['nyx', 'atlas'])).toBe(false);
		expect(wahlErlaubt('zeus', ['zeus'])).toBe(false);
		expect(wahlErlaubt('nyx', null)).toBe(false);
	});
});

describe('Wiederholung bei späterer Entwicklung', () => {
	it('behält den Ursprung und nimmt die stärkste andere Tendenz als Nebentyp', () => {
		const r = wiederholen('atlas', antwortenFuer('atlas'));
		expect(r.haupttyp).toBe('atlas');
		expect(r.nebentyp ?? r.wahlNeben[0]).not.toBe('atlas');
		const r2 = wiederholen('atlas', antwortenFuer('prometheus'));
		expect(r2.haupttyp).toBe('atlas');
		expect(r2.nebentyp).toBe('prometheus');
	});

	it('lehnt einen unbekannten Ursprung oder unvollständige Antworten ab', () => {
		expect(wiederholen('zeus', antwortenFuer('atlas'))).toBeNull();
		expect(wiederholen('atlas', [1, 2])).toBeNull();
	});
});

describe('Tagesimpuls', () => {
	it('wechselt nach Wochentag zwischen Potenzial, Leitspruch und Pause', () => {
		const t = typVon('vajra');
		expect(tagesimpuls('vajra', 0)).toBe(t.potenzial);
		expect(tagesimpuls('vajra', 1)).toBe(t.leitsprueche[0]);
		expect(tagesimpuls('vajra', 2)).toBe('Deine Pause gehört zum Plan.');
		expect(tagesimpuls('vajra', 3)).toBe(t.potenzial);
		expect(tagesimpuls('unbekannt', 1)).toBeNull();
	});
});
