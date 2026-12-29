import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { datumInZuerich, positionText } from '#lib/planung.js';
import { SPIELE, datumKurz } from '#lib/spielplan.js';
import { spotsVon } from '#lib/aufstellung.js';
import {
	ANTWORTEN,
	TRAINER_GEWICHT,
	TRAINERTEAM,
	berichtEingabe,
	berichtNachKorrektur,
	pruefeAnkuendigung,
	pruefeAufstellung,
	pruefeSpielbericht,
	pruefeZeitaenderung
} from '#lib/teamlogik.js';
import { aktuellesSpielId, rueckmeldungenFuer, spielTermin } from '#lib/server/team.js';
import { KONFLIKT, antwortBalken, erinnerungsText, revAus } from '#lib/trainerbereich.js';

// ARDOR XI (A5): trainer tools of the team area. Protected by hooks.server.js (/trainer/**: only with a
// valid trainer session; every action without it gets 403). Paket 16: trainer and co-trainer, same rights.

const MELDUNGEN = {
	aufgebot: 'Aufgebot gespeichert.',
	zeit: 'Neue Zeit gespeichert. Frühere Antworten müssen neu bestätigt werden.',
	ankuendigung: 'Ankündigung veröffentlicht.',
	veroeffentlicht: 'Aufstellung veröffentlicht. Die Spieler sehen sie jetzt.',
	entwurf: 'Entwurf gespeichert. Die Spieler sehen ihn noch nicht.',
	bericht: 'Spielbericht bestätigt. Er zählt in der Statistik.',
	'bericht-entwurf': 'Spielbericht als Entwurf gespeichert. Er zählt noch nicht.',
	'bericht-korrigiert':
		'Korrektur gespeichert. Der Bericht zählt erst wieder, wenn er neu bestätigt ist.',
	erinnert: 'Als erinnert markiert. Die App hat nichts verschickt.',
	stimme: 'Trainerstimme gespeichert (zählt doppelt, eine Stimme für Trainer und Co-Trainer).'
};

async function gewaehltesSpiel(url, cookies) {
	const gewuenscht = url.searchParams.get('spiel');
	if (gewuenscht && SPIELE.some((s) => s.id === gewuenscht)) return gewuenscht;
	// default: the game the selected player sees this week, else the next game
	const spieler = await db.getSpieler(cookies.get(SPIELER_COOKIE) ?? '');
	return aktuellesSpielId(aktuelleSaisonWoche(spieler), datumInZuerich()) ?? SPIELE[0].id;
}

export async function load({ url, cookies, locals }) {
	const spielId = await gewaehltesSpiel(url, cookies);
	const [termin, alleSpieler, aufstellung, berichte, live] = await Promise.all([
		spielTermin(spielId),
		db.getSpielerListe(),
		db.getAufstellung(spielId),
		db.getSpielberichte(),
		db.getLive(spielId)
	]);
	if (!termin || !alleSpieler || !berichte) error(503, DATEN_FEHLER);
	// Paket 16 (B1): one shared vote of trainer and co-trainer (an old vote of A2 counts too)
	const trainerGestimmt = await db.hatAbgestimmt(termin.terminId, TRAINERTEAM);
	const namen = Object.fromEntries(alleSpieler.map((s) => [s._id, s.name]));
	const rueck = await rueckmeldungenFuer(termin, { trainer: true });
	return {
		spiele: SPIELE.map((s) => ({ id: s.id, text: `${datumKurz(s.datum)} · ${s.gegner}` })),
		termin: {
			terminId: termin.terminId,
			gegner: termin.gegner,
			datum: termin.datum,
			zeit: termin.zeit,
			version: termin.version,
			aufgebot: termin.aufgebot ?? []
		},
		spieler: alleSpieler.map((s) => ({
			id: s._id,
			name: s.name,
			position: positionText(s.profil) ?? 'Position offen',
			gruppe: s.profil?.position ?? null
		})),
		antworten: ANTWORTEN,
		rueckmeldungen: rueck.liste.map((r) => ({ ...r, name: namen[r.spielerId] ?? '?' })),
		zusammenfassung: rueck.zusammenfassung,
		balken: termin.aufgebot?.length ? antwortBalken(rueck.zusammenfassung) : null,
		formation: aufstellung?.entwurf?.formation ?? '4-3-3',
		spots: spotsVon(aufstellung?.entwurf?.formation).map((s) => ({ id: s.id, kurz: s.kurz })),
		entwurf: aufstellung?.entwurf ?? null,
		veroeffentlichtAm: aufstellung?.veroeffentlicht?.am ?? null,
		bericht: berichte.find((b) => b.terminId === spielId) ?? null,
		// starting eleven of the published line-up as a suggestion for the report
		vorschlagElf: Object.values(aufstellung?.veroeffentlicht?.spots ?? {}),
		// Paket 29: a finished live game can be taken over instead of typing everything again
		liveBeendet: live?.status === 'beendet',
		vorbei: termin.datum <= datumInZuerich(),
		trainerGestimmt,
		// Paket 16 (B3): open replies with the prepared reminder (copy text, nothing is sent)
		erinnerung: {
			offen: rueck.zusammenfassung.offenIds.map((id) => ({
				id,
				name: namen[id] ?? '?',
				erinnertAm: termin.erinnert?.[id] ?? null
			})),
			text: erinnerungsText(
				termin,
				rueck.zusammenfassung.offenIds.map((id) => namen[id] ?? '?')
			)
		},
		rolle: locals.trainer?.name ?? null,
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

// the section that stays open after saving (Paket 23: the page is split into sections)
const TEIL = {
	aufgebot: 'aufgebot',
	zeit: 'zeit',
	ankuendigung: 'ankuendigung',
	veroeffentlicht: 'aufstellung',
	entwurf: 'aufstellung',
	erinnert: 'erinnern',
	stimme: 'trainerstimme'
};
const zurueck = (spielId, meldung) =>
	redirect(
		303,
		`/trainer/team?spiel=${spielId}&meldung=${meldung}&teil=${TEIL[meldung] ?? 'bericht'}`
	);

async function spielAusFormular(daten) {
	const spielId = String(daten.get('spiel') ?? '');
	return SPIELE.some((s) => s.id === spielId) ? spielTermin(spielId) : null;
}

export const actions = {
	aufgebot: async ({ request }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const ids = new Set(((await db.getSpielerListe()) ?? []).map((s) => s._id));
		const gewaehlt = [...new Set(daten.getAll('spieler').map(String))].filter((id) => ids.has(id));
		if (!(await db.setzeAufgebot(termin.terminId, gewaehlt))) {
			return fail(500, { fehler: 'Das Aufgebot konnte nicht gespeichert werden.' });
		}
		zurueck(termin.terminId, 'aufgebot');
	},

	zeit: async ({ request }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const { gueltig, zeit, grund, fehler } = pruefeZeitaenderung(daten);
		if (!gueltig) return fail(400, { fehler });
		if (zeit === termin.zeit) return fail(400, { fehler: 'Das ist schon die aktuelle Zeit.' });
		if (!(await db.aendereSpielzeit(termin.terminId, termin.zeit, zeit, grund))) {
			return fail(500, { fehler: 'Die Änderung konnte nicht gespeichert werden.' });
		}
		zurueck(termin.terminId, 'zeit');
	},

	ankuendigung: async ({ request }) => {
		const daten = await request.formData();
		const { gueltig, ankuendigung, fehler } = pruefeAnkuendigung(daten);
		if (!gueltig) return fail(400, { fehler });
		if (!(await db.erstelleAnkuendigung(ankuendigung))) {
			return fail(500, { fehler: 'Die Ankündigung konnte nicht gespeichert werden.' });
		}
		const termin = await spielAusFormular(daten);
		zurueck(termin?.terminId ?? SPIELE[0].id, 'ankuendigung');
	},

	// Paket 16 (decision 2a/4): saved only if nobody changed the draft meanwhile; on a conflict the
	// entered values come back with the current version, so a second click overwrites knowingly.
	aufstellung: async ({ request, locals }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const { gueltig, entwurf, fehler } = pruefeAufstellung(daten, termin.aufgebot ?? []);
		if (!gueltig) return fail(400, { fehler });
		// players who said no are not shown on the bench (same rule as the tactics board)
		const rueck = await rueckmeldungenFuer(termin, { trainer: true });
		const abgesagt = new Set(
			(rueck.liste ?? []).filter((r) => r.antwort === 'abwesend').map((r) => r.spielerId)
		);
		entwurf.bank = entwurf.bank.filter((id) => !abgesagt.has(id));
		const rev = revAus(daten);
		const von = locals.trainer?.rolle ?? null;
		const ergebnis = await db.speichereAufstellungMitVersion(termin.terminId, entwurf, rev, von);
		if (ergebnis === 'konflikt') {
			const aktuell = await db.getAufstellung(termin.terminId);
			return fail(409, {
				fehler: KONFLIKT,
				aufstellungEingabe: entwurf,
				aufstellungRev: aktuell?.entwurf?.rev ?? 0
			});
		}
		if (!ergebnis) return fail(500, { fehler: 'Die Aufstellung konnte nicht gespeichert werden.' });
		if (daten.get('veroeffentlichen') === 'ja') {
			const ok = await db.veroeffentlicheAufstellungMitVersion(termin.terminId, rev + 1, von);
			if (ok === 'konflikt') return fail(409, { fehler: KONFLIKT });
			if (!ok) return fail(500, { fehler: 'Die Aufstellung konnte nicht veröffentlicht werden.' });
			zurueck(termin.terminId, 'veroeffentlicht');
		}
		zurueck(termin.terminId, 'entwurf');
	},

	// Paket 16 (decision 2a/5): a confirmed report that is corrected loses its confirmation and must be
	// confirmed again (bestaetigen); one report per game, so the statistics never count it twice.
	bericht: async ({ request, locals }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const liste = (await db.getSpielerListe()) ?? [];
		const namen = Object.fromEntries(liste.map((s) => [s._id, s.name]));
		const { gueltig, bericht, fehler } = pruefeSpielbericht(daten, Object.keys(namen), {
			name: (id) => namen[id] ?? 'Ein Spieler'
		});
		if (!gueltig) {
			return fail(400, {
				fehler,
				berichtEingabe: berichtEingabe(daten),
				berichtRev: revAus(daten)
			});
		}
		const alt = ((await db.getSpielberichte()) ?? []).find((b) => b.terminId === termin.terminId);
		const neu = berichtNachKorrektur(alt, bericht);
		const ergebnis = await db.speichereSpielberichtMitVersion(
			termin.terminId,
			neu,
			revAus(daten),
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'konflikt') {
			return fail(409, { fehler: KONFLIKT, berichtEingabe: bericht, berichtRev: alt?.rev ?? 0 });
		}
		if (!ergebnis)
			return fail(500, { fehler: 'Der Spielbericht konnte nicht gespeichert werden.' });
		zurueck(
			termin.terminId,
			neu.korrigiert ? 'bericht-korrigiert' : neu.bestaetigt ? 'bericht' : 'bericht-entwurf'
		);
	},

	bestaetigen: async ({ request, locals }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const ergebnis = await db.bestaetigeSpielbericht(
			termin.terminId,
			revAus(daten),
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'konflikt') return fail(409, { fehler: KONFLIKT });
		if (!ergebnis) return fail(500, { fehler: 'Der Bericht konnte nicht bestätigt werden.' });
		zurueck(termin.terminId, 'bericht');
	},

	// Paket 16 (B3): reminder only PREPARED: the trainer copies the text into the team chat and marks
	// who was reminded. The app sends nothing.
	erinnern: async ({ request }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const rueck = await rueckmeldungenFuer(termin, { trainer: true });
		const offen = new Set(rueck.zusammenfassung.offenIds);
		const ids = daten
			.getAll('spieler')
			.map(String)
			.filter((id) => offen.has(id));
		if (!ids.length)
			return fail(400, { fehler: 'Bitte wähle mindestens einen Spieler mit offener Antwort.' });
		if (!(await db.markiereErinnert(termin.terminId, ids))) {
			return fail(500, { fehler: 'Die Markierung konnte nicht gespeichert werden.' });
		}
		zurueck(termin.terminId, 'erinnert');
	},

	trainerstimme: async ({ request, locals }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const fuer = String(daten.get('fuer') ?? '');
		const kandidaten = termin.aufgebot ?? ((await db.getSpielerListe()) ?? []).map((s) => s._id);
		if (!kandidaten.includes(fuer)) return fail(400, { fehler: 'Bitte wähle einen Spieler.' });
		const ergebnis = await db.gibStimme(
			termin.terminId,
			TRAINERTEAM,
			fuer,
			TRAINER_GEWICHT,
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'vorhanden')
			return fail(409, {
				fehler:
					'Die Trainerstimme ist schon abgegeben (Trainer und Co-Trainer haben zusammen eine Stimme).'
			});
		if (!ergebnis) return fail(500, { fehler: 'Die Stimme konnte nicht gespeichert werden.' });
		zurueck(termin.terminId, 'stimme');
	}
};
