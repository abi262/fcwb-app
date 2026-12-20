// Team week: the trainer prepares the focus of a week, checks it in the player preview and releases
// it (README 4.1.9). Players only ever see the released version. Pure functions, no database.
// Template: the 12 team weeks of Paket 06 (data/teamwochen.json, 4-3-3 with possession and pressing),
// a proposal the trainer adapts; the official match schedule only informs (see spielplan.js).
// Since Paket 08 (20.12.2026) the template contains the provisional co-trainer drafts for weeks 1, 5, 11
// and 12; the earlier Paket 06 versions of these weeks stay selectable (data/teamwochen-paket06.json).
// Changing the template never touches a draft or a released week in the database.
import vorlagen from '../../data/teamwochen.json' with { type: 'json' };
import paket06 from '../../data/teamwochen-paket06.json' with { type: 'json' };
import { datumKurz, spieleInWoche } from '#lib/spielplan.js';

export const SYSTEM = vorlagen.system;
export const TEAM_WOCHEN = vorlagen.wochen.length;

/** Kind of week from the season plan: Aufbau, Spielwoche (game, recovery as default) or Entlastung */
export const MODUS_LABEL = {
	Aufbau: 'Aufbau',
	Spielwoche: 'Spielwoche · Erholung als Standard',
	Entlastung: 'Entlastung · nach Einsatzzeit'
};

const inhaltVon = (w) => ({
	titel: w.titel,
	schwerpunkt: w.schwerpunkt,
	hinweis: '',
	dienstag: [...w.dienstag],
	donnerstag: [...w.donnerstag],
	beobachtung: w.beobachtung,
	belastung: w.belastung
});

/** Season plan info of a week (kind of week and the advice for the private training), or null */
export function saisonInfo(nr) {
	const w = vorlagen.wochen.find((v) => v.nr === nr);
	return w
		? { modus: w.modus, modusLabel: MODUS_LABEL[w.modus] ?? w.modus, privat: w.privat }
		: null;
}

/** Proposals the trainer can copy into his draft: the current template (Paket 08) and, for the
 *  weeks that changed, the earlier Paket 06 version. Copying only creates a draft, never a release. */
export function vorschlaege(nr) {
	const liste = [];
	const aktuell = vorlagen.wochen.find((v) => v.nr === nr);
	if (aktuell) {
		liste.push({
			id: 'paket08',
			label: 'Vorschlag Paket 08 (Co-Trainer)',
			inhalt: inhaltVon(aktuell)
		});
	}
	const frueher = paket06.wochen.find((v) => v.nr === nr);
	if (frueher) {
		liste.push({ id: 'paket06', label: 'Frühere Vorlage Paket 06', inhalt: inhaltVon(frueher) });
	}
	return liste;
}

export const TEAMWOCHE_STATUS_LABEL = {
	vorlage: 'Vorlage',
	entwurf: 'Entwurf, nicht freigegeben',
	geaendert: 'Freigegeben, Änderung im Entwurf',
	freigegeben: 'Freigegeben'
};

const GRENZEN = { schwerpunkt: 80, hinweis: 200, zeile: 200, zeilen: 5 };

/** Template of week 1 … 12 from the plan of Paket 06, or null */
export function vorlage(nr) {
	const w = vorlagen.wochen.find((v) => v.nr === nr);
	return w ? inhaltVon(w) : null;
}

/** Week number 1 … 12 from a URL parameter, or null */
export function teamWochenNr(wert) {
	const text = String(wert ?? '').trim();
	if (!/^\d{1,2}$/.test(text)) return null;
	const nr = Number(text);
	return nr >= 1 && nr <= TEAM_WOCHEN ? nr : null;
}

const zeilenVon = (text) =>
	String(text ?? '')
		.split(/\r?\n/)
		.map((z) => z.trim())
		.filter(Boolean);

/** Form values of a week for the edit page (lists as text with one line per exercise) */
export function teamwocheZuWerten(inhalt) {
	return {
		schwerpunkt: inhalt?.schwerpunkt ?? '',
		hinweis: inhalt?.hinweis ?? '',
		dienstag: (inhalt?.dienstag ?? []).join('\n'),
		donnerstag: (inhalt?.donnerstag ?? []).join('\n')
	};
}

/** Check the trainer form. Validation on the server, entered values are kept.
 *  returns: { gueltig, werte, fehler, inhalt } – inhalt only if valid */
export function pruefeTeamwoche(formData, nr) {
	const werte = {
		schwerpunkt: String(formData.get('schwerpunkt') ?? '').trim(),
		hinweis: String(formData.get('hinweis') ?? '').trim(),
		dienstag: String(formData.get('dienstag') ?? ''),
		donnerstag: String(formData.get('donnerstag') ?? '')
	};
	const fehler = {};
	if (werte.schwerpunkt.length < 3) {
		fehler.schwerpunkt = 'Bitte gib den Schwerpunkt der Woche an (mindestens 3 Zeichen).';
	} else if (werte.schwerpunkt.length > GRENZEN.schwerpunkt) {
		fehler.schwerpunkt = `Bitte höchstens ${GRENZEN.schwerpunkt} Zeichen.`;
	}
	if (werte.hinweis.length > GRENZEN.hinweis) {
		fehler.hinweis = `Bitte höchstens ${GRENZEN.hinweis} Zeichen.`;
	}
	for (const tag of ['dienstag', 'donnerstag']) {
		const zeilen = zeilenVon(werte[tag]);
		const name = tag === 'dienstag' ? 'Dienstag' : 'Donnerstag';
		if (zeilen.length === 0) fehler[tag] = `Bitte mindestens einen Inhalt für ${name} angeben.`;
		else if (zeilen.length > GRENZEN.zeilen)
			fehler[tag] = `Bitte höchstens ${GRENZEN.zeilen} Zeilen.`;
		else if (zeilen.some((z) => z.length > GRENZEN.zeile)) {
			fehler[tag] = `Jede Zeile höchstens ${GRENZEN.zeile} Zeichen.`;
		}
	}
	const gueltig = Object.keys(fehler).length === 0;
	const basis = vorlage(nr);
	return {
		gueltig,
		werte,
		fehler,
		inhalt: gueltig
			? {
					titel: basis?.titel ?? `Woche ${nr}`,
					schwerpunkt: werte.schwerpunkt,
					hinweis: werte.hinweis,
					dienstag: zeilenVon(werte.dienstag),
					donnerstag: zeilenVon(werte.donnerstag),
					beobachtung: basis?.beobachtung ?? '',
					belastung: basis?.belastung ?? ''
				}
			: null
	};
}

const gleicherInhalt = (a, b) => {
	const kern = (w) => JSON.stringify(teamwocheZuWerten(w));
	return kern(a) === kern(b);
};

/** State of a week in the team document: template only, draft, released, or released with changes */
export function teamwocheStatus(team, nr) {
	const woche = team?.wochen?.[nr];
	if (!woche?.freigabe) return woche?.entwurf ? 'entwurf' : 'vorlage';
	return woche.entwurf && !gleicherInhalt(woche.entwurf, woche.freigabe)
		? 'geaendert'
		: 'freigegeben';
}

/** What the trainer edits: the draft, else the released version, else the template */
export function teamwocheZumBearbeiten(team, nr) {
	const woche = team?.wochen?.[nr];
	return woche?.entwurf ?? woche?.freigabe ?? vorlage(nr);
}

/** What players see: only the released version (null until the trainer released the week) */
export function freigegebeneTeamwoche(team, nr) {
	const freigabe = team?.wochen?.[nr]?.freigabe;
	return freigabe ? { nr, ...freigabe } : null;
}

/** Games of the OFV schedule in this team week, as short text for the trainer (only informs).
 *  With the season start 18.01.2027: week 5 training game, weeks 11 and 12 league games.
 *  spielwoche: a league game falls in this week; the trainer still checks the units for it. */
export function spieleDerWoche(nr) {
	const spiele = spieleInWoche(nr).map(
		(s) =>
			`${s.wettbewerb}: ${s.wochentag}, ${datumKurz(s.datum)}, ${s.zeit} Uhr, ` +
			`${s.ort === 'Heim' ? 'gegen' : 'bei'} ${s.gegner}`
	);
	const spielwoche = spieleInWoche(nr).some((s) => s.wettbewerb === 'Meisterschaft');
	return { spiele, spielwoche };
}

/** Warnings for the trainer at a glance (only informs, never changes a week):
 *  - a demanding load in a week with a game (Spielwoche or training game),
 *  - the week after a league game planned as demanding,
 *  - a game week whose content still is the unchanged template. */
export function terminWarnungen(inhalt, nr) {
	const warnungen = [];
	const { spiele } = spieleDerWoche(nr);
	const belastung = String(inhalt?.belastung ?? '');
	if (spiele.length > 0 && belastung === 'Fordernd') {
		warnungen.push('Fordernde Belastung in einer Woche mit Spiel.');
	}
	const vorwoche = nr > 1 ? spieleDerWoche(nr - 1) : { spielwoche: false };
	if (vorwoche.spielwoche && belastung === 'Fordernd') {
		warnungen.push('Fordernde Woche direkt nach einem Meisterschaftsspiel.');
	}
	if (spiele.length > 0 && saisonInfo(nr)?.modus !== 'Spielwoche') {
		warnungen.push('Spiel in dieser Woche, im Saisonplan aber keine Spielwoche.');
	}
	return warnungen;
}

/** Overview of all 12 weeks for the trainer */
export function teamwochenUebersicht(team) {
	return Array.from({ length: TEAM_WOCHEN }, (_, i) => {
		const nr = i + 1;
		const status = teamwocheStatus(team, nr);
		return {
			nr,
			titel: vorlage(nr).titel,
			schwerpunkt: teamwocheZumBearbeiten(team, nr).schwerpunkt,
			status,
			statusLabel: TEAMWOCHE_STATUS_LABEL[status],
			...spieleDerWoche(nr),
			...saisonInfo(nr),
			warnungen: terminWarnungen(teamwocheZumBearbeiten(team, nr), nr)
		};
	});
}
