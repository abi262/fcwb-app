// ARDOR XI (A5, design draft Paket 12 «Team»): rules of the team area as pure functions, unit-tested.
// The routes use them on the server; nothing here trusts a value from the browser.
//  - Team training is for everyone automatically; a game only for the players the trainer called up.
//  - Replies: dabei, verspätet (with time), unsicher, abwesend (with a reason). The reason is visible
//    to trainers only (never in team data), also never injury details as free text.
//  - A changed appointment raises the version: earlier replies must be confirmed again.
//  - In the study version SpielerPlus stays binding (Paket 09 part 7): the app replies are a preview.
import { FORMATIONEN, STANDARD_FORMATION, spotsVon } from '#lib/aufstellung.js';
import { MAX_MINUTE, REGULAERE_SPIELZEIT, spieleDurch } from '#lib/spielminuten.js';

export const ANTWORTEN = {
	dabei: 'Dabei',
	verspaetet: 'Verspätet',
	unsicher: 'Unsicher',
	abwesend: 'Abwesend'
};

// Reasons from the design draft; no free text, so no health details end up in the app
export const GRUENDE = {
	privat: 'Privater Termin',
	arbeit: 'Arbeit',
	persoenlich: 'Persönlich klären',
	gesundheit: 'Gesundheit (ohne Details)'
};

export const REAKTIONEN = ['👍', '💪', '🔥', '❓'];

export const ANERKENNUNGEN = {
	einsatz: 'Starker Einsatz',
	teamplay: 'Teamplay',
	fortschritt: 'Fortschritt',
	vorbild: 'Vorbild im Training'
};

// Proposal Paket 09 part 6: at least 5 player votes, the vote of the head coach counts twice
export const MIN_SPIELERSTIMMEN = 5;
export const TRAINER_GEWICHT = 2;

// Paket 16 (B1): trainer and co-trainer share ONE vote per game (same rights, never twice the weight).
// The voter key of that vote is "trainerteam"; votes saved before Paket 16 used "trainer" and count as the
// same vote (db.js migrates them before a new trainer vote, so the unique index covers both).
export const TRAINERTEAM = 'trainerteam';
export const ALTE_TRAINERSCHLUESSEL = ['trainer'];

/** All voter keys that mean the same voter (the trainer team includes the old key) */
export function waehlerSchluessel(waehler) {
	return waehler === TRAINERTEAM ? [TRAINERTEAM, ...ALTE_TRAINERSCHLUESSEL] : [waehler];
}

export const GRENZEN = {
	text: 500,
	frage: 120,
	option: 60,
	optionen: 4,
	hinweis: 300,
	aufgabe: 160
};

const text = (wert, max) =>
	String(wert ?? '')
		.trim()
		.slice(0, max);
const istUhrzeit = (wert) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(wert ?? ''));

/** May this player reply to the appointment? Team training: everybody. Game: only when called up. */
export function darfAntworten(termin, spielerId) {
	if (!termin || !spielerId) return false;
	if (termin.art === 'training') return true;
	return Array.isArray(termin.aufgebot) && termin.aufgebot.includes(spielerId);
}

/** Validate a reply from a form. returns: { gueltig, rueckmeldung?, fehler? } */
export function pruefeRueckmeldung(daten) {
	const antwort = String(daten.get('antwort') ?? '');
	if (!Object.hasOwn(ANTWORTEN, antwort))
		return { gueltig: false, fehler: 'Bitte wähle eine Antwort.' };
	const rueckmeldung = { antwort, uhrzeit: null, grund: null };
	if (antwort === 'verspaetet') {
		const uhrzeit = String(daten.get('uhrzeit') ?? '');
		if (!istUhrzeit(uhrzeit)) {
			return { gueltig: false, fehler: 'Bitte gib an, um welche Uhrzeit du ungefähr da bist.' };
		}
		rueckmeldung.uhrzeit = uhrzeit;
	}
	if (antwort === 'abwesend') {
		const grund = String(daten.get('grund') ?? '');
		if (!Object.hasOwn(GRUENDE, grund)) {
			return { gueltig: false, fehler: 'Bitte wähle einen Grund. Ihn sehen nur die Trainer.' };
		}
		rueckmeldung.grund = grund;
	}
	return { gueltig: true, rueckmeldung };
}

/** A reply as a viewer may see it: the reason only for trainers (and never for other players) */
export function sichtbareRueckmeldung(r, { trainer = false } = {}) {
	if (!r) return null;
	const { grund, ...rest } = r;
	return trainer ? { ...rest, grund: grund ?? null, grundLabel: GRUENDE[grund] ?? null } : rest;
}

/** Must the player confirm again after a change? (answered an older version) */
export function bestaetigungNoetig(r, version = 1) {
	return Boolean(r?.antwort) && (r.version ?? 1) < version;
}

/** Counts of the replies of the called-up players, plus who has not replied yet */
export function zusammenfassung(rueckmeldungen, aufgebot, version = 1) {
	const zaehler = { dabei: 0, verspaetet: 0, unsicher: 0, abwesend: 0, offen: 0, erneut: 0 };
	const nachSpieler = new Map((rueckmeldungen ?? []).map((r) => [r.spielerId, r]));
	const offenIds = [];
	for (const id of aufgebot ?? []) {
		const r = nachSpieler.get(id);
		if (!r?.antwort) {
			zaehler.offen++;
			offenIds.push(id);
		} else if (bestaetigungNoetig(r, version)) {
			zaehler.erneut++;
			offenIds.push(id);
		} else zaehler[r.antwort]++;
	}
	return { ...zaehler, offenIds };
}

/** Validate a new kick-off time with a short reason */
export function pruefeZeitaenderung(daten) {
	const zeit = String(daten.get('zeit') ?? '');
	const grund = text(daten.get('grund'), 120);
	if (!istUhrzeit(zeit)) return { gueltig: false, fehler: 'Bitte gib eine gültige Uhrzeit ein.' };
	if (!grund) return { gueltig: false, fehler: 'Bitte nenne kurz den Grund der Änderung.' };
	return { gueltig: true, zeit, grund };
}

/** Validate an announcement with an optional poll (2 – 4 options) */
export function pruefeAnkuendigung(daten) {
	const inhalt = text(daten.get('text'), GRENZEN.text);
	if (!inhalt) return { gueltig: false, fehler: 'Bitte schreibe einen Text.' };
	const frage = text(daten.get('frage'), GRENZEN.frage);
	const optionen = daten
		.getAll('option')
		.map((o) => text(o, GRENZEN.option))
		.filter(Boolean)
		.slice(0, GRENZEN.optionen);
	if (frage && optionen.length < 2) {
		return { gueltig: false, fehler: 'Eine Umfrage braucht mindestens zwei Antworten.' };
	}
	return {
		gueltig: true,
		ankuendigung: { text: inhalt, umfrage: frage ? { frage, optionen } : null }
	};
}

/** Results of a poll: votes per option (who voted is not shown) */
export function umfrageErgebnis(ankuendigung) {
	const optionen = ankuendigung?.umfrage?.optionen ?? [];
	const zaehler = optionen.map(() => 0);
	for (const wert of Object.values(ankuendigung?.stimmen ?? {})) {
		if (Number.isInteger(wert) && wert >= 0 && wert < zaehler.length) zaehler[wert]++;
	}
	return optionen.map((option, i) => ({ option, stimmen: zaehler[i] }));
}

/** Reactions as counts per symbol */
export function reaktionenZaehlen(reaktionen) {
	const zaehler = Object.fromEntries(REAKTIONEN.map((r) => [r, 0]));
	for (const r of Object.values(reaktionen ?? {})) if (r in zaehler) zaehler[r]++;
	return zaehler;
}

/** Validate a line-up draft: every spot at most one called-up player, nobody twice, bench rest */
export function pruefeAufstellung(daten, aufgebot) {
	// Paket 16 (B5): formation of the draft (4-3-3 by default, only the four known ones)
	const gewuenscht = String(daten.get('formation') ?? '');
	const formation = Object.hasOwn(FORMATIONEN, gewuenscht) ? gewuenscht : STANDARD_FORMATION;
	const SPOTS = spotsVon(formation);
	const erlaubt = new Set(aufgebot ?? []);
	const spots = {};
	const benutzt = new Set();
	for (const s of SPOTS) {
		const id = String(daten.get(`spot-${s.id}`) ?? '');
		if (!id) continue;
		if (!erlaubt.has(id))
			return { gueltig: false, fehler: 'Nur aufgebotene Spieler können spielen.' };
		if (benutzt.has(id))
			return { gueltig: false, fehler: 'Ein Spieler kann nur eine Position haben.' };
		benutzt.add(id);
		spots[s.id] = id;
	}
	const aufgaben = {};
	for (const s of SPOTS) {
		const a = text(daten.get(`aufgabe-${s.id}`), GRENZEN.aufgabe);
		if (a) aufgaben[s.id] = a;
	}
	return {
		gueltig: true,
		entwurf: {
			formation,
			spots,
			bank: [...erlaubt].filter((id) => !benutzt.has(id)),
			hinweis: text(daten.get('hinweis'), GRENZEN.hinweis),
			aufgaben
		}
	};
}

/** Validate a match report entered by the trainer. Events: "art:spielerId:minute" lines. */
export const EREIGNIS_ARTEN = {
	tor: 'Tor',
	assist: 'Assist',
	standard: 'Standard',
	defensiv: 'Defensivaktion'
};

const KARTEN_FARBEN = ['gelb', 'gelbrot', 'rot'];

/** Paket 23: rows of the form. The fields of one row have the same index in getAll(), so any number of
 *  goals, substitutions and cards can be entered. A completely empty row is ignored. */
function zeilen(daten, felder) {
	const spalten = felder.map((f) => daten.getAll(f).map((v) => String(v).trim()));
	const anzahl = Math.min(200, Math.max(0, ...spalten.map((s) => s.length)));
	return Array.from({ length: anzahl }, (_, i) => spalten.map((s) => s[i] ?? '')).filter((z) =>
		z.some(Boolean)
	);
}

/** The entered values of a report form as they are, to show them again after an error (nothing is lost) */
export function berichtEingabe(daten) {
	const feld = (name) => String(daten.get(name) ?? '');
	const alle = (felder, namen) =>
		zeilen(daten, felder).map((z) =>
			Object.fromEntries(namen.map((n, i) => [n, z[i] || undefined]))
		);
	return {
		toreFuer: feld('toreFuer'),
		toreGegen: feld('toreGegen'),
		spielende: feld('spielende'),
		tore: alle(['tor', 'tor-assist', 'tor-minute'], ['spielerId', 'assistId', 'minute']),
		startelf: daten.getAll('startelf').map(String),
		wechsel: alle(['wechsel-minute', 'wechsel-raus', 'wechsel-rein'], ['minute', 'raus', 'rein']),
		karten: alle(
			['karte-minute', 'karte-spieler', 'karte-farbe'],
			['minute', 'spielerId', 'farbe']
		),
		ereignisse: ['standard', 'defensiv'].flatMap((art) =>
			daten
				.getAll(art)
				.filter(Boolean)
				.map((id) => ({ art, spielerId: String(id) }))
		),
		minuten: Object.fromEntries(
			[...daten.entries()]
				.filter(([n, v]) => n.startsWith('minuten-') && v !== '')
				.map(([n, v]) => [n.slice(8), String(v)])
		),
		bestaetigt: daten.get('bestaetigt') === 'ja'
	};
}

/** Validate the match report. Playing minutes are calculated from the starting eleven, the substitutions,
 *  sendings-off and the final whistle; minutes by hand only count without a starting eleven (as before
 *  Paket 23). name: id → name for the messages. returns: { gueltig, bericht } or { gueltig, fehler } */
export function pruefeSpielbericht(daten, spielerIds, { name = () => 'Ein Spieler' } = {}) {
	const falsch = (fehler) => ({ gueltig: false, fehler });
	const zahl = (feld) => {
		const wert = String(daten.get(feld) ?? '').trim();
		const n = Number(wert);
		return wert && Number.isInteger(n) && n >= 0 && n <= 30 ? n : null;
	};
	const toreFuer = zahl('toreFuer');
	const toreGegen = zahl('toreGegen');
	if (toreFuer === null || toreGegen === null)
		return falsch('Bitte gib das Resultat mit ganzen Zahlen (0 – 30) ein.');

	const erlaubt = new Set(spielerIds);
	const fremd = (...ids) => ids.some((id) => id && !erlaubt.has(id));
	const UNBEKANNT = 'Unbekannter Spieler im Bericht.';
	const endeText = String(daten.get('spielende') ?? '').trim();
	const spielende = endeText ? Number(endeText) : REGULAERE_SPIELZEIT;
	if (!Number.isInteger(spielende) || spielende < 1 || spielende > MAX_MINUTE)
		return falsch(`Spielende bitte als ganze Zahl von 1 bis ${MAX_MINUTE}.`);
	const minute = (wert) => {
		const n = Number(wert);
		return wert !== '' && Number.isInteger(n) && n >= 1 && n <= spielende ? n : null;
	};

	// goals with an optional assist and minute
	const tore = [];
	const ereignisse = [];
	for (const [spielerId, assistId, min] of zeilen(daten, ['tor', 'tor-assist', 'tor-minute'])) {
		if (fremd(spielerId, assistId)) return falsch(UNBEKANNT);
		if (spielerId && spielerId === assistId)
			return falsch('Torschütze und Vorbereiter sind dieselbe Person.');
		if (min && minute(min) === null)
			return falsch(`Tor: Minute bitte von 1 bis ${spielende} (Spielende).`);
		const m = min ? { minute: minute(min) } : {};
		tore.push({
			spielerId: spielerId || null,
			assistId: assistId || null,
			minute: m.minute ?? null
		});
		if (spielerId) ereignisse.push({ art: 'tor', spielerId, ...m });
		if (assistId) ereignisse.push({ art: 'assist', spielerId: assistId, ...m });
	}
	if (tore.length > toreFuer) return falsch('Es sind mehr Torschützen als Tore eingetragen.');
	for (const art of ['assist', 'standard', 'defensiv']) {
		for (const id of daten.getAll(art).map(String).filter(Boolean)) {
			if (fremd(id)) return falsch(UNBEKANNT);
			ereignisse.push({ art, spielerId: id });
		}
	}
	if (ereignisse.filter((e) => e.art === 'assist').length > toreFuer)
		return falsch('Es sind mehr Vorlagen als Tore eingetragen.');

	// starting eleven, substitutions and cards
	const startelf = [...new Set(daten.getAll('startelf').map(String).filter(Boolean))];
	if (fremd(...startelf)) return falsch(UNBEKANNT);
	if (startelf.length > 11)
		return falsch(`In der Startelf stehen ${startelf.length} Spieler, erlaubt sind elf.`);
	const wechsel = [];
	for (const [min, raus, rein] of zeilen(daten, [
		'wechsel-minute',
		'wechsel-raus',
		'wechsel-rein'
	])) {
		if (fremd(raus, rein)) return falsch(UNBEKANNT);
		if (!raus || !rein) return falsch('Wechsel: Bitte wähle, wer raus- und wer reingeht.');
		if (minute(min) === null)
			return falsch(`Wechsel: Minute bitte von 1 bis ${spielende} (Spielende).`);
		wechsel.push({ minute: minute(min), raus, rein });
	}
	const karten = [];
	for (const [min, spielerId, farbe] of zeilen(daten, [
		'karte-minute',
		'karte-spieler',
		'karte-farbe'
	])) {
		// the colour always has a value, so a row without player and minute is empty
		if (!spielerId && !min) continue;
		if (fremd(spielerId)) return falsch(UNBEKANNT);
		if (!spielerId || !KARTEN_FARBEN.includes(farbe))
			return falsch('Karte: Bitte wähle Spieler und Karte.');
		if (minute(min) === null)
			return falsch(`Karte: Minute bitte von 1 bis ${spielende} (Spielende).`);
		karten.push({ minute: minute(min), spielerId, farbe });
	}

	let minuten = {};
	let minutenQuelle = 'unbekannt';
	const lauf = spieleDurch({
		startelf: startelf.length === 11 ? startelf : null,
		ereignisse: [
			...wechsel.map((w) => ({ art: 'wechsel', ...w })),
			...karten.map((k) => ({ art: 'karte', ...k }))
		],
		ende: spielende,
		name
	});
	if (lauf.fehler) return falsch(lauf.fehler);
	if (lauf.zuverlaessig) {
		minuten = lauf.minuten;
		minutenQuelle = 'berechnet';
	} else {
		for (const id of spielerIds) {
			const wert = daten.get(`minuten-${id}`);
			if (wert === null || wert === '') continue;
			const n = Number(wert);
			if (!Number.isInteger(n) || n < 0 || n > MAX_MINUTE)
				return falsch(`Spielminuten bitte als ganze Zahl von 0 bis ${MAX_MINUTE}.`);
			minuten[id] = n;
			minutenQuelle = 'hand';
		}
	}
	return {
		gueltig: true,
		bericht: {
			toreFuer,
			toreGegen,
			ereignisse,
			tore,
			startelf,
			wechsel,
			karten,
			spielende,
			minuten,
			minutenQuelle,
			minutenZuverlaessig: minutenQuelle === 'berechnet',
			bestaetigt: daten.get('bestaetigt') === 'ja'
		}
	};
}

/** Statistics from CONFIRMED match reports only, always with their basis.
 *  returns: { spiele, team: { toreFuer, toreGegen }, spieler: { id: { tor, assist, standard,
 *  defensiv, minuten, einsaetze } } } */
export function statistik(berichte) {
	// Paket 16 (decision 2a/5): one report per game. Should a game ever appear twice, only its newest
	// confirmed report counts, so a game never counts twice.
	const proSpiel = new Map();
	for (const b of berichte ?? []) {
		if (b.bestaetigt !== true) continue;
		const schluessel = b.terminId ?? Symbol('ohne-spiel');
		const alt = proSpiel.get(schluessel);
		if (!alt || new Date(b.gespeichertAm ?? 0) >= new Date(alt.gespeichertAm ?? 0))
			proSpiel.set(schluessel, b);
	}
	const bestaetigt = [...proSpiel.values()];
	const spieler = {};
	const von = (id) =>
		(spieler[id] ??= { tor: 0, assist: 0, standard: 0, defensiv: 0, minuten: 0, einsaetze: 0 });
	const team = { toreFuer: 0, toreGegen: 0 };
	for (const b of bestaetigt) {
		team.toreFuer += b.toreFuer ?? 0;
		team.toreGegen += b.toreGegen ?? 0;
		for (const e of b.ereignisse ?? []) if (e.art in EREIGNIS_ARTEN) von(e.spielerId)[e.art]++;
		for (const [id, m] of Object.entries(b.minuten ?? {})) {
			von(id).minuten += m;
			if (m > 0) von(id).einsaetze++;
		}
	}
	return { spiele: bestaetigt.length, team, spieler };
}

/** Player of the match (demo): weighted count without live interim results.
 *  returns: { gueltig, spielerStimmen, gewinner: [ids] (ties shared), punkte: { id: n } } */
export function abstimmungErgebnis(zettel, { min = MIN_SPIELERSTIMMEN } = {}) {
	const punkte = {};
	let spielerStimmen = 0;
	for (const z of zettel ?? []) {
		const gewicht = z.gewicht === TRAINER_GEWICHT ? TRAINER_GEWICHT : 1;
		if (gewicht === 1) spielerStimmen++;
		punkte[z.fuer] = (punkte[z.fuer] ?? 0) + gewicht;
	}
	const gueltig = spielerStimmen >= min;
	const max = Math.max(0, ...Object.values(punkte));
	const gewinner = gueltig ? Object.keys(punkte).filter((id) => punkte[id] === max) : [];
	return { gueltig, spielerStimmen, gewinner, punkte: gueltig ? punkte : {} };
}

/** Countdown to a game: { tage, stunden, minuten } or null when it started */
export function countdown(datum, zeit, jetzt = new Date()) {
	// Swiss local time of the kick-off; the offset is fixed by the date (winter +01, summer +02)
	const [j, m] = datum.split('-').map(Number);
	const sommer = m > 3 && m < 11; // Apr – Oct; the season games are in Feb, Apr – Jun
	const anpfiff = new Date(`${datum}T${zeit}:00${sommer ? '+02:00' : '+01:00'}`);
	const ms = anpfiff.getTime() - jetzt.getTime();
	if (!Number.isFinite(ms) || ms <= 0 || !j) return null;
	const minutenGesamt = Math.floor(ms / 60000);
	return {
		tage: Math.floor(minutenGesamt / 1440),
		stunden: Math.floor((minutenGesamt % 1440) / 60),
		minuten: minutenGesamt % 60
	};
}

// Paket 16 (decision 2a/5): a confirmed report that is corrected later must be confirmed again.
const inhalt = (b) =>
	JSON.stringify({
		toreFuer: b?.toreFuer ?? null,
		toreGegen: b?.toreGegen ?? null,
		ereignisse: [...(b?.ereignisse ?? [])]
			.map((e) => `${e.art}:${e.spielerId}:${e.minute ?? ''}`)
			.sort(),
		minuten: Object.entries(b?.minuten ?? {}).sort(([a], [c]) => a.localeCompare(c)),
		// Paket 23 (missing in older reports)
		startelf: [...(b?.startelf ?? [])].sort(),
		wechsel: (b?.wechsel ?? []).map((w) => `${w.minute}:${w.raus}:${w.rein}`),
		karten: (b?.karten ?? []).map((k) => `${k.minute}:${k.spielerId}:${k.farbe}`),
		spielende: b?.spielende ?? 90
	});

/** The report to save after a change. A confirmed report whose content changes loses the confirmation
 *  ("korrigiert", it stops counting until it is confirmed again); confirming happens in its own step.
 *  An unconfirmed report may be confirmed when it is saved (as before Paket 16). */
export function berichtNachKorrektur(alt, neu) {
	if (!alt?.bestaetigt) return { ...neu, korrigiert: false };
	if (inhalt(alt) === inhalt(neu)) return { ...neu, bestaetigt: true, korrigiert: false };
	return { ...neu, bestaetigt: false, korrigiert: true };
}
