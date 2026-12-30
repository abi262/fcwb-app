// ARDOR XI (A3): situation of the day for "Heute". Exactly one main task, derived from the data:
// the player's units of the week, the pause week, the team trainings and the games of the official
// schedule. Pure function, unit-tested. Order (first match wins):
//   1 pause        – pause week: no training request, the streak is protected
//   2 spieltag     – a game today (with or without call-up)
//   3 spielvortag  – a game tomorrow: recovery first, no extra load (open units can wait or be moved)
//   4 training     – an open unit planned for today
//   5 teamtraining – team training today and no own unit today
//   6 training     – the next open unit later this week or to catch up
//   7 erledigt     – every compulsory unit of the week is done or replaced
//   8 ausgelassen  – nothing open, at least one unit skipped and not all done: neutral, no praise
//   9 ruhetag      – nothing planned
// Voluntary units never decide the weekly target (Paket 08, finding 08.6: never "0 von 0").
import {
	STATUS,
	WOCHENTAGE,
	WOCHENTAG_LANG,
	naechsteOffeneEinheit,
	zaehltAlsErledigt
} from '#lib/status.js';
import { montagVon, plusTage } from '#lib/planung.js';
import { TRAININGSSTART, spielWoche, spieleInWoche } from '#lib/spielplan.js';

/** Team trainings of the 2a (Paket 09: Tuesday and Thursday, 90 minutes, 19.30) */
export const TEAMTRAINING_TAGE = ['Di', 'Do'];
export const TEAMTRAINING_ZEIT = '19:30';

/** Paket 23: date of the next team training from today on (never before the first one of the season) */
export function naechstesTeamtraining(heuteIso, start = TRAININGSSTART) {
	let datum = heuteIso < start ? start : heuteIso;
	for (let i = 0; i < 7; i++, datum = plusTage(datum, 1)) {
		const tag = WOCHENTAGE[(new Date(`${datum}T12:00:00Z`).getUTCDay() + 6) % 7];
		if (TEAMTRAINING_TAGE.includes(tag)) return { datum, tag, zeit: TEAMTRAINING_ZEIT };
	}
	return null;
}

/** Team trainings in the calendar week of a date: none before the first one of the season */
export function teamTageDerWoche(heuteIso, start = TRAININGSSTART) {
	const montag = montagVon(heuteIso);
	return TEAMTRAINING_TAGE.filter((tag) => plusTage(montag, WOCHENTAGE.indexOf(tag)) >= start);
}

const KURZ = Object.fromEntries(Object.entries(WOCHENTAG_LANG).map(([k, v]) => [v, k]));

/** Games of the official schedule in season week nr as weekdays "Mo".."So" (empty without a week) */
export function spieleTage(nr) {
	if (!nr) return [];
	return spieleInWoche(nr).map((s) => ({
		tag: KURZ[s.wochentag],
		id: s.id,
		datum: s.datum,
		zeit: s.zeit,
		gegner: s.gegner,
		ort: s.ort,
		wettbewerb: s.wettbewerb
	}));
}

/** Games in the calendar week of a date. The real date decides, never the number of stored weeks: a sample
 *  profile that starts in week 5 would otherwise announce a game weeks too early. */
export const spieleDieserWoche = (heuteIso) => spieleTage(Math.max(0, spielWoche(heuteIso)));

const MOTIVATION = {
	pause: 'Pause ist Teil des Plans. Deine Serie bleibt geschützt.',
	spieltag: 'Heute zählt das Spiel. Kein Zusatztraining.',
	spielvortag: 'Morgen ist Spieltag. Erholung hat heute Vorrang.',
	training: 'Ein klarer Schritt reicht für heute.',
	teamtraining: 'Heute trainiert ihr gemeinsam.',
	erledigt: 'Wochenziel erreicht. Plane Zeit für Erholung ein.',
	ausgelassen: 'Diese Woche ist nichts mehr offen.',
	ruhetag: 'Heute ist nichts geplant. Erholung zählt auch.'
};

/** Weekday "Mo".."So" one day after the given one, or null after Sunday (week ends) */
export function folgetag(tag) {
	const i = WOCHENTAGE.indexOf(tag);
	return i >= 0 && i < 6 ? WOCHENTAGE[i + 1] : null;
}

/** Progress of the compulsory units: { erledigt, total, text } – text is null without compulsory units */
export function pflichtStand(einheiten) {
	const pflicht = (einheiten ?? []).filter((e) => !e.freiwillig);
	const erledigt = pflicht.filter((e) => zaehltAlsErledigt(e.status)).length;
	const total = pflicht.length;
	const text =
		total === 0
			? null
			: `${erledigt} von ${total} ${total === 1 ? 'Pflichteinheit' : 'Pflichteinheiten'} erledigt`;
	return { erledigt, total, text };
}

/**
 * @param {object} p
 * @param {string} p.heute weekday "Mo".."So"
 * @param {Array} p.einheiten units of the week
 * @param {boolean} [p.pause] pause week
 * @param {Array} [p.spieleTage] weekdays with a game this week, e.g. [{ tag: 'Sa', aufgeboten: true }]
 * @param {Array} [p.teamTage] weekdays with team training (default Di, Do; empty before the season)
 */
export function tageslage({ heute, einheiten = [], pause = false, spieleTage = [], teamTage }) {
	const team = teamTage ?? TEAMTRAINING_TAGE;
	const pflicht = einheiten.filter((e) => !e.freiwillig);
	const stand = pflichtStand(einheiten);
	const lage = (art, extra = {}) => ({ art, motivation: MOTIVATION[art], stand, ...extra });

	if (pause) return lage('pause');
	const spielHeute = spieleTage.find((s) => s.tag === heute);
	if (spielHeute) return lage('spieltag', { spiel: spielHeute });
	const spielMorgen = spieleTage.find((s) => s.tag === folgetag(heute));
	if (spielMorgen) {
		return lage('spielvortag', {
			spiel: spielMorgen,
			einheit: naechsteOffeneEinheit(pflicht, heute) ?? null
		});
	}
	const heuteOffen = pflicht.find((e) => e.wochentag === heute && e.status === STATUS.OFFEN);
	if (heuteOffen) return lage('training', { einheit: heuteOffen });
	if (team.includes(heute)) return lage('teamtraining');
	const naechste =
		naechsteOffeneEinheit(pflicht, heute) ?? naechsteOffeneEinheit(einheiten, heute) ?? null;
	if (naechste) return lage('training', { einheit: naechste });
	if (stand.total > 0 && stand.erledigt === stand.total) return lage('erledigt');
	if (einheiten.some((e) => e.status === STATUS.AUSGELASSEN)) return lage('ausgelassen');
	return lage('ruhetag');
}

/** The seven days of the week for the compact strip: kind of day and state of the own units */
export function wochenStreifen({
	heute,
	einheiten = [],
	spieleTage = [],
	teamTage,
	pause = false
}) {
	const team = teamTage ?? TEAMTRAINING_TAGE;
	return WOCHENTAGE.map((tag) => {
		const eigene = einheiten.filter((e) => e.wochentag === tag);
		const pflicht = eigene.filter((e) => !e.freiwillig);
		const art = spieleTage.some((s) => s.tag === tag)
			? 'spiel'
			: pflicht.length > 0
				? 'training'
				: team.includes(tag)
					? 'team'
					: 'frei';
		const erledigt = pflicht.length > 0 && pflicht.every((e) => zaehltAlsErledigt(e.status));
		const ausgelassen = pflicht.length > 0 && pflicht.every((e) => e.status === STATUS.AUSGELASSEN);
		return {
			tag,
			art: pause && art === 'training' ? 'pause' : art,
			heute: tag === heute,
			erledigt,
			ausgelassen
		};
	});
}

/**
 * Paket 23: what really stands in the plan of each of the seven days (preview below the week strip).
 * Reading only: nothing is moved, ticked or rewarded. Every entry of a day is listed, compulsory first.
 * A day without entries is «frei», a pause week is «pause»: both are named separately.
 * @param {object} p like wochenStreifen, plus
 * @param {string} p.montag date of the Monday "YYYY-MM-DD"
 * @param {string|null} [p.schwerpunkt] title of the RELEASED team week, never a draft
 */
export function tagesDetails({
	heute,
	montag,
	einheiten = [],
	spieleTage = [],
	teamTage,
	pause = false,
	schwerpunkt = null
}) {
	const team = teamTage ?? TEAMTRAINING_TAGE;
	const heuteNr = WOCHENTAGE.indexOf(heute);
	return WOCHENTAGE.map((tag, i) => {
		const spiele = spieleTage.filter((s) => s.tag === tag);
		const eigene = einheiten
			.filter((e) => e.wochentag === tag)
			.sort((a, b) => Number(Boolean(a.freiwillig)) - Number(Boolean(b.freiwillig)));
		const eintraege = [
			...spiele.map((s) => ({
				art: 'spiel',
				titel: `${s.wettbewerb} ${s.ort === 'Heim' ? 'gegen' : 'bei'} ${s.gegner}`,
				zeit: s.zeit,
				ort: s.ort === 'Heim' ? 'Heimspiel' : 'Auswärtsspiel',
				aufgeboten: s.aufgebot?.aufgeboten ?? null,
				href: '/team?bereich=spieltag'
			})),
			...(team.includes(tag)
				? [
						{
							art: 'team',
							titel: 'Teamtraining',
							zeit: TEAMTRAINING_ZEIT,
							dauer: 90,
							schwerpunkt,
							href: '/team'
						}
					]
				: []),
			...eigene.map((e) => ({
				art: 'einheit',
				id: e._id,
				titel: e.titel,
				dauer: e.dauer,
				ort: e.ort,
				schwerpunkt: e.ziel ?? null,
				schritte: e.schritte?.length ?? 0,
				freiwillig: Boolean(e.freiwillig),
				status: e.status,
				href: `/einheiten/${e._id}`
			}))
		];
		const morgen = folgetag(tag);
		return {
			tag,
			name: WOCHENTAG_LANG[tag],
			datum: plusTage(montag, i),
			heute: i === heuteNr,
			bezug: i === heuteNr ? 'Heute' : i === heuteNr + 1 ? 'Morgen' : null,
			// Paket 29: a coming day is only a preview, a day that is over only a look back
			zeit: i === heuteNr ? 'heute' : i > heuteNr ? 'vorschau' : 'vorbei',
			pause,
			frei: !pause && eintraege.length === 0,
			// same rule as «Heute»: the day before a game belongs to recovery
			erholung: spiele.length === 0 && spieleTage.some((s) => s.tag === morgen),
			eintraege
		};
	});
}
