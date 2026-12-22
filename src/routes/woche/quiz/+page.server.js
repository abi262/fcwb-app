import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import {
	gewaehlterSpieler,
	einheitenDerWoche,
	planDieserWoche,
	DATEN_FEHLER
} from '#lib/server/spieler.js';
import { QUIZ_COOKIE } from '#lib/cookies.js';
import { aktuelleSaisonWoche, PUNKTE, wochenGutschrift } from '#lib/kabine.js';
import {
	QUIZ_QUELLE,
	pruefeQuiz,
	quizAuswertung,
	quizFuerWoche,
	wocheSchreibbar,
	wochenNr
} from '#lib/wochenaufgaben.js';

// Weekly quiz of the current season week (Paket 07, README 4.1.8).
// Solutions and explanations are only sent to the browser after the quiz was submitted.
export async function load({ url, cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	const nr = aktuelleSaisonWoche(spieler);
	const gespeichert = nr ? (spieler.saison?.quiz?.[nr] ?? null) : null;
	const art = url.searchParams.get('meldung');
	// Paket 21: feedback right after the FIRST saving only. The cookie is set by the action and removed
	// here, so a reload, the back button or a typed URL never looks like new points.
	let gutschrift = null;
	if (cookies.get(QUIZ_COOKIE)) {
		cookies.delete(QUIZ_COOKIE, { path: '/woche/quiz' });
		if (gespeichert) {
			const { woche } = await planDieserWoche(spieler);
			gutschrift = wochenGutschrift(
				spieler,
				(await einheitenDerWoche(spieler, woche)) ?? [],
				'quiz',
				nr
			);
		}
	}
	return {
		nr,
		gutschrift,
		punkte: PUNKTE.quiz,
		quelle: QUIZ_QUELLE,
		quiz: nr && !gespeichert ? quizFuerWoche(nr) : null,
		auswertung: gespeichert ? quizAuswertung(nr, gespeichert.antworten) : null,
		// message only if it matches the saved state (same rule as for the units)
		meldung:
			gespeichert && art === 'gespeichert'
				? 'Quiz gespeichert.'
				: gespeichert && art === 'vorhanden'
					? 'Dieses Quiz hast du schon abgegeben. Es gibt dafür keine zusätzlichen Punkte.'
					: null
	};
}

export const actions = {
	abgeben: async ({ request, cookies }) => {
		const spieler = await gewaehlterSpieler(cookies);
		const formData = await request.formData();
		const nr = wochenNr(formData.get('woche'));
		if (!wocheSchreibbar(nr, aktuelleSaisonWoche(spieler))) {
			return fail(400, {
				werte: {},
				fehler: {
					allgemein:
						'Dieses Quiz ist nicht offen. Das Quiz der aktuellen Woche findest du in deiner Wochenübersicht.'
				}
			});
		}
		const { gueltig, antworten, werte, fehler } = pruefeQuiz(nr, formData);
		if (!gueltig) return fail(400, { werte, fehler });

		const ergebnis = await db.speichereWochenabschluss(spieler._id, 'quiz', nr, antworten);
		if (!ergebnis) {
			if (!(await db.getSpieler(spieler._id))) error(503, DATEN_FEHLER);
			return fail(500, {
				werte,
				fehler: {
					allgemein: 'Das Quiz konnte nicht gespeichert werden. Bitte versuche es nochmals.'
				}
			});
		}
		if (ergebnis === 'gespeichert') {
			cookies.set(QUIZ_COOKIE, '1', {
				path: '/woche/quiz',
				maxAge: 60,
				httpOnly: true,
				sameSite: 'lax'
			});
		}
		redirect(303, `/woche/quiz?meldung=${ergebnis}`);
	}
};
