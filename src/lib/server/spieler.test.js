// A database outage must not look like «Diese Einheit gibt es nicht (mehr)».
import { beforeEach, describe, expect, it, vi } from 'vitest';

const getEinheit = vi.fn();
vi.mock('#lib/db.js', () => ({
	default: { getEinheit: (id) => getEinheit(id), demoAktiv: false }
}));

const { DATEN_FEHLER, einheitFuerSitzung, ladeEinheit } = await import('./spieler.js');

const cookies = { get: () => 'spieler-1' };
const ausfall = { status: 503, body: { message: DATEN_FEHLER } };

beforeEach(() => getEinheit.mockReset());

describe('ladeEinheit', () => {
	it('returns the unit', async () => {
		getEinheit.mockResolvedValue({ _id: 'e1' });
		expect(await ladeEinheit('e1')).toEqual({ _id: 'e1' });
	});

	it('returns null for a unit that does not exist', async () => {
		getEinheit.mockResolvedValue(null);
		expect(await ladeEinheit('e1')).toBeNull();
	});

	it('ends in 503 on a database error', async () => {
		getEinheit.mockResolvedValue(undefined);
		await expect(ladeEinheit('e1')).rejects.toMatchObject(ausfall);
	});
});

describe('einheitFuerSitzung', () => {
	it('ends in 503 on a database error', async () => {
		getEinheit.mockResolvedValue(undefined);
		await expect(einheitFuerSitzung(cookies, 'e1')).rejects.toMatchObject(ausfall);
	});

	it('still hides units of somebody else and missing units', async () => {
		getEinheit.mockResolvedValue({ _id: 'e1', spielerId: 'spieler-2' });
		expect(await einheitFuerSitzung(cookies, 'e1')).toBeNull();
		getEinheit.mockResolvedValue(null);
		expect(await einheitFuerSitzung(cookies, 'e1')).toBeNull();
	});
});
