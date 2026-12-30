import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { pruefePlanZuweisung } from '#lib/validation.js';
import {
	datumInZuerich,
	isoWoche,
	montagVon,
	planProfil,
	planWoche,
	planWochenNr,
	plusTage,
	vorlageVorschlagen
} from '#lib/planung.js';
import { DATEN_FEHLER, einheitenDerWoche, planDieserWoche } from '#lib/server/spieler.js';

// Load player, templates and library; 404 if the player does not exist
async function ladeDaten(id) {
	const [spieler, vorlagen, uebungen] = await Promise.all([
		db.getSpieler(id),
		db.getPlanvorlagen(),
		db.getUebungen()
	]);
	if (!vorlagen || !uebungen) error(503, DATEN_FEHLER);
	if (!spieler) {
		if (!(await db.getSpielerListe())) error(503, DATEN_FEHLER);
		error(404, 'Diesen Spieler gibt es nicht (mehr).');
	}
	return { spieler, vorlagen, uebungen };
}

// Trainer: training plan of one player (README 4.1.2)
export async function load({ params, url }) {
	const { spieler, vorlagen, uebungen } = await ladeDaten(params.id);
	const { woche, plan, fehler } = await planDieserWoche(spieler);
	const einheiten = await einheitenDerWoche(spieler, woche);
	if (fehler || !einheiten) error(503, DATEN_FEHLER);

	const heute = datumInZuerich();
	const vorlage = spieler.plan ? vorlagen.find((v) => v.id === spieler.plan.vorlageId) : null;

	// Preview of all plan weeks (computed, nothing is saved)
	const wochen = vorlage
		? Array.from({ length: vorlage.wochen }, (_, i) => {
				const nr = i + 1;
				return {
					nr,
					montag: plusTage(spieler.plan.start, i * 7),
					slots: planWoche(vorlage, planProfil(spieler), uebungen, nr, spieler.plan).map((s) => ({
						slot: s.slot,
						wochentag: s.wochentag,
						kategorie: s.kategorie,
						phase: s.phase,
						dauer: s.dauer,
						extra: s.extra,
						freiwillig: s.freiwillig,
						name: s.uebung?.name ?? null
					}))
				};
			})
		: [];

	// A message from the URL is only shown if it matches the current state (rule from Übung 10)
	const meldungParam = url.searchParams.get('meldung');
	const meldung =
		meldungParam === 'plan' && vorlage
			? `Plan «${vorlage.name}» ist für ${spieler.name} gespeichert.`
			: meldungParam === 'angepasst' && vorlage
				? `Woche ${url.searchParams.get('woche') ?? ''} ist angepasst.`
				: meldungParam === 'entfernt' && !vorlage
					? `Der Trainingsplan von ${spieler.name} ist entfernt.`
					: null;

	return {
		// Only what the page shows: private goals, reviews and answers of the player stay on the server
		spieler: { _id: spieler._id, name: spieler.name, profil: spieler.profil },
		vorlagen: vorlagen.map(({ id, name, beschreibung, wochen }) => ({
			id,
			name,
			beschreibung,
			wochen
		})),
		vorschlagId: vorlageVorschlagen(vorlagen, spieler.profil)?.id ?? null,
		startOptionen: [
			{ wert: montagVon(heute), text: 'Ab dieser Woche' },
			{ wert: plusTage(montagVon(heute), 7), text: 'Ab nächster Woche' }
		],
		plan,
		vorlageName: vorlage?.name ?? null,
		aktuelleNr: spieler.plan ? planWochenNr(spieler.plan.start, heute) : null,
		wochen,
		einheiten,
		meldung
	};
}

export const actions = {
	planZuweisen: async ({ params, request }) => {
		const { spieler, vorlagen } = await ladeDaten(params.id);
		if (!spieler.profil) {
			return fail(409, {
				fehler: { allgemein: 'Der Spieler muss zuerst sein Profil ausfüllen.' },
				werte: {}
			});
		}
		const { werte, fehler, plan, gueltig } = pruefePlanZuweisung(
			await request.formData(),
			vorlagen
		);
		if (!gueltig) return fail(400, { werte, fehler });

		const woche = isoWoche(datumInZuerich());
		const ok =
			(await db.loeschePlanEinheiten(spieler._id, woche)) &&
			(await db.setzePlan(spieler._id, plan));
		if (!ok) {
			return fail(500, {
				werte,
				fehler: {
					allgemein: 'Der Plan konnte nicht gespeichert werden. Bitte versuche es nochmals.'
				}
			});
		}
		redirect(303, `/trainer/spieler/${spieler._id}?meldung=plan`);
	},

	planEntfernen: async ({ params }) => {
		const { spieler } = await ladeDaten(params.id);
		const woche = isoWoche(datumInZuerich());
		const ok =
			(await db.loeschePlanEinheiten(spieler._id, woche)) &&
			(await db.setzePlan(spieler._id, null));
		if (!ok) {
			return fail(500, {
				fehler: { allgemein: 'Der Plan konnte nicht entfernt werden. Bitte versuche es nochmals.' },
				werte: {}
			});
		}
		redirect(303, `/trainer/spieler/${spieler._id}?meldung=entfernt`);
	}
};
