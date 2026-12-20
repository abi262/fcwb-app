// The selected player (cookie, no password – prototype, see README 4.1.2) and the current plan week
import db from '#lib/db.js';
import { error, redirect } from '@sveltejs/kit';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import {
	datumInZuerich,
	einheitAusSlot,
	isoWoche,
	phaseFuerWoche,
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
	if (profilNoetig && !spieler.profil) redirect(303, '/profil');
	return spieler;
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
		// a slot without a suitable exercise (e.g. too little time): the player gets a clear choice
		info.plan.luecken = slots.filter((s) => !s.uebung && !s.freiwillig).length;
		info.plan.hinweis = phase.hinweis ?? '';
	}
	return info;
}

// Units of the player in this week (units without a player belong to the first player)
export async function einheitenDerWoche(spieler, woche) {
	const ersterId = await db.getErsterSpielerId();
	return db.getEinheiten(spieler._id, woche, ersterId === spieler._id);
}
