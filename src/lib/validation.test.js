import { describe, it, expect } from 'vitest';
import { pruefeEinheit } from '#lib/validation.js';

// Helper: build FormData like the browser does when the form is sent
function formular(werte) {
	const fd = new FormData();
	for (const [name, wert] of Object.entries(werte)) fd.append(name, wert);
	return fd;
}

const gueltigeWerte = {
	titel: 'Antritt und Sprint',
	wochentag: 'Fr',
	dauer: '20',
	ort: 'Sportplatz',
	material: '',
	ziel: 'Die ersten Meter schneller machen',
	schritt1: 'Aufwärmen',
	schritt2: '',
	schritt3: '',
	hinweis: ''
};

describe('pruefeEinheit', () => {
	it('accepts a valid unit and cleans it up', () => {
		const r = pruefeEinheit(formular(gueltigeWerte));
		expect(r.gueltig).toBe(true);
		expect(r.einheit.dauer).toBe(20);
		expect(r.einheit.schritte).toEqual(['Aufwärmen']); // empty steps are removed
		expect(r.einheit.material).toBe('Kein Material'); // default when empty
	});

	it('rejects an empty form with an error for every required field', () => {
		const r = pruefeEinheit(formular({}));
		expect(r.gueltig).toBe(false);
		expect(Object.keys(r.fehler).sort()).toEqual(
			['dauer', 'ort', 'schritt1', 'titel', 'wochentag', 'ziel'].sort()
		);
	});

	it('checks the duration limits 5 and 120 minutes', () => {
		expect(pruefeEinheit(formular({ ...gueltigeWerte, dauer: '5' })).gueltig).toBe(true);
		expect(pruefeEinheit(formular({ ...gueltigeWerte, dauer: '120' })).gueltig).toBe(true);
		expect(pruefeEinheit(formular({ ...gueltigeWerte, dauer: '4' })).fehler.dauer).toBeDefined();
		expect(pruefeEinheit(formular({ ...gueltigeWerte, dauer: '121' })).fehler.dauer).toBeDefined();
		expect(pruefeEinheit(formular({ ...gueltigeWerte, dauer: '15.5' })).fehler.dauer).toBeDefined();
	});

	it('treats a place with only spaces as empty', () => {
		const r = pruefeEinheit(formular({ ...gueltigeWerte, ort: '    ' }));
		expect(r.fehler.ort).toBeDefined();
	});

	it('accepts a title with 60 characters but not with 61', () => {
		expect(pruefeEinheit(formular({ ...gueltigeWerte, titel: 'a'.repeat(60) })).gueltig).toBe(true);
		expect(
			pruefeEinheit(formular({ ...gueltigeWerte, titel: 'a'.repeat(61) })).fehler.titel
		).toBeDefined();
	});

	it('keeps the entered values after an error', () => {
		const r = pruefeEinheit(formular({ ...gueltigeWerte, dauer: '200' }));
		expect(r.werte.titel).toBe('Antritt und Sprint');
		expect(r.werte.dauer).toBe('200');
	});
});
