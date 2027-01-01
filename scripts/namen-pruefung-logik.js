// Pure logic of namen-pruefung.js: compares names and texts and returns NUMBERS only, never a name or a text.

const normal = (text) => String(text).normalize('NFC').trim().toLocaleLowerCase('de-CH');

/** How many player names are known example names, how many are not? */
export function zaehleNamen(namen, bekannte) {
	const erlaubt = new Set(bekannte.map(normal));
	const beispiel = namen.filter((name) => erlaubt.has(normal(name ?? ''))).length;
	return { total: namen.length, beispiel, unbekannt: namen.length - beispiel };
}

/** All texts of a document, also in lists and nested objects */
export function alleTexte(wert) {
	if (typeof wert === 'string') return [wert];
	if (Array.isArray(wert)) return wert.flatMap(alleTexte);
	if (wert && Object.getPrototypeOf(wert) === Object.prototype) {
		return Object.values(wert).flatMap(alleTexte);
	}
	return [];
}

/** In how many documents does one of the searched names occur as a whole word? */
export function zaehleTreffer(dokumente, gesucht) {
	const woerter = gesucht.map(normal).filter(Boolean);
	if (woerter.length === 0) return 0;
	const muster = woerter.map((wort) => wort.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
	const regel = new RegExp(`(?<!\\p{L})(?:${muster})(?!\\p{L})`, 'u');
	return dokumente.filter((dok) => alleTexte(dok).some((text) => regel.test(normal(text)))).length;
}
