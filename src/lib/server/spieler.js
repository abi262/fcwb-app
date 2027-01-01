// The selected player (cookie, no password – prototype, see README 4.1.2) and the current plan week
import db from '#lib/db.js';
import { error, redirect } from '@sveltejs/kit';
import { DEMO_COOKIE, SPIELER_COOKIE } from '#lib/cookies.js';
import { demoGueltig, demoInfo } from '#lib/server/demo.js';
import {
	datumInZuerich,
	einheitAusSlot,
	isoWoche,
	phaseFuerWoche,
	planLuecken,
	planProfil,
	planWoche,
	planWochenNr
} from '#lib/planung.js';

export const DATEN_FEHLER =
	'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.';

// Cookie settings: one year, only sent to this app, not readable by scripts
export const SPIELER_COOKIE_OPTIONEN = {
	path: '/',
	httpOnly: true,
	sameSite: 'lax',
	maxAge: 60 * 60 * 24 * 365
};

// returns: the selected player; otherwise redirects to the selection (or to the profile form)
export async function gewaehlterSpieler(cookies, { profilNoetig = true } = {}) {
	const id = cookies.get(SPIELER_COOKIE);
	if (!id) redirect(303, '/wer-bist-du');
	const spieler = await db.getSpieler(id);
	if (!spieler) {
		if (!(await db.getSpielerListe())) error(503, DATEN_FEHLER);
		// e.g. the player was removed: choose again
		cookies.delete(SPIELER_COOKIE, { path: '/' });
		redirect(303, '/wer-bist-du');
	}
	if (spieler.demo) {
		// Paket 21: the id alone opens no demo, only the key of this device (and only until it expires)
		if (!demoGueltig(spieler, cookies.get(DEMO_COOKIE))) {
			cookies.delete(SPIELER_COOKIE, { path: '/' });
			redirect(303, '/wer-bist-du?meldung=demo-beendet');
		}
		spieler.demo = demoInfo(spieler.demo); // the hash of the key never reaches a page
	}
	if (profilNoetig && !spieler.profil) redirect(303, spieler.demo ? '/einfuehrung' : '/profil');
	return spieler;
}

// One unit; a database error ends in 503 with a clear message instead of "not found"
// returns: unit or null (invalid id or not found)
export async function ladeEinheit(id) {
	const einheit = await db.getEinheit(id);
	if (einheit === undefined) error(503, DATEN_FEHLER);
	return einheit;
}

// Unit for the player pages. Paket 21: units of a demo open only in the session of this demo, and a
// demo session cannot change units of the shared sample players (also not with a known link).
// returns: unit or null (not found or not allowed; both look the same from outside)
export async function einheitFuerSitzung(cookies, id) {
	const einheit = await ladeEinheit(id);
	if (!einheit) return null;
	const aktivId = cookies.get(SPIELER_COOKIE) ?? null;
	// Paket 30: never a unit of somebody else, also between the shared sample players
	if (einheit.spielerId && einheit.spielerId !== aktivId) return null;
	if (!db.demoAktiv) return einheit;
	const [besitzer, aktiv] = await Promise.all([
		einheit.spielerId ? db.getSpieler(einheit.spielerId) : null,
		aktivId ? db.getSpieler(aktivId) : null
	]);
	if (!besitzer?.demo && !aktiv?.demo) return einheit;
	const eigene = einheit.spielerId === aktivId;
	return eigene && demoGueltig(besitzer, cookies.get(DEMO_COOKIE)) ? einheit : null;
}

// Plan of the current week. Creates the plan units of this week once (idempotent).
// returns: { woche: "2026-W50", plan: { name, nr, wochen, phase } | null, fehler? }
export async function planDieserWoche(spieler, heute = datumInZuerich()) {
	const woche = isoWoche(heute);
	if (!spieler.plan || !spieler.profil) return { woche, plan: null };

	const [vorlagen, uebungen] = await Promise.all([db.getPlanvorlagen(), db.getUebungen()]);
	if (!vorlagen || !uebungen) return { woche, plan: null, fehler: true };
	const vorlage = vorlagen.find((v) => v.id === spieler.plan.vorlageId);
	if (!vorlage) return { woche, plan: null };

	const nr = planWochenNr(spieler.plan.start, heute);
	const phase = phaseFuerWoche(vorlage, nr);
	const info = {
		woche,
		plan: { name: vorlage.name, nr, wochen: vorlage.wochen, phase: phase?.name ?? null }
	};
	if (phase) {
		const profil = planProfil(spieler);
		const slots = planWoche(vorlage, profil, uebungen, nr, spieler.plan);
		const einheiten = slots
			.filter((s) => s.uebung)
			.map((s, i) =>
				einheitAusSlot(s, profil, { spielerId: spieler._id, woche, reihenfolge: 10 + i })
			);
		if (!(await db.erzeugePlanEinheiten(einheiten))) info.fehler = true;
		// a slot without a suitable exercise: the player gets the real reason and a clear choice (KE-1)
		const luecken = planLuecken(slots, vorlage, profil, uebungen, nr, spieler.plan);
		info.plan.luecken = luecken.anzahl;
		info.plan.lueckenGrund = luecken.grund;
		info.plan.hinweis = phase.hinweis ?? '';
	}
	return info;
}

// Units of the player in this week (units without a player belong to the first player)
export async function einheitenDerWoche(spieler, woche) {
	const ersterId = await db.getErsterSpielerId();
	return db.getEinheiten(spieler._id, woche, ersterId === spieler._id);
}

// Name of the player a single unit belongs to (without a unit: a new one; same rule as einheitenDerWoche)
// returns: name or null (unknown or database error; the form then simply does not name anybody)
export async function empfaengerName(einheit = null) {
	const id = einheit?.spielerId ?? (await db.getErsterSpielerId());
	return id ? ((await db.getSpieler(id))?.name ?? null) : null;
}
