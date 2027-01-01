import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import {
	gewaehlterSpieler,
	einheitenDerWoche,
	planDieserWoche,
	DATEN_FEHLER
} from '#lib/server/spieler.js';
import { RUECKBLICK_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche, PUNKTE, wochenGutschrift } from '#lib/kabine.js';
import {
	pruefeRueckblick,
	rueckblickFragen,
	rueckblickText,
	wocheSchreibbar,
	wochenNr
} from '#lib/wochenaufgaben.js';

// Weekly review of the current season week (Paket 07, README 4.1.8): two choices, no free text.
// Available whatever the weekly status is (also after a pause or a skipped unit).
export async function load({ url, cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	const nr = aktuelleSaisonWoche(spieler);
	const gespeichert = nr ? (spieler.saison?.rueckblick?.[nr] ?? null) : null;
	const art = url.searchParams.get('meldung');
	// Paket 23: like the quiz, shown once after the first saving (short-lived cookie of the action)
	let gutschrift = null;
	if (cookies.get(RUECKBLICK_COOKIE)) {
		cookies.delete(RUECKBLICK_COOKIE, { path: '/woche/rueckblick' });
		if (gespeichert) {
			const { woche } = await planDieserWoche(spieler);
			const einheiten = (await einheitenDerWoche(spieler, woche)) ?? [];
			gutschrift = wochenGutschrift(spieler, einheiten, 'rueckblick', nr);
		}
	}
	return {
		nr,
		gutschrift,
		punkte: PUNKTE.rueckblick,
		fragen: nr && !gespeichert ? rueckblickFragen() : null,
		gespeichert: gespeichert ? rueckblickText(gespeichert.antworten) : null,
		meldung:
			gespeichert && art === 'gespeichert'
				? 'Rückblick gespeichert.'
				: gespeichert && art === 'vorhanden'
					? 'Diesen Rückblick hast du schon gespeichert. Es gibt dafür keine zusätzlichen Punkte.'
					: null
	};
}

export const actions = {
	speichern: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const formData = await request.formData();
		const nr = wochenNr(formData.get('woche'));
		if (!wocheSchreibbar(nr, aktuelleSaisonWoche(spieler))) {
			return fail(400, {
				werte: {},
				fehler: {
					allgemein:
						'Dieser Rückblick ist nicht offen. Den Rückblick der aktuellen Woche findest du in deiner Wochenübersicht.'
				}
			});
		}
		const { gueltig, antworten, werte, fehler } = pruefeRueckblick(formData);
		if (!gueltig) return fail(400, { werte, fehler });

		const ergebnis = await db.speichereWochenabschluss(spieler._id, 'rueckblick', nr, antworten);
		if (!ergebnis) {
			if (!(await db.getSpieler(spieler._id))) error(503, DATEN_FEHLER);
			return fail(500, {
				werte,
				fehler: {
					allgemein: 'Der Rückblick konnte nicht gespeichert werden. Bitte versuche es nochmals.'
				}
			});
		}
		if (ergebnis === 'gespeichert') {
			cookies.set(RUECKBLICK_COOKIE, '1', {
				path: '/woche/rueckblick',
				maxAge: 60,
				httpOnly: true,
				sameSite: 'lax'
			});
		}
		redirect(303, `/woche/rueckblick?meldung=${ergebnis}`);
	}
};
