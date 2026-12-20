import { describe, expect, it } from 'vitest';
import quiz from './daten/wochenquiz.json';
import {
	QUIZ_WOCHEN,
	pruefeQuiz,
	pruefeRueckblick,
	quizAuswertung,
	quizFuerWoche,
	rueckblickFragen,
	rueckblickText,
	wocheSchreibbar,
	wochenNr
} from './wochenaufgaben.js';

const antworten = (werte) => new Map(Object.entries(werte));
const richtigeAntworten = (nr) =>
	Object.fromEntries(
		quiz.weeks.find((w) => w.week === nr).questions.map((f) => [f.id, f.correctOptionId])
	);

describe('quiz data (Paket 07)', () => {
	it('has 12 weeks with three questions each, 36 unique ids and valid solutions', () => {
		expect(QUIZ_WOCHEN).toBe(12);
		const fragen = quiz.weeks.flatMap((w) => w.questions);
		expect(fragen).toHaveLength(36);
		expect(new Set(fragen.map((f) => f.id)).size).toBe(36);
		for (const f of fragen) {
			expect(f.options.map((o) => o.id)).toContain(f.correctOptionId);
			expect(f.explanation).toBeTruthy();
		}
	});
	it('never sends solutions or explanations before the quiz is submitted', () => {
		const text = JSON.stringify(quizFuerWoche(1));
		expect(text).not.toContain('correctOptionId');
		expect(text).not.toContain('explanation');
		expect(quizFuerWoche(1).fragen).toHaveLength(3);
		expect(quizFuerWoche(13)).toBeNull();
	});
});

describe('which week can be saved', () => {
	it('allows only the current season week 1 … 12', () => {
		expect(wocheSchreibbar(5, 5)).toBe(true);
		expect(wocheSchreibbar(6, 5)).toBe(false); // not started yet
		expect(wocheSchreibbar(4, 5)).toBe(false); // earlier week: back-dating not released
		expect(wocheSchreibbar(13, 13)).toBe(false);
		expect(wocheSchreibbar(null, 5)).toBe(false);
	});
	it('reads the week number strictly', () => {
		expect(wochenNr('5')).toBe(5);
		expect(wochenNr('12')).toBe(12);
		for (const falsch of ['0', '13', '5a', '-1', '', null, '1.5'])
			expect(wochenNr(falsch)).toBeNull();
	});
});

describe('pruefeQuiz', () => {
	it('accepts all three answers, also wrong ones (mistakes do not cost points)', () => {
		const alleFalsch = { 'w01-q1': 'b', 'w01-q2': 'a', 'w01-q3': 'a' };
		const ergebnis = pruefeQuiz(1, antworten(alleFalsch));
		expect(ergebnis.gueltig).toBe(true);
		expect(ergebnis.antworten).toEqual(alleFalsch);
	});
	it('rejects a missing question or an unknown answer id and keeps the values', () => {
		const ergebnis = pruefeQuiz(1, antworten({ 'w01-q1': 'a', 'w01-q2': 'x' }));
		expect(ergebnis.gueltig).toBe(false);
		expect(ergebnis.antworten).toBeNull();
		expect(ergebnis.fehler).toMatchObject({
			'w01-q2': 'Diese Antwort gibt es nicht.',
			'w01-q3': 'Bitte wähle eine Antwort.'
		});
		expect(ergebnis.fehler.allgemein).toMatch(/alle drei Fragen/);
		expect(ergebnis.werte['w01-q1']).toBe('a');
	});
	it('ignores answers to questions of another week', () => {
		const ergebnis = pruefeQuiz(2, antworten(richtigeAntworten(1)));
		expect(ergebnis.gueltig).toBe(false);
	});
});

describe('quizAuswertung', () => {
	it('shows the correct answer and the explanation for every question', () => {
		const a = quizAuswertung(1, { ...richtigeAntworten(1), 'w01-q3': 'a' });
		expect(a.anzahlRichtig).toBe(2);
		expect(a.fragen[2]).toMatchObject({ korrekt: false, gewaehlt: 'Dein Lieblingsspieler' });
		expect(a.fragen[2].richtig).toBe('Aktivität und tatsächliche Dauer');
		expect(a.fragen.every((f) => f.erklaerung)).toBe(true);
	});
});

describe('weekly review', () => {
	it('has two choice questions and no free text', () => {
		const fragen = rueckblickFragen();
		expect(fragen.map((f) => f.id)).toEqual(['plan', 'next']);
	});
	it('saves only with both allowed answers', () => {
		expect(pruefeRueckblick(antworten({ plan: 'well', next: 'rest' })).gueltig).toBe(true);
		expect(pruefeRueckblick(antworten({ plan: 'well' })).gueltig).toBe(false);
		expect(pruefeRueckblick(antworten({ plan: 'well', next: 'frei erfunden' })).gueltig).toBe(
			false
		);
	});
	it('stores only the choice ids, even if more fields are sent', () => {
		const r = pruefeRueckblick(antworten({ plan: 'some', next: 'ask', kommentar: 'privat' }));
		expect(r.antworten).toEqual({ plan: 'some', next: 'ask' });
		expect(rueckblickText(r.antworten).map((e) => e.antwort)).toEqual([
			'Teilweise',
			'Eine Frage mit dem Trainer klären'
		]);
	});
});
