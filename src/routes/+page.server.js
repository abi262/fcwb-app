import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS, naechsteOffeneEinheit } from '#lib/status.js';
import { heute as heuteInZuerich } from '#lib/server/heute.js';
import { meldungAusUrl } from '#lib/meldungen.js';
import { fortschritt, belohnungFuer } from '#lib/belohnung.js';
import { einheitenDerWoche, gewaehlterSpieler, planDieserWoche } from '#lib/server/spieler.js';
import { aktuelleSaisonWoche, kabine, PUNKTE_PRO_WOCHE, saisonWochen } from '#lib/kabine.js';
import { POSITION_LABEL } from '#lib/planung.js';
import { WOCHENTAGE } from '#lib/status.js';
import { SYSTEM, freigegebeneTeamwoche } from '#lib/teamwoche.js';

// Weekly overview (start page of the selected player)
export async function load({ url, cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	// With a training plan, the units of this week are created from the plan first (README 4.1.2)
	const { woche, plan, fehler } = await planDieserWoche(spieler);
	const [team, einheiten] = await Promise.all([db.getTeam(), einheitenDerWoche(spieler, woche)]);

	if (fehler || !team || !einheiten) {
		error(
			503,
			'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.'
		);
	}

	// Highlight the next open unit. It is labelled "Heute" only if it is planned for today,
	// otherwise "Nächste · <weekday>" (see README 3.4.1)
	const heute = heuteInZuerich();
	// the compulsory unit comes first; a voluntary one only when nothing compulsory is open (Paket 08)
	const naechste =
		naechsteOffeneEinheit(
			einheiten.filter((e) => !e.freiwillig),
			heute
		) ?? naechsteOffeneEinheit(einheiten, heute);

	// Level, streak and badges are computed from the data (README 4.1.1)
	const { level, serie, xpWoche } = fortschritt(spieler, einheiten);
	const meldung = meldungAusUrl(url, einheiten);
	// Reward for the unit just completed/replaced, shown in the level card at the top.
	// Computed from the data (with vs. without this unit), so it stays true after a reload.
	const belohnung =
		meldung && (meldung.art === 'erledigt' || meldung.art === 'ersetzt')
			? belohnungFuer(spieler, einheiten, meldung.einheitId)
			: null;

	// Weekly quiz and review of the current season week with the season points (Paket 07)
	const nr = aktuelleSaisonWoche(spieler);
	const saisonwoche = nr ? saisonWochen(spieler, einheiten).at(-1) : null;

	return {
		spieler,
		wochenabschluss: saisonwoche ? { ...saisonwoche, max: PUNKTE_PRO_WOCHE } : null,
		// only the released team week, never a draft (README 4.1.9)
		teamwoche: nr ? freigegebeneTeamwoche(team, nr) : null,
		teamwocheNr: nr,
		system: SYSTEM,
		team,
		einheiten,
		heute,
		naechsteId: naechste?._id ?? null,
		naechste: naechste ?? null,
		position: POSITION_LABEL[spieler.profil?.position] ?? '',
		kabine: (({ punkte, rang, naechster }) => ({ punkte, rang, naechster }))(
			kabine(spieler, einheiten)
		),
		plan,
		level,
		serie,
		xpWoche,
		belohnung,
		meldung
	};
}

export const actions = {
	// Paket 08: choose or move the appointment of an open unit within the week (no status change,
	// no points); only today or later, so no appointment lands in the past
	verschieben: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const data = await request.formData();
		const id = String(data.get('id') ?? '');
		const tag = String(data.get('wochentag') ?? '');
		const heute = heuteInZuerich();
		const einheit = await db.getEinheit(id);
		if (!einheit) {
			return fail(404, { fehler: 'Diese Einheit gibt es nicht mehr.' });
		}
		if (einheit.spielerId && einheit.spielerId !== spieler._id) {
			return fail(403, { fehler: 'Diese Einheit gehört nicht zu deinem Plan.' });
		}
		if (einheit.status !== STATUS.OFFEN) {
			return fail(409, { fehler: 'Nur eine offene Einheit kann verschoben werden.' });
		}
		if (!WOCHENTAGE.includes(tag) || WOCHENTAGE.indexOf(tag) < WOCHENTAGE.indexOf(heute)) {
			return fail(400, { fehler: 'Bitte wähle heute oder einen späteren Tag dieser Woche.' });
		}
		if (!(await db.updateEinheit(id, { wochentag: tag }))) {
			return fail(500, {
				fehler: 'Der Termin konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/?meldung=verschoben&id=${id}`);
	},

	// "Rückgängig" in the message after "erledigt" / "ausgelassen": set the unit back to "offen"
	rueckgaengig: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id');

		const ok = await db.updateStatus(id, STATUS.OFFEN);
		if (!ok) {
			if (!(await db.getEinheit(id))) {
				return fail(404, {
					fehler: 'Diese Einheit gibt es nicht mehr. Rückgängig machen ist nicht möglich.'
				});
			}
			return fail(500, {
				fehler: 'Rückgängig machen hat nicht geklappt. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/?meldung=rueckgaengig&id=${id}`);
	}
};
