import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER } from '#lib/server/spieler.js';
import { FREIGEGEBEN, istUebung, mitFreigaben, url } from '#lib/uebungsvideos.js';

const vorhanden = (fetch, pfad) =>
	fetch(pfad, { method: 'HEAD' })
		.then((r) => r.ok)
		.catch(() => false);

// Trainer: release each exercise clip one by one after checking the movement (README 4.1.7).
// Shows whether the files exist; a release without a file shows players the text only.
export async function load({ fetch, url: seite }) {
	const team = await db.getTeam();
	if (!team) error(503, DATEN_FEHLER);
	const clips = await Promise.all(
		mitFreigaben(team.videoFreigaben).map(async (u) => ({
			id: u.id,
			titel: u.titel,
			freigegeben: u.freigabe === FREIGEGEBEN,
			video: await vorhanden(fetch, url(u.video)),
			poster: await vorhanden(fetch, url(u.poster))
		}))
	);
	const id = seite.searchParams.get('id');
	const clip = clips.find((c) => c.id === id);
	const art = seite.searchParams.get('meldung');
	// message only if it is still true
	const meldung =
		clip && art === 'freigegeben' && clip.freigegeben
			? `«${clip.titel}» ist freigegeben.`
			: clip && art === 'zurueckgezogen' && !clip.freigegeben
				? `«${clip.titel}» ist wieder ein Entwurf. Die Spieler sehen nur den Text.`
				: null;
	return { clips, meldung };
}

export const actions = {
	default: async ({ request }) => {
		const daten = await request.formData();
		const id = String(daten.get('id') ?? '');
		const freigeben = daten.get('freigabe') === 'ja';
		if (!istUebung(id)) return fail(400, { fehler: 'Diese Übung gibt es nicht.' });
		if (!(await db.setzeVideoFreigabe(id, freigeben))) {
			return fail(500, { fehler: 'Die Freigabe konnte nicht gespeichert werden.' });
		}
		redirect(
			303,
			`/trainer/videos?meldung=${freigeben ? 'freigegeben' : 'zurueckgezogen'}&id=${id}`
		);
	}
};
