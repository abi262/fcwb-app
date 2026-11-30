import { describe, it, expect } from 'vitest';
import { meldungAusUrl } from '#lib/meldungen.js';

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
