// Paket 24: the pages are rendered on the server, so on a slow phone somebody can type before the
// JavaScript has started. When Svelte then takes over the page it sets every field back to the value from
// the server and the entry was lost without a message. The small script in app.html therefore notes early
// entries in window.fcwbFrueh; the layout calls this function once the page has started.
// The input and change events are sent again, so bind:value and onchange handlers learn the value too.
export function frueheEingabenZurueck(fenster = window) {
	const frueh = fenster.fcwbFrueh;
	if (!frueh) return 0;
	fenster.fcwbFrueh = null;
	fenster.document.removeEventListener('input', frueh.merken, true);
	let anzahl = 0;
	for (const [feld, { value, checked }] of frueh.felder) {
		if (!feld.isConnected || (feld.value === value && feld.checked === checked)) continue;
		if (feld.type === 'checkbox' || feld.type === 'radio') feld.checked = checked;
		else feld.value = value;
		feld.dispatchEvent(new Event('input', { bubbles: true }));
		feld.dispatchEvent(new Event('change', { bubbles: true }));
		anzahl++;
	}
	return anzahl;
}
