// Exercise library with optional videos (README 4.1.7, preview page /uebungen).
// The list with stable ids comes unchanged from package 06 (data/uebungsvideos.json). Text is the default:
// a video is only shown if its file exists in static/videos/uebungen/ (vorhanden: URLs the page checked)
// AND the clip is released ("freigabe": "freigegeben") after the trainer checked the movement.
// Draft clips are never shown.
import liste from '../../data/uebungsvideos.json';

export const UEBUNGEN = liste;
export const FREIGEGEBEN = 'freigegeben';

/** Public URL of a path from the list ("videos/uebungen/x.mp4" → "/videos/uebungen/x.mp4") */
export function url(pfad) {
	return '/' + String(pfad ?? '').replace(/^\/+/, '');
}

/** Video data of one exercise, or null if the clip is not released or the file is missing */
export function videoFuer(uebung, vorhanden) {
	if (uebung?.freigabe !== FREIGEGEBEN) return null;
	const video = url(uebung.video);
	if (!vorhanden.includes(video)) return null;
	const poster = url(uebung.poster);
	return { src: video, poster: vorhanden.includes(poster) ? poster : null };
}

/** Why no video is shown (for the readable status text), or null if a video is shown */
export function videoHinweis(uebung, vorhanden) {
	if (uebung?.freigabe !== FREIGEGEBEN)
		return 'Video in Arbeit, noch nicht vom Trainer freigegeben.';
	if (!vorhanden.includes(url(uebung.video))) return 'Video folgt.';
	return null;
}

/**
 * The list with the trainer's releases from the database (team.videoFreigaben, README 4.1.7):
 * true = released, false = withdrawn, missing = state from the JSON file ("entwurf")
 */
export function mitFreigaben(freigaben = {}) {
	return UEBUNGEN.map((u) =>
		typeof freigaben?.[u.id] === 'boolean'
			? { ...u, freigabe: freigaben[u.id] ? FREIGEGEBEN : 'entwurf' }
			: u
	);
}

/**
 * Clips that show a movement of a plan exercise (Paket 08: clips open directly from the unit).
 * Assignment by content of the steps (Hüftheben, Aufstehen vom Stuhl, Liegestütz); the trainer
 * should confirm it. Hand-made units without uebungId get no clip.
 */
export const CLIPS_ZUR_UEBUNG = {
	'einbeinkraft-zuhause': ['stuhl-aufstehen', 'hueftbruecke'],
	'torwart-rumpf-oberkoerper': ['wandliegestuetz']
};

/** Paket 22: exercises and clips explained by the drawn picture sequence of the glute bridge */
export const HUEFTHEBEN = { uebung: 'einbeinkraft-zuhause', clip: 'hueftbruecke' };

/** Released clips with an existing file for one plan exercise (same rules as the library) */
export function clipsFuer(uebungId, vorhanden, liste = UEBUNGEN) {
	const ids = CLIPS_ZUR_UEBUNG[uebungId] ?? [];
	return bibliothek(vorhanden, liste).filter((c) => ids.includes(c.id) && c.video);
}

/** Look up which released clip files exist (HEAD request, works locally and on Netlify).
 *  lokal: false in every build. The clips live in the git-ignored folder static/videos/, which
 *  scripts/build-schutz.js removes from each build output; the build's asset list still names them, so a
 *  HEAD request would wrongly succeed. Without the local folder no clip exists (the text stays). */
export async function vorhandeneDateien(fetch, liste, { lokal = true } = {}) {
	if (!lokal) return [];
	const ergebnisse = await Promise.all(
		zuPruefen(liste).map((pfad) =>
			fetch(pfad, { method: 'HEAD' })
				.then((r) => (r.ok ? pfad : null))
				.catch(() => null)
		)
	);
	return ergebnisse.filter(Boolean);
}

/** Is this id one of the clips in the list? (checked before saving a release) */
export const istUebung = (id) => UEBUNGEN.some((u) => u.id === id);

/** Video and poster URLs of the released clips (only these files are looked up) */
export function zuPruefen(liste = UEBUNGEN) {
	return liste
		.filter((u) => u.freigabe === FREIGEGEBEN)
		.flatMap((u) => [url(u.video), url(u.poster)]);
}

/** All exercises with video or reason, for the page */
export function bibliothek(vorhanden, liste = UEBUNGEN) {
	return liste.map((u) => ({
		id: u.id,
		titel: u.titel,
		kurztext: u.kurztext,
		video: videoFuer(u, vorhanden),
		hinweis: videoHinweis(u, vorhanden)
	}));
}
