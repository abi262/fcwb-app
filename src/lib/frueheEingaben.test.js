import { describe, expect, it, vi } from 'vitest';
import { frueheEingabenZurueck } from './frueheEingaben.js';

const feld = (felder) => ({ isConnected: true, type: 'text', dispatchEvent: vi.fn(), ...felder });
const fenster = (eintraege) => ({
	document: { removeEventListener: vi.fn() },
	fcwbFrueh: { merken() {}, felder: new Map(eintraege) }
});

describe('early entries', () => {
	it('puts back text and choice and tells the handlers', () => {
		const text = feld({ value: 'Serverwert' });
		const kreis = feld({ type: 'radio', value: 'a', checked: false });
		const w = fenster([
			[text, { value: 'getippt' }],
			[kreis, { value: 'a', checked: true }]
		]);
		expect(frueheEingabenZurueck(w)).toBe(2);
		expect(text.value).toBe('getippt');
		expect(kreis.checked).toBe(true);
		expect(text.dispatchEvent.mock.calls.map(([e]) => e.type)).toEqual(['input', 'change']);
		expect(w.document.removeEventListener).toHaveBeenCalledOnce();
	});

	it('leaves unchanged and removed fields alone and runs only once', () => {
		const gleich = feld({ value: 'x' });
		const weg = feld({ value: 'alt', isConnected: false });
		const w = fenster([
			[gleich, { value: 'x' }],
			[weg, { value: 'neu' }]
		]);
		expect(frueheEingabenZurueck(w)).toBe(0);
		expect(gleich.dispatchEvent).not.toHaveBeenCalled();
		expect(weg.value).toBe('alt');
		expect(frueheEingabenZurueck(w)).toBe(0);
	});
});
