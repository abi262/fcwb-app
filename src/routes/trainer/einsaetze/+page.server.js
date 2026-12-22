import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { datumInZuerich } from '#lib/planung.js';
import { spieleMitAufgebot } from '#lib/server/team.js';
import {
	EINSATZ_ARTEN,
	KONFLIKT,
	freiePlaetze,
	konflikteFuer,
	pruefeEinsatz,
	revAus,
	tageBis
} from '#lib/trainerbereich.js';

// Paket 16 (B4): helper slots, club events, test games, material, car pools and single tasks.
// Trainer and co-trainer plan them (same rights, versions against overwriting each other); players sign up
// under «Team». Only confirmed sign-ups count; a time overlap with another assignment or a game call-up is
// shown here and refused when a player signs up.

const MELDUNGEN = {
	erstellt: 'Einsatz erfasst. Die Spieler sehen ihn unter «Team».',
	gespeichert: 'Einsatz gespeichert.',
	geloescht: 'Einsatz gelöscht.'
};

export async function load({ url, locals }) {
	const [einsaetze, alleSpieler, spiele] = await Promise.all([
		db.getEinsaetze(),
		db.getSpielerListe(),
		spieleMitAufgebot()
	]);
	if (!einsaetze || !alleSpieler) error(503, DATEN_FEHLER);
	const namen = Object.fromEntries(alleSpieler.map((s) => [s._id, s.name]));
	const heute = datumInZuerich();
	return {
		arten: EINSATZ_ARTEN,
		rolle: locals.trainer?.name ?? null,
		einsaetze: einsaetze.map((e) => ({
			_id: e._id,
			titel: e.titel,
			art: e.art,
			datum: e.datum,
			von: e.von,
			bis: e.bis,
			ort: e.ort,
			plaetze: e.plaetze,
			hinweis: e.hinweis,
			rev: e.rev,
			vorbei: e.datum < heute,
			inTagen: tageBis(e.datum, heute),
			frei: freiePlaetze(e),
			zusagen: e.zusagen.map((z) => ({
				name: namen[z.spielerId] ?? 'Unbekannt',
				konflikte: konflikteFuer(z.spielerId, e, einsaetze, spiele).map((k) => k.text)
			})),
			erstelltVon: e.erstelltVon === 'co' ? 'Co-Trainer' : 'Trainer'
		})),
		bearbeiten: url.searchParams.get('bearbeiten'),
		loeschen: url.searchParams.get('loeschen'),
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

export const actions = {
	erfassen: async ({ request, locals }) => {
		const { werte, fehler } = pruefeEinsatz(await request.formData());
		if (Object.keys(fehler).length) return fail(400, { neu: true, werte, fehler });
		const id = await db.erstelleEinsatz(werte, locals.trainer?.rolle ?? null);
		if (!id) return fail(500, { neu: true, werte, fehler: { titel: 'Speichern fehlgeschlagen.' } });
		redirect(303, '/trainer/einsaetze?meldung=erstellt');
	},

	speichern: async ({ request, locals }) => {
		const daten = await request.formData();
		const id = String(daten.get('id') ?? '');
		const { werte, fehler } = pruefeEinsatz(daten);
		if (Object.keys(fehler).length) return fail(400, { id, werte, fehler });
		const ergebnis = await db.aendereEinsatz(
			id,
			revAus(daten),
			werte,
			locals.trainer?.rolle ?? null
		);
		if (ergebnis === 'konflikt') return fail(409, { id, werte, fehler: {}, konflikt: KONFLIKT });
		if (ergebnis === 'zuwenig') {
			return fail(400, {
				id,
				werte,
				fehler: { plaetze: 'Es haben schon mehr Spieler zugesagt, als Plätze eingetragen sind.' }
			});
		}
		if (!ergebnis) return fail(404, { id, werte, fehler: {}, konflikt: 'Einsatz nicht gefunden.' });
		redirect(303, '/trainer/einsaetze?meldung=gespeichert');
	},

	loeschen: async ({ request }) => {
		const daten = await request.formData();
		const ergebnis = await db.loescheEinsatz(String(daten.get('id') ?? ''), revAus(daten));
		if (ergebnis === 'konflikt') return fail(409, { konflikt: KONFLIKT });
		if (!ergebnis) return fail(500, { konflikt: 'Der Einsatz konnte nicht gelöscht werden.' });
		redirect(303, '/trainer/einsaetze?meldung=geloescht');
	}
};
