import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { datumInZuerich } from '#lib/planung.js';
import { spieleMitAufgebot } from '#lib/server/team.js';
import {
	AEMTLI_VORSCHLAEGE,
	EINSATZ_ARTEN,
	KONFLIKT,
	eigenerStand,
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
	angefragt: 'Anfrage gespeichert. Der Platz ist reserviert, bis die Person antwortet.',
	zurueck: 'Anfrage entfernt. Der Platz ist wieder frei.',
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
		vorschlaege: AEMTLI_VORSCHLAEGE,
		spieler: alleSpieler.map((s) => ({ id: s._id, name: s.name })),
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
			anfragen: (e.anfragen ?? []).map((a) => ({
				id: a.spielerId,
				name: namen[a.spielerId] ?? 'Unbekannt',
				offen: a.status === 'offen'
			})),
			// who can be asked: nobody asked or confirmed already; a time conflict is shown, not hidden
			waehlbar:
				e.datum < heute || freiePlaetze(e) === 0
					? []
					: alleSpieler
							.filter((s) => !eigenerStand(e, s._id))
							.map((s) => ({
								id: s._id,
								name: s.name,
								konflikt:
									konflikteFuer(s._id, e, einsaetze, spiele, { mitAnfragen: true })[0]?.text ?? null
							})),
			erstelltVon: e.erstelltVon === 'co' ? 'Co-Trainer' : 'Trainer'
		})),
		bearbeiten: url.searchParams.get('bearbeiten'),
		loeschen: url.searchParams.get('loeschen'),
		meldung: MELDUNGEN[url.searchParams.get('meldung')] ?? null
	};
}

const ANFRAGE_FEHLER = {
	voll: 'Alle Plätze sind besetzt oder reserviert.',
	doppelt: 'Diese Person ist schon angefragt oder hat zugesagt.',
	unbekannt: 'Einsatz nicht gefunden.'
};

/** Ask one player: time conflicts and places are checked under the short lock of this player, the same
 *  one the sign-up uses. returns: error text or null */
async function frageAn(einsatz, spielerId, name) {
	if (!(await db.sperreSpieler(spielerId)))
		return `${name}: Gerade wird schon etwas gespeichert. Bitte nochmals versuchen.`;
	try {
		const [alle, spiele] = await Promise.all([db.getEinsaetze(), spieleMitAufgebot()]);
		if (!alle) return DATEN_FEHLER;
		const konflikt = konflikteFuer(spielerId, einsatz, alle, spiele, { mitAnfragen: true })[0];
		if (konflikt) return `${name} hat zur gleichen Zeit schon: ${konflikt.text}.`;
		const ergebnis = await db.frageEinsatzAn(einsatz._id, spielerId);
		if (ergebnis === 'gespeichert') return null;
		return ANFRAGE_FEHLER[ergebnis] ?? 'Die Anfrage konnte nicht gespeichert werden.';
	} finally {
		await db.gibSpielerFrei(spielerId);
	}
}

export const actions = {
	// Paket 23: ask a player for an existing assignment (also as a replacement after a refusal)
	anfragen: async ({ request }) => {
		const daten = await request.formData();
		const einsatz = await db.getEinsatz(String(daten.get('id') ?? ''));
		if (!einsatz || einsatz.datum < datumInZuerich())
			return fail(404, { konflikt: 'Diesen Einsatz gibt es nicht (mehr).' });
		const spielerId = String(daten.get('spieler') ?? '');
		const person = ((await db.getSpielerListe()) ?? []).find((s) => s._id === spielerId);
		if (!person) return fail(400, { konflikt: 'Bitte wähle einen Spieler.' });
		const fehler = await frageAn(einsatz, spielerId, person.name);
		if (fehler) return fail(409, { konflikt: fehler });
		redirect(303, '/trainer/einsaetze?meldung=angefragt');
	},

	anfrageEntfernen: async ({ request }) => {
		const daten = await request.formData();
		const ok = await db.nimmAnfrageZurueck(
			String(daten.get('id') ?? ''),
			String(daten.get('spieler') ?? '')
		);
		if (!ok) return fail(409, { konflikt: 'Diese Anfrage gibt es nicht mehr.' });
		redirect(303, '/trainer/einsaetze?meldung=zurueck');
	},

	erfassen: async ({ request, locals }) => {
		const daten = await request.formData();
		const { werte, fehler } = pruefeEinsatz(daten);
		// players asked right away: at most as many as places, no time conflict
		const gewaehlt = [...new Set(daten.getAll('anfragen').map(String))];
		if (gewaehlt.length) {
			const liste = (await db.getSpielerListe()) ?? [];
			if (gewaehlt.some((id) => !liste.some((s) => s._id === id)))
				fehler.anfragen = 'Unbekannter Spieler.';
			else if (!fehler.plaetze && gewaehlt.length > werte.plaetze)
				fehler.anfragen = `Es sind ${gewaehlt.length} Spieler gewählt, aber nur ${werte.plaetze} ${werte.plaetze === 1 ? 'Platz' : 'Plätze'} eingetragen.`;
			else if (!Object.keys(fehler).length) {
				const [alle, spiele] = await Promise.all([db.getEinsaetze(), spieleMitAufgebot()]);
				const belegt = gewaehlt.flatMap((id) => {
					const k = konflikteFuer(id, werte, alle ?? [], spiele, { mitAnfragen: true })[0];
					return k ? [`${liste.find((s) => s._id === id).name}: ${k.text}`] : [];
				});
				if (belegt.length)
					fehler.anfragen = `Zur gleichen Zeit schon belegt: ${belegt.join('; ')}.`;
			}
		}
		if (Object.keys(fehler).length)
			return fail(400, { neu: true, werte: { ...werte, anfragen: gewaehlt }, fehler });
		const id = await db.erstelleEinsatz(werte, locals.trainer?.rolle ?? null);
		if (!id) return fail(500, { neu: true, werte, fehler: { titel: 'Speichern fehlgeschlagen.' } });
		// every request is checked again on its own (another device may have been faster)
		const probleme = [];
		for (const spielerId of gewaehlt) {
			const problem = await frageAn({ ...werte, _id: id }, spielerId, 'Eine angefragte Person');
			if (problem) probleme.push(problem);
		}
		if (probleme.length)
			return fail(409, { konflikt: `Einsatz erfasst, aber: ${probleme.join(' ')}` });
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
				fehler: {
					plaetze:
						'Es haben schon mehr Spieler zugesagt oder sind angefragt, als Plätze eingetragen sind.'
				}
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
