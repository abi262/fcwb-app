// ARDOR XI (A3): OVR as a marked SIMULATION (decision of the project owner, 21.12.2026). The formula is a
// proposal from Paket 09 part 3 and not confirmed by the trainer:
//   start value 30 for everybody (at most 30), per season at most +23:
//   +1 per active week (erledigt, ersetzt or Pause; at most 12),
//   +1 per saved weekly review (at most 8),
//   +1 per completed voluntary development goal (at most 3; not built yet, always 0 for now).
// Quiz results, fitness values and test results never change the OVR. OVR is a development value in the
// game, not a fitness grade. Computed from the data only, nothing is stored, nothing is recalculated in
// the database. Season points (kabine.js) and XP (belohnung.js) stay separate.
import { saisonWochen } from '#lib/kabine.js';

/** Switch: show the simulated OVR (true) or hide it until the trainer decides (false) */
export const OVR_VORSCHLAG = true;

export const OVR_START = 30;
export const OVR_MAX = 99;
export const OVR_GRENZEN = { wochen: 12, rueckblicke: 8, ziele: 3 };

/** Simulated OVR of a player in the current season.
 *  returns: { wert, start, teile: { wochen, rueckblicke, ziele }, plus, vorschlag: true } */
export function ovrSimulation(spieler, einheiten = []) {
	const wochen = saisonWochen(spieler, einheiten);
	const teile = {
		wochen: Math.min(wochen.filter((w) => w.status).length, OVR_GRENZEN.wochen),
		rueckblicke: Math.min(wochen.filter((w) => w.rueckblick).length, OVR_GRENZEN.rueckblicke),
		ziele: Math.min(Number(spieler?.entwicklungszieleErreicht) || 0, OVR_GRENZEN.ziele)
	};
	const plus = teile.wochen + teile.rueckblicke + teile.ziele;
	return {
		wert: Math.min(OVR_START + plus, OVR_MAX),
		start: OVR_START,
		teile,
		plus,
		vorschlag: true
	};
}

/** Team OVR (simulation): rounded mean of the simulated OVR of all players, or null without players */
export function teamOvr(werte) {
	const zahlen = (werte ?? []).map(Number).filter(Number.isFinite);
	if (zahlen.length === 0) return null;
	return Math.round(zahlen.reduce((s, w) => s + w, 0) / zahlen.length);
}

/** Frame colour of the player card by rank (W5: gold only from rank SS on, as a rare reward) */
export function rahmenFarbe(rangId) {
	const farben = {
		E: '#9fb4cf',
		D: '#7fd6ff',
		C: '#6eeacc',
		B: '#8fb0ff',
		A: '#c9a8ff',
		S: '#74f4ff',
		SS: '#ffd98a',
		SSS: '#ffffff'
	};
	return farben[rangId] ?? farben.E;
}
