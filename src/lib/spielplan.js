// Official OFV schedule 2027 of FC Weinfelden-Bürglen 2a (README 4.1.6, preview page /team/spielplan).
// Source: OFV Matchcenter, team schedule and ranking (links below), as delivered in package 06.
// Times are Europe/Zurich. The official schedule is kept apart from the training plan: training changes
// around the games are released by the trainer, not derived from this list.
import { montagVon, planWochenNr } from '#lib/planung.js';

export const TEAM = {
	name: 'FC Weinfelden-Bürglen 2a',
	liga: '4. Liga, Gruppe 7',
	saison: '2026/27'
};

export const QUELLEN = {
	spielplan:
		'https://matchcenter.ofv.swiss/default.aspx?oid=9&lng=1&v=1799&t=40677&ls=25868&sg=70418&a=pt',
	rangliste: 'https://matchcenter.ofv.swiss/default.aspx?v=1799&oid=9&lng=1&t=40677&a=trr'
};

// Ranking after the first half of the season (OFV, after nine games)
export const TABELLE = {
	nachSpielen: 9,
	rang: 5,
	punkte: 12,
	siege: 3,
	unentschieden: 3,
	niederlagen: 3,
	tore: '15:18'
};

// Season start confirmed by the trainer (trainer update, 20.12.2026): week 1 starts on Monday 18 January
// 2027, the first team training is on Tuesday 19 January (Tuesday and Thursday, 90 minutes each).
// So the training game on 21 February falls in week 5 and the first league game on 3 April in week 11.
export const SAISONSTART = '2027-01-18';
export const TRAININGSSTART = '2027-01-19';

// Stable ids = OFV game numbers
export const SPIELE = [
	{
		id: '711975',
		datum: '2027-02-21',
		zeit: '16:30',
		gegner: 'FC Amriswil 3b',
		ort: 'Heim',
		wettbewerb: 'Trainingsspiel'
	},
	{
		id: '120126',
		datum: '2027-04-03',
		zeit: '17:00',
		gegner: 'FC Eschlikon 1',
		ort: 'Auswärts',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120128',
		datum: '2027-04-10',
		zeit: '15:00',
		gegner: 'FC Pfyn 1a',
		ort: 'Heim',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120135',
		datum: '2027-04-17',
		zeit: '18:15',
		gegner: 'FC Frauenfeld 2a',
		ort: 'Auswärts',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120139',
		datum: '2027-04-24',
		zeit: '15:00',
		gegner: 'FC Sirnach 2',
		ort: 'Heim',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120144',
		datum: '2027-05-02',
		zeit: '14:00',
		gegner: 'FC Tägerwilen 2',
		ort: 'Auswärts',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120150',
		datum: '2027-05-22',
		zeit: '15:00',
		gegner: 'FC Münsterlingen 1',
		ort: 'Heim',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120153',
		datum: '2027-05-29',
		zeit: '18:30',
		gegner: 'FC Steckborn 1',
		ort: 'Auswärts',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120117',
		datum: '2027-06-05',
		zeit: '15:00',
		gegner: 'FC Tobel-Affeltrangen 1946 2',
		ort: 'Heim',
		wettbewerb: 'Meisterschaft'
	},
	{
		id: '120116',
		datum: '2027-06-12',
		zeit: '15:00',
		gegner: 'FC Wängi 2',
		ort: 'Heim',
		wettbewerb: 'Meisterschaft'
	}
];

const WOCHENTAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

/** Weekday name of a date "YYYY-MM-DD" (computed in UTC, so independent of the server time zone) */
export function wochentagVon(iso) {
	return WOCHENTAG[new Date(`${iso}T00:00:00Z`).getUTCDay()];
}

/** "21.02.2027" */
export function datumKurz(iso) {
	const [j, m, t] = iso.split('-');
	return `${t}.${m}.${j}`;
}

/** Training week of a date, counted from the week of the training start (1 = first week, < 1 = before) */
export function spielWoche(iso, start = TRAININGSSTART) {
	return planWochenNr(montagVon(start), iso);
}

/** Games in training week nr (for the team weeks: week 5 training game, weeks 11 and 12 league) */
export function spieleInWoche(nr, start = TRAININGSSTART, spiele = SPIELE) {
	return spiele
		.filter((s) => spielWoche(s.datum, start) === nr)
		.map((s) => ({ ...s, wochentag: wochentagVon(s.datum) }));
}

/** Next game on or after today, or null after the last game */
export function naechstesSpiel(heute, spiele = SPIELE) {
	return spiele.find((s) => s.datum >= heute) ?? null;
}

/** Game the team is dealing with: the next one of this calendar week, on the day after it still the same
 *  (report, vote), otherwise the next one. Same rule for players and trainers.
 *  returns: id or null after the last game week */
export function aktuellesSpielId(heute) {
	const dieseWoche = spieleInWoche(spielWoche(heute));
	const spiel = naechstesSpiel(heute, dieseWoche) ?? dieseWoche.at(-1) ?? naechstesSpiel(heute);
	return spiel?.id ?? null;
}

/** Everything the schedule page needs for today's date (Europe/Zurich, "YYYY-MM-DD") */
export function spielplan(heute, start = TRAININGSSTART) {
	const naechstes = naechstesSpiel(heute);
	const woche = spielWoche(heute, start);
	return {
		heute,
		trainingsstart: start,
		aktuelleWoche: woche >= 1 ? woche : null,
		naechstesId: naechstes?.id ?? null,
		spiele: SPIELE.map((s) => {
			const tag = wochentagVon(s.datum);
			return {
				...s,
				wochentag: tag,
				woche: spielWoche(s.datum, start),
				vorbei: s.datum < heute,
				heute: s.datum === heute,
				// the team usually plays on Saturday: a Sunday game is marked separately
				sonntag: tag === 'Sonntag'
			};
		})
	};
}
