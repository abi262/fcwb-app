// Feedback messages shown after an action (success messages with optional "Rückgängig")
// The type of message comes from the URL, e.g. /?meldung=erledigt&id=...

export function meldungText(art, titel) {
	switch (art) {
		case 'erledigt':
			return `«${titel}» ist als erledigt markiert.`;
		case 'ausgelassen':
			return `«${titel}» ist für heute ausgelassen.`;
		case 'rueckgaengig':
			return `Rückgängig gemacht: «${titel}» ist wieder offen.`;
		case 'offen':
			return `«${titel}» ist wieder offen.`;
		case 'erstellt':
			return `Die Einheit «${titel}» wurde erfasst.`;
		case 'gespeichert':
			return `Die Änderungen an «${titel}» wurden gespeichert.`;
		default:
			return null;
	}
}

// Only these messages offer "Rückgängig" (undo)
export function mitRueckgaengig(art) {
	return art === 'erledigt' || art === 'ausgelassen';
}

// Build the message object for a page, or null if there is nothing to show
export function meldungAusUrl(url, einheiten) {
	const art = url.searchParams.get('meldung');
	const id = url.searchParams.get('id');
	if (!art || !id) return null;
	const einheit = einheiten.find((e) => e._id === id);
	if (!einheit) return null;
	const text = meldungText(art, einheit.titel);
	if (!text) return null;
	return { text, einheitId: id, rueckgaengig: mitRueckgaengig(art) };
}
