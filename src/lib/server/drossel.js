// Paket 23 (security review): a simple brute-force brake for the trainer login. It counts the failed
// attempts per key (the client address) in a sliding time window and reports when too many happened.
// Best effort: the counter lives in the memory of one server instance. On a serverless host (Netlify)
// a cold start can reset it, so this slows an attacker but is not a hard guarantee; the real protection
// stays the long random trainer code with a constant-time comparison (rolle.js). No new dependency.
// Pure except for the module-level store; `jetzt` is a parameter, so the behaviour is unit-testable.

const FENSTER_MS = 5 * 60 * 1000; // five minutes
const GRENZE = 10; // from the 11th failed attempt in the window on, the key is throttled
const MAX_SCHLUESSEL = 5000; // never grow without bound (many different addresses)

/** key -> ascending list of timestamps of failed attempts */
const versuche = new Map();

/** The still-current failed attempts of a key; drops old ones and empty keys. */
function aktuelle(schluessel, jetzt) {
	const liste = (versuche.get(schluessel) ?? []).filter((t) => t > jetzt - FENSTER_MS);
	if (liste.length) versuche.set(schluessel, liste);
	else versuche.delete(schluessel);
	return liste;
}

/** Is this key already over the limit and should be refused before a code is even checked? */
export function istGedrosselt(schluessel, jetzt = Date.now()) {
	return aktuelle(schluessel, jetzt).length >= GRENZE;
}

/** Remember one failed attempt. Occasionally clears stale keys so the map cannot grow forever. */
export function merkeFehlversuch(schluessel, jetzt = Date.now()) {
	const liste = aktuelle(schluessel, jetzt);
	liste.push(jetzt);
	versuche.set(schluessel, liste);
	if (versuche.size > MAX_SCHLUESSEL) {
		for (const [k, v] of versuche) if (v.every((t) => t <= jetzt - FENSTER_MS)) versuche.delete(k);
	}
}

/** A correct code clears the key, so an honest trainer is never locked out by earlier typos. */
export function entsperre(schluessel) {
	versuche.delete(schluessel);
}

export const DROSSEL_FENSTER_MS = FENSTER_MS;
export const DROSSEL_GRENZE = GRENZE;
