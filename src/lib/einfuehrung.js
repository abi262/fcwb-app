// Paket 21: order of the introduction in the own demo. Pure functions; the route only saves the step in
// `spieler.ardor.einfuehrung`. It uses the existing profile form, goals, Erwachen and figures (no second
// test, no second form) and gives no XP and no season points.
export const EINFUEHRUNG_SCHRITTE = [
	{ id: 'willkommen', titel: 'Willkommen' },
	{ id: 'profil', titel: 'Position und Training' },
	{ id: 'ziel', titel: 'Dein Ziel' },
	{ id: 'erwachen', titel: 'Dein Erwachen' },
	{ id: 'figur', titel: 'Deine Figur' },
	{ id: 'karte', titel: 'Deine Spielerkarte' }
];
const IDS = EINFUEHRUNG_SCHRITTE.map((s) => s.id);

/** Answers used when somebody skips the profile questions; named in the app, changeable in the profile */
export const STARTPROFIL = {
	position: 'mittelfeld',
	orte: ['zuhause'],
	niveau: 'mittel',
	fokus: 'gemischt'
};

/** Which step may be shown: the asked one, otherwise the saved one. The steps after the profile need it. */
export function einfuehrungSchritt(spieler, angefragt = null) {
	const gemerkt = spieler?.ardor?.einfuehrung?.schritt;
	const id = IDS.includes(angefragt) ? angefragt : IDS.includes(gemerkt) ? gemerkt : IDS[0];
	return !spieler?.profil && IDS.indexOf(id) > IDS.indexOf('profil') ? 'profil' : id;
}

export function naechsterSchritt(id) {
	return IDS[IDS.indexOf(id) + 1] ?? null;
}

/** Open introduction for the hint on «Heute»: { nr, anzahl } or null (only a demo that started new) */
export function einfuehrungOffen(spieler) {
	if (spieler?.demo?.vorlage !== 'neu' || spieler.ardor?.einfuehrung?.fertig) return null;
	return { nr: IDS.indexOf(einfuehrungSchritt(spieler)) + 1, anzahl: IDS.length };
}

/**
 * Short welcome on «Heute» for a demo with a ready profile (finding F-B1: purpose and start unclear).
 * It is shown until the player closes it. The own demo has the full introduction instead.
 */
export function willkommenOffen(spieler) {
	const vorlage = spieler?.demo?.vorlage;
	return Boolean(vorlage) && vorlage !== 'neu' && !spieler.ardor?.einfuehrung?.fertig;
}
