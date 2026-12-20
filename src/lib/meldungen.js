// Feedback messages shown after an action (success messages with optional "Rückgängig")
// The type of message comes from the URL, e.g. /?meldung=erledigt&id=...
// (the delete message additionally needs a cookie, see meldungAusUrl)
import { xpFuerEinheit } from '#lib/belohnung.js';
import { WOCHENTAG_LANG } from '#lib/status.js';

export function meldungText(art, titel) {
	switch (art) {
		case 'erledigt':
			return `«${titel}» ist als erledigt markiert.`;
		case 'ersetzt':
			return `Eingetragen: Die andere Aktivität ersetzt «${titel}».`;
		case 'feedback':
			return `Danke! Dein Feedback zu «${titel}» ist beim Trainer.`;
		case 'ausgelassen':
			return `«${titel}» ist ausgelassen.`;
		case 'verschoben':
			return `Termin gespeichert: «${titel}»`;
		case 'rueckgaengig':
			return `Rückgängig gemacht: «${titel}» ist wieder offen.`;
		case 'offen':
			return `«${titel}» ist wieder offen.`;
		case 'erstellt':
			return `Die Einheit «${titel}» wurde erfasst.`;
		case 'gespeichert':
			return `Die Änderungen an «${titel}» wurden gespeichert.`;
		case 'geloescht':
			return `Die Einheit «${titel}» wurde gelöscht.`;
		default:
			return null;
	}
}

// Only these messages offer "Rückgängig" (undo)
export function mitRueckgaengig(art) {
	return art === 'erledigt' || art === 'ausgelassen' || art === 'ersetzt';
}

// Status a unit must currently have for a status message to still be true.
// Messages not listed here (erstellt, gespeichert) do not depend on the status.
const ERWARTETER_STATUS = {
	erledigt: 'erledigt',
	ersetzt: 'ersetzt',
	ausgelassen: 'ausgelassen',
	rueckgaengig: 'offen',
	offen: 'offen',
	verschoben: 'offen'
};

// Build the message object for a page, or null if there is nothing to show.
// The message comes from the URL, so after "back" or a reload it could be outdated:
// it is only shown if the unit's current status still matches the message.
// geloeschtTitel: title of a really deleted unit, read on the server from a short-lived cookie
// that only the delete action sets (the URL alone cannot prove that something was deleted).
export function meldungAusUrl(url, einheiten, geloeschtTitel = null) {
	const art = url.searchParams.get('meldung');
	const id = url.searchParams.get('id');

	// A deleted unit is no longer in the list: the title comes from the cookie, never from the URL
	if (art === 'geloescht') {
		const titel = (geloeschtTitel ?? '').slice(0, 60);
		return titel
			? { text: meldungText(art, titel), typ: 'erfolg', einheitId: null, rueckgaengig: false }
			: null;
	}

	if (!art || !id) return null;
	const einheit = einheiten.find((e) => e._id === id);
	if (!einheit) return null;
	const erwartet = ERWARTETER_STATUS[art];
	if (erwartet && einheit.status !== erwartet) return null;
	// "Thanks for the feedback" only if there really is feedback on this unit
	if (art === 'feedback' && !einheit.feedback) return null;
	let text = meldungText(art, einheit.titel);
	if (!text) return null;
	if (art === 'verschoben') {
		text += ` am ${WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag}.`;
	}
	// Informational, not controlling: how much training time was counted (README 4.1.1)
	const xp = xpFuerEinheit(einheit);
	if ((art === 'erledigt' || art === 'ersetzt') && xp > 0) text += ` +${xp} XP.`;
	// Skipping is not an achievement: show it as neutral info, not as green success
	const typ = art === 'ausgelassen' ? 'info' : 'erfolg';
	return { art, text, typ, einheitId: id, rueckgaengig: mitRueckgaengig(art) };
}

// Message on the progress page after switching the pause week on or off.
// Only shown if it matches the saved state (same rule as above).
export function pauseMeldung(url, pauseDieseWoche) {
	const art = url.searchParams.get('meldung');
	if (art === 'pause-an' && pauseDieseWoche) {
		return 'Pause ist eingetragen. Gute Besserung – deine Serie bleibt stehen.';
	}
	if (art === 'pause-aus' && !pauseDieseWoche) {
		return 'Pause ist beendet. Schön, dass du wieder dabei bist.';
	}
	return null;
}
