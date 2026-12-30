import db from '#lib/db.js';
import { figurFuer } from '#lib/aussehen.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER, gewaehlterSpieler } from '#lib/server/spieler.js';
import { saisonTag } from '#lib/server/heute.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { SYSTEM, freigegebeneTeamwoche, saisonInfo } from '#lib/teamwoche.js';
import { POSITION_LABEL, datumInZuerich } from '#lib/planung.js';
import { ROLLEN, spotsFuer, spotsVon } from '#lib/aufstellung.js';
import { TEAM, aktuellesSpielId, spielWoche } from '#lib/spielplan.js';
import { spieleDieserWoche } from '#lib/tageslage.js';
import { OVR_VORSCHLAG, ovrSimulation, teamOvr } from '#lib/ovr.js';
import {
	ANERKENNUNGEN,
	ANTWORTEN,
	EREIGNIS_ARTEN,
	GRUENDE,
	MIN_SPIELERSTIMMEN,
	REAKTIONEN,
	abstimmungErgebnis,
	countdown,
	darfAntworten,
	pruefeRueckmeldung,
	statistik
} from '#lib/teamlogik.js';
import {
	ankuendigungFuer,
	rueckmeldungenFuer,
	spielTermin,
	spieleMitAufgebot,
	trainingTermin
} from '#lib/server/team.js';
import { DEMO_TEAM_HINWEIS } from '#lib/server/demo.js';
import { EINSATZ_ARTEN, eigenerStand, freiePlaetze, konflikteFuer } from '#lib/trainerbereich.js';
import { nimmtTeil } from '#lib/rangliste.js';
import { teamKarten } from '#lib/server/ardorKarte.js';
import { sichtbarkeitFuer } from '#lib/ardor.js';

// Team (ARDOR XI, design draft Paket 12): sub-tabs Übersicht, Spieltag, Kader, Statistik, Trophäen.
// Players only ever see the released team week and the published line-up, never a draft (4.1.9).
// Reasons of absences only for trainers (locals.trainer, checked on the server in hooks.server.js).
const BEREICHE = [
	{ id: 'uebersicht', text: 'Übersicht' },
	{ id: 'spieltag', text: 'Spieltag' },
	{ id: 'kader', text: 'Kader' },
	{ id: 'statistik', text: 'Statistik' },
	{ id: 'trophaeen', text: 'Trophäen' }
];

const MELDUNGEN = {
	antwort: 'Danke, deine Rückmeldung ist gespeichert. Verbindlich bleibt SpielerPlus.',
	gelesen: 'Änderung als gelesen markiert.',
	reaktion: 'Reaktion gespeichert.',
	umfrage: 'Deine Antwort zur Umfrage ist gespeichert.',
	stimme: 'Deine Stimme ist gespeichert. Das Ergebnis erscheint erst am Ende.',
	anerkennung: 'Anerkennung gesendet.',
	einsatz: 'Danke für deine Zusage. Der Platz ist für dich reserviert.',
	'einsatz-ab': 'Deine Zusage ist zurückgezogen. Der Platz ist wieder frei.',
	'einsatz-nein': 'Du hast abgesagt. Einen Grund musst du nicht nennen.'
};

const mitNamen = (liste, namen) =>
	liste?.map((r) => ({ ...r, name: namen[r.spielerId] ?? '?' })) ?? null;

export async function load({ cookies, url, locals }) {
	const spieler = await gewaehlterSpieler(cookies);
	const [team, alleSpieler, ankuendigungen, berichte, anerkennungen, einsaetze] = await Promise.all(
		[
			db.getTeam(),
			db.getSpielerListe(),
			db.getAnkuendigungen(),
			db.getSpielberichte(),
			db.getAnerkennungen(),
			db.getEinsaetze()
		]
	);
	if (!team || !alleSpieler || !ankuendigungen || !berichte || !anerkennungen || !einsaetze) {
		error(503, DATEN_FEHLER);
	}
	const gewaehlt = url.searchParams.get('bereich');
	const bereich = BEREICHE.some((b) => b.id === gewaehlt) ? gewaehlt : 'uebersicht';
	const nr = aktuelleSaisonWoche(spieler);
	const position = spieler.profil?.position ?? null;
	const trainer = Boolean(locals.trainer);
	const namen = Object.fromEntries(alleSpieler.map((s) => [s._id, s.name]));
	const figuren = Object.fromEntries(alleSpieler.map((s) => [s._id, figurFuer(s)]));

	// game of the week (or the next game) with call-up and replies; the next team training
	const heute = saisonTag();
	const spielId = aktuellesSpielId(heute);
	const termin = spielId ? await spielTermin(spielId) : null;
	const spielRueck = termin
		? await rueckmeldungenFuer(termin, { trainer, spielerId: spieler._id })
		: null;
	const aufstellung = termin ? await db.getAufstellung(termin.terminId) : null;
	const training = trainingTermin(heute);
	const trainingRueck = training
		? await rueckmeldungenFuer(training, { trainer, spielerId: spieler._id })
		: null;

	// player of the match (demo) for the game of the week: no interim results
	const abstimmung = termin ? await db.getAbstimmung(termin.terminId) : null;
	const ergebnis = abstimmungErgebnis(abstimmung?.zettel ?? []);
	const stats = statistik(berichte);
	const statistikFrei = new Set(
		alleSpieler.filter((s) => sichtbarkeitFuer(s).statistik).map((s) => s._id)
	);
	const veroeffentlicht = aufstellung?.veroeffentlicht ?? null;

	return {
		bereich,
		bereiche: BEREICHE,
		trainer,
		// Paket 21: in an own demo the shared team is only shown (the actions refuse as well)
		inRangliste: nimmtTeil(spieler),
		nurAnsehen: spieler.demo ? DEMO_TEAM_HINWEIS : null,
		team: { name: TEAM.name, trainer: team.trainer, teamziel: team.teamziel },
		system: SYSTEM,
		nr,
		teamwoche: nr ? freigegebeneTeamwoche(team, nr) : null,
		// kind of week and heading of the game: from the calendar, like the game itself
		saison: saisonInfo(spielWoche(heute)),
		spielDieseWoche: spieleDieserWoche(heute).length > 0,
		position: position ? { label: POSITION_LABEL[position], rolle: ROLLEN[position] } : null,
		markiert: spotsFuer(position),
		antworten: ANTWORTEN,
		gruende: GRUENDE,
		termin: termin
			? {
					terminId: termin.terminId,
					datum: termin.datum,
					zeit: termin.zeit,
					zeitOffiziell: termin.zeitOffiziell,
					gegner: termin.gegner,
					ort: termin.ort,
					wettbewerb: termin.wettbewerb,
					version: termin.version,
					aenderungen: termin.aenderungen.map((a) => ({ alt: a.alt, neu: a.neu, grund: a.grund })),
					darfAntworten: darfAntworten(termin, spieler._id),
					aufgebotVorhanden: Array.isArray(termin.aufgebot),
					aufgebotAnzahl: termin.aufgebot?.length ?? 0,
					countdown: countdown(termin.datum, termin.zeit),
					...spielRueck,
					liste: mitNamen(spielRueck.liste, namen),
					offenNamen: trainer
						? spielRueck.zusammenfassung.offenIds.map((id) => namen[id] ?? '?')
						: null
				}
			: null,
		training: training
			? { ...training, ...trainingRueck, liste: mitNamen(trainingRueck.liste, namen) }
			: null,
		// only the published line-up, with names; the draft stays in the trainer area
		aufstellung: veroeffentlicht
			? {
					// Paket 16: only the PUBLISHED line-up in its formation (never the draft)
					formation: veroeffentlicht.formation ?? '4-3-3',
					spots: spotsVon(veroeffentlicht.formation).map((s) => ({
						id: s.id,
						kurz: s.kurz,
						x: s.x,
						y: s.y,
						name: namen[veroeffentlicht.spots?.[s.id]] ?? null,
						// fictional portrait, released to the team like the name (roster)
						figur: figuren[veroeffentlicht.spots?.[s.id]] ?? null,
						aufgabe: veroeffentlicht.aufgaben?.[s.id] ?? null,
						eigene: veroeffentlicht.spots?.[s.id] === spieler._id
					})),
					bank: (veroeffentlicht.bank ?? []).map((id) => namen[id] ?? '?'),
					hinweis: veroeffentlicht.hinweis ?? ''
				}
			: null,
		ankuendigungen: ankuendigungen.map((a) => ankuendigungFuer(a, spieler._id)),
		reaktionen: REAKTIONEN,
		// Codex review P1: only the released fields leave the server (no position of hidden players)
		kader: bereich === 'kader' ? await teamKarten(alleSpieler) : [],
		statistik: {
			spiele: stats.spiele,
			team: stats.team,
			// own values: always visible to the player himself, released to the team or not
			eigene: stats.spieler[spieler._id] ?? null,
			eigeneFrei: statistikFrei.has(spieler._id),
			// per player only for those who released «Spielstatistik» (same rule as the roster)
			spieler: Object.entries(stats.spieler)
				.filter(([id]) => statistikFrei.has(id))
				.map(([id, w]) => ({ id, name: namen[id] ?? 'Ehemaliger Spieler', ...w }))
				.toSorted((a, b) => b.tor - a.tor || b.assist - a.assist || b.minuten - a.minuten),
			verborgen: Object.keys(stats.spieler).filter((id) => namen[id] && !statistikFrei.has(id))
				.length,
			arten: EREIGNIS_ARTEN
		},
		teamOvr: OVR_VORSCHLAG ? teamOvr(alleSpieler.map((s) => ovrSimulation(s, []).wert)) : null,
		abstimmung: {
			minimum: MIN_SPIELERSTIMMEN,
			spielerStimmen: ergebnis.spielerStimmen,
			gueltig: ergebnis.gueltig,
			gewinner: ergebnis.gewinner.map((id) => namen[id] ?? '?'),
			abgestimmt: termin ? await db.hatAbgestimmt(termin.terminId, spieler._id) : false,
			kandidaten: (termin?.aufgebot ?? alleSpieler.map((s) => s._id))
				.filter((id) => id !== spieler._id && namen[id])
				.map((id) => ({ id, name: namen[id] }))
		},
		anerkennungen: anerkennungen.map((a) => ({
			_id: a._id,
			an: namen[a.an] ?? '?',
			art: ANERKENNUNGEN[a.art] ?? a.art,
			fuerMich: a.an === spieler._id
		})),
		anerkennungArten: ANERKENNUNGEN,
		// Paket 16 (B4): upcoming assignments; players see free places and their own sign-up, no names
		einsaetze: einsaetze
			.filter((e) => e.datum >= datumInZuerich())
			.map((e) => ({
				_id: e._id,
				titel: e.titel,
				art: EINSATZ_ARTEN[e.art] ?? e.art,
				datum: e.datum,
				von: e.von,
				bis: e.bis,
				ort: e.ort,
				hinweis: e.hinweis,
				plaetze: e.plaetze,
				frei: freiePlaetze(e),
				ich: eigenerStand(e, spieler._id) === 'zugesagt',
				angefragt: eigenerStand(e, spieler._id) === 'angefragt'
			}))
			// a request to me comes first
			.toSorted((a, b) => Number(b.angefragt) - Number(a.angefragt)),
		mitspieler: alleSpieler
			.filter((s) => s._id !== spieler._id)
			.map((s) => ({ id: s._id, name: s.name })),
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

const zurueck = (bereich, meldung) => redirect(303, `/team?bereich=${bereich}&meldung=${meldung}`);

// The appointment named in a form: the game of the week or the next team training, nothing else
async function terminAusFormular(daten) {
	const terminId = String(daten.get('terminId') ?? '');
	const spielId = aktuellesSpielId(saisonTag());
	if (spielId && terminId === spielId) return spielTermin(spielId);
	const training = trainingTermin(saisonTag());
	if (training && terminId === training.terminId) return training;
	return null;
}

export const actions = {
	// Paket 16 (B4): sign up for an assignment or withdraw. The sign-up is atomic (no overbooking, no
	// double booking); a time overlap with another sign-up or a game call-up is refused. A short lock per
	// player makes two sign-ups of the same player at the same time run one after the other.
	einsatz: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { einsatzFehler: DEMO_TEAM_HINWEIS });
		const daten = await request.formData();
		const einsatz = await db.getEinsatz(String(daten.get('id') ?? ''));
		if (!einsatz || einsatz.datum < datumInZuerich()) {
			return fail(404, { einsatzFehler: 'Diesen Einsatz gibt es nicht (mehr).' });
		}
		if (daten.get('wahl') === 'ablehnen') {
			if (!(await db.lehneAnfrageAb(einsatz._id, spieler._id))) {
				return fail(409, { einsatzFehler: 'Diese Anfrage ist nicht mehr offen.' });
			}
			zurueck('uebersicht', 'einsatz-nein');
		}
		if (daten.get('wahl') === 'absagen') {
			if (!(await db.sageEinsatzAb(einsatz._id, spieler._id))) {
				return fail(500, { einsatzFehler: 'Die Absage konnte nicht gespeichert werden.' });
			}
			zurueck('uebersicht', 'einsatz-ab');
		}
		if (!(await db.sperreSpieler(spieler._id))) {
			return fail(503, {
				einsatzFehler: 'Gerade wird schon eine Zusage gespeichert. Bitte nochmals versuchen.'
			});
		}
		let ergebnis;
		try {
			const [alle, spiele] = await Promise.all([db.getEinsaetze(), spieleMitAufgebot()]);
			const konflikte = konflikteFuer(spieler._id, einsatz, alle ?? [], spiele);
			if (konflikte.length) {
				return fail(409, {
					einsatzFehler: `Zur gleichen Zeit hast du schon: ${konflikte.map((k) => k.text).join(', ')}.`
				});
			}
			ergebnis = await db.sageEinsatzZu(einsatz._id, spieler._id);
		} finally {
			await db.gibSpielerFrei(spieler._id);
		}
		if (ergebnis === 'voll')
			return fail(409, { einsatzFehler: 'Alle Plätze sind schon vergeben.' });
		if (ergebnis === 'doppelt') return fail(409, { einsatzFehler: 'Du hast schon zugesagt.' });
		if (ergebnis !== 'gespeichert') {
			return fail(500, { einsatzFehler: 'Die Zusage konnte nicht gespeichert werden.' });
		}
		zurueck('uebersicht', 'einsatz');
	},

	antworten: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const daten = await request.formData();
		const termin = await terminAusFormular(daten);
		if (!termin) return fail(404, { fehler: 'Diesen Termin gibt es nicht (mehr).' });
		// only called-up players for a game; everyone for team training
		if (!darfAntworten(termin, spieler._id)) {
			return fail(403, { fehler: 'Für dieses Spiel bist du nicht aufgeboten.' });
		}
		const { gueltig, rueckmeldung, fehler } = pruefeRueckmeldung(daten);
		if (!gueltig) return fail(400, { fehler, terminId: termin.terminId });
		const ok = await db.speichereRueckmeldung(termin.terminId, spieler._id, {
			...rueckmeldung,
			version: termin.version,
			gelesenVersion: termin.version
		});
		if (!ok) return fail(500, { fehler: 'Die Rückmeldung konnte nicht gespeichert werden.' });
		zurueck(termin.art === 'spiel' ? 'spieltag' : 'uebersicht', 'antwort');
	},

	gelesen: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const termin = await terminAusFormular(await request.formData());
		if (!termin || !darfAntworten(termin, spieler._id)) {
			return fail(403, { fehler: 'Für dieses Spiel bist du nicht aufgeboten.' });
		}
		if (!(await db.markiereGelesen(termin.terminId, spieler._id, termin.version))) {
			return fail(500, { fehler: 'Konnte nicht gespeichert werden.' });
		}
		zurueck('spieltag', 'gelesen');
	},

	reagieren: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const daten = await request.formData();
		const reaktion = String(daten.get('reaktion') ?? '');
		if (!REAKTIONEN.includes(reaktion)) return fail(400, { fehler: 'Unbekannte Reaktion.' });
		const ok = await db.setzeAntwortAufAnkuendigung(
			String(daten.get('id') ?? ''),
			'reaktionen',
			spieler._id,
			reaktion
		);
		if (!ok) return fail(404, { fehler: 'Diese Ankündigung gibt es nicht (mehr).' });
		zurueck('uebersicht', 'reaktion');
	},

	umfrage: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const daten = await request.formData();
		const id = String(daten.get('id') ?? '');
		const ankuendigung = ((await db.getAnkuendigungen()) ?? []).find((a) => a._id === id);
		const option = Number(daten.get('option'));
		if (!ankuendigung?.umfrage) return fail(404, { fehler: 'Diese Umfrage gibt es nicht (mehr).' });
		if (!Number.isInteger(option) || option < 0 || option >= ankuendigung.umfrage.optionen.length) {
			return fail(400, { fehler: 'Bitte wähle eine der Antworten.' });
		}
		if (!(await db.setzeAntwortAufAnkuendigung(id, 'stimmen', spieler._id, option))) {
			return fail(500, { fehler: 'Die Antwort konnte nicht gespeichert werden.' });
		}
		zurueck('uebersicht', 'umfrage');
	},

	stimme: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const daten = await request.formData();
		const termin = await terminAusFormular(daten);
		if (!termin || termin.art !== 'spiel') return fail(404, { fehler: 'Keine Abstimmung offen.' });
		const fuer = String(daten.get('fuer') ?? '');
		const kandidaten = termin.aufgebot ?? ((await db.getSpielerListe()) ?? []).map((s) => s._id);
		if (fuer === spieler._id || !kandidaten.includes(fuer)) {
			return fail(400, { fehler: 'Bitte wähle einen Mitspieler aus der Liste.' });
		}
		const ergebnis = await db.gibStimme(termin.terminId, spieler._id, fuer, 1);
		if (ergebnis === 'vorhanden') {
			return fail(409, { fehler: 'Du hast für dieses Spiel schon abgestimmt.' });
		}
		if (!ergebnis) return fail(500, { fehler: 'Die Stimme konnte nicht gespeichert werden.' });
		zurueck('trophaeen', 'stimme');
	},

	anerkennung: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		if (spieler.demo) return fail(403, { fehler: DEMO_TEAM_HINWEIS });
		const daten = await request.formData();
		const an = String(daten.get('an') ?? '');
		const art = String(daten.get('art') ?? '');
		const ids = ((await db.getSpielerListe()) ?? []).map((s) => s._id);
		if (an === spieler._id || !ids.includes(an) || !Object.hasOwn(ANERKENNUNGEN, art)) {
			return fail(400, { fehler: 'Bitte wähle einen Mitspieler und eine Anerkennung.' });
		}
		if (!(await db.gibAnerkennung(spieler._id, an, art))) {
			return fail(500, { fehler: 'Die Anerkennung konnte nicht gespeichert werden.' });
		}
		zurueck('trophaeen', 'anerkennung');
	}
};
