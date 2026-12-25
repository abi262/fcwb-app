import { describe, expect, it } from 'vitest';
import { BEISPIEL_SPIELER, rangliste } from './ranglisten-beispiel.js';
import { SPIELER_IDS } from './server/beispieldaten.js';

describe('Beispiel-Ranglisten (fiktiv)', () => {
	it('enthält keine echten Spieler-IDs und keine privaten Felder', () => {
		const echte = Object.values(SPIELER_IDS);
		for (const s of BEISPIEL_SPIELER) {
			expect(echte).not.toContain(s.id);
			expect(s.name).toMatch(/^Beispiel [A-Z]$/);
			for (const privat of ['ziel', 'fokus', 'rueckblick', 'grund', 'verletzung']) {
				expect(s).not.toHaveProperty(privat);
			}
		}
	});

	it('zeigt nur Spieler mit Freigabe, absteigend sortiert', () => {
		const r = rangliste('saisonpunkte');
		expect(r.map((s) => s.name)).toEqual(['Beispiel C', 'Beispiel A', 'Beispiel B', 'Beispiel D']);
		expect(r.some((s) => s.name === 'Beispiel E')).toBe(false);
		expect(rangliste('entwicklung')[0].text).toBe('+11 OVR seit Saisonstart');
		expect(rangliste('gibt-es-nicht')).toEqual([]);
	});

	it('teilt den Platz bei Gleichstand', () => {
		const r = rangliste('ovr', [
			{ id: 'x', name: 'Beispiel X', ovr: 40, vergleichFreigabe: true },
			{ id: 'y', name: 'Beispiel Y', ovr: 40, vergleichFreigabe: true }
		]);
		expect(r.map((s) => s.platz)).toEqual([1, null]);
	});
});
