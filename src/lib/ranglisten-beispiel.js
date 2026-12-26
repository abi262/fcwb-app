// ARDOR XI (A5): additional rankings with FICTITIOUS sample players only (decision of the project owner,
// 21.12.2026). Study version: they test whether a comparison motivates or puts pressure on players,
// before any real training data is shared. Never mixed with real data, never real ids or names.
// Later team use: participation in personal comparisons is voluntary (opt-in, field vergleichFreigabe).
// Never public: injury data, reasons of absences, private goals, personal reviews.
// Difference to Paket 09 (no rankings by training values) documented as a further development.

export const BEISPIEL_HINWEIS =
	'Beispieldaten mit erfundenen Spielern. Mit echten Werten gibt es diese Vergleiche nicht.';

// invented players: letters only, no position-based identification of real teammates
export const BEISPIEL_SPIELER = [
	{
		id: 'bsp-1',
		name: 'Beispiel A',
		saisonpunkte: 160,
		ovrPlus: 9,
		ovr: 39,
		konstanz: 83,
		vergleichFreigabe: true
	},
	{
		id: 'bsp-2',
		name: 'Beispiel B',
		saisonpunkte: 140,
		ovrPlus: 11,
		ovr: 41,
		konstanz: 75,
		vergleichFreigabe: true
	},
	{
		id: 'bsp-3',
		name: 'Beispiel C',
		saisonpunkte: 200,
		ovrPlus: 7,
		ovr: 37,
		konstanz: 92,
		vergleichFreigabe: true
	},
	{
		id: 'bsp-4',
		name: 'Beispiel D',
		saisonpunkte: 90,
		ovrPlus: 6,
		ovr: 36,
		konstanz: 58,
		vergleichFreigabe: true
	},
	{
		id: 'bsp-5',
		name: 'Beispiel E',
		saisonpunkte: 120,
		ovrPlus: 10,
		ovr: 40,
		konstanz: 67,
		vergleichFreigabe: false
	}
];

export const KATEGORIEN = {
	saisonpunkte: { titel: 'Saisonpunkte', einheit: 'Punkte' },
	entwicklung: {
		titel: 'Entwicklung',
		einheit: 'OVR seit Saisonstart',
		feld: 'ovrPlus',
		plus: true
	},
	ovr: { titel: 'OVR (Simulation)', einheit: 'OVR' },
	konstanz: { titel: 'Trainingskonstanz', einheit: '% aktive Wochen' }
};

/** Ranking of one category: only players who opted in, sorted descending, shared ranks on ties */
export function rangliste(kategorie, spieler = BEISPIEL_SPIELER) {
	const k = KATEGORIEN[kategorie];
	if (!k) return [];
	const feld = k.feld ?? kategorie;
	const sortiert = spieler
		.filter((s) => s.vergleichFreigabe === true)
		.map((s) => ({ id: s.id, name: s.name, wert: s[feld] }))
		.toSorted((a, b) => b.wert - a.wert);
	return sortiert.map((s, i) => ({
		...s,
		platz: i > 0 && sortiert[i - 1].wert === s.wert ? null : i + 1,
		text: `${k.plus ? '+' : ''}${s.wert} ${k.einheit}`
	}));
}
