// Shared constants for the status of a training unit ("Einheit") and the weekdays.

export const STATUS = {
	OFFEN: 'offen',
	ERLEDIGT: 'erledigt',
	AUSGELASSEN: 'ausgelassen',
	ERSETZT: 'ersetzt' // the player did an own activity instead of the planned unit
};

export const STATUS_WERTE = Object.values(STATUS);

// Labels shown in the UI (status is always shown as text AND colour)
export const STATUS_LABEL = {
	offen: 'Offen',
	erledigt: 'Erledigt',
	ausgelassen: 'Ausgelassen',
	ersetzt: 'Ersetzt'
};

// Tip on the card of the next task (KE-2): the note of this unit, with the same label as on its page.
// The personal focus tip is only used for a unit without its own note.
export function tippZurEinheit(einheit, fokusTipp = '', trainer = 'Trainer') {
	const hinweis = einheit?.hinweis?.trim();
	if (hinweis) {
		return {
			label: einheit.herkunft === 'plan' ? 'Hinweis zur Übung' : `Hinweis von ${trainer}`,
			text: hinweis
		};
	}
	return fokusTipp ? { label: `Tipp von ${trainer}`, text: fokusTipp } : null;
}

// "Ersetzt" counts like "erledigt" in the weekly progress; "ausgelassen" never counts
export function zaehltAlsErledigt(status) {
	return status === STATUS.ERLEDIGT || status === STATUS.ERSETZT;
}

// Kinds of own activities the player can enter instead of the planned unit
export const ERSATZ_ART_LABEL = {
	fussball: 'Fussball / Match',
	turnier: 'Privates Turnier',
	gym: 'Gym',
	uebung: 'Andere Übung',
	andere: 'Etwas anderes'
};

// R2-3: one example each, because T1 and E1 could not tell the two football choices apart
export const ERSATZ_ART_BEISPIEL = {
	fussball: 'z. B. Spiel mit Kollegen',
	turnier: 'z. B. Grümpelturnier'
};

// Short text of an own activity, e.g. "Gym, 60 Min." (free text for "andere");
// trenner ' · ' for the overview: "Privates Turnier · 35 Min."
export function ersatzText(ersatz, trenner = ', ') {
	if (!ersatz) return '';
	const art =
		ersatz.art === 'andere' && ersatz.artText ? ersatz.artText : ERSATZ_ART_LABEL[ersatz.art];
	return `${art ?? 'Andere Aktivität'}${trenner}${ersatz.dauer} Min.`;
}

// Feedback of the player on a completed unit
export const BEWERTUNG_LABEL = {
	'zu-leicht': 'Leicht',
	passend: 'Passend',
	'zu-schwer': 'Zu schwer'
};

export const WOCHENTAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

// Today's weekday in Switzerland as "Mo".."So" (the server on Netlify runs in UTC)
export function heutigerWochentag(datum = new Date()) {
	const englisch = new Intl.DateTimeFormat('en-US', {
		weekday: 'short',
		timeZone: 'Europe/Zurich'
	}).format(datum);
	const map = { Mon: 'Mo', Tue: 'Di', Wed: 'Mi', Thu: 'Do', Fri: 'Fr', Sat: 'Sa', Sun: 'So' };
	return map[englisch];
}

// The unit to highlight in the weekly overview:
// the first open unit from today on; if all of them are in the past, the first open unit of the week.
export function naechsteOffeneEinheit(einheiten, heute) {
	const offene = einheiten.filter((e) => e.status === STATUS.OFFEN);
	const heuteIndex = WOCHENTAGE.indexOf(heute);
	return offene.find((e) => WOCHENTAGE.indexOf(e.wochentag) >= heuteIndex) ?? offene[0] ?? null;
}

// Label of the highlighted (next open) unit in the weekly overview:
// "Heute" only if it is planned for today's weekday, otherwise
// "Nächste · Mittwoch" (later this week) or "Nachholen · war am Montag geplant" (day already
// passed; R2-10: «Nachholen · Montag» alone was not understood).
export function hervorhebungLabel(wochentag, heute) {
	if (wochentag === heute) return 'Heute';
	const tag = WOCHENTAG_LANG[wochentag] ?? wochentag;
	const vorbei = WOCHENTAGE.indexOf(wochentag) < WOCHENTAGE.indexOf(heute);
	return vorbei ? `Nachholen · war am ${tag} geplant` : `Nächste · ${tag}`;
}

export const WOCHENTAG_LANG = {
	Mo: 'Montag',
	Di: 'Dienstag',
	Mi: 'Mittwoch',
	Do: 'Donnerstag',
	Fr: 'Freitag',
	Sa: 'Samstag',
	So: 'Sonntag'
};
