// Kabine and Trikot-Show (README 4.1.5): eight jerseys E–SSS unlocked by season points.
// Pure functions, computed from the data like the XP (belohnung.js), so "Rückgängig" stays consistent.
// The ranks, names, colours, lore and thresholds come unchanged from static/fcwb/manifest.json
// (design draft 04/06). Season points are separate from the personal XP.
// Point rules from Paket 07 (src/lib/daten/saisonpunkte.json), with the trainer's decision of 20.12.2026:
//   20 for a weekly status (erledigt, ersetzt or Pause), at most once a week,
//   10 for a submitted weekly quiz, 10 for a saved weekly review: at most 40 a week, 480 a season.
//   «Ausgelassen» gives 0 status points and never deducts: if another entry of the same week already
//   brought the 20 points, they stay. Quiz and review count independently.
import manifest from '../../static/fcwb/manifest.json';
import { STATUS } from '#lib/status.js';
import regeln from '#lib/daten/saisonpunkte.json';
import { aktuelleWoche } from '#lib/belohnung.js';

export const MEDIEN = '/fcwb/';
// Paket 23: crest-free pictures of the kits, public since the release of 22.12.2026 (kitBild.js)
export const KIT_MEDIEN = '/ardor23/';

export const PUNKTE = {
	status: regeln.components.weekStatus,
	quiz: regeln.components.quiz,
	rueckblick: regeln.components.review
};
export const PUNKTE_PRO_WOCHE = regeln.weeklyMax;
export const PUNKTE_MAX = regeln.seasonMax;
export const SAISON_WOCHEN = regeln.weeks;

// Paket 15 «Kabine» (21.12.2026): names, rarity, rank titles and colours of the eight stages. The names are
// design proposals of the draft (Kabine.html); rank ids and thresholds stay unchanged. The names of the
// earlier draft 04/06 (manifest) are kept as `nameEntwurf06` for the documentation.
// The lore texts are the stage texts of the seal from Paket 14 (the manifest texts described other names).
export const STUFEN_15 = {
	E: {
		name: 'Ursprung',
		seltenheit: 'Klassisch',
		titel: 'Debütant',
		farbe: '#94caff',
		lore: 'Das erste Zeichen glimmt. Hier beginnt deine Saison.'
	},
	D: {
		name: 'Silberfunke',
		seltenheit: 'Ungewöhnlich',
		titel: 'Erwachter',
		farbe: '#d2ecff',
		lore: 'Die Konturen leuchten.'
	},
	C: {
		name: 'Sturmfront',
		seltenheit: 'Selten',
		titel: 'Sturmläufer',
		farbe: '#44ddff',
		lore: 'Dein Element wird sichtbar.'
	},
	B: {
		name: 'Kristallherz',
		seltenheit: 'Episch',
		titel: 'Kristallwächter',
		farbe: '#84fff4',
		lore: 'Die Aura umschliesst das Siegel.'
	},
	A: {
		name: 'Königsblau',
		seltenheit: 'Legendär',
		titel: 'Kronenträger',
		farbe: '#ffdb80',
		lore: 'Ein zweiter Kreis erscheint.'
	},
	S: {
		name: 'Obsidian',
		seltenheit: 'Mythisch',
		titel: 'Nachtfürst',
		farbe: '#de8eff',
		lore: 'Ein Stern erwacht im Zentrum.'
	},
	SS: {
		name: 'Seraphim',
		seltenheit: 'Himmlisch',
		titel: 'Himmelsbote',
		farbe: '#dffbff',
		lore: 'Das Licht bricht in Facetten.'
	},
	SSS: {
		name: 'Apotheosis',
		seltenheit: 'Göttlich',
		titel: 'Sonnenkaiser',
		farbe: '#efe3ff',
		lore: 'Die Arena trägt dein Zeichen. Diamantweiss, violette Energieflügel.'
	}
};

export const RAENGE = manifest.ranks.map((r, i) => ({
	id: r.id,
	nr: i,
	name: STUFEN_15[r.id].name,
	nameEntwurf06: r.name,
	seltenheit: STUFEN_15[r.id].seltenheit,
	rangTitel: STUFEN_15[r.id].titel,
	ab: r.points12,
	farbe: STUFEN_15[r.id].farbe,
	lore: STUFEN_15[r.id].lore,
	loreEntwurf06: r.lore,
	kit: KIT_MEDIEN + r.kit,
	torwartKit: r.goalkeeperKit ? KIT_MEDIEN + r.goalkeeperKit : null,
	rahmen: MEDIEN + r.frame,
	abzeichen: MEDIEN + r.badge
}));

export const RANG_IDS = RAENGE.map((r) => r.id);

/** Rank by its stable id ("E" … "SSS"), or null */
export function rangVon(id) {
	return RAENGE.find((r) => r.id === id) ?? null;
}

/** The rank one step below (for the comparison), or null for E */
export function vorigerRang(id) {
	const i = RANG_IDS.indexOf(id);
	return i > 0 ? RAENGE[i - 1] : null;
}

const anzahl = (wert) => Number(wert) || 0;

/** Does the week bring the status points? One qualifying entry is enough.
 *  Mapping of the Paket 07 codes: completed = erledigt, replaced = ersetzt, paused = Pause-Woche.
 *  "skipped" (ausgelassen) and "offen" do not qualify (decision of 20.12.2026); a skipped unit
 *  neither adds nor removes points. The stored history (spieler.verlauf) only comes from the sample
 *  data and never had "ausgelassen", so the change does not recompute any earlier week. */
export function wochenstatusErfasst(woche) {
	if (!woche) return false;
	return (
		anzahl(woche.erledigt) > 0 ||
		anzahl(woche.ersetzt) > 0 ||
		anzahl(woche.xp) > 0 ||
		Boolean(woche.pause)
	);
}

/** Points of one week from its state: status (20), quiz (10), review (10), at most 40 */
export function wochenPunkte(woche, abschluss = {}) {
	const summe =
		(wochenstatusErfasst(woche) ? PUNKTE.status : 0) +
		(abschluss.quiz ? PUNKTE.quiz : 0) +
		(abschluss.rueckblick ? PUNKTE.rueckblick : 0);
	return Math.min(summe, PUNKTE_PRO_WOCHE);
}

/** Season week of the current week: earlier weeks are the entries in spieler.verlauf (finished calendar
 *  weeks are added when the player is read, wochenwechsel.js) and the current week follows them.
 *  returns: 1 … 12, or null when the 12 weeks are over */
export function aktuelleSaisonWoche(spieler) {
	const nr = (spieler?.verlauf?.length ?? 0) + 1;
	return nr <= SAISON_WOCHEN ? nr : null;
}

/** All season weeks so far with their parts and points (week 1 … current week, at most 12) */
export function saisonWochen(spieler, einheiten = []) {
	const verlauf = (spieler?.verlauf ?? []).slice(0, SAISON_WOCHEN);
	const wochen = [...verlauf];
	if (aktuelleSaisonWoche(spieler)) {
		wochen.push(aktuelleWoche(einheiten, spieler?.pauseDieseWoche));
	}
	return wochen.map((woche, i) => {
		const nr = i + 1;
		const abschluss = {
			quiz: Boolean(spieler?.saison?.quiz?.[nr]),
			rueckblick: Boolean(spieler?.saison?.rueckblick?.[nr])
		};
		const status = wochenstatusErfasst(woche);
		return {
			nr,
			status,
			// only skipped units so far: shown as a neutral state, without status points
			nurAusgelassen: !status && anzahl(woche?.ausgelassen) > 0,
			...abschluss,
			punkte: wochenPunkte(woche, abschluss)
		};
	});
}

/** Season points of a player: sum of all weeks, capped at 480 */
export function saisonPunkte(spieler, einheiten = []) {
	const summe = saisonWochen(spieler, einheiten).reduce((s, w) => s + w.punkte, 0);
	return Math.min(summe, PUNKTE_MAX);
}

/** Paket 21/23: what the quiz or review of week nr added, from the same source as everywhere (no second counter).
 *  returns: { plus, vorher, nachher, max, naechster: { name, fehlen } | null } */
export function wochenGutschrift(spieler, einheiten, art, nr) {
	const ohne = { ...spieler?.saison?.[art] };
	delete ohne[nr];
	const vorher = saisonPunkte(
		{ ...spieler, saison: { ...spieler?.saison, [art]: ohne } },
		einheiten
	);
	const nachher = saisonPunkte(spieler, einheiten);
	const n = naechsterRang(nachher);
	return {
		plus: nachher - vorher,
		vorher,
		nachher,
		max: PUNKTE_MAX,
		naechster: n ? { name: n.rang.name, fehlen: n.fehlen } : null
	};
}

/** Paket 23: season points this unit added (20 for the first counted unit of the week, otherwise 0).
 *  Only a display of the existing rule: points with the unit minus points without it. */
export function einheitGutschrift(spieler, einheiten, id) {
	const ohne = einheiten.map((e) => (e._id === id ? { ...e, status: STATUS.OFFEN } : e));
	return saisonPunkte(spieler, einheiten) - saisonPunkte(spieler, ohne);
}

/** Highest rank reached with these points */
export function rangAus(punkte) {
	const p = Math.max(0, Number(punkte) || 0);
	return RAENGE.filter((r) => p >= r.ab).at(-1);
}

/** Next rank and the missing points, or null at SSS */
export function naechsterRang(punkte) {
	const p = Math.max(0, Number(punkte) || 0);
	const rang = RAENGE.find((r) => r.ab > p);
	return rang ? { rang, fehlen: rang.ab - p } : null;
}

/** May a player with these points wear this jersey? */
export function trikotZulaessig(id, punkte) {
	const rang = rangVon(id);
	return Boolean(rang) && (Number(punkte) || 0) >= rang.ab;
}

/** Equipped jersey: the saved choice if still allowed, otherwise the highest available rank
 *  (e.g. after a correction lowered the points) */
export function ausgeruestet(gewaehlt, punkte) {
	return trikotZulaessig(gewaehlt, punkte) ? rangVon(gewaehlt) : rangAus(punkte);
}

/** Image for a rank: goalkeepers get the black variant where one exists (E and D) */
export function kitFuer(rang, position) {
	return position === 'torwart' && rang.torwartKit ? rang.torwartKit : rang.kit;
}

/** Kit id for the figure: goalkeepers wear «TW-E» and «TW-D» instead of E and D */
export function figurKit(rang, position) {
	return position === 'torwart' && rang?.torwartKit ? `TW-${rang.id}` : (rang?.id ?? 'E');
}

// ---------------------------------------------------------------------------------------------
// Paket 15: collection. Special editions are cosmetic TITLES (no jersey picture, no season points).
// No invented sporting success: an edition is only «erreicht» when the trainer awarded it (prepared
// interface for Paket 16, `ardor.erfolge`), otherwise it is a clearly marked preview with its condition.
// The secret Phoenix form is computed from the app data only: a pause week followed by an active week.
// ---------------------------------------------------------------------------------------------

export const SONDEREDITIONEN = [
	{ id: 'captain', name: 'Captain', bedingung: 'Der Trainer ernennt dich zum Captain.' },
	{ id: 'aufstieg', name: 'Aufstieg', bedingung: 'Die Mannschaft steigt auf.' },
	{ id: 'meister', name: 'Meister', bedingung: 'Die Mannschaft gewinnt die Meisterschaft.' },
	{ id: 'derby', name: 'Derby-Sieger', bedingung: 'Die Mannschaft gewinnt ein Derby.' },
	{
		id: 'spieler-des-spiels',
		name: 'Spieler des Spiels',
		bedingung: 'Das Team wählt dich zum Spieler des Spiels.'
	},
	{
		id: 'comeback',
		name: 'Comeback',
		bedingung: 'Der Trainer bestätigt deine Rückkehr nach einer längeren Auszeit.'
	},
	{
		id: 'legende',
		name: 'Vereinslegende',
		bedingung: 'Mehrere Saisons im Verein, vom Trainer bestätigt.'
	}
];
export const SONDEREDITION_IDS = SONDEREDITIONEN.map((s) => s.id);

/** Editions the trainer may award through the prepared interface (study version: only Captain) */
export const VERGEBBAR_DURCH_TRAINER = ['captain'];

/** Has the player come back after a pause? A pause week (or pause this week does not count yet) followed by
 *  a week with a recorded status. Data-based, no sporting claim. */
export function phoenixErwacht(spieler, einheiten = []) {
	const wochen = [...(spieler?.verlauf ?? [])];
	if (aktuelleSaisonWoche(spieler)) wochen.push(aktuelleWoche(einheiten, spieler?.pauseDieseWoche));
	for (let i = 1; i < wochen.length; i++) {
		if (wochen[i - 1]?.pause && !wochen[i]?.pause && wochenstatusErfasst(wochen[i])) return true;
	}
	return false;
}

/** Collection of a player: editions with state, the Phoenix form and the count */
export function sammlung(spieler, einheiten = []) {
	const erfolge = spieler?.ardor?.erfolge ?? {};
	const editionen = SONDEREDITIONEN.map((s) => ({
		...s,
		erreicht: Boolean(erfolge[s.id]),
		am: erfolge[s.id]?.am ?? null,
		vorschau: !erfolge[s.id]
	}));
	const phoenix = phoenixErwacht(spieler, einheiten);
	return {
		editionen,
		erreicht: editionen.filter((e) => e.erreicht).length,
		phoenix: {
			entdeckt: phoenix,
			name: phoenix ? 'Phönix · Aus der Asche' : 'Geheime Form',
			hinweis: 'Manches Feuer erwacht erst nach einer Pause. Eine Rückkehr braucht keinen Sieg.'
		}
	};
}

/** Ranks reached since the last saved state, for the unlock animation (in order, lowest first) */
export function neueRaenge(standId, punkte) {
	const von = Math.max(RANG_IDS.indexOf(standId), 0);
	const bis = RANG_IDS.indexOf(rangAus(punkte).id);
	return bis > von ? RAENGE.slice(von + 1, bis + 1) : [];
}

/** Concept for the change of season (no database write, no automatic reset of real data):
 *  season points and rank start again, character, appearance, editions and trophies stay; how the OVR is
 *  carried over is still open (decision of the trainer). */
export function saisonUebergang(spieler) {
	return {
		neu: { saisonpunkte: 0, rang: 'E', verlauf: [] },
		bleibt: {
			charakter: spieler?.ardor?.charakter ?? null,
			aussehen: spieler?.ardor?.aussehen ?? null,
			erfolge: spieler?.ardor?.erfolge ?? {},
			trikotsFrueher: rangAus(saisonPunkte(spieler)).id
		},
		offen: ['OVR-Übertrag', 'Attribut-Übertrag', 'Zeitpunkt des Wechsels']
	};
}

/** Everything the Kabine page needs, from the player document and the units of the current week */
export function kabine(spieler, einheiten) {
	const punkte = saisonPunkte(spieler, einheiten);
	const position = spieler?.profil?.position ?? null;
	const gewaehlt = spieler?.kabine?.trikot ?? null;
	// highest rank the player had when choosing; a rank above it is "new"
	const stand = spieler?.kabine?.stand ?? gewaehlt;
	const an = ausgeruestet(gewaehlt, punkte);
	const hoechster = rangAus(punkte);
	return {
		punkte,
		punkteMax: PUNKTE_MAX,
		rang: hoechster,
		naechster: naechsterRang(punkte),
		ausgeruestet: { ...an, bild: kitFuer(an, position), figurKit: figurKit(an, position) },
		// a higher rank was unlocked since the player chose the jersey: offer it
		neuFrei:
			gewaehlt && RANG_IDS.indexOf(hoechster.id) > RANG_IDS.indexOf(stand) ? hoechster : null,
		raenge: RAENGE.map((r) => ({
			...r,
			bild: kitFuer(r, position),
			figurKit: figurKit(r, position),
			frei: punkte >= r.ab,
			fehlen: Math.max(0, r.ab - punkte)
		}))
	};
}
