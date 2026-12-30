// Training diary (Paket 08, "Verlauf" of the clickable prototype): minutes per season week 1–12 as bars
// and the entries of the current week with their feedback. Computed from the data, nothing is saved.
// Earlier weeks are summaries (spieler.verlauf): finished weeks carry their real minutes (wochenwechsel.js),
// the sample history only its counted XP (1 minute = 1 XP, at most 90 per activity).
import { SAISON_WOCHEN } from './kabine.js';
import { BEWERTUNG_LABEL, STATUS, WOCHENTAG_LANG, ersatzText } from './status.js';

/** Real minutes of a unit: timer minutes, planned duration if done, own duration if replaced */
export function minutenVon(einheit) {
	if (einheit?.status === STATUS.ERLEDIGT) return Number(einheit.istDauer ?? einheit.dauer) || 0;
	if (einheit?.status === STATUS.ERSETZT) return Number(einheit.ersatz?.dauer) || 0;
	return 0;
}

/**
 * Progress of the last weeks for the trainer (Paket 08): weekly status, number of units and minutes.
 * Only these numbers leave the server: no notes, no feedback comments, no review answers.
 */
export function letzteWochen(spieler, einheiten = [], anzahl = 4) {
	const verlauf = (spieler?.verlauf ?? []).slice(0, SAISON_WOCHEN);
	const wochen = verlauf.map((w, i) => ({
		nr: i + 1,
		einheiten: Number(w.erledigt) || 0,
		ausgelassen: Number(w.ausgelassen) || 0,
		minuten: Number(w.minuten ?? w.xp) || 0,
		pause: Boolean(w.pause),
		aktuell: false
	}));
	if (verlauf.length < SAISON_WOCHEN) {
		wochen.push({
			nr: verlauf.length + 1,
			einheiten: einheiten.filter(
				(e) => e.status === STATUS.ERLEDIGT || e.status === STATUS.ERSETZT
			).length,
			ausgelassen: einheiten.filter((e) => e.status === STATUS.AUSGELASSEN).length,
			minuten: einheiten.reduce((s, e) => s + minutenVon(e), 0),
			pause: Boolean(spieler?.pauseDieseWoche),
			aktuell: true
		});
	}
	return wochen.slice(-anzahl).map((w) => ({
		nr: w.nr,
		einheiten: w.einheiten,
		minuten: w.minuten,
		aktuell: w.aktuell,
		status: w.pause
			? 'Pause'
			: w.einheiten > 0
				? 'Trainiert'
				: w.ausgelassen > 0
					? 'Ausgelassen'
					: w.aktuell
						? 'Offen'
						: 'Kein Eintrag'
	}));
}

export function tagebuch(spieler, einheiten = []) {
	const verlauf = (spieler?.verlauf ?? []).slice(0, SAISON_WOCHEN);
	const aktuell = verlauf.length + 1;
	const wochen = Array.from({ length: SAISON_WOCHEN }, (_, i) => {
		const nr = i + 1;
		if (nr <= verlauf.length) {
			const w = verlauf[i];
			return {
				nr,
				minuten: Number(w.minuten ?? w.xp) || 0,
				pause: Boolean(w.pause),
				status: 'vorbei'
			};
		}
		if (nr === aktuell) {
			const minuten = einheiten.reduce((s, e) => s + minutenVon(e), 0);
			return { nr, minuten, pause: Boolean(spieler?.pauseDieseWoche), status: 'aktuell' };
		}
		return { nr, minuten: 0, pause: false, status: 'offen' };
	});
	const eintraege = einheiten
		.filter((e) => e.status === STATUS.ERLEDIGT || e.status === STATUS.ERSETZT)
		.map((e) => ({
			id: e._id,
			titel: e.titel,
			tag: WOCHENTAG_LANG[e.wochentag] ?? e.wochentag,
			text:
				e.status === STATUS.ERSETZT && e.ersatz
					? `Ersetzt · ${ersatzText(e.ersatz, ' · ')}`
					: `${minutenVon(e)} Min. · ${e.ort ?? ''}`.trim(),
			feedback: e.feedback ? BEWERTUNG_LABEL[e.feedback.bewertung] : null
		}));
	const summe = wochen.reduce((s, w) => s + w.minuten, 0);
	return {
		wochen,
		max: Math.max(60, ...wochen.map((w) => w.minuten)),
		summe,
		eintraege
	};
}
