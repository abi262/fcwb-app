import { describe, it, expect } from 'vitest';
import { meldungAusUrl, pauseMeldung } from '#lib/meldungen.js';

const url = (query) => new URL('https://fcwb-rueckrunde.netlify.app/?' + query);

describe('meldungAusUrl', () => {
	const einheiten = [
		{ _id: '1', titel: 'Lauf', status: 'offen' },
		{ _id: '2', titel: 'Sprint', status: 'erledigt' },
		{ _id: '3', titel: 'Stabi', status: 'ausgelassen' }
	];

	it('shows the message when it matches the current status', () => {
		const m = meldungAusUrl(url('meldung=erledigt&id=2'), einheiten);
		expect(m.text).toContain('Sprint');
		expect(m.rueckgaengig).toBe(true);
		expect(m.typ).toBe('erfolg');
	});

	it('hides an outdated message (e.g. after "back" or reload)', () => {
		expect(meldungAusUrl(url('meldung=erledigt&id=1'), einheiten)).toBeNull();
	});

	it('shows skipping as neutral info', () => {
		expect(meldungAusUrl(url('meldung=ausgelassen&id=3'), einheiten).typ).toBe('info');
	});

	it('returns null for unknown messages or ids', () => {
		expect(meldungAusUrl(url('meldung=hack&id=1'), einheiten)).toBeNull();
		expect(meldungAusUrl(url('meldung=erledigt&id=999'), einheiten)).toBeNull();
	});

	it('shows the deleted message only with the title from the delete cookie', () => {
		const m = meldungAusUrl(url('meldung=geloescht'), [], 'Sprint');
		expect(m.text).toBe('Die Einheit «Sprint» wurde gelöscht.');
	});

	it('ignores a delete message typed into the URL (no cookie)', () => {
		expect(meldungAusUrl(url('meldung=geloescht&titel=Fake'), [])).toBeNull();
	});
});

describe('messages of the extension 4.1.1', () => {
	const einheiten = [
		{ _id: '4', titel: 'Sprint', status: 'erledigt', dauer: 20 },
		{ _id: '5', titel: 'Stabi', status: 'ersetzt', dauer: 15, ersatz: { art: 'gym', dauer: 60 } },
		{ _id: '6', titel: 'Lauf', status: 'erledigt', dauer: 25, feedback: { bewertung: 'passend' } }
	];

	it('adds the counted training time as XP (information, not pressure)', () => {
		expect(meldungAusUrl(url('meldung=erledigt&id=4'), einheiten).text).toContain('+20 XP.');
		const m = meldungAusUrl(url('meldung=ersetzt&id=5'), einheiten);
		expect(m.text).toBe('Eingetragen: Deine eigene Aktivität ersetzt «Stabi». +60 XP.');
		expect(m.rueckgaengig).toBe(true);
	});

	it('thanks for feedback only if there is feedback', () => {
		expect(meldungAusUrl(url('meldung=feedback&id=6'), einheiten).text).toContain('Danke!');
		expect(meldungAusUrl(url('meldung=feedback&id=4'), einheiten)).toBeNull();
	});

	it('shows the pause message only if it matches the saved state', () => {
		const p = (q) => new URL('https://fcwb-rueckrunde.netlify.app/fortschritt?' + q);
		expect(pauseMeldung(p('meldung=pause-an'), true)).toContain('Serie bleibt stehen');
		expect(pauseMeldung(p('meldung=pause-an'), false)).toBeNull();
		expect(pauseMeldung(p('meldung=pause-aus'), false)).toContain('Pause ist beendet');
	});
});
