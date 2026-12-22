import { BEWERTUNG_LABEL, ERSATZ_ART_LABEL, WOCHENTAGE } from '#lib/status.js';
import {
	FOKUS_LABEL,
	NIVEAU_LABEL,
	ORT_LABEL,
	POSITION_LABEL,
	UNTERROLLE_LABEL,
	istMontag
} from '#lib/planung.js';

// Read a text field from the form and remove spaces at the beginning/end
function text(formData, name) {
	return (formData.get(name) ?? '').toString().trim();
}

// Empty form values (used for the "create" page)
export const LEERE_WERTE = {
	titel: '',
	wochentag: '',
	dauer: '',
	ort: '',
	material: '',
	ziel: '',
	schritt1: '',
	schritt2: '',
	schritt3: '',
	hinweis: ''
};

// Convert a unit from the database into form values (used for the "edit" page)
export function einheitZuWerten(einheit) {
	return {
		titel: einheit.titel ?? '',
		wochentag: einheit.wochentag ?? '',
		dauer: String(einheit.dauer ?? ''),
		ort: einheit.ort ?? '',
		material: einheit.material ?? '',
		ziel: einheit.ziel ?? '',
		schritt1: einheit.schritte?.[0] ?? '',
		schritt2: einheit.schritte?.[1] ?? '',
		schritt3: einheit.schritte?.[2] ?? '',
		hinweis: einheit.hinweis ?? ''
	};
}

// Validate the unit form on the server.
// returns: { werte, fehler, einheit, gueltig }
//  - werte:  what the user entered (to show it again after an error)
//  - fehler: error message per field (German, shown below the field)
//  - einheit: cleaned object ready to be saved in MongoDB
export function pruefeEinheit(formData) {
	const werte = {};
	for (const feld of Object.keys(LEERE_WERTE)) {
		werte[feld] = text(formData, feld);
	}

	const fehler = {};

	if (werte.titel.length < 3) {
		fehler.titel = 'Bitte gib einen Titel mit mindestens 3 Zeichen ein.';
	} else if (werte.titel.length > 60) {
		fehler.titel = 'Der Titel darf höchstens 60 Zeichen lang sein.';
	}

	if (!WOCHENTAGE.includes(werte.wochentag)) {
		fehler.wochentag = 'Bitte wähle einen Wochentag.';
	}

	const dauer = Number(werte.dauer);
	if (werte.dauer === '' || !Number.isInteger(dauer) || dauer < 5 || dauer > 120) {
		fehler.dauer = 'Bitte gib eine ganze Zahl zwischen 5 und 120 Minuten ein.';
	}

	if (werte.ort.length === 0) {
		fehler.ort = 'Bitte gib an, wo die Einheit stattfindet (z. B. Zuhause).';
	} else if (werte.ort.length > 40) {
		fehler.ort = 'Der Ort darf höchstens 40 Zeichen lang sein.';
	}

	if (werte.material.length > 60) {
		fehler.material = 'Das Material darf höchstens 60 Zeichen lang sein.';
	}

	if (werte.ziel.length < 5) {
		fehler.ziel = 'Bitte beschreibe kurz, was die Einheit bringen soll.';
	} else if (werte.ziel.length > 200) {
		fehler.ziel = 'Das Ziel darf höchstens 200 Zeichen lang sein.';
	}

	const schritte = [werte.schritt1, werte.schritt2, werte.schritt3].filter((s) => s.length > 0);
	if (schritte.length === 0) {
		fehler.schritt1 = 'Bitte gib mindestens einen Schritt an.';
	}
	for (const feld of ['schritt1', 'schritt2', 'schritt3']) {
		if (werte[feld].length > 150) {
			fehler[feld] = 'Ein Schritt darf höchstens 150 Zeichen lang sein.';
		}
	}

	if (werte.hinweis.length > 200) {
		fehler.hinweis = 'Der Hinweis darf höchstens 200 Zeichen lang sein.';
	}

	const einheit = {
		titel: werte.titel,
		wochentag: werte.wochentag,
		dauer,
		ort: werte.ort,
		material: werte.material || 'Kein Material',
		ziel: werte.ziel,
		schritte,
		hinweis: werte.hinweis
	};

	return { werte, fehler, einheit, gueltig: Object.keys(fehler).length === 0 };
}

// Own activity instead of the planned unit (README 4.1.1)
// Actual training time after the timer (README 4.1.10): whole minutes 1 … 240.
// Only the minutes really trained count (breaks are not part of it).
// returns: { gueltig, werte, fehler, minuten }
export function pruefeIstDauer(formData) {
	const werte = { minuten: String(formData.get('minuten') ?? '').trim() };
	const fehler = {};
	const minuten = Number(werte.minuten);
	if (werte.minuten === '' || !Number.isInteger(minuten) || minuten < 1 || minuten > 240) {
		fehler.minuten = 'Bitte gib die trainierten Minuten als ganze Zahl zwischen 1 und 240 ein.';
	}
	const gueltig = Object.keys(fehler).length === 0;
	return { gueltig, werte, fehler, minuten: gueltig ? minuten : null };
}

export const LEERER_ERSATZ = { art: '', artText: '', dauer: '', notiz: '' };

// returns: { werte, fehler, ersatz, gueltig } (same pattern as pruefeEinheit)
export function pruefeErsatz(formData) {
	const werte = {};
	for (const feld of Object.keys(LEERER_ERSATZ)) {
		werte[feld] = text(formData, feld);
	}
	const fehler = {};

	if (!Object.hasOwn(ERSATZ_ART_LABEL, werte.art)) {
		fehler.art = 'Bitte wähle, was du gemacht hast.';
	} else if (werte.art === 'andere') {
		if (werte.artText.length < 3) {
			fehler.artText = 'Bitte beschreibe kurz, was du gemacht hast (mind. 3 Zeichen).';
		} else if (werte.artText.length > 40) {
			fehler.artText = 'Die Beschreibung darf höchstens 40 Zeichen lang sein.';
		}
	}

	const dauer = Number(werte.dauer);
	if (werte.dauer === '' || !Number.isInteger(dauer) || dauer < 5 || dauer > 300) {
		fehler.dauer = 'Bitte gib eine ganze Zahl zwischen 5 und 300 Minuten ein.';
	}

	if (werte.notiz.length > 200) {
		fehler.notiz = 'Die Notiz darf höchstens 200 Zeichen lang sein.';
	}

	const ersatz = {
		art: werte.art,
		...(werte.art === 'andere' ? { artText: werte.artText } : {}),
		dauer,
		notiz: werte.notiz
	};
	return { werte, fehler, ersatz, gueltig: Object.keys(fehler).length === 0 };
}

// Feedback on a completed unit: "zu leicht / passend / zu schwer" + optional comment
// returns: { werte, fehler, feedback, gueltig }
export function pruefeFeedback(formData) {
	const werte = { bewertung: text(formData, 'bewertung'), kommentar: text(formData, 'kommentar') };
	const fehler = {};

	if (!Object.hasOwn(BEWERTUNG_LABEL, werte.bewertung)) {
		fehler.bewertung = 'Bitte wähle, wie die Übung für dich war.';
	}
	if (werte.kommentar.length > 200) {
		fehler.kommentar = 'Der Kommentar darf höchstens 200 Zeichen lang sein.';
	}

	const feedback = { bewertung: werte.bewertung, kommentar: werte.kommentar };
	return { werte, fehler, feedback, gueltig: Object.keys(fehler).length === 0 };
}

// Player profile (README 4.1.2): position, places/equipment (several), level, focus
// unterrolle (Paket 21): optional, only for defenders
export const LEERES_PROFIL = { position: '', unterrolle: '', orte: [], niveau: '', fokus: '' };

export function profilZuWerten(profil) {
	return profil ? { ...LEERES_PROFIL, ...profil, orte: [...(profil.orte ?? [])] } : LEERES_PROFIL;
}

// returns: { werte, fehler, profil, gueltig }
export function pruefeProfil(formData) {
	const werte = {
		position: text(formData, 'position'),
		unterrolle: text(formData, 'unterrolle'),
		orte: formData.getAll('orte').map((o) => o.toString()),
		niveau: text(formData, 'niveau'),
		fokus: text(formData, 'fokus')
	};
	const fehler = {};

	if (!Object.hasOwn(POSITION_LABEL, werte.position)) {
		fehler.position = 'Bitte wähle deine Position.';
	}
	const orte = [...new Set(werte.orte)].filter((o) => Object.hasOwn(ORT_LABEL, o));
	if (orte.length === 0 || orte.length !== werte.orte.length) {
		fehler.orte = 'Bitte wähle mindestens einen Ort, an dem du trainieren kannst.';
	}
	if (!Object.hasOwn(NIVEAU_LABEL, werte.niveau)) {
		fehler.niveau = 'Bitte wähle dein Fitnessniveau.';
	}
	if (!Object.hasOwn(FOKUS_LABEL, werte.fokus)) {
		fehler.fokus = 'Bitte wähle, woran du arbeiten möchtest.';
	}

	const profil = { position: werte.position, orte, niveau: werte.niveau, fokus: werte.fokus };
	// Saving replaces the whole profile, so another position also removes an earlier defender role
	if (werte.position === 'verteidigung' && werte.unterrolle) {
		if (Object.hasOwn(UNTERROLLE_LABEL, werte.unterrolle)) profil.unterrolle = werte.unterrolle;
		else fehler.position = 'Diese Rolle in der Abwehr gibt es nicht. Bitte wähle nochmals.';
	}
	return { werte, fehler, profil, gueltig: Object.keys(fehler).length === 0 };
}

// Trainer assigns a template; start is the Monday of the first plan week
// returns: { werte, fehler, plan, gueltig }
export function pruefePlanZuweisung(formData, vorlagen) {
	const werte = { vorlageId: text(formData, 'vorlageId'), start: text(formData, 'start') };
	const fehler = {};
	if (!vorlagen.some((v) => v.id === werte.vorlageId)) {
		fehler.vorlageId = 'Bitte wähle einen Plan.';
	}
	if (!istMontag(werte.start)) {
		fehler.start = 'Bitte wähle, ab welcher Woche der Plan gilt.';
	}
	const plan = { vorlageId: werte.vorlageId, start: werte.start, anpassungen: [], extras: [] };
	return { werte, fehler, plan, gueltig: Object.keys(fehler).length === 0 };
}

// Trainer replaces an exercise in a plan week or adds one
// ziel: a slot key ("Mo-0") of this week or "extra-Mo" / "extra-Mi" / ... (additional unit)
// returns: { werte, fehler, gueltig }
export function pruefeUebungWahl(formData, slots, uebungen) {
	const werte = { ziel: text(formData, 'ziel'), uebungId: text(formData, 'uebungId') };
	const fehler = {};
	const istExtra = /^extra-(Mo|Di|Mi|Do|Fr|Sa|So)$/.test(werte.ziel);
	if (!istExtra && !slots.some((s) => s.slot === werte.ziel && !s.extra)) {
		fehler.ziel = 'Bitte wähle, welche Übung du ersetzen oder an welchem Tag du ergänzen willst.';
	}
	if (!uebungen.some((u) => u.id === werte.uebungId)) {
		fehler.uebungId = 'Bitte wähle eine Übung aus der Liste.';
	}
	return { werte, fehler, istExtra, gueltig: Object.keys(fehler).length === 0 };
}
