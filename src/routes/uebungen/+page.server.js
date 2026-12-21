import { dev } from '$app/environment';
import db from '#lib/db.js';
import { bibliothek, mitFreigaben, vorhandeneDateien } from '#lib/uebungsvideos.js';

// Exercise library (README 4.1.7). A video only shows if the trainer released it (database) AND its
// file exists: a HEAD request checks static/videos/uebungen/ (works locally and on Netlify).
// Without the team data the text stays (no release = no video).
export async function load({ fetch }) {
	const team = await db.getTeam();
	const liste = mitFreigaben(team?.videoFreigaben);
	return { uebungen: bibliothek(await vorhandeneDateien(fetch, liste, { lokal: dev }), liste) };
}
