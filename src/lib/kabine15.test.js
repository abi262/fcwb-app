// Paket 15 «Kabine»: stage names, all 481 point values against the eight thresholds, jersey choice
// independent of the reached rank, collection without invented success, Phoenix from data only.
import { describe, expect, it } from 'vitest';
import {
	RAENGE,
	SONDEREDITIONEN,
	ausgeruestet,
	kabine,
	neueRaenge,
	phoenixErwacht,
	rangAus,
	saisonUebergang,
	sammlung,
	trikotZulaessig
} from './kabine.js';

const NAMEN = [
	'Ursprung',
	'Silberfunke',
	'Sturmfront',
	'Kristallherz',
	'Königsblau',
	'Obsidian',
	'Seraphim',
	'Apotheosis'
];
const GRENZEN = [0, 40, 80, 140, 200, 260, 320, 380];
const woche = (felder) => ({ geplant: 1, erledigt: 0, ersetzt: 0, xp: 0, pause: false, ...felder });

describe('Paket 15: acht Stufen', () => {
	it('verwendet die Namen und Grenzen aus dem Auftrag', () => {
		expect(RAENGE.map((r) => r.name)).toEqual(NAMEN);
		expect(RAENGE.map((r) => r.ab)).toEqual(GRENZEN);
		expect(RAENGE.map((r) => r.id)).toEqual(['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS']);
		for (const r of RAENGE) {
			expect(r.seltenheit).toBeTruthy();
			expect(r.rangTitel).toBeTruthy();
			expect(r.nameEntwurf06).toBeTruthy();
		}
		expect(RAENGE.at(-1).seltenheit).toBe('Göttlich');
	});

	it('gibt für alle 481 Punktestände genau die erreichten Trikots frei', () => {
		for (let p = 0; p <= 480; p++) {
			const frei = RAENGE.filter((r) => trikotZulaessig(r.id, p)).map((r) => r.id);
			const erwartet = RAENGE.filter((r) => p >= r.ab).map((r) => r.id);
			expect(frei, `${p} Punkte`).toEqual(erwartet);
			expect(rangAus(p).id).toBe(erwartet.at(-1));
		}
	});

	it.each(GRENZEN.map((g, i) => [RAENGE[i].id, g]))(
		'Grenze %s: ab %i frei, 1 Punkt darunter gesperrt',
		(id, g) => {
			expect(trikotZulaessig(id, g)).toBe(true);
			if (g > 0) expect(trikotZulaessig(id, g - 1)).toBe(false);
		}
	);

	it('lässt ein früheres Trikot anziehen, ohne den erreichten Rang zu ändern', () => {
		expect(ausgeruestet('E', 330).id).toBe('E');
		expect(rangAus(330).id).toBe('SS');
		const spieler = {
			verlauf: Array(8).fill(woche({ erledigt: 1 })),
			kabine: { trikot: 'D', stand: 'C' }
		};
		const k = kabine(spieler, []);
		expect(k.ausgeruestet.id).toBe('D');
		expect(k.rang.id).toBe(rangAus(k.punkte).id);
	});

	it('nennt die neu erreichten Stufen in der Reihenfolge für die Freischaltung', () => {
		expect(neueRaenge('C', 210).map((r) => r.id)).toEqual(['B', 'A']);
		expect(neueRaenge('A', 210)).toEqual([]);
		expect(neueRaenge(undefined, 45).map((r) => r.id)).toEqual(['D']);
	});
});

describe('Sammlung', () => {
	it('erfindet keine Erfolge: ohne Vergabe ist jede Edition eine Vorschau', () => {
		const s = sammlung({ verlauf: [] }, []);
		expect(s.editionen).toHaveLength(7);
		expect(s.editionen.every((e) => e.vorschau && !e.erreicht)).toBe(true);
		expect(s.erreicht).toBe(0);
		expect(SONDEREDITIONEN.every((e) => e.bedingung.length > 10)).toBe(true);
	});

	it('zeigt eine vom Trainer vergebene Edition als erreicht', () => {
		const s = sammlung({ verlauf: [], ardor: { erfolge: { captain: { am: '2027-01-20' } } } }, []);
		expect(s.editionen.find((e) => e.id === 'captain').erreicht).toBe(true);
		expect(s.erreicht).toBe(1);
	});

	it('erweckt den Phönix nur nach einer Pause, auf die eine aktive Woche folgt', () => {
		expect(phoenixErwacht({ verlauf: [woche({ erledigt: 1 })] }, [])).toBe(false);
		expect(phoenixErwacht({ verlauf: [woche({ pause: true })] }, [])).toBe(false);
		expect(phoenixErwacht({ verlauf: [woche({ pause: true }), woche({ erledigt: 1 })] }, [])).toBe(
			true
		);
		// a pause followed only by skipped units is no return
		expect(
			phoenixErwacht({ verlauf: [woche({ pause: true }), woche({ ausgelassen: 1 })] }, [])
		).toBe(false);
	});
});

describe('Saisonwechsel (Konzept)', () => {
	it('beginnt Punkte und Rang neu, behält Charakter und Erfolge und ändert nichts am Spieler', () => {
		const spieler = {
			verlauf: Array(12).fill(woche({ erledigt: 1 })),
			ardor: { charakter: { haupttyp: 'atlas' }, erfolge: { captain: { am: 'x' } } }
		};
		const kopie = structuredClone(spieler);
		const u = saisonUebergang(spieler);
		expect(u.neu).toMatchObject({ saisonpunkte: 0, rang: 'E' });
		expect(u.bleibt.charakter).toEqual({ haupttyp: 'atlas' });
		expect(u.bleibt.erfolge).toHaveProperty('captain');
		expect(u.offen).toContain('OVR-Übertrag');
		expect(spieler).toEqual(kopie);
	});
});
