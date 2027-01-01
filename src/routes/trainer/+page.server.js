import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { figurFuer } from '#lib/aussehen.js';
import { meldungAusUrl } from '#lib/meldungen.js';
import { GELOESCHT_COOKIE, ZURUECKGESETZT_COOKIE } from '#lib/cookies.js';
import { zaehltAlsErledigt } from '#lib/status.js';
import { letzteWochen } from '#lib/tagebuch.js';
import { DATEN_FEHLER, einheitenDerWoche, planDieserWoche } from '#lib/server/spieler.js';
import { datumInZuerich, positionText } from '#lib/planung.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { teamwochenUebersicht } from '#lib/teamwoche.js';
import { SPIELE, aktuellesSpielId, datumKurz } from '#lib/spielplan.js';
import { TEAMTRAINING_ZEIT, naechstesTeamtraining } from '#lib/tageslage.js';
import { saisonTag } from '#lib/server/heute.js';
import { rueckmeldungenFuer, spielTermin } from '#lib/server/team.js';
import {
	KONFLIKT,
	antwortBalken,
	aufgabenListe,
	bereichAus,
	beteiligung,
	freiePlaetze,
	revAus,
	steuerzentrale,
	tageBis
} from '#lib/trainerbereich.js';

const TEAMZIEL_MAX = 120;

// Paket 16 (B2): dashboard on top of the trainer overview, only from real data (no data: «Noch keine
// Daten», never invented numbers). The roster and the units stay below, under the same address.
async function dashboard(uebersicht, wochenNr) {
	const heute = datumInZuerich();
	const spieltag = saisonTag(); // games and team trainings: the same rule as for the players
	const spielId = aktuellesSpielId(spieltag);
	const termin = spielId ? await spielTermin(spielId) : null;
	const [rueck, aufstellung, einsaetze, team, berichte] = await Promise.all([
		termin ? rueckmeldungenFuer(termin, { trainer: true }) : null,
		termin ? db.getAufstellung(termin.terminId) : null,
		db.getEinsaetze(),
		db.getTeam(),
		db.getSpielberichte()
	]);
	if (!einsaetze || !team || !berichte) error(503, DATEN_FEHLER);
	const z = rueck?.zusammenfassung ?? null;
	const kommende = einsaetze.filter((e) => e.datum >= heute);
	const woche = teamwochenUebersicht(team).find((w) => w.nr === wochenNr) ?? null;
	const training = naechstesTeamtraining(spieltag);
	return {
		zentrale: steuerzentrale({
			termin,
			zusammenfassung: z,
			aufstellung,
			einsaetze: kommende,
			berichte,
			vergangeneSpiele: SPIELE.filter((s) => s.datum < spieltag),
			kader: uebersicht.length,
			woche: woche ? { nr: woche.nr, status: woche.statusLabel } : null,
			training: training && {
				wann: `${training.tag}, ${datumKurz(training.datum)}`,
				zeit: `${tageBis(training.datum, spieltag)} · ${TEAMTRAINING_ZEIT} Uhr`
			}
		}),
		termin: termin
			? {
					terminId: termin.terminId,
					gegner: termin.gegner,
					bis: tageBis(termin.datum, spieltag),
					text: `${datumKurz(termin.datum)} · ${termin.zeit} · ${termin.gegner}`,
					aufgebot: termin.aufgebot?.length ?? 0
				}
			: null,
		balken: termin?.aufgebot?.length ? antwortBalken(z) : null,
		aufgaben: aufgabenListe({
			termin,
			zusammenfassung: z,
			erinnert: termin?.erinnert ?? {},
			aufstellung,
			einsaetze: kommende
			// the call-up is already the main button of the next game
		}).filter((a) => a.id !== 'aufgebot'),
		woche: woche
			? { nr: woche.nr, schwerpunkt: woche.schwerpunkt, status: woche.statusLabel }
			: null,
		offeneEinsaetze: kommende
			.filter((e) => freiePlaetze(e) > 0)
			.sort((a, b) => a.datum.localeCompare(b.datum))
			.slice(0, 3)
			.map((e) => ({
				_id: e._id,
				titel: e.titel,
				frei: freiePlaetze(e),
				wann: `${datumKurz(e.datum)}, ${tageBis(e.datum, heute)}`
			})),
		beteiligung: beteiligung(uebersicht),
		trainer: team.trainer,
		teamziel: {
			text: team.teamziel ?? '',
			rev: team.teamzielRev ?? 0,
			von: team.teamzielVon ?? null
		},
		einsaetze: kommende.length
	};
}

// Trainer overview: all players with their training plan (README 4.1.2) and the units
// planned by hand for the first player (as before the plans existed)
export async function load({ url, cookies, locals }) {
	const liste = await db.getSpielerListe();
	if (!liste || liste.length === 0) error(503, DATEN_FEHLER);

	const uebersicht = [];
	let einheitenErster = null;
	for (const spieler of liste) {
		const { woche, plan, fehler } = await planDieserWoche(spieler);
		const einheiten = await einheitenDerWoche(spieler, woche);
		if (fehler || !einheiten) error(503, DATEN_FEHLER);
		if (spieler === liste[0]) einheitenErster = einheiten;
		uebersicht.push({
			_id: spieler._id,
			name: spieler.name,
			position: positionText(spieler.profil),
			gruppe: spieler.profil?.position ?? null,
			figur: figurFuer(spieler),
			plan,
			erledigt: einheiten.filter((e) => zaehltAlsErledigt(e.status)).length,
			total: einheiten.length,
			// Paket 08: last 4 weeks, only status, number of units and minutes (no private texts)
			wochen: letzteWochen(spieler, einheiten)
		});
	}

	// Title of a unit that was really deleted (set by the delete action). Read once, then removed,
	// so a reload or a manually typed URL shows no delete message.
	const geloeschtTitel = cookies.get(GELOESCHT_COOKIE) ?? null;
	if (geloeschtTitel) cookies.delete(GELOESCHT_COOKIE, { path: '/trainer' });

	// Same idea for the reset of the test data: only the action can trigger the message
	const zurueckgesetzt = cookies.get(ZURUECKGESETZT_COOKIE) === '1';
	if (zurueckgesetzt) cookies.delete(ZURUECKGESETZT_COOKIE, { path: '/trainer' });

	return {
		bereich: bereichAus(
			url.searchParams.get('bereich'),
			url.searchParams.get('meldung'),
			url.searchParams.get('zuruecksetzen') === '1'
		),
		// only what the page shows: no profile, notes or review answers reach the browser (Paket 08)
		spieler: { _id: liste[0]._id, name: liste[0].name },
		co: locals.trainer?.rolle === 'co',
		einheiten: einheitenErster,
		uebersicht,
		dashboard: await dashboard(uebersicht, aktuelleSaisonWoche(liste[0])),
		meldung:
			zurueckgesetzt && url.searchParams.get('meldung') === 'zurueckgesetzt'
				? { text: RESET_MELDUNG, typ: 'erfolg' }
				: url.searchParams.get('meldung') === 'teamziel'
					? {
							text: 'Teamziel gespeichert. Alle Spieler sehen es auf «Heute» und unter «Team».',
							typ: 'erfolg'
						}
					: meldungAusUrl(url, einheitenErster, geloeschtTitel),
		// ?zuruecksetzen=1 shows the confirmation step before the reset
		zuruecksetzenBestaetigen: url.searchParams.get('zuruecksetzen') === '1'
	};
}

const RESET_MELDUNG =
	'Testdaten zurückgesetzt: Alle Spieler und Einheiten sind wieder wie am Anfang.';

export const actions = {
	// Paket 16 (B2): team goal for all players, saved only if nobody changed it meanwhile (409)
	teamziel: async ({ request, locals }) => {
		const daten = await request.formData();
		const text = String(daten.get('teamziel') ?? '')
			.replace(/\s+/g, ' ')
			.trim();
		if (!text || text.length > TEAMZIEL_MAX) {
			return fail(400, {
				teamzielFehler: `Bitte gib ein Teamziel mit 1 bis ${TEAMZIEL_MAX} Zeichen ein.`,
				teamziel: text
			});
		}
		const ergebnis = await db.setzeTeamziel(text, revAus(daten), locals.trainer?.rolle ?? null);
		if (ergebnis === 'konflikt') return fail(409, { teamzielFehler: KONFLIKT, teamziel: text });
		if (!ergebnis)
			return fail(500, {
				teamzielFehler: 'Das Teamziel konnte nicht gespeichert werden.',
				teamziel: text
			});
		redirect(303, '/trainer?meldung=teamziel');
	},
	// Prototype only (usability test Runde 2, README 3.4.1): same state as `npm run seed`,
	// usable on the test day without laptop. Only reachable via the confirmation step.
	zuruecksetzen: async ({ cookies }) => {
		const ok = await db.setzeTestdatenZurueck();
		if (!ok) {
			return fail(500, {
				fehler: 'Die Testdaten konnten nicht zurückgesetzt werden. Bitte versuche es nochmals.'
			});
		}
		cookies.set(ZURUECKGESETZT_COOKIE, '1', {
			path: '/trainer',
			maxAge: 60,
			httpOnly: true,
			sameSite: 'lax'
		});
		redirect(303, '/trainer?meldung=zurueckgesetzt');
	}
};
