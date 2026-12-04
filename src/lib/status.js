// Shared constants for the status of a training unit ("Einheit") and the weekdays.

export const STATUS = {
	OFFEN: 'offen',
	ERLEDIGT: 'erledigt',
	AUSGELASSEN: 'ausgelassen'
};

export const STATUS_WERTE = Object.values(STATUS);

// Labels shown in the UI (status is always shown as text AND colour)
export const STATUS_LABEL = {
	offen: 'Offen',
	erledigt: 'Erledigt',
	ausgelassen: 'Ausgelassen'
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

export const WOCHENTAG_LANG = {
	Mo: 'Montag',
	Di: 'Dienstag',
	Mi: 'Mittwoch',
	Do: 'Donnerstag',
	Fr: 'Freitag',
	Sa: 'Samstag',
	So: 'Sonntag'
};
