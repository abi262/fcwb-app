import { describe, it, expect } from 'vitest';
import { pruefeEinheit, pruefeErsatz, pruefeFeedback } from '#lib/validation.js';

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

describe('pruefeErsatz (own activity)', () => {
	it('accepts a valid activity', () => {
		const r = pruefeErsatz(formular({ art: 'gym', dauer: '60', notiz: ' Beine ' }));
		expect(r.gueltig).toBe(true);
		expect(r.ersatz).toEqual({ art: 'gym', dauer: 60, notiz: 'Beine' });
	});

	it('requires a kind and a duration between 5 and 300 minutes', () => {
		const r = pruefeErsatz(formular({ art: '', dauer: '4' }));
		expect(Object.keys(r.fehler)).toEqual(['art', 'dauer']);
		expect(pruefeErsatz(formular({ art: 'turnier', dauer: '300' })).gueltig).toBe(true);
		expect(pruefeErsatz(formular({ art: 'turnier', dauer: '301' })).fehler.dauer).toBeDefined();
		expect(pruefeErsatz(formular({ art: 'turnier', dauer: '45.5' })).fehler.dauer).toBeDefined();
	});

	it('requires a short description for "andere" and keeps it', () => {
		expect(pruefeErsatz(formular({ art: 'andere', dauer: '30' })).fehler.artText).toBeDefined();
		const r = pruefeErsatz(formular({ art: 'andere', artText: 'Velotour', dauer: '30' }));
		expect(r.ersatz).toMatchObject({ art: 'andere', artText: 'Velotour' });
	});

	it('rejects unknown kinds and a note longer than 200 characters', () => {
		const r = pruefeErsatz(formular({ art: 'toString', dauer: '30', notiz: 'x'.repeat(201) }));
		expect(Object.keys(r.fehler)).toEqual(['art', 'notiz']);
	});
});

describe('pruefeFeedback', () => {
	it('accepts a rating with an optional comment', () => {
		const r = pruefeFeedback(formular({ bewertung: 'zu-schwer', kommentar: 'Seitstütz zu lang' }));
		expect(r.gueltig).toBe(true);
		expect(r.feedback).toEqual({ bewertung: 'zu-schwer', kommentar: 'Seitstütz zu lang' });
	});

	it('requires a rating and limits the comment', () => {
		const r = pruefeFeedback(formular({ kommentar: 'x'.repeat(201) }));
		expect(Object.keys(r.fehler)).toEqual(['bewertung', 'kommentar']);
	});
});
