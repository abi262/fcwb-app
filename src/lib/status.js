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

export const WOCHENTAG_LANG = {
	Mo: 'Montag',
	Di: 'Dienstag',
	Mi: 'Mittwoch',
	Do: 'Donnerstag',
	Fr: 'Freitag',
	Sa: 'Samstag',
	So: 'Sonntag'
};
