// 4-3-3 of the team (decision of 20.12.2026: 4-3-3 with possession and pressing).
// Positions on a pitch of 100 × 140 (own goal at the bottom) and which profile position belongs to which
// spots. The role texts are a provisional co-trainer draft (Paket 08) for the trainer to check; they are
// general and never replace the released team week.

export const SPOTS = [
	{ id: 'tw', kurz: 'TW', x: 50, y: 128, gruppe: 'torwart' },
	{ id: 'lv', kurz: 'LV', x: 14, y: 100, gruppe: 'verteidigung' },
	{ id: 'iv1', kurz: 'IV', x: 37, y: 108, gruppe: 'verteidigung' },
	{ id: 'iv2', kurz: 'IV', x: 63, y: 108, gruppe: 'verteidigung' },
	{ id: 'rv', kurz: 'RV', x: 86, y: 100, gruppe: 'verteidigung' },
	{ id: 'zm1', kurz: 'ZM', x: 28, y: 72, gruppe: 'mittelfeld' },
	{ id: 'zm2', kurz: 'ZM', x: 50, y: 80, gruppe: 'mittelfeld' },
	{ id: 'zm3', kurz: 'ZM', x: 72, y: 72, gruppe: 'mittelfeld' },
	{ id: 'lf', kurz: 'LF', x: 16, y: 36, gruppe: 'fluegel' },
	{ id: 'st', kurz: 'ST', x: 50, y: 26, gruppe: 'sturm' },
	{ id: 'rf', kurz: 'RF', x: 84, y: 36, gruppe: 'fluegel' }
];

export const ROLLEN = {
	torwart: 'Im Aufbau kurz anspielbar sein und die Abwehr früh ordnen.',
	verteidigung:
		'Im Aufbau breit und tief anbieten; beim Pressing mit der Kette nachrücken und Abstände halten.',
	mittelfeld:
		'Zwischen den Linien anspielbar sein und nach Ballverlust sofort ins Gegenpressing gehen.',
	fluegel:
		'Breite geben, in die Tiefe starten und beim Pressing den Pass auf den Aussenverteidiger zustellen.',
	sturm: 'Den Innenverteidiger anlaufen, den Rückpass als Signal nutzen und in die Tiefe starten.'
};

/** Spots of the player's position (highlighted on the pitch) */
export function spotsFuer(position) {
	return SPOTS.filter((s) => s.gruppe === position).map((s) => s.id);
}

// ---------------------------------------------------------------------------------------------
// Paket 16 (B5): tactics board. Four formations like the prototype; 4-3-3 stays the default of the
// team (decision 20.12.2026). Spot ids are unique within a formation; the same id in two formations
// means the same role (e.g. "tw", "st"), so a line-up keeps as many players as possible when the
// formation changes.

const spot = (id, kurz, x, y, gruppe) => ({ id, kurz, x, y, gruppe });
const VIERERKETTE = [
	spot('tw', 'TW', 50, 128, 'torwart'),
	spot('lv', 'LV', 14, 100, 'verteidigung'),
	spot('iv1', 'IV', 37, 108, 'verteidigung'),
	spot('iv2', 'IV', 63, 108, 'verteidigung'),
	spot('rv', 'RV', 86, 100, 'verteidigung')
];

export const FORMATIONEN = {
	'4-3-3': SPOTS,
	'4-4-2': [
		...VIERERKETTE,
		spot('lm', 'LM', 14, 66, 'fluegel'),
		spot('zm1', 'ZM', 38, 74, 'mittelfeld'),
		spot('zm2', 'ZM', 62, 74, 'mittelfeld'),
		spot('rm', 'RM', 86, 66, 'fluegel'),
		spot('st', 'ST', 38, 28, 'sturm'),
		spot('st2', 'ST', 62, 28, 'sturm')
	],
	'4-2-3-1': [
		...VIERERKETTE,
		spot('zm1', 'DM', 38, 82, 'mittelfeld'),
		spot('zm2', 'DM', 62, 82, 'mittelfeld'),
		spot('lf', 'LF', 16, 50, 'fluegel'),
		spot('zm3', 'ZOM', 50, 54, 'mittelfeld'),
		spot('rf', 'RF', 84, 50, 'fluegel'),
		spot('st', 'ST', 50, 24, 'sturm')
	],
	'3-5-2': [
		spot('tw', 'TW', 50, 128, 'torwart'),
		spot('iv1', 'IV', 28, 106, 'verteidigung'),
		spot('iv3', 'IV', 50, 110, 'verteidigung'),
		spot('iv2', 'IV', 72, 106, 'verteidigung'),
		spot('lm', 'LM', 10, 70, 'fluegel'),
		spot('zm1', 'ZM', 32, 78, 'mittelfeld'),
		spot('zm2', 'ZM', 50, 66, 'mittelfeld'),
		spot('zm3', 'ZM', 68, 78, 'mittelfeld'),
		spot('rm', 'RM', 90, 70, 'fluegel'),
		spot('st', 'ST', 38, 28, 'sturm'),
		spot('st2', 'ST', 62, 28, 'sturm')
	]
};
export const STANDARD_FORMATION = '4-3-3';

/** Spots of a formation (unknown: the default 4-3-3) */
export function spotsVon(formation) {
	return FORMATIONEN[formation] ?? FORMATIONEN[STANDARD_FORMATION];
}

/** Keep the players whose spot id exists in the new formation; the others go to the bench */
export function wechsleFormation(spots, formation) {
	const erlaubt = new Set(spotsVon(formation).map((s) => s.id));
	return Object.fromEntries(Object.entries(spots ?? {}).filter(([id]) => erlaubt.has(id)));
}

/** Swap two spots (or move a player to an empty spot) */
export function tauscheSpots(spots, a, b) {
	const neu = { ...spots };
	const [x, y] = [neu[a], neu[b]];
	if (y) neu[a] = y;
	else delete neu[a];
	if (x) neu[b] = x;
	else delete neu[b];
	return neu;
}

/** Put a player on a spot; if he was on another spot, the two players swap */
export function setzeSpieler(spots, spotId, spielerId) {
	const neu = { ...spots };
	const alterSpot = Object.keys(neu).find((k) => neu[k] === spielerId);
	const bisher = neu[spotId];
	if (!spielerId) {
		delete neu[spotId];
		return neu;
	}
	neu[spotId] = spielerId;
	if (alterSpot && alterSpot !== spotId) {
		if (bisher) neu[alterSpot] = bisher;
		else delete neu[alterSpot];
	}
	return neu;
}

/** Substitute suggestions for one spot (e.g. after a short-notice absence).
 *  First available bench players with the matching home position, then other available bench players
 *  (marked «positionsfremd»), then players already on the pitch with the matching position («bereits
 *  eingesetzt», only if needed). Players who said no are never suggested; «unsicher» and «offen» are marked.
 *  spieler: [{ id, name, position }], antworten: { id: 'dabei' | 'verspaetet' | 'unsicher' | 'abwesend' }
 *  Paket 21: `unterrolle` (inner/outer defender) only orders players of the same level, nobody is excluded.
 *  returns: [{ id, name, stufe: 'passt' | 'positionsfremd' | 'eingesetzt', hinweis }] */
const rolleVon = (spotId) =>
	/^iv/.test(spotId) ? 'innen' : /^[lr]v$/.test(spotId) ? 'aussen' : null;

export function ersatzVorschlaege({ spotId, formation, spots, spieler, aufgebot, antworten = {} }) {
	const ziel = spotsVon(formation).find((s) => s.id === spotId);
	if (!ziel) return [];
	const aufdemFeld = new Set(Object.values(spots ?? {}));
	const imAufgebot = new Set(aufgebot ?? []);
	const hinweis = (id) =>
		antworten[id] === 'unsicher'
			? 'unsicher'
			: antworten[id] === 'verspaetet'
				? 'kommt später'
				: antworten[id]
					? null
					: 'noch keine Antwort';
	const rolle = rolleVon(spotId);
	const rollen = Object.fromEntries((spieler ?? []).map((s) => [s.id, s.unterrolle]));
	const rollenRang = (id) =>
		!rolle ? 0 : rollen[id] === rolle ? 0 : rollen[id] === 'flexibel' ? 1 : rollen[id] ? 3 : 2;
	const liste = [];
	for (const s of spieler ?? []) {
		if (!imAufgebot.has(s.id) || antworten[s.id] === 'abwesend') continue;
		if (spots?.[spotId] === s.id) continue;
		const passt = s.position === ziel.gruppe;
		const stufe = aufdemFeld.has(s.id)
			? passt
				? 'eingesetzt'
				: null
			: passt
				? 'passt'
				: 'positionsfremd';
		if (stufe) liste.push({ id: s.id, name: s.name, stufe, hinweis: hinweis(s.id) });
	}
	const rang = { passt: 0, positionsfremd: 1, eingesetzt: 2 };
	// within a level: players with a clear «dabei» before uncertain ones, then by name
	return liste.sort(
		(a, b) =>
			rang[a.stufe] - rang[b.stufe] ||
			Number(Boolean(a.hinweis)) - Number(Boolean(b.hinweis)) ||
			rollenRang(a.id) - rollenRang(b.id) ||
			a.name.localeCompare(b.name, 'de-CH')
	);
}

/** Players on a spot that does not match their home position (shown on the board) */
export function positionsfremd(spots, formation, positionen) {
	return spotsVon(formation)
		.filter((s) => spots?.[s.id] && positionen[spots[s.id]] && positionen[spots[s.id]] !== s.gruppe)
		.map((s) => s.id);
}
