// Feedback messages shown after an action (success messages with optional "Rückgängig")
// The type of message comes from the URL, e.g. /?meldung=erledigt&id=...
// (the delete message additionally needs a cookie, see meldungAusUrl)

export function meldungText(art, titel) {
	switch (art) {
		case 'erledigt':
			return `«${titel}» ist als erledigt markiert.`;
		case 'ausgelassen':
			return `«${titel}» ist ausgelassen.`;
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
	return art === 'erledigt' || art === 'ausgelassen';
}

// Status a unit must currently have for a status message to still be true.
// Messages not listed here (erstellt, gespeichert) do not depend on the status.
const ERWARTETER_STATUS = {
	erledigt: 'erledigt',
	ausgelassen: 'ausgelassen',
	rueckgaengig: 'offen',
	offen: 'offen'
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
	const text = meldungText(art, einheit.titel);
	if (!text) return null;
	// Skipping is not an achievement: show it as neutral info, not as green success
	const typ = art === 'ausgelassen' ? 'info' : 'erfolg';
	return { text, typ, einheitId: id, rueckgaengig: mitRueckgaengig(art) };
}
