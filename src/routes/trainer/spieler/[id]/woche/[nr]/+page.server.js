import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { pruefeUebungWahl } from '#lib/validation.js';
import {
	datumInZuerich,
	einheitAusSlot,
	isoWoche,
	passtZumProfil,
	planProfil,
	planWoche,
	planWochenNr
} from '#lib/planung.js';
import { DATEN_FEHLER } from '#lib/server/spieler.js';

// Player with plan, template, library and the requested week; otherwise 404 / back to the player
async function ladeWoche(params) {
	const [spieler, vorlagen, uebungen] = await Promise.all([
		db.getSpieler(params.id),
		db.getPlanvorlagen(),
		db.getUebungen()
	]);
	if (!vorlagen || !uebungen) error(503, DATEN_FEHLER);
	if (!spieler) error(404, 'Diesen Spieler gibt es nicht (mehr).');
	const vorlage = spieler.plan && vorlagen.find((v) => v.id === spieler.plan.vorlageId);
	if (!vorlage || !spieler.profil) redirect(303, `/trainer/spieler/${spieler._id}`);
	const nr = Number(params.nr);
	if (!Number.isInteger(nr) || nr < 1 || nr > vorlage.wochen) {
		error(404, 'Diese Woche gibt es im Plan nicht.');
	}
	const slots = planWoche(vorlage, planProfil(spieler), uebungen, nr, spieler.plan);
	return { spieler, vorlage, uebungen, nr, slots };
}

// Trainer: replace an exercise of a plan week or add one (library with search and filter)
export async function load({ params, url }) {
	const { spieler, vorlage, uebungen, nr, slots } = await ladeWoche(params);

	// Search and filter via a GET form (no client-side fetch)
	const suche = (url.searchParams.get('q') ?? '').trim();
	const kategorie = url.searchParams.get('kategorie') ?? '';
	const alle = url.searchParams.get('alle') === '1';
	const s = suche.toLowerCase();
	const treffer = uebungen
		.filter((u) => alle || passtZumProfil(u, spieler.profil, spieler.profil.niveau, false))
		.filter((u) => !kategorie || u.kategorie === kategorie)
		.filter((u) => !s || u.name.toLowerCase().includes(s) || u.ziel.toLowerCase().includes(s));

	return {
		spieler: { _id: spieler._id, name: spieler.name, profil: spieler.profil },
		vorlageName: vorlage.name,
		nr,
		slots: slots.map((x) => ({
			slot: x.slot,
			wochentag: x.wochentag,
			kategorie: x.kategorie,
			phase: x.phase,
			extra: x.extra,
			name: x.uebung?.name ?? null
		})),
		filter: { suche, kategorie, alle },
		treffer: treffer.map((u) => ({
			id: u.id,
			name: u.name,
			ziel: u.ziel,
			kategorie: u.kategorie,
			orte: u.orte,
			niveau: u.niveau,
			dauer: u.dauer,
			positionen: u.positionen,
			passt: passtZumProfil(u, spieler.profil)
		}))
	};
}

export const actions = {
	uebernehmen: async ({ params, request }) => {
		const { spieler, vorlage, uebungen, nr, slots } = await ladeWoche(params);
		const { werte, fehler, istExtra, gueltig } = pruefeUebungWahl(
			await request.formData(),
			slots,
			uebungen
		);
		if (!gueltig) return fail(400, { werte, fehler });

		const plan = structuredClone(spieler.plan);
		plan.anpassungen ??= [];
		plan.extras ??= [];
		if (istExtra) {
			plan.extras.push({
				woche: nr,
				tag: werte.ziel.replace('extra-', ''),
				uebungId: werte.uebungId
			});
		} else {
			plan.anpassungen = plan.anpassungen.filter((a) => !(a.woche === nr && a.slot === werte.ziel));
			plan.anpassungen.push({ woche: nr, slot: werte.ziel, uebungId: werte.uebungId });
		}
		let ok = await db.setzePlan(spieler._id, plan);

		// Current week: the units already exist, so update them too (only open ones)
		const heute = datumInZuerich();
		if (ok && planWochenNr(plan.start, heute) === nr) {
			const woche = isoWoche(heute);
			const neu = planWoche(vorlage, planProfil(spieler), uebungen, nr, plan);
			const optionen = { spielerId: spieler._id, woche };
			if (istExtra) {
				const extras = neu.filter((x) => x.extra);
				ok = await db.erzeugePlanEinheiten(
					extras.map((x, i) =>
						einheitAusSlot(x, planProfil(spieler), { ...optionen, reihenfolge: 20 + i })
					)
				);
			} else {
				const slot = neu.find((x) => x.slot === werte.ziel);
				const einheit = einheitAusSlot(slot, planProfil(spieler), optionen);
				delete einheit.reihenfolge;
				ok = (await db.ersetzePlanEinheit(einheit)) && (await db.erzeugePlanEinheiten([einheit]));
			}
		}
		if (!ok) {
			return fail(500, {
				werte,
				fehler: {},
				allgemein: 'Die Änderung konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/trainer/spieler/${spieler._id}?meldung=angepasst&woche=${nr}#woche-${nr}`);
	}
};
