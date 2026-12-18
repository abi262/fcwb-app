import { describe, it, expect } from 'vitest';
import { SPIELER_IDS, schreibeBeispieldaten } from '#lib/server/beispieldaten.js';
import { POSITION_LABEL } from '#lib/planung.js';
import { gesamtXp } from '#lib/belohnung.js';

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
		expect(db.geloescht).toEqual(['spieler', 'team', 'einheiten', 'uebungen', 'planvorlagen']);
	});

	it('writes the 7 sample players with fixed ids and 3 units for the first one', async () => {
		const db = fakeDb();
		const anzahl = await schreibeBeispieldaten(db);
		const spieler = db.eingefuegt.spieler;

		expect(anzahl).toBe(3);
		expect(spieler.map((s) => s._id.toString())).toEqual(Object.values(SPIELER_IDS));
		expect(spieler[0].name).toBe('Abilasan');
		expect(spieler.find((s) => s.name === 'Stürmer Test').profil).toBeNull();
		expect(db.eingefuegt.einheiten).toHaveLength(3);
		expect(db.eingefuegt.einheiten.every((e) => e.spielerId === SPIELER_IDS.abilasan)).toBe(true);
		expect(db.eingefuegt.uebungen.length).toBeGreaterThan(0);
		expect(db.eingefuegt.planvorlagen.length).toBeGreaterThan(0);
	});

	it('has every position at least once and a different XP total for every player', async () => {
		const db = fakeDb();
		await schreibeBeispieldaten(db);
		const spieler = db.eingefuegt.spieler;

		expect(spieler).toHaveLength(7);
		expect(new Set(spieler.map((s) => s._id.toString())).size).toBe(7);
		const positionen = new Set(spieler.filter((s) => s.profil).map((s) => s.profil.position));
		expect([...positionen].sort()).toEqual(Object.keys(POSITION_LABEL).sort());
		// Only earlier weeks count here: in the current week no unit of the new players is done
		const xp = spieler.map((s) => gesamtXp(s.verlauf, []));
		expect(new Set(xp).size).toBe(spieler.length);
		expect(xp.every((x) => x >= 0)).toBe(true);
	});

	it('uses another name for the first player in the E2E tests', async () => {
		const db = fakeDb();
		await schreibeBeispieldaten(db, { spielerName: 'Testspieler' });
		expect(db.eingefuegt.spieler[0].name).toBe('Testspieler');
	});
});
