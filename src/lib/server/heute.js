import { FCWB_HEUTE, FCWB_SAISONTAG } from '$app/env/private';
import { datumInZuerich } from '#lib/planung.js';
import { heutigerWochentag } from '#lib/status.js';

// Today's weekday ("Mo".."So") in Europe/Zurich.
// E2E tests can fix the day with the env variable FCWB_HEUTE, so "Heute"/"Nächste" are stable.
export function heute() {
	return FCWB_HEUTE ?? heutigerWochentag();
}

// Today's date for games and team trainings (Europe/Zurich). E2E tests fix it with FCWB_SAISONTAG, so a test
// of the game week gives the same result on every day of the year. Plans and points use the real date.
export function saisonTag() {
	return FCWB_SAISONTAG ?? datumInZuerich();
}
