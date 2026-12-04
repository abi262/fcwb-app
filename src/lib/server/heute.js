import { FCWB_HEUTE } from '$app/env/private';
import { heutigerWochentag } from '#lib/status.js';

// Today's weekday ("Mo".."So") in Europe/Zurich.
// E2E tests can fix the day with the env variable FCWB_HEUTE, so "Heute"/"Nächste" are stable.
export function heute() {
	return FCWB_HEUTE ?? heutigerWochentag();
}
