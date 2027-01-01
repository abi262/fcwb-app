import { describe, expect, it } from 'vitest';
import { OVR_START, ovrSimulation, rahmenFarbe, teamOvr } from './ovr.js';

const woche = (felder) => ({ geplant: 1, erledigt: 0, ersetzt: 0, xp: 0, pause: false, ...felder });

describe('OVR-Simulation (Vorschlag, nicht bestätigt)', () => {
	it('startet für alle bei 30', () => {
		const r = ovrSimulation({ verlauf: [] }, []);
		expect(r.wert).toBe(OVR_START);
		expect(r.vorschlag).toBe(true);
	});

	it('zählt aktive Wochen und Rückblicke, ausgelassen bringt nichts', () => {
		const spieler = {
			verlauf: [
				woche({ erledigt: 1, xp: 20 }),
				woche({ pause: true }),
				woche({ ausgelassen: 1 }),
				woche({ ersetzt: 1, xp: 35 })
			],
			saison: { rueckblick: { 1: { a: 1 }, 3: { a: 1 } }, quiz: { 1: {}, 2: {}, 3: {} } }
		};
		const r = ovrSimulation(spieler, []);
		expect(r.teile).toEqual({ wochen: 3, rueckblicke: 2, ziele: 0 });
		expect(r.wert).toBe(35);
	});

	it('Quiz verändert den OVR nicht', () => {
		const ohne = ovrSimulation({ verlauf: [woche({ erledigt: 1, xp: 15 })] }, []);
		const mit = ovrSimulation(
			{ verlauf: [woche({ erledigt: 1, xp: 15 })], saison: { quiz: { 1: {}, 2: {} } } },
			[]
		);
		expect(mit.wert).toBe(ohne.wert);
	});

	it('begrenzt den Zuwachs auf 12 Wochen, 8 Rückblicke und 3 Ziele (max +23)', () => {
		const verlauf = Array.from({ length: 11 }, () => woche({ erledigt: 1, xp: 20 }));
		const rueckblick = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i + 1, {}]));
		const r = ovrSimulation(
			{ verlauf, saison: { rueckblick }, entwicklungszieleErreicht: 9, pauseDieseWoche: true },
			[]
		);
		expect(r.teile).toEqual({ wochen: 12, rueckblicke: 8, ziele: 3 });
		expect(r.wert).toBe(53);
	});
});

describe('Team-OVR und Rahmenfarbe', () => {
	it('mittelt gerundet und ignoriert leere Listen', () => {
		expect(teamOvr([30, 31, 34])).toBe(32);
		expect(teamOvr([])).toBeNull();
	});

	it('Gold erst ab Rang SS', () => {
		expect(rahmenFarbe('A')).not.toBe(rahmenFarbe('SS'));
		expect(rahmenFarbe('SS')).toBe('#ffd98a');
		expect(rahmenFarbe('unbekannt')).toBe(rahmenFarbe('E'));
	});
});
