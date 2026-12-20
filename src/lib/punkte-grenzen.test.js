// Paket 08.5: the two loop checks of the Codex review (Belege-08/zusatz.test.js), now part of the
// project tests: all 64 combinations of weekly status, quiz and review, and all 481 season point values.
import { describe, it, expect } from 'vitest';
import { wochenPunkte, rangAus, naechsterRang } from '#lib/kabine.js';

describe('season points: boundaries', () => {
	it('64 combinations of status, quiz and review', () => {
		for (let i = 0; i < 64; i++) {
			const woche = {
				erledigt: i & 1,
				ersetzt: (i >> 1) & 1,
				pause: Boolean(i & 4),
				ausgelassen: (i >> 3) & 1
			};
			const erwartet = (i & 7 ? 20 : 0) + (i & 16 ? 10 : 0) + (i & 32 ? 10 : 0);
			expect(wochenPunkte(woche, { quiz: Boolean(i & 16), rueckblick: Boolean(i & 32) })).toBe(
				erwartet
			);
		}
	});

	it('all 481 season values 0–480 get the right rank, never a negative rest', () => {
		const ids = ['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
		const grenzen = [40, 80, 140, 200, 260, 320, 380];
		for (let p = 0; p <= 480; p++) {
			expect(rangAus(p).id).toBe(ids[grenzen.filter((g) => p >= g).length]);
			const n = naechsterRang(p);
			if (n) expect(n.fehlen).toBeGreaterThan(0);
		}
		expect(naechsterRang(100)).toMatchObject({ fehlen: 40, rang: { id: 'B', ab: 140 } });
		expect(naechsterRang(480)).toBeNull();
	});
});
