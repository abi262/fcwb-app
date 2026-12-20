import { datumInZuerich } from '#lib/planung.js';
import { QUELLEN, TABELLE, TEAM, spielplan } from '#lib/spielplan.js';

// Official OFV schedule (README 4.1.6, separate preview page). No database: the data is versioned in
// src/lib/spielplan.js. "Today" is the real date in Switzerland (the Netlify server runs in UTC).
export function load() {
	return { team: TEAM, tabelle: TABELLE, quellen: QUELLEN, ...spielplan(datumInZuerich()) };
}
