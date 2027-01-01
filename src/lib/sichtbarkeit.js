// Paket 13: what teammates can see of a player card, and which fields a PNG export may contain.
// The player decides per field (opt-in, everything except position and title is hidden by default).
// The figure and the name always stay visible in the team (the squad needs to recognise the player).
// PRIVATE data is never part of a team view or an export, whatever the form sends:
// goals, reviews, the personal pact, notes, reasons of absence, health data.
// Note (Paket 13, decision 16–17): the choice is no access control. Without personal accounts anybody
// can pick any sample player; this is why the study version only uses sample data.
// Pure functions, unit-tested (sichtbarkeit.test.js).

/** Fields a player can show to the team or put on the exported picture */
export const FELDER = [
	{ id: 'position', name: 'Position' },
	{ id: 'titel', name: 'Charaktertitel' },
	{ id: 'rang', name: 'Saisonrang' },
	{ id: 'level', name: 'Level' },
	{ id: 'ovr', name: 'OVR · Simulation' },
	{ id: 'faehigkeit', name: 'Fähigkeit' },
	{ id: 'leitspruch', name: 'Leitspruch' },
	{ id: 'trophaeen', name: 'Trophäen' },
	{ id: 'statistik', name: 'Spielstatistik' }
];
export const FELD_IDS = FELDER.map((f) => f.id);

/** Never shown to others and never exported */
export const PRIVAT = ['ziele', 'rueckblicke', 'pakt', 'notizen', 'gruende', 'gesundheit', 'fokus'];

export const STANDARD = Object.fromEntries(
	FELD_IDS.map((id) => [id, id === 'position' || id === 'titel'])
);

/** Saved settings merged with the defaults (unknown keys are dropped) */
export function sichtbarkeitVon(gespeichert) {
	const s = { ...STANDARD };
	for (const id of FELD_IDS) {
		if (typeof gespeichert?.[id] === 'boolean') s[id] = gespeichert[id];
	}
	return s;
}

/** Read the checkboxes of a form (only known fields; a private field in the form is ignored) */
export function sichtbarkeitAusForm(formData) {
	return Object.fromEntries(FELD_IDS.map((id) => [id, formData.get(id) === 'ja']));
}

/** Card as teammates see it: name and figure always, other fields only when released.
 *  `karte`: full card of the player (built on the server). Private keys are never copied. */
export function teamAnsicht(karte, sichtbarkeit) {
	const s = sichtbarkeitVon(sichtbarkeit);
	const ansicht = { name: karte?.name ?? '', figur: karte?.figur ?? null };
	for (const id of FELD_IDS) {
		if (s[id] && karte?.[id] !== undefined && karte?.[id] !== null) ansicht[id] = karte[id];
	}
	return ansicht;
}

/** Fields of the PNG export: only the chosen, known, non-private fields with a value.
 *  The name and the figure are always on the picture (like on the team card). */
export function exportFelder(karte, auswahl = []) {
	const gewaehlt = new Set((auswahl ?? []).filter((id) => FELD_IDS.includes(id)));
	const felder = [{ id: 'name', name: 'Name', wert: karte?.name ?? '' }];
	for (const f of FELDER) {
		const wert = karte?.[f.id];
		if (gewaehlt.has(f.id) && wert !== undefined && wert !== null && wert !== '') {
			felder.push({ id: f.id, name: f.name, wert: String(wert) });
		}
	}
	return felder;
}

/** Safety net used by the tests and the server: does an object contain any private key? */
export function enthaeltPrivates(objekt) {
	return Object.keys(objekt ?? {}).some((k) => PRIVAT.includes(k));
}
