// ARDOR XI (A5): server helpers of the team area. Only these functions put team data together for a
// page, so the visibility rules are in one place:
//  - the reason of an absence only for trainers,
//  - the line-up only once the trainer published it,
//  - never private goals, reviews, health details or the plan of another player.
import db from '#lib/db.js';
import { SPIELE, naechstesSpiel } from '#lib/spielplan.js';
import {
	bestaetigungNoetig,
	reaktionenZaehlen,
	sichtbareRueckmeldung,
	umfrageErgebnis,
	zusammenfassung
} from '#lib/teamlogik.js';
import { TEAMTRAINING_TAGE, TEAMTRAINING_ZEIT, spieleTage } from '#lib/tageslage.js';
import { wochenDaten } from '#lib/saisonreise.js';
import { plusTage } from '#lib/planung.js';
import { WOCHENTAGE } from '#lib/status.js';

/** Appointment of a game from the official schedule with the stored game day (call-up, changed time) */
export async function spielTermin(spielId) {
	const spiel = SPIELE.find((s) => s.id === spielId);
	if (!spiel) return null;
	const tag = await db.getSpieltag(spielId);
	return {
		...spiel,
		art: 'spiel',
		terminId: spiel.id,
		zeitOffiziell: spiel.zeit,
		zeit: tag?.zeit ?? spiel.zeit,
		aufgebot: tag?.aufgebot ?? null,
		version: tag?.version ?? 1,
		aenderungen: tag?.aenderungen ?? [],
		// Paket 16 (B3): prepared reminders, trainer area only (the player routes pick their fields)
		erinnert: tag?.erinnert ?? {}
	};
}

/** Call-up of one player for a game (for «Heute»): null without a call-up by the trainer */
export async function aufgebotFuer(spielId, spielerId) {
	const tag = await db.getSpieltag(spielId);
	if (!tag?.aufgebot) return null;
	const aufgeboten = tag.aufgebot.includes(spielerId);
	if (!aufgeboten) return { aufgeboten };
	const [eigene] = (await db.getRueckmeldungen(spielId, spielerId)) ?? [];
	return {
		aufgeboten,
		antwort: eigene?.antwort ?? null,
		erneut: bestaetigungNoetig(eigene, tag.version ?? 1)
	};
}

/** Replies to an appointment as the viewer may see them */
export async function rueckmeldungenFuer(termin, { trainer = false, spielerId = null } = {}) {
	const alle = (await db.getRueckmeldungen(termin.terminId)) ?? [];
	const eigene = alle.find((r) => r.spielerId === spielerId) ?? null;
	const aufgebot = termin.aufgebot ?? [];
	const z = zusammenfassung(alle, aufgebot, termin.version);
	return {
		eigene: eigene ? sichtbareRueckmeldung(eigene, { trainer: true }) : null,
		eigeneErneut: bestaetigungNoetig(eigene, termin.version),
		gelesen: (eigene?.gelesenVersion ?? 1) >= termin.version,
		// players see counts only; who has not replied yet only for trainers
		zusammenfassung: trainer ? z : { ...z, offenIds: [] },
		// the list with names and reasons only for trainers; players see counts
		liste: trainer ? alle.map((r) => sichtbareRueckmeldung(r, { trainer: true })) : null
	};
}

/** Game of the current season week, otherwise the next game from today (official schedule) */
export function aktuellesSpielId(nr, heuteIso) {
	const dieseWoche = spieleTage(nr)[0];
	return dieseWoche?.id ?? naechstesSpiel(heuteIso)?.id ?? null;
}

/** Next team training of season week nr from weekday heute (Tuesday or Thursday), or null */
export function trainingTermin(nr, heute) {
	if (!nr) return null;
	const tag = TEAMTRAINING_TAGE.find((t) => WOCHENTAGE.indexOf(t) >= WOCHENTAGE.indexOf(heute));
	if (!tag) return null;
	const datum = plusTage(wochenDaten(nr).von, WOCHENTAGE.indexOf(tag));
	return {
		art: 'training',
		terminId: `training-${datum}`,
		datum,
		tag,
		zeit: TEAMTRAINING_ZEIT,
		aufgebot: null,
		version: 1
	};
}

/** An announcement as a player sees it: counts of reactions and votes, the own choice, no names */
export function ankuendigungFuer(a, spielerId) {
	return {
		_id: a._id,
		text: a.text,
		art: a.art ?? null,
		am: a.am,
		umfrage: a.umfrage ? { frage: a.umfrage.frage, ergebnis: umfrageErgebnis(a) } : null,
		reaktionen: reaktionenZaehlen(a.reaktionen),
		eigeneReaktion: a.reaktionen?.[spielerId] ?? null,
		eigeneStimme: a.stimmen?.[spielerId] ?? null
	};
}

/** Paket 16 (B4): all games of the season with their call-ups (for the time overlap of assignments) */
export async function spieleMitAufgebot() {
	const termine = await Promise.all(SPIELE.map((s) => spielTermin(s.id)));
	return termine.filter(Boolean);
}
