import { describe, expect, it } from 'vitest';
import { laufzeitSekunden, trainierteMinuten, zeitText } from './timer.js';

describe('timer helpers', () => {
	it('formats minutes and seconds', () => {
		expect(zeitText(0)).toBe('00:00');
		expect(zeitText(485)).toBe('08:05');
		expect(zeitText(-3)).toBe('00:00');
		expect(zeitText(3600)).toBe('60:00');
	});
	it('proposes started minutes, at least one', () => {
		expect(trainierteMinuten(0)).toBe(1);
		expect(trainierteMinuten(60)).toBe(1);
		expect(trainierteMinuten(61)).toBe(2);
		expect(trainierteMinuten(18 * 60)).toBe(18);
	});
	it('does not count paused time', () => {
		const start = 1_000_000;
		expect(laufzeitSekunden({ startMs: start, jetztMs: start + 300_000 })).toBe(300);
		// 2 minutes of finished breaks
		expect(
			laufzeitSekunden({ startMs: start, jetztMs: start + 300_000, pausiertMs: 120_000 })
		).toBe(180);
		// currently paused since 1 minute
		expect(
			laufzeitSekunden({ startMs: start, jetztMs: start + 300_000, pauseSeitMs: start + 240_000 })
		).toBe(240);
		expect(laufzeitSekunden({ startMs: null, jetztMs: start })).toBe(0);
	});
});
