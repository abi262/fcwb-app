// Paket 14 «Das Erwachen»: flow of the voluntary start (draft Erwachen.html). Pure functions, the route
// /erwachen only saves what they return. Rules (order of the project owner):
// - voluntary, skippable at any step («Später»), resumable; skipping costs nothing and gives no
//   disadvantage; the test, the figure and the pact give 0 season points and 0 XP;
// - a playful self-assessment, no diagnosis; the raw answers are kept only while the test is running
//   (to resume) and removed once the types are saved;
// - repeatable: the original main type (Ursprung) stays, only the second type can change;
// - the pact is a symbolic gesture: no biometrics, no obligation, also possible with a click or keyboard.
import {
	FRAGEN,
	auswerten,
	fragenFuer,
	nebentypNach,
	nebentypStabil,
	punkte,
	typVon,
	wiederholen
} from '#lib/charaktere.js';

export const ANZAHL = FRAGEN.length;

/** Number of questions of the running test (Paket 22: 9 or 12; drafts from before have 12) */
export const anzahlFuer = (e) => fragenFuer(e.umfang).length;

/** Questions that both versions ask at the same place (the first four) */
const GEMEINSAM = fragenFuer('kurz').findIndex((f, i) => f !== FRAGEN[i]);

/** Paket 22: switch between 9 and 12 questions. Answers stay as far as both versions are the same, so
 *  no answer is ever counted for a different question. */
export function umfangWechseln(e, umfang) {
	const neu = umfang === 'kurz' ? 'kurz' : 'voll';
	const gleich = neu === (e.umfang ?? 'voll');
	return { umfang: neu, antworten: gleich ? e.antworten : e.antworten.slice(0, GEMEINSAM) };
}

/** Story of the draft (text unchanged): three answers in the tunnel */
export const ABSICHTEN = ['Mut', 'Ruhe', 'Zusammenhalt'];
export const SZENE = ['Du forderst den Ball.', 'Du hebst den Blick.', 'Du rufst die Elf zusammen.'];
export const PAKT_SATZ = [
	'Ich traue mich, den ersten Schritt zu machen.',
	'Ich bewahre im Sturm die Ruhe.',
	'Ich gehe diesen Weg mit meiner Elf.',
	'Ich wähle mein eigenes Tempo.'
];

/** Stage texts of the draft for the seal preview E … SSS (no real points) */
export const SIEGEL_STUFEN = [
	['Funke', 'Das erste Zeichen glimmt.'],
	['Aufbruch', 'Die Konturen leuchten.'],
	['Erwachen', 'Dein Element wird sichtbar.'],
	['Durchbruch', 'Die Aura umschliesst das Siegel.'],
	['Meisterschaft', 'Ein zweiter Kreis erscheint.'],
	['Mythos', 'Ein Stern erwacht im Zentrum.'],
	['Legende', 'Das Licht bricht in Facetten.'],
	['Göttliche Form', 'Die Arena trägt dein Zeichen.']
];

/** Current draft of the player (always a complete object) */
export function entwurf(spieler) {
	const e = spieler?.ardor?.erwachen ?? {};
	return {
		status: e.status ?? 'offen',
		aim: [0, 1, 2].includes(e.aim) ? e.aim : null,
		antworten: Array.isArray(e.antworten) ? e.antworten.filter((a) => Number.isInteger(a)) : [],
		modus: e.modus === 'wiederholung' ? 'wiederholung' : 'erst',
		umfang: e.umfang === 'kurz' ? 'kurz' : undefined, // undefined = all twelve questions
		gewaehlterHaupt: typVon(e.gewaehlterHaupt) ? e.gewaehlterHaupt : null,
		missionAm: e.missionAm ?? null
	};
}

/** Is the question number allowed now? Questions are answered in order; going back is allowed. */
export function frageErlaubt(e, nr) {
	return Number.isInteger(nr) && nr >= 1 && nr <= anzahlFuer(e) && nr <= e.antworten.length + 1;
}

/** Server-side check of one answer (form fields «frage» and «wert»).
 *  returns: { gueltig, antworten } with the new answer list (later answers are kept) */
export function antwortSetzen(e, frage, wert) {
	// only plain digits: Number('') would be 0
	if (!/^\d{1,2}$/.test(String(frage ?? '')) || !/^[0-3]$/.test(String(wert ?? ''))) {
		return { gueltig: false };
	}
	const nr = Number(frage);
	const a = Number(wert);
	if (!frageErlaubt(e, nr)) return { gueltig: false };
	const antworten = [...e.antworten];
	antworten[nr - 1] = a;
	return { gueltig: true, antworten };
}

/** Result of a complete test. Only a tie for the main type is a choice of the player; the second type is
 *  always decided by the stable rule (Paket 29).
 *  returns: { wahl: { art: 'haupt', typen } } or { haupttyp, nebentyp } or null */
export function ergebnis(e, ursprung = null) {
	const fragen = fragenFuer(e.umfang);
	if (e.antworten.length !== fragen.length) return null;
	if (e.modus === 'wiederholung' && typVon(ursprung)) {
		const r = wiederholen(ursprung, e.antworten, fragen);
		if (!r) return null;
		return {
			haupttyp: r.haupttyp,
			nebentyp: r.nebentyp ?? nebentypStabil(r.haupttyp, r.wahlNeben)
		};
	}
	const r = auswerten(e.antworten, fragen);
	if (!r) return null;
	if (r.wahlHaupt && !e.gewaehlterHaupt) return { wahl: { art: 'haupt', typen: r.wahlHaupt } };
	const haupttyp = e.gewaehlterHaupt ?? r.haupttyp;
	const neben = r.wahlHaupt ? nebentypNach(punkte(e.antworten, fragen), haupttyp) : r;
	return { haupttyp, nebentyp: neben.nebentyp ?? nebentypStabil(haupttyp, neben.wahlNeben) };
}

/** The character to save after the test (first test or repetition). The raw answers are not part of it.
 *  returns: the new `ardor.charakter` object */
export function charakterSpeichern(bisher, haupttyp, nebentyp, jetzt = new Date()) {
	if (bisher?.ursprung && typVon(bisher.ursprung)) {
		// repetition: Ursprung and main type stay, only the second type is updated
		return {
			...bisher,
			haupttyp: bisher.ursprung,
			nebentyp,
			wiederholungen: [...(bisher.wiederholungen ?? []), { am: jetzt, nebentyp }].slice(-12)
		};
	}
	return { haupttyp, nebentyp, ursprung: haupttyp, testAm: jetzt, wiederholungen: [] };
}

/** Where to continue: the first open step of the flow
 *  returns: 'start' | 'frage' | 'wahl' | 'figur' | 'mission' */
export function fortsetzen(spieler) {
	const e = entwurf(spieler);
	const getestet = Boolean(typVon(spieler?.ardor?.charakter?.haupttyp));
	if (e.modus === 'wiederholung' || !getestet) {
		if (e.antworten.length === anzahlFuer(e)) return 'wahl';
		if (e.modus === 'wiederholung' || e.antworten.length > 0 || e.aim !== null) return 'frage';
		return getestet ? 'mission' : 'start';
	}
	if (!spieler?.ardor?.aussehen?.figur) return 'figur';
	return 'mission';
}

/** Short summary for the invitation on «Heute»: null when nothing is open */
export function einladung(spieler) {
	const e = entwurf(spieler);
	if (typVon(spieler?.ardor?.charakter?.haupttyp)) return null;
	if (e.antworten.length > 0) {
		return {
			text: `Du warst bei Frage ${Math.min(e.antworten.length + 1, anzahlFuer(e))} von ${anzahlFuer(e)}.`,
			knopf: 'Erwachen fortsetzen'
		};
	}
	return {
		text: 'Freiwillig · 9 oder 12 Fragen · keine Punkte, keine Nachteile.',
		knopf: 'Erwachen starten'
	};
}
