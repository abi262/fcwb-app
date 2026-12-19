// Weekly quiz and weekly review (Paket 07, README 4.1.8): pure functions, no database.
// Questions, options, solutions and explanations come from src/lib/daten/*.json.
// Rules: the quiz counts when all three questions are answered (wrong answers too);
// the review needs both choices, it asks no names, reasons, health data or free text.
import quiz from '#lib/daten/wochenquiz.json';
import rueckblick from '#lib/daten/wochenrueckblick.json';

export const QUIZ_WOCHEN = quiz.weeks.length;
export const QUIZ_QUELLE = quiz.source;

/** Can the player save the quiz/review of this week? Only the current season week (1 … 12):
 *  later weeks have not started, earlier weeks wait for a decision about back-dating (Paket 07). */
export function wocheSchreibbar(nr, aktuelleNr) {
	return Number.isInteger(nr) && nr >= 1 && nr <= QUIZ_WOCHEN && nr === aktuelleNr;
}

/** Week number from a URL or form value ("5" → 5), or null */
export function wochenNr(wert) {
	const text = String(wert ?? '').trim();
	if (!/^\d{1,2}$/.test(text)) return null;
	const nr = Number(text);
	return nr >= 1 && nr <= QUIZ_WOCHEN ? nr : null;
}

function quizWoche(nr) {
	return quiz.weeks.find((w) => w.week === nr) ?? null;
}

/** Quiz of a week for the page: questions and options, but no solutions or explanations */
export function quizFuerWoche(nr) {
	const woche = quizWoche(nr);
	if (!woche) return null;
	return {
		nr,
		titel: woche.title,
		fragen: woche.questions.map((f) => ({
			id: f.id,
			text: f.text,
			optionen: f.options.map((o) => ({ id: o.id, text: o.text }))
		}))
	};
}

/** Check a submitted quiz. formData: FormData or a Map-like object with get(questionId).
 *  returns: { gueltig, antworten, werte, fehler } – fehler per question id, plus "allgemein" */
export function pruefeQuiz(nr, formData) {
	const woche = quizWoche(nr);
	if (!woche) {
		return {
			gueltig: false,
			antworten: null,
			werte: {},
			fehler: { allgemein: 'Dieses Quiz gibt es nicht.' }
		};
	}
	const werte = {};
	const fehler = {};
	for (const frage of woche.questions) {
		const wert = String(formData.get(frage.id) ?? '');
		werte[frage.id] = wert;
		if (!wert) fehler[frage.id] = 'Bitte wähle eine Antwort.';
		else if (!frage.options.some((o) => o.id === wert))
			fehler[frage.id] = 'Diese Antwort gibt es nicht.';
	}
	const gueltig = Object.keys(fehler).length === 0;
	if (!gueltig) {
		fehler.allgemein = 'Beantworte alle drei Fragen, dann kannst du das Quiz abgeben.';
	}
	return { gueltig, antworten: gueltig ? werte : null, werte, fehler };
}

/** Result after submitting: per question the chosen and the correct answer with the explanation.
 *  Mistakes do not reduce the points (the quiz counts as completed). */
export function quizAuswertung(nr, antworten) {
	const woche = quizWoche(nr);
	if (!woche || !antworten) return null;
	const fragen = woche.questions.map((f) => {
		const gewaehlt = f.options.find((o) => o.id === antworten[f.id]) ?? null;
		const richtig = f.options.find((o) => o.id === f.correctOptionId);
		return {
			id: f.id,
			text: f.text,
			gewaehlt: gewaehlt?.text ?? '–',
			richtig: richtig.text,
			korrekt: gewaehlt?.id === f.correctOptionId,
			erklaerung: f.explanation
		};
	});
	return { nr, titel: woche.title, fragen, anzahlRichtig: fragen.filter((f) => f.korrekt).length };
}

/** Questions of the weekly review (the same two every week) */
export function rueckblickFragen() {
	return rueckblick.questions.map((f) => ({
		id: f.id,
		text: f.text,
		optionen: f.options.map((o) => ({ id: o.id, text: o.text }))
	}));
}

/** Check a submitted review: both questions with an allowed choice, nothing else is stored */
export function pruefeRueckblick(formData) {
	const werte = {};
	const fehler = {};
	for (const frage of rueckblick.questions) {
		const wert = String(formData.get(frage.id) ?? '');
		werte[frage.id] = wert;
		if (!wert) fehler[frage.id] = 'Bitte wähle eine Antwort.';
		else if (!frage.options.some((o) => o.id === wert))
			fehler[frage.id] = 'Diese Antwort gibt es nicht.';
	}
	const gueltig = Object.keys(fehler).length === 0;
	if (!gueltig)
		fehler.allgemein = 'Beantworte beide Fragen, dann kannst du den Rückblick speichern.';
	return { gueltig, antworten: gueltig ? werte : null, werte, fehler };
}

/** Saved review as readable text, e.g. for the confirmation */
export function rueckblickText(antworten) {
	if (!antworten) return [];
	return rueckblick.questions.map((f) => ({
		frage: f.text,
		antwort: f.options.find((o) => o.id === antworten[f.id])?.text ?? '–'
	}));
}
