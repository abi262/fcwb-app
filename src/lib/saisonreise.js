// ARDOR XI (A4): season journey with twelve stages (design draft Paket 11, Saisonreise.html).
// Season start 18.01.2027 (trainer decision, spielplan.js). A stage opens only when the season week is
// reached AND the trainer released the team week (README 4.1.9) – also after a pause week. Future weeks are
// a preview without units. The journey shows the point in the season, not the training performance.
// Pure functions, unit-tested.
import { SAISONSTART, SPIELE, datumKurz } from '#lib/spielplan.js';
import { plusTage } from '#lib/planung.js';

export const ETAPPEN = 12;

// Stage names from the design draft (Paket 11) – a game layer over the season weeks
export const ETAPPEN_NAMEN = [
	'Der erste Funke',
	'Im Takt',
	'Eiserner Kern',
	'Blitzschritt',
	'Feuerprobe',
	'Zweiter Atem',
	'Wendepunkt',
	'Die Jagd',
	'Sturmflügel',
	'Im Gleichklang',
	'Anpfiff',
	'Himmelsarena'
];

// Paket 23: place of the stages on the painted map (static/ardor23/saisonreise.webp), percent of its
// width and height, from the village pitch at the bottom along the path up to the arena
export const ETAPPEN_ORTE = [
	[51, 90],
	[30, 84.5],
	[50, 74],
	[74, 66],
	[43, 61],
	[27, 54],
	[20, 45],
	[55, 45],
	[76, 37],
	[58, 30.5],
	[37, 25.5],
	[50, 15]
];

/** Stage shown below the map: the one from the URL (1 … 12), else the current one, else the first */
export function gewaehlteEtappe(wunsch, aktuelleNr) {
	const nr = Number(wunsch);
	if (Number.isInteger(nr) && nr >= 1 && nr <= ETAPPEN) return nr;
	return aktuelleNr ?? 1;
}

/** Why a stage is open or closed, in one clear sentence. Looking at a stage never opens it. */
export function etappenHinweis(etappe, trainer = 'der Trainer') {
	if (etappe.zustand === 'archiv')
		return 'Diese Woche ist vorbei. Der Schwerpunkt bleibt sichtbar.';
	if (etappe.zustand === 'aktuell') return 'Hier steht die Saison gerade.';
	if (etappe.zustand === 'wartet')
		return `Die Woche ist da. ${trainer} hat den Schwerpunkt noch nicht freigegeben.`;
	return `Öffnet sich in der Woche ab ${etappe.zeitraum.split(' – ')[0]}, sobald ${trainer} den Schwerpunkt freigibt.`;
}

export const ZUSTAND_LABEL = {
	archiv: 'Abgeschlossen',
	aktuell: 'Aktuelle Etappe',
	wartet: 'Wartet auf Freigabe',
	vorschau: 'Vorschau'
};

/** Monday and Sunday of season week nr (1 … 12) as "YYYY-MM-DD" */
export function wochenDaten(nr, start = SAISONSTART) {
	const von = plusTage(start, (nr - 1) * 7);
	return { von, bis: plusTage(von, 6) };
}

/** Games of the official schedule in season week nr */
export function spieleDerEtappe(nr, start = SAISONSTART) {
	const { von, bis } = wochenDaten(nr, start);
	return SPIELE.filter((s) => s.datum >= von && s.datum <= bis);
}

/**
 * @param {number|null} aktuelleNr current season week of the player (1 … 12) or null
 * @param {(nr:number) => object|null} freigegeben released team week nr, or null
 */
export function etappen(aktuelleNr, freigegeben) {
	return Array.from({ length: ETAPPEN }, (_, i) => {
		const nr = i + 1;
		const woche = freigegeben(nr);
		const erreicht = aktuelleNr != null && nr <= aktuelleNr;
		const zustand = !erreicht
			? 'vorschau'
			: !woche
				? 'wartet'
				: nr === aktuelleNr
					? 'aktuell'
					: 'archiv';
		const { von, bis } = wochenDaten(nr);
		return {
			nr,
			name: ETAPPEN_NAMEN[i],
			zustand,
			label: ZUSTAND_LABEL[zustand],
			offen: zustand === 'aktuell' || zustand === 'archiv',
			// the released focus is shown only for an open stage, never a draft
			schwerpunkt: zustand === 'aktuell' || zustand === 'archiv' ? woche.titel : null,
			zeitraum: `${datumKurz(von)} – ${datumKurz(bis)}`,
			spiele: spieleDerEtappe(nr).map((s) => ({
				datum: datumKurz(s.datum),
				gegner: s.gegner,
				wettbewerb: s.wettbewerb
			}))
		};
	});
}

/** Progress of the journey in percent (point in the season, not performance) */
export function reiseProzent(aktuelleNr) {
	if (!aktuelleNr) return 0;
	return Math.round((Math.min(aktuelleNr, ETAPPEN) / ETAPPEN) * 100);
}
