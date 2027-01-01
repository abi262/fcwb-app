// Training plans by profile and position (README 4.1.2).
// Pure functions (no database, no SvelteKit), so they can be unit-tested and used by the seed script.
// Research and rules: docs/trainingsplaene-recherche.md
import { WOCHENTAGE } from './status.js';
// Paket 08: exercises that suit a position best (a proposal; time, level and place are checked first)
import positionsideen from '../../data/positionsideen.json' with { type: 'json' };

export const POSITION_LABEL = {
	torwart: 'Torwart',
	verteidigung: 'Verteidigung',
	mittelfeld: 'Mittelfeld/Zentrum',
	fluegel: 'Flügel',
	sturm: 'Sturm'
};

// Paket 21: optional role of a defender (profil.unterrolle). Older profiles have none and stay valid.
// Only a label and an order of suggestions: no other training rules, no weights.
export const UNTERROLLE_LABEL = { innen: 'Innen', aussen: 'Aussen', flexibel: 'Flexibel' };
const UNTERROLLE_TEXT = {
	innen: 'Innenverteidigung',
	aussen: 'Aussenverteidigung',
	flexibel: 'Verteidigung (flexibel)'
};

/** Position of a profile as text, with the role of a defender when it is known; null without position */
export function positionText(profil) {
	const label = POSITION_LABEL[profil?.position] ?? null;
	return (profil?.position === 'verteidigung' && UNTERROLLE_TEXT[profil.unterrolle]) || label;
}

export const ORT_LABEL = { gym: 'Gym (Abo)', zuhause: 'Zuhause', draussen: 'Draussen' };

// Short labels for a unit ("Ort" field of a unit)
export const ORT_KURZ = { gym: 'Gym', zuhause: 'Zuhause', draussen: 'Draussen' };

export const NIVEAU_LABEL = { einstieg: 'Einstieg', mittel: 'Mittel', fit: 'Fit' };
const NIVEAUS = Object.keys(NIVEAU_LABEL);

export const FOKUS_LABEL = {
	antritt: 'Antritt/Schnelligkeit',
	ausdauer: 'Ausdauer',
	'kraft-rumpf': 'Kraft/Rumpf',
	praevention: 'Verletzungsprävention',
	gemischt: 'Gemischt'
};

export const KATEGORIE_LABEL = {
	antritt: 'Antritt',
	ausdauer: 'Ausdauer',
	'kraft-rumpf': 'Kraft/Rumpf',
	praevention: 'Prävention'
};

const niveauIndex = (niveau) => NIVEAUS.indexOf(niveau);

// Does an exercise fit the profile? Place (no gym exercise without a gym subscription),
// level (at most the given level) and position ("alle" or the player's position).
export function passtZumProfil(uebung, profil, maxNiveau = profil.niveau, mitPosition = true) {
	const ortPasst = uebung.orte.some((ort) => profil.orte.includes(ort));
	const niveauPasst = niveauIndex(uebung.niveau) <= niveauIndex(maxNiveau);
	const positionPasst =
		!mitPosition ||
		uebung.positionen.includes('alle') ||
		uebung.positionen.includes(profil.position);
	return ortPasst && niveauPasst && positionPasst;
}

// Exercises of a category that fit the profile.
// Position-specific exercises come first; if none fits the position, any position is allowed (fallback).
// The level is capped by the phase (e.g. "mittel" in the foundation phase), but never below what exists.
// saison: only for the 12-week season templates (Paket 08) the available time and the position ideas
// are used, so plans already assigned with a 10-week template keep exactly their exercises.
export function passendeUebungen(
	uebungen,
	profil,
	kategorie,
	phasenNiveau = 'fit',
	{ saison = false } = {}
) {
	const maxNiveau = NIVEAUS[Math.min(niveauIndex(profil.niveau), niveauIndex(phasenNiveau))];
	const derKategorie = uebungen.filter((u) => u.kategorie === kategorie);
	const suche = (niveau, mitPosition) =>
		derKategorie.filter((u) => passtZumProfil(u, profil, niveau, mitPosition));

	let liste = suche(maxNiveau, true);
	if (liste.length === 0) liste = suche(profil.niveau, true);
	if (liste.length === 0) liste = suche(profil.niveau, false);

	// Available time per unit (player card, optional): only exercises that fit into it.
	// If nothing fits, the list stays empty: the app then shows a clear choice instead of a unit.
	if (saison && profil.zeit) liste = liste.filter((u) => u.dauer <= profil.zeit);

	// Ideas for the position first (Paket 08), then the more specific exercises:
	// the fewer positions an exercise is meant for, the more specific it is ("alle" = least specific)
	const ideen = saison ? (positionsideen.ideen[profil.position] ?? []) : [];
	const rang = (u) =>
		(ideen.includes(u.id) ? 0 : 100) + (u.positionen.includes('alle') ? 99 : u.positionen.length);
	return liste.toSorted((a, b) => rang(a) - rang(b));
}

// Profile used for planning: the training profile plus the time per unit from the player card (optional)
export function planProfil(spieler) {
	if (!spieler?.profil) return null;
	const zeit = Number(spieler.karte?.zeit) || null;
	return zeit ? { ...spieler.profil, zeit } : spieler.profil;
}

// Category of a slot in a week: fixed, or rotating week by week (kategorien: [...])
export function slotKategorie(slot, wocheNr) {
	if (Array.isArray(slot.kategorien) && slot.kategorien.length > 0) {
		return slot.kategorien[(wocheNr - 1) % slot.kategorien.length];
	}
	return slot.kategorie;
}

// Phase of a plan week (1-based), or null outside the plan
export function phaseFuerWoche(vorlage, wocheNr) {
	return vorlage.phasen.find((p) => wocheNr >= p.von && wocheNr <= p.bis) ?? null;
}

// Duration in the deload week: shorter (rounded to 5 minutes, at least 10)
function angepassteDauer(dauer, umfang) {
	if (umfang >= 1) return dauer;
	return Math.max(10, Math.round((dauer * umfang) / 5) * 5);
}

// Plan one week of a template for a profile.
// Rotation: the choice moves on by one exercise per week (fixed rule, no randomness), and the same
// exercise is not used twice in a week. Trainer changes (plan.anpassungen / plan.extras) win.
// returns: [{ slot, wochentag, kategorie, uebung (or null if nothing fits), dauer, phase, extra }]
export function planWoche(vorlage, profil, uebungen, wocheNr, plan = {}) {
	const phase = phaseFuerWoche(vorlage, wocheNr);
	if (!phase) return [];
	const nachId = new Map(uebungen.map((u) => [u.id, u]));
	const benutzt = new Set();

	const geplant = phase.slots.map((slot, index) => {
		const key = `${slot.tag}-${index}`;
		const kategorie = slotKategorie(slot, wocheNr);
		const anpassung = (plan.anpassungen ?? []).find((a) => a.woche === wocheNr && a.slot === key);
		let uebung = anpassung ? (nachId.get(anpassung.uebungId) ?? null) : null;
		if (!uebung) {
			const kandidaten = passendeUebungen(uebungen, profil, kategorie, phase.maxNiveau, {
				saison: vorlage.saisonplan === true
			});
			for (let i = 0; i < kandidaten.length && !uebung; i++) {
				const k = kandidaten[(wocheNr - 1 + index + i) % kandidaten.length];
				if (!benutzt.has(k.id)) uebung = k;
			}
		}
		if (uebung) benutzt.add(uebung.id);
		return {
			slot: key,
			wochentag: slot.tag,
			kategorie,
			uebung,
			dauer: uebung ? angepassteDauer(uebung.dauer, phase.umfang) : 0,
			phase: phase.name,
			phasenHinweis: phase.hinweis ?? '',
			freiwillig: slot.freiwillig === true,
			extra: false
		};
	});

	const extras = (plan.extras ?? [])
		.filter((e) => e.woche === wocheNr && nachId.has(e.uebungId))
		.map((e, index) => {
			const uebung = nachId.get(e.uebungId);
			return {
				slot: `extra-${e.tag}-${index}`,
				wochentag: e.tag,
				kategorie: uebung.kategorie,
				uebung,
				dauer: angepassteDauer(uebung.dauer, phase.umfang),
				phase: phase.name,
				phasenHinweis: phase.hinweis ?? '',
				freiwillig: false,
				extra: true
			};
		});

	return [...geplant, ...extras].sort(
		(a, b) => WOCHENTAGE.indexOf(a.wochentag) - WOCHENTAGE.indexOf(b.wochentag)
	);
}

// Weekly slots that stay empty although they are not voluntary, and what the player can change (KE-1).
// A reason is only named if changing it fills at least one gap: first the time per unit, then the
// places. "plan": neither helps (e.g. the old plan "antritt" for beginners).
// returns: { anzahl, grund: 'zeit' | 'ort' | 'plan' | null }
export function planLuecken(slots, vorlage, profil, uebungen, wocheNr, plan = {}) {
	const zaehle = (liste) => liste.filter((s) => !s.uebung && !s.freiwillig).length;
	const anzahl = zaehle(slots);
	if (!anzahl) return { anzahl: 0, grund: null };
	const hilft = (aenderung) =>
		zaehle(planWoche(vorlage, { ...profil, ...aenderung }, uebungen, wocheNr, plan)) < anzahl;
	if (profil.zeit && hilft({ zeit: null })) return { anzahl, grund: 'zeit' };
	return { anzahl, grund: hilft({ orte: Object.keys(ORT_LABEL) }) ? 'ort' : 'plan' };
}

// Turn a planned slot into a unit document (same fields as a unit planned by hand)
export function einheitAusSlot(slot, profil, { spielerId, woche, reihenfolge = 1 }) {
	const u = slot.uebung;
	const ort = u.orte.find((o) => profil.orte.includes(o)) ?? u.orte[0];
	const entlastung = slot.phase === 'Entlastung';
	const hinweis = slot.phasenHinweis
		? `${slot.phasenHinweis} ${u.hinweis}`
		: entlastung
			? `Entlastungswoche: kürzer als sonst, aber mit voller Qualität. ${u.hinweis}`
			: u.hinweis;
	return {
		spielerId,
		woche,
		herkunft: 'plan',
		slot: slot.slot,
		uebungId: u.id,
		titel: u.name,
		wochentag: slot.wochentag,
		reihenfolge,
		dauer: slot.dauer,
		ort: ORT_KURZ[ort],
		material: u.material,
		ziel: u.ziel,
		schritte: u.schritte,
		hinweis,
		quelle: u.quelle,
		phase: slot.phase,
		// voluntary second unit (Paket 08): not part of the weekly target, gives no extra reward
		...(slot.freiwillig ? { freiwillig: true } : {})
	};
}

// Suggest a template for the player's focus (the trainer decides).
// Since Paket 08 the 12-week season templates come first; the 10-week templates stay for old plans.
export function vorlageVorschlagen(vorlagen, profil) {
	const sortiert = vorlagen.toSorted((a, b) => (b.saisonplan ? 1 : 0) - (a.saisonplan ? 1 : 0));
	return sortiert.find((v) => v.fokus.includes(profil?.fokus)) ?? sortiert[0] ?? null;
}

//////////////////////////////////////////
// Dates (strings "YYYY-MM-DD", computed in UTC so that time zones do not matter)
//////////////////////////////////////////

// Today's date in Switzerland as "YYYY-MM-DD" (the Netlify server runs in UTC)
export function datumInZuerich(datum = new Date()) {
	return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich' }).format(datum);
}

const alsUtc = (iso) => new Date(`${iso}T00:00:00Z`);
const alsIso = (date) => date.toISOString().slice(0, 10);

// Monday of the week of a date
export function montagVon(iso) {
	const d = alsUtc(iso);
	const tag = (d.getUTCDay() + 6) % 7; // Monday = 0
	d.setUTCDate(d.getUTCDate() - tag);
	return alsIso(d);
}

export function plusTage(iso, tage) {
	const d = alsUtc(iso);
	d.setUTCDate(d.getUTCDate() + tage);
	return alsIso(d);
}

// ISO week, e.g. "2026-W50" (the week belongs to the year of its Thursday)
export function isoWoche(iso) {
	const donnerstag = alsUtc(plusTage(montagVon(iso), 3));
	const jahr = donnerstag.getUTCFullYear();
	const ersterJanuar = Date.UTC(jahr, 0, 1);
	const nr = Math.floor((donnerstag - ersterJanuar) / 86400000 / 7) + 1;
	return `${jahr}-W${String(nr).padStart(2, '0')}`;
}

// Week number within a plan that started on the Monday `start` (1 = first week).
// Can be < 1 (not started yet) or > the plan length (finished).
export function planWochenNr(start, heuteIso) {
	const tage = Math.round((alsUtc(montagVon(heuteIso)) - alsUtc(start)) / 86400000);
	return Math.floor(tage / 7) + 1;
}

export function istMontag(iso) {
	return /^\d{4}-\d{2}-\d{2}$/.test(iso) && montagVon(iso) === iso;
}
