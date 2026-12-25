// Paket 16 (B2–B4): pure functions of the trainer area (dashboard, reminders, helper slots and other
// assignments, optimistic versions). Trainer and co-trainer have the same rights (README 4.1.16).
// Starting point are the experiences of the project owner as co-trainer: reminders, unfilled helper
// slots, replies that get lost in the chat, short-notice absences. Nothing here sends a message: a
// reminder is only PREPARED (text to copy) and marked, never sent (no messaging service in this study).

/** Optimistic versioning (decision 2a/4): every editable trainer object carries a number `rev`.
 *  The form sends the number it was loaded with; the database only saves when it is still the same. */
export const KONFLIKT =
	'Inzwischen von Trainer/Co-Trainer geändert – bitte neu laden. Deine Eingaben sind unten noch da.';

/** Version number from a form (missing or invalid = 0, i.e. "never saved") */
export function revAus(daten) {
	const n = Number(daten.get('rev') ?? 0);
	return Number.isInteger(n) && n >= 0 && n < 1_000_000 ? n : 0;
}

// ---------------------------------------------------------------------------------------------
// Dashboard

/** Training participation of the team this week from the real units (no data: null, never 0 %) */
export function beteiligung(uebersicht) {
	const total = (uebersicht ?? []).reduce((s, u) => s + (u.total ?? 0), 0);
	if (!total) return null;
	const erledigt = uebersicht.reduce((s, u) => s + (u.erledigt ?? 0), 0);
	return { erledigt, total, prozent: Math.round((erledigt / total) * 100) };
}

/** Counts of the next game for the bar: zugesagt (incl. late), unsicher, abgesagt, offen (incl. reconfirm) */
export function antwortBalken(z) {
	if (!z) return null;
	const werte = {
		zugesagt: (z.dabei ?? 0) + (z.verspaetet ?? 0),
		unsicher: z.unsicher ?? 0,
		abgesagt: z.abwesend ?? 0,
		offen: (z.offen ?? 0) + (z.erneut ?? 0)
	};
	const total = Object.values(werte).reduce((s, n) => s + n, 0);
	return { ...werte, total };
}

/** "To do" list of the dashboard, only from real data. Each item: { id, text, href } */
export function aufgabenListe({ termin, zusammenfassung, erinnert = {}, aufstellung, einsaetze }) {
	const liste = [];
	if (termin && !termin.aufgebot?.length) {
		liste.push({
			id: 'aufgebot',
			text: `Aufgebot für ${termin.gegner} festlegen`,
			href: `/trainer/team?spiel=${termin.terminId}#aufgebot-titel`
		});
	}
	const offen = zusammenfassung?.offenIds ?? [];
	if (termin && offen.length) {
		const nichtErinnert = offen.filter((id) => !erinnert[id]).length;
		liste.push({
			id: 'antworten',
			text:
				`${offen.length} ${offen.length === 1 ? 'Antwort' : 'Antworten'} offen` +
				(nichtErinnert ? ` · ${nichtErinnert} noch nicht erinnert` : ' · alle erinnert'),
			href: `/trainer/team?spiel=${termin.terminId}#erinnerung-titel`
		});
	}
	if (termin?.aufgebot?.length) {
		const besetzt = Object.keys(aufstellung?.entwurf?.spots ?? {}).length;
		const plaetze = aufstellung?.entwurf?.plaetze ?? 11;
		if (besetzt < plaetze) {
			liste.push({
				id: 'aufstellung',
				text: `Aufstellung: ${plaetze - besetzt} von ${plaetze} Positionen offen`,
				href: `/trainer/aufstellung?spiel=${termin.terminId}`
			});
		} else if (!aufstellung?.veroeffentlicht) {
			liste.push({
				id: 'veroeffentlichen',
				text: 'Aufstellung ist komplett, aber noch nicht veröffentlicht',
				href: `/trainer/aufstellung?spiel=${termin.terminId}`
			});
		}
	}
	const unbesetzt = (einsaetze ?? []).reduce((s, e) => s + freiePlaetze(e), 0);
	if (unbesetzt > 0) {
		liste.push({
			id: 'helfer',
			text: `${unbesetzt} ${unbesetzt === 1 ? 'Platz' : 'Plätze'} bei Einsätzen unbesetzt`,
			href: '/trainer/einsaetze'
		});
	}
	return liste;
}

/** Paket 23: the five areas of the trainer part. Each one is a short page with its own address. */
export const BEREICHE = [
	{ id: 'uebersicht', text: 'Übersicht' },
	{ id: 'planung', text: 'Training und Planung' },
	{ id: 'mannschaft', text: 'Mannschaft und Aufgebot' },
	{ id: 'spieltag', text: 'Spieltag und Taktik' },
	{ id: 'organisation', text: 'Organisation' }
];

/** Area shown at /trainer: the one of the URL, otherwise the one the message belongs to */
export function bereichAus(wunsch, meldung = null, reset = false) {
	if (BEREICHE.some((b) => b.id === wunsch)) return wunsch;
	if (reset || meldung === 'teamziel' || meldung === 'zurueckgesetzt') return 'organisation';
	if (['erstellt', 'gespeichert', 'geloescht'].includes(meldung)) return 'planung';
	return 'uebersicht';
}

/**
 * Paket 23: control centre of the overview. Every tile is a number or state from the stored data with one
 * link; missing data is said in words, never shown as 0. `wichtig` marks what needs the trainer.
 */
export function steuerzentrale({
	termin = null,
	zusammenfassung = null,
	aufstellung = null,
	einsaetze = [],
	berichte = [],
	vergangeneSpiele = [],
	kader = 0,
	woche = null,
	training = null
}) {
	const spiel = termin ? `?spiel=${termin.terminId}` : '';
	const kacheln = [];
	kacheln.push(
		training
			? {
					id: 'training',
					titel: 'Nächstes Teamtraining',
					wert: training.wann,
					text: training.zeit,
					href: '/trainer/woche'
				}
			: {
					id: 'training',
					titel: 'Nächstes Teamtraining',
					wert: 'Keines geplant',
					href: '/trainer/woche'
				}
	);
	if (woche)
		kacheln.push({
			id: 'planung',
			titel: `Planung Woche ${woche.nr}`,
			wert: woche.status,
			href: `/trainer/woche/${woche.nr}`,
			wichtig: !/freigegeben/i.test(woche.status) || /nicht/i.test(woche.status)
		});
	if (termin) {
		const aufgebot = termin.aufgebot?.length ?? 0;
		kacheln.push({
			id: 'aufgebot',
			titel: 'Aufgebot',
			wert: aufgebot ? `${aufgebot} Spieler` : 'Noch offen',
			text: `${kader} im Kader`,
			href: `/trainer/team${spiel}#aufgebot-titel`,
			wichtig: !aufgebot
		});
		const b = aufgebot ? antwortBalken(zusammenfassung) : null;
		if (b) {
			kacheln.push({
				id: 'verfuegbar',
				titel: 'Verfügbar',
				wert: `${b.zugesagt} zugesagt`,
				text: `${b.unsicher} unsicher, ${b.abgesagt} abgesagt`,
				href: `/trainer/team${spiel}#rueck-titel`
			});
			kacheln.push({
				id: 'bestaetigungen',
				titel: 'Offene Antworten',
				wert: b.offen ? String(b.offen) : 'Alle da',
				href: `/trainer/team${spiel}#${b.offen ? 'erinnerung-titel' : 'rueck-titel'}`,
				wichtig: b.offen > 0
			});
		}
		const besetzt = Object.keys(aufstellung?.entwurf?.spots ?? {}).length;
		const plaetze = aufstellung?.entwurf?.plaetze ?? 11;
		kacheln.push({
			id: 'aufstellung',
			titel: 'Aufstellung',
			wert: aufstellung?.veroeffentlicht ? 'Veröffentlicht' : `${besetzt} von ${plaetze}`,
			text: aufstellung?.veroeffentlicht ? '' : 'noch nicht veröffentlicht',
			href: `/trainer/aufstellung${spiel}`
		});
	}
	const frei = einsaetze.reduce((s, e) => s + freiePlaetze(e), 0);
	kacheln.push({
		id: 'helfer',
		titel: 'Ämtli und Helfer',
		wert: einsaetze.length ? (frei ? `${frei} frei` : 'Alles besetzt') : 'Keine erfasst',
		href: '/trainer/einsaetze',
		wichtig: frei > 0
	});
	const bestaetigt = new Set(berichte.filter((x) => x.bestaetigt).map((x) => x.terminId));
	const offeneBerichte = [
		...new Set([
			...berichte.filter((x) => !x.bestaetigt).map((x) => x.terminId),
			...vergangeneSpiele.map((s) => s.id).filter((id) => !bestaetigt.has(id))
		])
	];
	kacheln.push({
		id: 'berichte',
		titel: 'Spielberichte',
		wert: offeneBerichte.length ? `${offeneBerichte.length} zu prüfen` : 'Nichts offen',
		href: `/trainer/team${offeneBerichte.length ? `?spiel=${offeneBerichte[0]}` : spiel}#bericht-titel`,
		wichtig: offeneBerichte.length > 0
	});
	return kacheln;
}

/** Prepared reminder text (to copy into the team chat; the app sends nothing) */
export function erinnerungsText(termin, namen) {
	if (!termin || !namen?.length) return '';
	const datum = new Date(`${termin.datum}T12:00:00Z`).toLocaleDateString('de-CH', {
		weekday: 'short',
		day: '2-digit',
		month: '2-digit',
		timeZone: 'Europe/Zurich'
	});
	return (
		`Hallo ${namen.join(', ')}: Bitte gebt in der App Bescheid, ob ihr am ${datum} um ` +
		`${termin.zeit} gegen ${termin.gegner} dabei seid. Danke!`
	);
}

// ---------------------------------------------------------------------------------------------
// Helper slots and other assignments (B4)

export const EINSATZ_ARTEN = {
	aemtli: 'Trainingsämtli',
	helfer: 'Helfereinsatz',
	anlass: 'Vereinsanlass',
	testspiel: 'Testspiel',
	material: 'Material',
	fahrt: 'Fahrgemeinschaft',
	auftrag: 'Einzelauftrag'
};

/** Paket 23: suggestions for the title of a duty (free text stays possible) */
export const AEMTLI_VORSCHLAEGE = [
	'Bälle vorbereiten',
	'Material transportieren',
	'Hütchen aufstellen',
	'Leibchen einsammeln',
	'Garderobe kontrollieren'
];

const ZEIT = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATUM = /^\d{4}-\d{2}-\d{2}$/;
export const EINSATZ_GRENZEN = { titel: 80, ort: 80, hinweis: 300, plaetze: 30 };

const minuten = (hhmm) => {
	const [h, m] = hhmm.split(':').map(Number);
	return h * 60 + m;
};

const text = (wert, max) =>
	String(wert ?? '')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, max);

/** Validate the form of an assignment. returns: { werte, fehler } (fehler empty = valid) */
export function pruefeEinsatz(daten) {
	const werte = {
		titel: text(daten.get('titel'), EINSATZ_GRENZEN.titel + 1),
		art: String(daten.get('art') ?? ''),
		datum: String(daten.get('datum') ?? ''),
		von: String(daten.get('von') ?? ''),
		bis: String(daten.get('bis') ?? ''),
		ort: text(daten.get('ort'), EINSATZ_GRENZEN.ort + 1),
		plaetze: String(daten.get('plaetze') ?? ''),
		hinweis: text(daten.get('hinweis'), EINSATZ_GRENZEN.hinweis + 1)
	};
	const fehler = {};
	if (!werte.titel) fehler.titel = 'Bitte gib einen Titel ein.';
	else if (werte.titel.length > EINSATZ_GRENZEN.titel)
		fehler.titel = `Höchstens ${EINSATZ_GRENZEN.titel} Zeichen.`;
	if (!Object.hasOwn(EINSATZ_ARTEN, werte.art)) fehler.art = 'Bitte wähle eine Art.';
	if (!DATUM.test(werte.datum) || Number.isNaN(Date.parse(werte.datum)))
		fehler.datum = 'Bitte wähle ein Datum.';
	if (!ZEIT.test(werte.von)) fehler.von = 'Bitte gib die Startzeit an (z. B. 09:00).';
	if (!ZEIT.test(werte.bis)) fehler.bis = 'Bitte gib die Endzeit an (z. B. 11:00).';
	else if (!fehler.von && minuten(werte.bis) <= minuten(werte.von))
		fehler.bis = 'Das Ende muss nach dem Start liegen.';
	const plaetze = Number(werte.plaetze);
	if (!Number.isInteger(plaetze) || plaetze < 1 || plaetze > EINSATZ_GRENZEN.plaetze)
		fehler.plaetze = `Bitte 1 bis ${EINSATZ_GRENZEN.plaetze} Plätze.`;
	if (werte.ort.length > EINSATZ_GRENZEN.ort)
		fehler.ort = `Höchstens ${EINSATZ_GRENZEN.ort} Zeichen.`;
	if (werte.hinweis.length > EINSATZ_GRENZEN.hinweis)
		fehler.hinweis = `Höchstens ${EINSATZ_GRENZEN.hinweis} Zeichen.`;
	return {
		werte: { ...werte, plaetze: Number.isInteger(plaetze) ? plaetze : werte.plaetze },
		fehler
	};
}

/** Days until a date as text (Paket 21); both dates are ISO dates in Swiss time. null = over */
export function tageBis(datum, heuteIso) {
	const n = Math.round((Date.parse(datum) - Date.parse(heuteIso)) / 86_400_000);
	if (!(n >= 0)) return null;
	return n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`;
}

// Paket 23: requests of the trainer. An open request RESERVES a place but is no confirmation; a declined
// one frees the place at once. No reason is asked or stored.
export const ANFRAGE = { OFFEN: 'offen', ABGELEHNT: 'abgelehnt' };
export const offeneAnfragen = (einsatz) =>
	(einsatz?.anfragen ?? []).filter((a) => a.status === ANFRAGE.OFFEN);

/** Places nobody holds: neither confirmed nor reserved by an open request */
export function freiePlaetze(einsatz) {
	return Math.max(
		0,
		(einsatz?.plaetze ?? 0) - (einsatz?.zusagen?.length ?? 0) - offeneAnfragen(einsatz).length
	);
}

/** State of an assignment for one player: 'zugesagt' | 'angefragt' | 'abgelehnt' | null */
export function eigenerStand(einsatz, spielerId) {
	if (einsatz?.zusagen?.some((z) => z.spielerId === spielerId)) return 'zugesagt';
	const a = einsatz?.anfragen?.find((x) => x.spielerId === spielerId);
	return a ? (a.status === ANFRAGE.OFFEN ? 'angefragt' : 'abgelehnt') : null;
}

/** Do two time ranges { datum, von, bis } overlap? Touching ends (11:00–11:00) do not. */
export function ueberschneidung(a, b) {
	if (!a || !b || a.datum !== b.datum) return false;
	return minuten(a.von) < minuten(b.bis) && minuten(b.von) < minuten(a.bis);
}

// A game blocks from the meeting time 60 minutes before the kick-off until 120 minutes after it
// (assumption of the project owner for the 2nd team: 90 minutes plus break and the way back).
export const SPIEL_VORLAUF = 60;
export const SPIEL_DAUER = 120;

const hhmm = (m) =>
	`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** Time range of a game for the overlap check */
export function spielZeitraum(spiel) {
	const start = minuten(spiel.zeit);
	return {
		datum: spiel.datum,
		von: hhmm(Math.max(0, start - SPIEL_VORLAUF)),
		bis: hhmm(Math.min(23 * 60 + 59, start + SPIEL_DAUER))
	};
}

/** Conflicts of a player with an assignment: other assignments he signed up for and games he is called up
 *  for, at an overlapping time. mitAnfragen: open requests block too (when the trainer asks a player; a
 *  player may still decide between two requests himself). spiele: [{ terminId, gegner, datum, zeit, aufgebot }].
 *  returns: [{ art: 'einsatz' | 'spiel', id, text }] */
export function konflikteFuer(
	spielerId,
	einsatz,
	einsaetze = [],
	spiele = [],
	{ mitAnfragen = false } = {}
) {
	const liste = [];
	for (const e of einsaetze) {
		if (String(e._id) === String(einsatz._id)) continue;
		const stand = eigenerStand(e, spielerId);
		if (stand !== 'zugesagt' && !(mitAnfragen && stand === 'angefragt')) continue;
		if (ueberschneidung(einsatz, e))
			liste.push({ art: 'einsatz', id: String(e._id), text: `${e.titel} (${e.von}–${e.bis})` });
	}
	for (const s of spiele) {
		if (!s.aufgebot?.includes(spielerId)) continue;
		if (ueberschneidung(einsatz, spielZeitraum(s)))
			liste.push({ art: 'spiel', id: s.terminId, text: `Spiel gegen ${s.gegner} (${s.zeit})` });
	}
	return liste;
}
