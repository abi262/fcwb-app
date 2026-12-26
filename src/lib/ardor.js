// ARDOR XI (Pakete 13–15): one place that builds the player card from the EXISTING sources, so Heute,
// Profil, Kabine, Team and the PNG export show the same values and no second reward system exists:
// season points and rank → kabine.js, XP and level → belohnung.js, OVR → ovr.js (Paket 09),
// character → charaktere.js, appearance → aussehen.js. New player data lives in `spieler.ardor`
// (optional, old documents keep working):
//   ardor.charakter { haupttyp, nebentyp, ursprung, testAm, wiederholungen[] }
//   ardor.erwachen  { status: 'offen' | 'verschoben' | 'fertig', schritt, antworten[], aim }
//   ardor.aussehen  { figur, selbstGewaehlt }      ardor.pakt { besiegelt, am, art }
//   ardor.ziele     { haupt, neben[2] }             ardor.profil { spitzname, leitspruch, sichtbarkeit }
//   ardor.kabine    { aura: { haupt, neben }, effekte: 0 | 1 | 2, stand }    ardor.erfolge { id: { am } }
//   ardor.rangliste { an: boolean, seit: 'YYYY-MM-DD' } (Paket 25, default off, rangliste.js)
// Pure functions, unit-tested (ardor.test.js).
import { typVon } from '#lib/charaktere.js';
import { figurFuer } from '#lib/aussehen.js';
import { sichtbarkeitVon } from '#lib/sichtbarkeit.js';

/** Effect intensity: 0 = aus, 1 = dezent, 2 = episch. The device setting «reduce motion» always wins
 *  (handled in CSS and in the components). */
export const EFFEKTE = ['Aus', 'Dezent', 'Episch'];

export function effekteFuer(spieler) {
	const e = spieler?.ardor?.kabine?.effekte;
	return [0, 1, 2].includes(e) ? e : 2;
}

/** Aura: main type sets geometry and colour, an optional second type the accents. Default: the types of
 *  the personality test; without a test a neutral ice-blue aura. */
export function auraFuer(spieler) {
	const gespeichert = spieler?.ardor?.kabine?.aura;
	const charakter = spieler?.ardor?.charakter;
	const haupt = typVon(gespeichert?.haupt) ?? typVon(charakter?.haupttyp);
	let neben =
		gespeichert && 'neben' in gespeichert ? typVon(gespeichert.neben) : typVon(charakter?.nebentyp);
	if (neben && haupt && neben.id === haupt.id) neben = null;
	return {
		haupt: haupt?.id ?? null,
		neben: neben?.id ?? null,
		farbe: haupt?.farbe ?? '#72eaff',
		akzent: neben?.farbe ?? haupt?.farbe ?? '#cfefff',
		ecken: haupt?.ecken ?? 6,
		name: haupt ? `${haupt.name} · ${haupt.aura}` : 'Eisblau',
		nebenName: neben ? `${neben.name} · ${neben.aura}` : null
	};
}

/** Character title and ability from the main type; without a test a neutral fallback */
export function charakterInfo(spieler) {
	const c = spieler?.ardor?.charakter;
	const haupt = typVon(c?.haupttyp);
	const neben = typVon(c?.nebentyp);
	return {
		getestet: Boolean(haupt),
		haupt,
		neben,
		titel: haupt?.titel ?? null,
		faehigkeit: haupt?.faehigkeit ?? null,
		leitsprueche: haupt?.leitsprueche ?? [],
		leitspruch: haupt ? haupt.leitsprueche[leitspruchIndex(spieler)] : null
	};
}

export function leitspruchIndex(spieler) {
	const i = spieler?.ardor?.profil?.leitspruch;
	return [0, 1, 2].includes(i) ? i : 0;
}

/** Name shown on the card: nickname if set, otherwise the name */
export function anzeigeName(spieler) {
	const s = String(spieler?.ardor?.profil?.spitzname ?? '').trim();
	return s || spieler?.name || '';
}

/** Server-side check of the nickname: optional, 2–20 letters, digits, spaces, dot, hyphen, apostrophe */
export function pruefeSpitzname(wert) {
	const s = String(wert ?? '').trim();
	if (s === '') return { gueltig: true, wert: '' };
	if (s.length < 2 || s.length > 20) {
		return { gueltig: false, fehler: 'Der Spitzname braucht 2 bis 20 Zeichen.' };
	}
	if (!/^[\p{L}\p{N} .'-]+$/u.test(s)) {
		return {
			gueltig: false,
			fehler: 'Bitte nur Buchstaben, Zahlen, Leerzeichen, Punkt oder Bindestrich.'
		};
	}
	return { gueltig: true, wert: s };
}

/** Codex review P3: one honest privacy note for every page that talks about private data. The study
 *  version has no personal accounts (anybody can pick any sample player), so no text may promise more. */
export const DATENSCHUTZ_HINWEIS =
	'Deine Ziele, Rückblicke und dein Pakt erscheinen nicht in der Teamansicht. Diese Studienversion verwendet Beispieldaten und besitzt noch keine persönlichen Spielerzugänge.';

/** Short text of the confirmed match statistics of one player, or null without any confirmed data.
 *  w: { einsaetze, tor, assist } from statistik() in teamlogik.js */
export function statistikText(w) {
	if (!w || (w.einsaetze ?? 0) + (w.tor ?? 0) + (w.assist ?? 0) === 0) return null;
	const teile = [];
	if (w.einsaetze) teile.push(`${w.einsaetze} ${w.einsaetze === 1 ? 'Einsatz' : 'Einsätze'}`);
	teile.push(`${w.tor ?? 0} ${w.tor === 1 ? 'Tor' : 'Tore'}`);
	teile.push(`${w.assist ?? 0} ${w.assist === 1 ? 'Assist' : 'Assists'}`);
	return teile.join(' · ');
}

/** The full card of a player (own view). Private data (goals, pact, reviews) is NOT part of it.
 *  quellen: { kabine (result of kabine()), level, ovr (result of ovrSimulation or null), positionLabel,
 *             statistik (text or null), trophaeen (number) } */
export function spielerKarte(spieler, quellen) {
	const c = charakterInfo(spieler);
	const k = quellen.kabine;
	return {
		name: anzeigeName(spieler),
		figur: figurFuer(spieler),
		position: quellen.positionLabel || null,
		titel: c.titel,
		faehigkeit: c.faehigkeit,
		leitspruch: c.leitspruch,
		rang: k ? `${k.rang.id} · ${k.rang.name}` : null,
		rangId: k?.rang.id ?? 'E',
		trikot: k?.ausgeruestet?.id ?? 'E',
		// goalkeepers: own colours for E and D. Only for the figure; a hidden position stays hidden (team)
		figurKit: k?.ausgeruestet?.figurKit ?? k?.ausgeruestet?.id ?? 'E',
		trikotName: k?.ausgeruestet?.name ?? null,
		level: quellen.level ? `Level ${quellen.level.nr} · ${quellen.level.name}` : null,
		ovr: quellen.ovr ? `${quellen.ovr.wert} OVR · Simulation` : null,
		trophaeen: quellen.trophaeen ? `${quellen.trophaeen} Trophäen` : null,
		statistik: quellen.statistik ?? null,
		aura: auraFuer(spieler)
	};
}

/** Settings of the team card (merged with the defaults) */
export function sichtbarkeitFuer(spieler) {
	return sichtbarkeitVon(spieler?.ardor?.profil?.sichtbarkeit);
}

/** State of «Das Erwachen» for invitations: never a disadvantage when skipped */
export function erwachenStatus(spieler) {
	const e = spieler?.ardor?.erwachen;
	if (spieler?.ardor?.charakter?.haupttyp || e?.status === 'fertig') return 'fertig';
	if (e?.status === 'verschoben') return 'verschoben';
	if (Array.isArray(e?.antworten) && e.antworten.length > 0) return 'begonnen';
	return 'offen';
}
