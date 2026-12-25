// Paket-16 interface: role check on the server, only awardable editions, private data never returned.
import { describe, expect, it, vi, beforeEach } from 'vitest';

const spieler = {
	_id: 'abc',
	name: 'Beispiel',
	profil: { position: 'fluegel' },
	ardor: {
		ziele: { haupt: 'tempo', neben: ['kraft', 'ausdauer'] },
		pakt: { besiegelt: true },
		erfolge: { captain: { am: new Date(0) } }
	}
};
const setzeArdor = vi.fn(async () => true);
vi.mock('#lib/db.js', () => ({
	default: {
		getSpieler: vi.fn(async (id) => (id === 'abc' ? spieler : null)),
		setzeArdor: (...a) => setzeArdor(...a),
		getErsterSpielerId: vi.fn(async () => 'abc'),
		getEinheiten: vi.fn(async () => []),
		getSpielberichte: vi.fn(async () => [])
	}
}));

const { captainErnennen, editionVergeben, spielerProfilFuerTrainer } =
	await import('./trainerAktionen.js');

beforeEach(() => setzeArdor.mockClear());

describe('trainer actions (Paket 16 interface)', () => {
	it('refuses without a trainer session and writes nothing', async () => {
		expect(await captainErnennen({ trainer: false }, 'abc')).toMatchObject({ status: 403 });
		expect(await captainErnennen({}, 'abc')).toMatchObject({ status: 403 });
		expect(setzeArdor).not.toHaveBeenCalled();
	});

	it('awards only the editions the trainer may give', async () => {
		const jetzt = new Date(1);
		expect(await captainErnennen({ trainer: true }, 'abc', jetzt)).toEqual({ ok: true });
		expect(setzeArdor).toHaveBeenCalledWith('abc', {
			'erfolge.captain': { am: jetzt, von: 'trainer' }
		});
		for (const id of ['meister', 'aufstieg', 'legende', '__proto__', 'captain.x']) {
			expect(await editionVergeben({ trainer: true }, 'abc', id)).toMatchObject({ status: 400 });
		}
		expect(await captainErnennen({ trainer: true }, 'fehlt')).toMatchObject({ status: 404 });
		expect(setzeArdor).toHaveBeenCalledTimes(1);
	});

	it('reads the released card and editions, never goals or the pact', async () => {
		expect(await spielerProfilFuerTrainer({ trainer: false }, 'abc')).toBeNull();
		const profil = await spielerProfilFuerTrainer({ trainer: true }, 'abc');
		expect(profil.editionen).toEqual(['Captain']);
		const text = JSON.stringify(profil);
		expect(text).not.toContain('tempo');
		expect(text).not.toContain('besiegelt');
		expect(profil.karte.name).toBe('Beispiel');
	});
});
