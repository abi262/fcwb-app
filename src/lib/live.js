// Paket 16 (B6): live mode of a game and the match report made from it. Pure functions (time is a
// parameter), used by the server and the page. The clock comes from server time stamps (start, half
// time, second half, final whistle), so a reload or a second device shows the same minute.
// A report from the live mode is a DRAFT: only «Bericht bestätigen» lets it count in the statistics
// (teamlogik.statistik), and a correction after the confirmation needs a new confirmation.

import { REGULAERE_SPIELZEIT, chronologisch, spieleDurch } from '#lib/spielminuten.js';

export const HALBZEIT_MINUTEN = 45;
export const SPIEL_MINUTEN = REGULAERE_SPIELZEIT;

export const LIVE_ARTEN = {
	tor: 'Tor FCWB',
	gegentor: 'Gegentor',
	wechsel: 'Wechsel',
	karte: 'Karte',
	standard: 'Standard',
	beobachtung: 'Beobachtung'
};
export const KARTEN = { gelb: 'Gelb', gelbrot: 'Gelb-Rot', rot: 'Rot' };
export const STANDARDS = {
	ecke: 'Ecke',
	freistoss: 'Freistoss',
	penalty: 'Penalty',
	einwurf: 'Einwurf'
};
export const LIVE_TEXT_MAX = 140;

/** Current minute of the game: { minute, text: "23'" | "45+2'", abschnitt } or null before the start */
export function spielMinute(live, jetzt = new Date()) {
	const abschnitt = live?.abschnitte?.at(-1);
	if (!abschnitt?.start) return null;
	const nr = abschnitt.nr ?? 1;
	const basis = nr === 1 ? 0 : HALBZEIT_MINUTEN;
	const ende = abschnitt.ende ? new Date(abschnitt.ende) : new Date(jetzt);
	const vergangen = Math.max(0, Math.floor((ende - new Date(abschnitt.start)) / 60000));
	const minute = basis + vergangen + 1;
	const grenze = nr === 1 ? HALBZEIT_MINUTEN : SPIEL_MINUTEN;
	const text = minute > grenze ? `${grenze}+${minute - grenze}'` : `${minute}'`;
	return { minute: Math.min(minute, grenze + 15), text, abschnitt: nr };
}

const text = (wert, max = LIVE_TEXT_MAX) =>
	String(wert ?? '')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, max);

/** Validate a live event. aufgebot: called-up player ids. minuteJetzt: server minute when none is given.
 *  returns: { ereignis } or { fehler } */
export function pruefeLiveEreignis(daten, aufgebot, minuteJetzt) {
	const art = String(daten.get('art') ?? '');
	if (!Object.hasOwn(LIVE_ARTEN, art)) return { fehler: 'Unbekanntes Ereignis.' };
	const erlaubt = new Set(aufgebot ?? []);
	const spieler = (name, pflicht) => {
		const id = String(daten.get(name) ?? '');
		if (!id) return pflicht ? { fehler: true } : { id: null };
		return erlaubt.has(id) ? { id } : { fehler: true };
	};
	const gesendet = String(daten.get('minute') ?? '').trim();
	let minute = minuteJetzt ?? 1;
	if (gesendet) {
		const n = Number(gesendet);
		if (!Number.isInteger(n) || n < 1 || n > 130) return { fehler: 'Minute bitte von 1 bis 130.' };
		minute = n;
	}
	const ereignis = { art, minute };
	if (art === 'tor') {
		const s = spieler('spieler', false);
		const a = spieler('assist', false);
		if (s.fehler || a.fehler) return { fehler: 'Nur aufgebotene Spieler.' };
		if (s.id && s.id === a.id)
			return { fehler: 'Torschütze und Vorbereiter sind dieselbe Person.' };
		ereignis.spielerId = s.id;
		ereignis.assistId = a.id;
		const standard = String(daten.get('standard') ?? '');
		if (standard && Object.hasOwn(STANDARDS, standard)) ereignis.standard = standard;
	} else if (art === 'wechsel') {
		const raus = spieler('raus', true);
		const rein = spieler('rein', true);
		if (raus.fehler || rein.fehler) return { fehler: 'Bitte wähle, wer raus- und wer reingeht.' };
		if (raus.id === rein.id) return { fehler: 'Raus und rein sind dieselbe Person.' };
		ereignis.raus = raus.id;
		ereignis.rein = rein.id;
	} else if (art === 'karte') {
		const s = spieler('spieler', true);
		const farbe = String(daten.get('farbe') ?? '');
		if (s.fehler || !Object.hasOwn(KARTEN, farbe))
			return { fehler: 'Bitte Spieler und Karte wählen.' };
		ereignis.spielerId = s.id;
		ereignis.farbe = farbe;
	} else if (art === 'standard') {
		const standard = String(daten.get('standard') ?? '');
		if (!Object.hasOwn(STANDARDS, standard))
			return { fehler: 'Bitte die Art des Standards wählen.' };
		ereignis.standard = standard;
		ereignis.fuer = daten.get('fuer') === 'gegner' ? 'gegner' : 'fcwb';
	} else if (art === 'gegentor') {
		const standard = String(daten.get('standard') ?? '');
		if (standard && Object.hasOwn(STANDARDS, standard)) ereignis.standard = standard;
	}
	const notiz = text(daten.get('text'));
	if (art === 'beobachtung' && !notiz) return { fehler: 'Bitte schreib die Beobachtung auf.' };
	if (notiz) ereignis.text = notiz;
	return { ereignis };
}

/** Minute of the final whistle: entered by the trainer, else 90 or the last event (stoppage time) */
export const spielEnde = (live) =>
	live?.spielende ?? Math.max(SPIEL_MINUTEN, ...(live?.ereignisse ?? []).map((e) => e.minute ?? 0));

/** Paket 23: would the substitutions and cards still make sense with these events? Checked on the server
 *  before a new or corrected event is saved. returns: error text or null */
export function pruefeAblauf(live, ereignisse, startelf = null, name) {
	return spieleDurch({
		startelf: live?.startelf ?? startelf,
		ereignisse,
		ende: Math.max(spielEnde({ ...live, ereignisse }), 1),
		name
	}).fehler;
}

/** Match report (draft) from the live events.
 *  startelf: player ids of the published line-up (null if there is none); the starting eleven the trainer
 *  confirmed in the live mode (live.startelf) counts first.
 *  returns: { toreFuer, toreGegen, ereignisse, minuten, zuverlaessig, gegentoreMinuten, zuNull, verlauf,
 *  zeitachse } — `minuten` only when the starting eleven and all substitutions are known. */
export function berichtAusLive(live, startelf = null) {
	const ereignisse = chronologisch(live?.ereignisse);
	let fuer = 0;
	let gegen = 0;
	let warHinten = false;
	let warVorne = false;
	const bericht = [];
	const gegentoreMinuten = [];
	const tore = [];
	for (const e of ereignisse) {
		if (e.art === 'tor') {
			fuer++;
			tore.push({ spielerId: e.spielerId ?? null, assistId: e.assistId ?? null, minute: e.minute });
			if (e.spielerId) bericht.push({ art: 'tor', spielerId: e.spielerId, minute: e.minute });
			if (e.assistId) bericht.push({ art: 'assist', spielerId: e.assistId, minute: e.minute });
			if (e.standard && e.spielerId)
				bericht.push({ art: 'standard', spielerId: e.spielerId, minute: e.minute });
		} else if (e.art === 'gegentor') {
			gegen++;
			gegentoreMinuten.push(e.minute);
		} else continue;
		if (fuer < gegen) warHinten = true;
		if (fuer > gegen) warVorne = true;
	}
	const verlauf =
		warHinten && fuer >= gegen ? 'aufgeholt' : warVorne && fuer <= gegen ? 'verspielt' : null;

	// playing minutes only if they can be known: starting eleven complete, every change makes sense and the
	// game is over (one calculation for live mode and report: spielminuten.js)
	const elf = live?.startelf ?? startelf;
	const wechsel = ereignisse
		.filter((e) => e.art === 'wechsel')
		.map(({ minute, raus, rein }) => ({ minute, raus, rein }));
	const karten = ereignisse
		.filter((e) => e.art === 'karte')
		.map(({ minute, spielerId, farbe }) => ({ minute, spielerId, farbe }));
	const ende = spielEnde(live);
	const lauf = spieleDurch({ startelf: elf, ereignisse, ende });
	const zuverlaessig = lauf.zuverlaessig && live?.status === 'beendet';
	const minuten = zuverlaessig ? lauf.minuten : {};
	return {
		toreFuer: fuer,
		toreGegen: gegen,
		ereignisse: bericht,
		minuten,
		zuverlaessig,
		minutenFehler: lauf.fehler,
		startelf: elf ?? [],
		tore,
		wechsel,
		karten,
		spielende: ende,
		gegentoreMinuten,
		zuNull: gegen === 0,
		verlauf,
		zeitachse: ereignisse
	};
}

export const MIN_BERICHTE_HINWEIS = 3;

/** Training hint from CONFIRMED reports only, always with its basis; too few data: no hint.
 *  returns: { text, grundlage } or { text: 'Zu wenige Daten …', grundlage } */
export function trainingsHinweis(berichte) {
	const bestaetigt = (berichte ?? []).filter((b) => b.bestaetigt === true);
	const minuten = bestaetigt.flatMap((b) => b.gegentoreMinuten ?? []);
	const grundlage = `${bestaetigt.length} bestätigte ${bestaetigt.length === 1 ? 'Bericht' : 'Berichte'}, ${minuten.length} Gegentore mit Minute`;
	if (bestaetigt.length < MIN_BERICHTE_HINWEIS || minuten.length < 3) {
		return {
			text: `Zu wenige Daten für einen Trainingshinweis (mindestens ${MIN_BERICHTE_HINWEIS} bestätigte Spielberichte mit Gegentoren).`,
			grundlage,
			hinweis: false
		};
	}
	const spaet = minuten.filter((m) => m > 75).length;
	if (spaet / minuten.length >= 0.5) {
		return {
			text: `${spaet} von ${minuten.length} Gegentoren fielen nach der 75. Minute: Ausdauer und Konzentration in der Schlussphase üben.`,
			grundlage,
			hinweis: true
		};
	}
	const frueh = minuten.filter((m) => m <= 15).length;
	if (frueh / minuten.length >= 0.5) {
		return {
			text: `${frueh} von ${minuten.length} Gegentoren fielen in den ersten 15 Minuten: den Start (Aufwärmen, erste Pressingphase) üben.`,
			grundlage,
			hinweis: true
		};
	}
	return { text: 'Kein auffälliges Muster bei den Gegentoren.', grundlage, hinweis: false };
}
