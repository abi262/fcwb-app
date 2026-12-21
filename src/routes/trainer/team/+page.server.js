import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { SPIELER_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { POSITION_LABEL, datumInZuerich } from '#lib/planung.js';
import { SPIELE, datumKurz } from '#lib/spielplan.js';
import { SPOTS } from '#lib/aufstellung.js';
import {
	ANTWORTEN,
	EREIGNIS_ARTEN,
	TRAINER_GEWICHT,
	TRAINERTEAM,
	pruefeAnkuendigung,
	pruefeAufstellung,
	pruefeSpielbericht,
	pruefeZeitaenderung
} from '#lib/teamlogik.js';
import { aktuellesSpielId, rueckmeldungenFuer, spielTermin } from '#lib/server/team.js';

// ARDOR XI (A5): trainer tools of the team area. Protected by hooks.server.js (/trainer/**: only with a
// valid trainer session; every action without it gets 403). One role «Trainer» in the study version.

const MELDUNGEN = {
	aufgebot: 'Aufgebot gespeichert.',
	zeit: 'Neue Zeit gespeichert. Frühere Antworten müssen neu bestätigt werden.',
	ankuendigung: 'Ankündigung veröffentlicht.',
	veroeffentlicht: 'Aufstellung veröffentlicht. Die Spieler sehen sie jetzt.',
	entwurf: 'Entwurf gespeichert. Die Spieler sehen ihn noch nicht.',
	bericht: 'Spielbericht bestätigt. Er zählt in der Statistik.',
	'bericht-entwurf': 'Spielbericht als Entwurf gespeichert. Er zählt noch nicht.',
	stimme: 'Trainerstimme gespeichert (zählt doppelt, eine Stimme für Trainer und Co-Trainer).'
};

async function gewaehltesSpiel(url, cookies) {
	const gewuenscht = url.searchParams.get('spiel');
	if (gewuenscht && SPIELE.some((s) => s.id === gewuenscht)) return gewuenscht;
	// default: the game the selected player sees this week, else the next game
	const spieler = await db.getSpieler(cookies.get(SPIELER_COOKIE) ?? '');
	return aktuellesSpielId(aktuelleSaisonWoche(spieler), datumInZuerich()) ?? SPIELE[0].id;
}

export async function load({ url, cookies }) {
	const spielId = await gewaehltesSpiel(url, cookies);
	const [termin, alleSpieler, aufstellung, berichte] = await Promise.all([
		spielTermin(spielId),
		db.getSpielerListe(),
		db.getAufstellung(spielId),
		db.getSpielberichte()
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
			position: POSITION_LABEL[s.profil?.position] ?? 'Position offen'
		})),
		antworten: ANTWORTEN,
		rueckmeldungen: rueck.liste.map((r) => ({ ...r, name: namen[r.spielerId] ?? '?' })),
		zusammenfassung: rueck.zusammenfassung,
		spots: SPOTS.map((s) => ({ id: s.id, kurz: s.kurz })),
		entwurf: aufstellung?.entwurf ?? null,
		veroeffentlichtAm: aufstellung?.veroeffentlicht?.am ?? null,
		bericht: berichte.find((b) => b.terminId === spielId) ?? null,
		arten: EREIGNIS_ARTEN,
		trainerGestimmt,
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

const zurueck = (spielId, meldung) =>
	redirect(303, `/trainer/team?spiel=${spielId}&meldung=${meldung}`);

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

	aufstellung: async ({ request }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const { gueltig, entwurf, fehler } = pruefeAufstellung(daten, termin.aufgebot ?? []);
		if (!gueltig) return fail(400, { fehler });
		if (!(await db.speichereAufstellungsEntwurf(termin.terminId, entwurf))) {
			return fail(500, { fehler: 'Die Aufstellung konnte nicht gespeichert werden.' });
		}
		if (daten.get('veroeffentlichen') === 'ja') {
			if (!(await db.veroeffentlicheAufstellung(termin.terminId))) {
				return fail(500, { fehler: 'Die Aufstellung konnte nicht veröffentlicht werden.' });
			}
			zurueck(termin.terminId, 'veroeffentlicht');
		}
		zurueck(termin.terminId, 'entwurf');
	},

	bericht: async ({ request }) => {
		const daten = await request.formData();
		const termin = await spielAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Unbekanntes Spiel.' });
		const ids = ((await db.getSpielerListe()) ?? []).map((s) => s._id);
		const { gueltig, bericht, fehler } = pruefeSpielbericht(daten, ids);
		if (!gueltig) return fail(400, { fehler });
		if (!(await db.speichereSpielbericht(termin.terminId, bericht))) {
			return fail(500, { fehler: 'Der Spielbericht konnte nicht gespeichert werden.' });
		}
		zurueck(termin.terminId, bericht.bestaetigt ? 'bericht' : 'bericht-entwurf');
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
