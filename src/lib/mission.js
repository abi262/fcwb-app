// ARDOR XI (A3): voluntary extra mission on «Heute» (design draft Paket 10). PROPOSAL, to be confirmed
// by the trainer (decision of the project owner, 21.12.2026): 0 XP and 0 season points, only a private
// tick. Short, low load, part of everyday life. Never shown on a game day, the day before a game or in a
// pause week (no extra load before games). Pure functions.
export const MISSIONEN = {
	alle: [
		{
			id: 'mobilitaet',
			titel: '5 Minuten Mobilität',
			text: 'Hüfte, Waden und Rücken locker bewegen.'
		},
		{ id: 'schlaf', titel: 'Früh ins Bett', text: 'Heute 30 Minuten früher schlafen gehen.' },
		{ id: 'trinken', titel: 'Genug trinken', text: 'Über den Tag verteilt Wasser trinken.' }
	],
	torwart: [
		{
			id: 'reaktion',
			titel: 'Reaktion',
			text: '2 Minuten einen Ball an die Wand werfen und fangen.'
		}
	],
	verteidigung: [
		{ id: 'stand', titel: 'Stabiler Stand', text: '3 × 30 Sekunden einbeinig stehen pro Seite.' }
	],
	mittelfeld: [
		{
			id: 'schulterblick',
			titel: 'Schulterblick',
			text: 'Im Alltag bewusst über die Schulter schauen.'
		}
	],
	fluegel: [
		{ id: 'fussgelenk', titel: 'Fussgelenke', text: '2 × 20 lockere Hopser auf den Fussballen.' }
	],
	sturm: [
		{
			id: 'abschluss',
			titel: 'Abschluss im Kopf',
			text: 'Drei Abschlüsse aus dem letzten Spiel durchgehen.'
		}
	]
};

const KEINE_MISSION = ['spieltag', 'spielvortag', 'pause'];

/** Mission of the day, or null when there is none (game, day before a game, pause week).
 *  The choice rotates by weekday so it stays the same during the day. */
export function missionFuer(lageArt, position, tagIndex = 0) {
	if (KEINE_MISSION.includes(lageArt)) return null;
	const liste = [...(MISSIONEN[position] ?? []), ...MISSIONEN.alle];
	const i = ((Number(tagIndex) % liste.length) + liste.length) % liste.length;
	return { ...liste[i], punkte: 0, xp: 0 };
}
