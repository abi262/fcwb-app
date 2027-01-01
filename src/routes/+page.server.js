import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS, naechsteOffeneEinheit } from '#lib/status.js';
import { heute as heuteInZuerich, saisonTag } from '#lib/server/heute.js';
import { meldungAusUrl } from '#lib/meldungen.js';
import { fortschritt, belohnungFuer } from '#lib/belohnung.js';
import {
	einheitFuerSitzung,
	einheitenDerWoche,
	gewaehlterSpieler,
	ladeEinheit,
	planDieserWoche
} from '#lib/server/spieler.js';
import {
	aktuelleSaisonWoche,
	einheitGutschrift,
	figurKit,
	kabine,
	PUNKTE_PRO_WOCHE,
	saisonWochen
} from '#lib/kabine.js';
import { datumInZuerich, montagVon, positionText } from '#lib/planung.js';
import { datumKurz, spielWoche } from '#lib/spielplan.js';
import { eigenerStand } from '#lib/trainerbereich.js';
import { WOCHENTAGE, WOCHENTAG_LANG } from '#lib/status.js';
import { SYSTEM, freigegebeneTeamwoche } from '#lib/teamwoche.js';
import {
	spieleDieserWoche,
	tagesDetails,
	tageslage,
	teamTageDerWoche,
	wochenStreifen
} from '#lib/tageslage.js';
import { OVR_VORSCHLAG, ovrSimulation } from '#lib/ovr.js';
import { missionFuer } from '#lib/mission.js';
import { SPIELERTYP } from '#lib/spielerkarte.js';
import { aufgebotFuer } from '#lib/server/team.js';
import { auraFuer, charakterInfo, effekteFuer } from '#lib/ardor.js';
import { figurFuer } from '#lib/aussehen.js';
import { einladung } from '#lib/erwachen.js';
import { einfuehrungOffen, willkommenOffen } from '#lib/einfuehrung.js';
import { PROFIL_COOKIE } from '#lib/cookies.js';
import { passtZuZiel } from '#lib/entwicklung.js';
import { uebungenNachId } from '#lib/server/ardorKarte.js';

// Weekly overview (start page of the selected player)
export async function load({ url, cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	// With a training plan, the units of this week are created from the plan first (README 4.1.2)
	const { woche, plan, fehler } = await planDieserWoche(spieler);
	const [team, einheiten, einsaetze] = await Promise.all([
		db.getTeam(),
		einheitenDerWoche(spieler, woche),
		db.getEinsaetze()
	]);

	if (fehler || !team || !einheiten) {
		error(
			503,
			'Die Daten konnten gerade nicht geladen werden. Bitte versuche es in einem Moment nochmals.'
		);
	}

	// R2-6: confirmation after the training profile was saved, shown once
	const profilGespeichert = Boolean(cookies.get(PROFIL_COOKIE));
	if (profilGespeichert) cookies.delete(PROFIL_COOKIE, { path: '/' });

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
	const gewinn =
		meldung && (meldung.art === 'erledigt' || meldung.art === 'ersetzt')
			? belohnungFuer(spieler, einheiten, meldung.einheitId)
			: null;
	// Paket 23: the season points of this unit are said as well (20 only for the first one of the week)
	const belohnung = gewinn && {
		...gewinn,
		saisonpunkte: einheitGutschrift(spieler, einheiten, meldung.einheitId)
	};

	// Weekly quiz and review of the current season week with the season points (Paket 07)
	const nr = aktuelleSaisonWoche(spieler);
	const saisonwoche = nr ? saisonWochen(spieler, einheiten).at(-1) : null;

	// ARDOR XI (A3): situation of the day from units, team trainings (only in the season) and games of
	// the official schedule; a game day carries the call-up of this player if the trainer made one (A5)
	const spiele = await Promise.all(
		spieleDieserWoche(saisonTag()).map(async (s) => ({
			...s,
			aufgebot: await aufgebotFuer(s.id, spieler._id)
		}))
	);
	const teamTage = teamTageDerWoche(saisonTag());
	const tagesInfo = {
		heute,
		einheiten,
		pause: spieler.pauseDieseWoche,
		spieleTage: spiele,
		teamTage
	};
	const lage = tageslage(tagesInfo);
	const k = kabine(spieler, einheiten);
	// ARDOR XI Pakete 13–15: character, kit and aura on the card; a goal hint only from goals the player
	// saved (no extra unit, no extra load); the Erwachen invitation until done or dismissed
	const c = charakterInfo(spieler);
	const aura = auraFuer(spieler);
	const ziele = spieler.ardor?.ziele ?? null;
	const zielHinweis =
		naechste && ziele ? (passtZuZiel(naechste, ziele, await uebungenNachId())?.name ?? null) : null;

	return {
		// Paket 23: open requests of the trainer, so a duty is not overlooked
		anfragen: (einsaetze ?? [])
			.filter((e) => e.datum >= datumInZuerich() && eigenerStand(e, spieler._id) === 'angefragt')
			.map((e) => ({ _id: e._id, titel: e.titel, wann: `${datumKurz(e.datum)}, ${e.von} Uhr` })),
		lage,
		streifen: wochenStreifen(tagesInfo),
		// Paket 23: preview of one day, chosen with ?tag=Mi (works without JavaScript), never saved
		tagesDetails: tagesDetails({
			...tagesInfo,
			montag: montagVon(saisonTag()),
			schwerpunkt: freigegebeneTeamwoche(team, spielWoche(saisonTag()))?.titel ?? null
		}),
		tagWahl: WOCHENTAGE.includes(url.searchParams.get('tag')) ? url.searchParams.get('tag') : null,
		tagLang: WOCHENTAG_LANG[heute] ?? '',
		karte: {
			// character title from «Das Erwachen»; before it the training style (W3) or the position
			titel:
				c.haupt?.titel ??
				SPIELERTYP[spieler.karte?.typ]?.name ??
				positionText(spieler.profil) ??
				'',
			figur: figurFuer(spieler),
			kit: k.ausgeruestet.figurKit,
			aura: { haupt: aura.farbe, neben: aura.akzent },
			effekte: effekteFuer(spieler),
			ovr: OVR_VORSCHLAG ? ovrSimulation(spieler, einheiten) : null,
			rang: { id: k.rang.id, name: k.rang.name },
			// private goal: the focus of the player (own card only, never shown to the team)
			ziel: spieler.fokus?.titel ?? ''
		},
		mission: missionFuer(lage.art, spieler.profil?.position, WOCHENTAGE.indexOf(heute)),
		missionErledigt: Boolean(spieler.missionen?.[woche]),
		missionMeldung:
			url.searchParams.get('meldung') === 'mission' && spieler.missionen?.[woche]
				? 'Mission abgehakt. Freiwillig und ohne Punkte.'
				: null,
		profilMeldung: profilGespeichert ? 'Trainingsprofil gespeichert.' : null,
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
		position: positionText(spieler.profil) ?? '',
		// the jersey of the next rank as this player would wear it (goalkeepers have their own D)
		kabine: {
			punkte: k.punkte,
			rang: k.rang,
			naechster: k.naechster && {
				...k.naechster,
				figurKit: figurKit(k.naechster.rang, spieler.profil?.position)
			}
		},
		zielHinweis,
		einfuehrung: einfuehrungOffen(spieler),
		willkommen: willkommenOffen(spieler),
		// the introduction contains the invitation already
		erwachen:
			spieler.ardor?.erwachen?.einladungAus || einfuehrungOffen(spieler)
				? null
				: einladung(spieler),
		plan,
		level,
		serie,
		xpWoche,
		belohnung,
		meldung
	};
}

export const actions = {
	// Paket 14: hide the Erwachen invitation on «Heute» (it stays reachable in the profile, no disadvantage)
	erwachenAusblenden: async ({ cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (!(await db.setzeArdor(spieler._id, { 'erwachen.einladungAus': true }))) {
			return fail(500, { fehler: 'Das hat nicht geklappt. Bitte versuche es nochmals.' });
		}
		redirect(303, '/');
	},
	// F-B1: close the short welcome of a sample profile (only in the own demo)
	willkommenAusblenden: async ({ cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (
			willkommenOffen(spieler) &&
			!(await db.setzeArdor(spieler._id, { 'einfuehrung.fertig': true }))
		) {
			return fail(500, { fehler: 'Das hat nicht geklappt. Bitte versuche es nochmals.' });
		}
		redirect(303, '/');
	},
	// ARDOR XI (A3): tick of the voluntary extra mission (private, 0 XP, 0 season points)
	mission: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const data = await request.formData();
		const { woche } = await planDieserWoche(spieler);
		const erledigt = data.get('erledigt') === 'ja';
		if (!(await db.setzeMission(spieler._id, woche, erledigt))) {
			return fail(500, { fehler: 'Die Mission konnte nicht gespeichert werden.' });
		}
		redirect(303, `/?meldung=${erledigt ? 'mission' : 'mission-offen'}`);
	},

	// Paket 08: choose or move the appointment of an open unit within the week (no status change,
	// no points); only today or later, so no appointment lands in the past
	verschieben: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const data = await request.formData();
		const id = String(data.get('id') ?? '');
		const tag = String(data.get('wochentag') ?? '');
		const heute = heuteInZuerich();
		const einheit = await ladeEinheit(id);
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
	rueckgaengig: async ({ request, cookies }) => {
		const data = await request.formData();
		const id = String(data.get('id') ?? '');

		const erlaubt = await einheitFuerSitzung(cookies, id);
		const ok = erlaubt && (await db.updateStatus(id, STATUS.OFFEN));
		if (!ok) {
			if (!erlaubt || (await db.getEinheit(id)) === null) {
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
