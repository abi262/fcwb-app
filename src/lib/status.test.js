import { describe, it, expect } from 'vitest';
import {
	heutigerWochentag,
	hervorhebungLabel,
	naechsteOffeneEinheit,
	tippZurEinheit
} from '#lib/status.js';

describe('tippZurEinheit (KE-2)', () => {
	const fokus = 'Lieber langsam und sauber als schnell.';

	it('shows the note of the unit, not the focus tip', () => {
		expect(tippZurEinheit({ hinweis: 'Maximal schnell.' }, fokus, 'Reto')).toEqual({
			label: 'Hinweis von Reto',
			text: 'Maximal schnell.'
		});
	});

	it('does not name the trainer for a note from the exercise library', () => {
		expect(tippZurEinheit({ hinweis: 'Ruhig.', herkunft: 'plan' }, fokus, 'Reto').label).toBe(
			'Hinweis zur Übung'
		);
	});

	it('uses the focus tip only without an own note, and nothing without both', () => {
		expect(tippZurEinheit({ hinweis: ' ' }, fokus, 'Reto')).toEqual({
			label: 'Tipp von Reto',
			text: fokus
		});
		expect(tippZurEinheit({}, '')).toBeNull();
	});
});

describe('hervorhebungLabel', () => {
	it('says "Heute" only on the planned weekday', () => {
		expect(hervorhebungLabel('Mi', 'Mi')).toBe('Heute');
	});

	it('says "Nächste" with the full weekday for a later day', () => {
		expect(hervorhebungLabel('Mi', 'Mo')).toBe('Nächste · Mittwoch');
	});

	it('says "Nachholen" when the planned day has passed', () => {
		expect(hervorhebungLabel('Mo', 'Do')).toBe('Nachholen · war am Montag geplant');
	});

	it('handles Sunday as the last day of the week', () => {
		expect(hervorhebungLabel('Fr', 'So')).toBe('Nachholen · war am Freitag geplant');
		expect(hervorhebungLabel('So', 'Sa')).toBe('Nächste · Sonntag');
	});
});

describe('heutigerWochentag (time zone Europe/Zurich)', () => {
	it('returns the weekday at noon', () => {
		expect(heutigerWochentag(new Date('2026-11-30T12:00:00+01:00'))).toBe('Mo');
	});

	it('is already Monday in Zurich while it is still Sunday in UTC (winter time)', () => {
		// 23:30 UTC on Sunday = 00:30 on Monday in Zurich (UTC+1)
		expect(heutigerWochentag(new Date('2026-11-29T23:30:00Z'))).toBe('Mo');
	});

	it('is still Sunday one minute before midnight in Zurich', () => {
		// 22:59 UTC = 23:59 in Zurich
		expect(heutigerWochentag(new Date('2026-11-29T22:59:00Z'))).toBe('So');
	});

	it('handles summer time (UTC+2)', () => {
		// 22:30 UTC on Sunday = 00:30 on Monday in Zurich (CEST)
		expect(heutigerWochentag(new Date('2026-07-05T22:30:00Z'))).toBe('Mo');
	});
});

describe('naechsteOffeneEinheit', () => {
	const einheiten = [
		{ _id: 'mo', wochentag: 'Mo', status: 'erledigt' },
		{ _id: 'mi', wochentag: 'Mi', status: 'offen' },
		{ _id: 'fr', wochentag: 'Fr', status: 'offen' }
	];

	it('returns the open unit planned for today', () => {
		expect(naechsteOffeneEinheit(einheiten, 'Mi')?._id).toBe('mi');
	});

	it('returns the next open unit later in the week', () => {
		expect(naechsteOffeneEinheit(einheiten, 'Mo')?._id).toBe('mi');
		expect(naechsteOffeneEinheit(einheiten, 'Do')?._id).toBe('fr');
	});

	it('falls back to the first open unit of the week when all open days are over', () => {
		expect(naechsteOffeneEinheit(einheiten, 'Sa')?._id).toBe('mi');
	});

	it('ignores skipped and done units', () => {
		const alle = [
			{ _id: 'a', wochentag: 'Di', status: 'ausgelassen' },
			{ _id: 'b', wochentag: 'Do', status: 'erledigt' }
		];
		expect(naechsteOffeneEinheit(alle, 'Mo')).toBeNull();
	});

	it('returns null for an empty week', () => {
		expect(naechsteOffeneEinheit([], 'Mo')).toBeNull();
	});
});
