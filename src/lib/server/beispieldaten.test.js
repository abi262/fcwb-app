import { describe, it, expect } from 'vitest';
import { SPIELER_IDS, TEAM_SAMMLUNGEN, schreibeBeispieldaten } from '#lib/server/beispieldaten.js';

// Fake database: records what would be deleted and inserted (no MongoDB needed)
function fakeDb() {
	const geloescht = [];
	const eingefuegt = {};
	return {
		geloescht,
		eingefuegt,
		collection: (name) => ({
			deleteMany: async () => geloescht.push(name),
			insertMany: async (docs) => (eingefuegt[name] = docs),
			insertOne: async (doc) => (eingefuegt[name] = [doc])
		})
	};
}

describe('schreibeBeispieldaten (npm run seed and "Testdaten zurücksetzen")', () => {
	it('empties all collections before inserting', async () => {
		const db = fakeDb();
		await schreibeBeispieldaten(db);
		expect(db.geloescht).toEqual([
			'spieler',
			'team',
			'einheiten',
			'uebungen',
			'planvorlagen',
			...TEAM_SAMMLUNGEN
		]);
		// ARDOR XI team collections start empty: no invented replies, votes or reports
		for (const name of TEAM_SAMMLUNGEN) expect(db.eingefuegt[name]).toBeUndefined();
	});

	it('writes the 4 sample players with fixed ids and 3 units for the first one', async () => {
		const db = fakeDb();
		const anzahl = await schreibeBeispieldaten(db);
		const spieler = db.eingefuegt.spieler;

		expect(anzahl).toBe(3);
		expect(spieler.map((s) => s._id.toString())).toEqual(Object.values(SPIELER_IDS));
		expect(spieler[0].name).toBe('Flügel Test');
		expect(spieler.find((s) => s.name === 'Stürmer Test').profil).toBeNull();
		expect(db.eingefuegt.einheiten).toHaveLength(3);
		expect(db.eingefuegt.einheiten.every((e) => e.spielerId === SPIELER_IDS.fluegel)).toBe(true);
		expect(db.eingefuegt.uebungen.length).toBeGreaterThan(0);
		expect(db.eingefuegt.planvorlagen.length).toBeGreaterThan(0);
	});

	it('uses another name for the first player in the E2E tests', async () => {
		const db = fakeDb();
		await schreibeBeispieldaten(db, { spielerName: 'Testspieler' });
		expect(db.eingefuegt.spieler[0].name).toBe('Testspieler');
	});
});
