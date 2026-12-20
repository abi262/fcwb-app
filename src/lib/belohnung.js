// Reward logic (README 4.1.1): XP, level, badges and the weekly streak.
// Everything is computed from the data (pure functions, no event log), so "Rückgängig"
// automatically gives a consistent result. Design rules: docs/motivation-recherche.md
//  - XP only for real training time (1 minute = 1 XP), capped per activity
//  - never a deduction, no ranking, no loss warning
import { STATUS, zaehltAlsErledigt } from '#lib/status.js';

export const XP_MAX_PRO_AKTIVITAET = 90;

// Level names on purpose without "Stammspieler" etc., so they are not read as a line-up decision
export const LEVEL = [
	{ nr: 1, name: 'Anpfiff', ab: 0 },
	{ nr: 2, name: 'Aufwärmen', ab: 100 },
	{ nr: 3, name: 'Im Spiel', ab: 250 },
	{ nr: 4, name: 'Zweite Halbzeit', ab: 450 },
	{ nr: 5, name: 'Schlussspurt', ab: 700 },
	{ nr: 6, name: 'Rückrunden-ready', ab: 1000 }
];

function begrenzt(minuten) {
	const zahl = Number(minuten);
	if (!Number.isFinite(zahl) || zahl <= 0) return 0;
	return Math.min(Math.round(zahl), XP_MAX_PRO_AKTIVITAET);
}

// XP of one unit: actual minutes from the timer (istDauer) or the planned duration if done,
// own duration if replaced, otherwise 0
export function xpFuerEinheit(einheit) {
	if (einheit?.status === STATUS.ERLEDIGT) return begrenzt(einheit.istDauer ?? einheit.dauer);
	if (einheit?.status === STATUS.ERSETZT) return begrenzt(einheit.ersatz?.dauer);
	return 0;
}

// Paket 08.5 (P085-04, finding B2 of the Codex review): PROPOSAL for the weekly streak, active in the
// preview, to be confirmed by the trainer. Only in weeks whose units carry the stored marker
// `freiwillig: true` (12-week season plans, Paket 08): the compulsory units are the units without this
// marker. The streak week counts once every compulsory unit is done or replaced; an open or skipped
// voluntary unit does not prevent it, and voluntary units alone never replace the compulsory one.
// A marked week without compulsory units (game week) is neutral. Weeks without the marker (old plans,
// the stored history) keep the previous rule. No migration, no retroactive change.
// Season points (kabine.js) and XP do not depend on this.
export const SERIENREGEL_VORSCHLAG = true;

// Summary of the current week, computed live from the units
export function aktuelleWoche(einheiten, pause = false) {
	const pflicht = einheiten.filter((e) => e.freiwillig !== true);
	return {
		// marker of the new plans: at least one unit is explicitly voluntary
		mitKennzeichen: einheiten.some((e) => e.freiwillig === true),
		pflichtGeplant: pflicht.length,
		pflichtErfuellt: pflicht.filter((e) => zaehltAlsErledigt(e.status)).length,
		erledigt: einheiten.filter((e) => zaehltAlsErledigt(e.status)).length,
		geplant: einheiten.length,
		ersetzt: einheiten.filter((e) => e.status === STATUS.ERSETZT).length,
		// explicitly skipped units: no XP and no season points, never a deduction (decision 20.12.2026)
		ausgelassen: einheiten.filter((e) => e.status === STATUS.AUSGELASSEN).length,
		feedback: einheiten.filter((e) => e.feedback).length,
		xp: einheiten.reduce((summe, e) => summe + xpFuerEinheit(e), 0),
		pause: Boolean(pause)
	};
}

// Total XP: earlier weeks (spieler.verlauf) plus the current week
export function gesamtXp(verlauf, einheiten) {
	const frueher = (verlauf ?? []).reduce((summe, w) => summe + (Number(w.xp) || 0), 0);
	return frueher + aktuelleWoche(einheiten).xp;
}

// Level for an amount of XP, incl. progress to the next level
export function levelAus(xp) {
	const punkte = Math.max(0, Number(xp) || 0);
	const index = LEVEL.filter((l) => punkte >= l.ab).length - 1;
	const level = LEVEL[index];
	const naechstes = LEVEL[index + 1] ?? null;
	if (!naechstes) {
		return { ...level, xp: punkte, naechstes: null, imLevel: 0, spanne: 0, prozent: 100 };
	}
	const spanne = naechstes.ab - level.ab;
	const imLevel = punkte - level.ab;
	return {
		...level,
		xp: punkte,
		naechstes,
		imLevel,
		spanne,
		prozent: Math.floor((imLevel / spanne) * 100)
	};
}

// A week counts for the streak if at least 2 units (or all, if fewer are planned) were done or replaced
// Does the proposed compulsory rule apply to this week? (only with the explicit marker)
export function pflichtRegelGilt(woche, regel = SERIENREGEL_VORSCHLAG) {
	return Boolean(regel && woche?.mitKennzeichen);
}

// marked week without compulsory units (game week): neither counts nor breaks the streak
function neutral(woche, regel) {
	return pflichtRegelGilt(woche, regel) && woche.pflichtGeplant === 0;
}

export function wocheZaehlt(woche, regel = SERIENREGEL_VORSCHLAG) {
	if (pflichtRegelGilt(woche, regel)) {
		return woche.pflichtGeplant > 0 && woche.pflichtErfuellt >= woche.pflichtGeplant;
	}
	// previous rule (old plans and stored history): at least 2 done, or all if fewer are planned
	return woche.geplant > 0 && woche.erledigt >= Math.min(2, woche.geplant);
}

// Weekly streak. A pause week (injured/ill) neither counts nor breaks the streak.
// The current week is still running: it can add to the streak, but never breaks it.
export function wochenSerie(verlauf, aktuell, regel = SERIENREGEL_VORSCHLAG) {
	let serie = 0;
	let beste = 0;
	for (const woche of verlauf ?? []) {
		if (woche.pause || neutral(woche, regel)) continue;
		serie = wocheZaehlt(woche, regel) ? serie + 1 : 0;
		beste = Math.max(beste, serie);
	}
	const aktuellZaehlt = wocheZaehlt(aktuell, regel);
	const wochen = serie + (aktuellZaehlt ? 1 : 0);
	return {
		wochen,
		beste: Math.max(beste, wochen),
		aktuellZaehlt,
		pause: aktuell.pause,
		// for the text: which rule applies to the current week
		pflichtRegel: pflichtRegelGilt(aktuell, regel)
	};
}

export const ABZEICHEN = [
	{ id: 'erste-einheit', name: 'Erste Einheit', wie: 'Erledige deine erste Einheit.' },
	{ id: 'fuenf-einheiten', name: '5 Einheiten', wie: 'Erledige insgesamt 5 Einheiten.' },
	{ id: 'woche-komplett', name: 'Woche komplett', wie: 'Erledige alle Einheiten einer Woche.' },
	{
		id: 'eigene-initiative',
		name: 'Eigene Initiative',
		wie: 'Trage einmal eine andere Aktivität statt einer Einheit ein.'
	},
	{ id: 'serie-drei', name: '3 Wochen in Serie', wie: 'Schaffe 3 Wochen hintereinander.' },
	{
		id: 'erstes-feedback',
		name: 'Erstes Feedback',
		wie: 'Gib deinem Trainer Feedback zu einer Übung.'
	}
];

// All badges with "erreicht" true/false (earned badges are never taken away by later weeks)
export function abzeichen(verlauf, aktuell, serie) {
	const wochen = [...(verlauf ?? []), aktuell];
	const total = (feld) => wochen.reduce((summe, w) => summe + (Number(w[feld]) || 0), 0);
	const erreicht = {
		'erste-einheit': total('erledigt') >= 1,
		'fuenf-einheiten': total('erledigt') >= 5,
		'woche-komplett': wochen.some((w) => w.geplant > 0 && w.erledigt >= w.geplant),
		'eigene-initiative': total('ersetzt') >= 1,
		'serie-drei': serie.beste >= 3,
		'erstes-feedback': total('feedback') >= 1
	};
	return ABZEICHEN.map((a) => ({ ...a, erreicht: erreicht[a.id] }));
}

// Everything the pages need, from the player document and the units of the current week
export function fortschritt(spieler, einheiten) {
	const verlauf = spieler?.verlauf ?? [];
	const aktuell = aktuelleWoche(einheiten, spieler?.pauseDieseWoche);
	const serie = wochenSerie(verlauf, aktuell);
	return {
		level: levelAus(gesamtXp(verlauf, einheiten)),
		xpWoche: aktuell.xp,
		serie,
		abzeichen: abzeichen(verlauf, aktuell, serie)
	};
}

// Badges that this very unit unlocked (badges with vs. without it)
export function neueAbzeichen(spieler, einheiten, id) {
	const einheit = einheiten.find((e) => e._id === id);
	if (!einheit || !zaehltAlsErledigt(einheit.status)) return [];
	const ohne = einheiten.map((e) => (e._id === id ? { ...e, status: STATUS.OFFEN } : e));
	const vorher = new Set(
		fortschritt(spieler, ohne)
			.abzeichen.filter((a) => a.erreicht)
			.map((a) => a.id)
	);
	return fortschritt(spieler, einheiten).abzeichen.filter((a) => a.erreicht && !vorher.has(a.id));
}

// Reward right after completing/replacing a unit: XP for this training, level-up, new badges.
// returns: { xp, aufstieg, abzeichen } or null (no XP, e.g. skipped or back to "offen")
export function belohnungFuer(spieler, einheiten, id) {
	const xp = xpFuerEinheit(einheiten.find((e) => e._id === id));
	if (!xp) return null;
	return {
		xp,
		aufstieg: levelAufstieg(spieler, einheiten, id),
		abzeichen: neueAbzeichen(spieler, einheiten, id).map((a) => a.name)
	};
}

// Did completing/replacing this unit lift the player to a new level?
// Computed from the data (level with vs. without this unit), so a reload stays honest.
// returns: the new level or null
export function levelAufstieg(spieler, einheiten, id) {
	const einheit = einheiten.find((e) => e._id === id);
	const xpEinheit = xpFuerEinheit(einheit);
	if (!xpEinheit) return null;
	const xp = gesamtXp(spieler?.verlauf, einheiten);
	const neu = levelAus(xp);
	return levelAus(xp - xpEinheit).nr < neu.nr ? neu : null;
}
