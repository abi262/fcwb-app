// Paket 23: ONE calculation of playing minutes for the live mode and for a report entered afterwards.
// Every time a player is on the pitch is an interval; all intervals are added up, so a player who comes
// back on gets both parts (A off 60, on again 75, end 90 → A 75 minutes, B 15 minutes).
// If the data are incomplete or contradict each other the minutes are UNKNOWN (never guessed).
// Pure functions, unit-tested.

export const REGULAERE_SPIELZEIT = 90;
/** Upper limit of a minute in the existing model (90 minutes plus stoppage time) */
export const MAX_MINUTE = 130;
const PLATZVERWEIS = new Set(['gelbrot', 'rot']);

export const istPlatzverweis = (farbe) => PLATZVERWEIS.has(farbe);

const istMinute = (n) => Number.isInteger(n) && n >= 0 && n <= MAX_MINUTE;

/** Substitutions and cards in the order they happened: by minute, then as entered (stable sort), so
 *  several changes in the same minute keep their order */
export const chronologisch = (ereignisse) =>
	[...(ereignisse ?? [])].sort((a, b) => (a.minute ?? 0) - (b.minute ?? 0));

/** Play through the game.
 *  startelf: ids of the players who really started, or null when it is not known
 *  ereignisse: live events or report events; only { art: 'wechsel', minute, raus, rein } and
 *    { art: 'karte', minute, spielerId, farbe } change who is on the pitch
 *  ende: minute of the final whistle; name: id → name for the messages
 *  returns: { fehler: text | null, minuten: { id: minutes }, zuverlaessig } */
export function spieleDurch({
	startelf = null,
	ereignisse = [],
	ende = REGULAERE_SPIELZEIT,
	name = () => 'Ein Spieler'
}) {
	const unklar = (fehler) => ({ fehler, minuten: {}, zuverlaessig: false });
	const bekannt = Array.isArray(startelf);
	if (!istMinute(ende) || ende < 1) return unklar(`Spielende bitte von 1 bis ${MAX_MINUTE}.`);
	if (bekannt && new Set(startelf).size !== startelf.length)
		return unklar('Ein Spieler steht doppelt in der Startelf.');

	// state per player: minute since when he is on the pitch, or null (bench). Without a known line-up a
	// player appears in the state with his first event.
	const seit = new Map((startelf ?? []).map((id) => [id, 0]));
	const gespielt = new Map((startelf ?? []).map((id) => [id, 0]));
	const gesperrt = new Set();
	const aufDemFeld = (id) => (seit.has(id) ? seit.get(id) !== null : !bekannt);
	const runter = (id, minute) => {
		gespielt.set(id, (gespielt.get(id) ?? 0) + minute - (seit.get(id) ?? 0));
		seit.set(id, null);
	};

	for (const e of chronologisch(ereignisse)) {
		if (e.art !== 'wechsel' && e.art !== 'karte') continue;
		if (!istMinute(e.minute)) return unklar('Bei einem Wechsel oder einer Karte fehlt die Minute.');
		if (e.minute > ende)
			return unklar(`Minute ${e.minute} liegt nach dem Spielende (${ende}. Minute).`);
		if (e.art === 'karte') {
			if (!istPlatzverweis(e.farbe) || !e.spielerId) continue;
			if (gesperrt.has(e.spielerId))
				return unklar(`${name(e.spielerId)} hat schon einen Platzverweis.`);
			if (seit.has(e.spielerId) ? seit.get(e.spielerId) !== null : !bekannt)
				runter(e.spielerId, e.minute);
			gesperrt.add(e.spielerId);
			continue;
		}
		const { raus, rein, minute } = e;
		if (!raus || !rein) return unklar('Bei einem Wechsel fehlt ein Spieler.');
		if (raus === rein) return unklar('Raus und rein sind dieselbe Person.');
		if (gesperrt.has(rein))
			return unklar(`${name(rein)} hat einen Platzverweis und darf nicht mehr spielen.`);
		if (gesperrt.has(raus))
			return unklar(`${name(raus)} hat einen Platzverweis und kann nicht ersetzt werden.`);
		if (!aufDemFeld(raus))
			return unklar(`${name(raus)} ist in der ${minute}. Minute nicht auf dem Feld.`);
		if (seit.has(rein) && seit.get(rein) !== null)
			return unklar(`${name(rein)} ist in der ${minute}. Minute schon auf dem Feld.`);
		runter(raus, minute);
		if (!gespielt.has(rein)) gespielt.set(rein, 0);
		seit.set(rein, minute);
	}
	for (const [id, start] of seit) if (start !== null) runter(id, ende);
	const zuverlaessig = bekannt && startelf.length === 11;
	return { fehler: null, minuten: zuverlaessig ? Object.fromEntries(gespielt) : {}, zuverlaessig };
}
