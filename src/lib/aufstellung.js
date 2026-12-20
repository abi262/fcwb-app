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
