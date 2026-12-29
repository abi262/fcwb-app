import { dev } from '$app/environment';
import db from '#lib/db.js';
import { KATEGORIE_LABEL, ORT_KURZ } from '#lib/planung.js';
import { bibliothek, mitFreigaben, vorhandeneDateien } from '#lib/uebungsvideos.js';

// Exercise library (README 4.1.7). A video only shows if the trainer released it (database) AND its
// file exists: a HEAD request checks static/videos/uebungen/ (works locally and on Netlify).
// Without the team data the text stays (no release = no video).
// Paket 29: below the plan exercises with goal, material, time and steps, filtered by a GET form.
export async function load({ fetch, url }) {
	const [team, alle] = await Promise.all([db.getTeam(), db.getUebungen()]);
	const aus = (name, erlaubt) => {
		const wert = url.searchParams.get(name) ?? '';
		return Object.hasOwn(erlaubt, wert) ? wert : '';
	};
	const filter = { art: aus('art', KATEGORIE_LABEL), ort: aus('ort', ORT_KURZ) };
	const anleitungen = (alle ?? [])
		.filter(
			(u) =>
				(!filter.art || u.kategorie === filter.art) && (!filter.ort || u.orte.includes(filter.ort))
		)
		.map((u) => ({
			id: String(u.id ?? u._id),
			name: u.name,
			art: KATEGORIE_LABEL[u.kategorie] ?? '',
			orte: u.orte.map((o) => ORT_KURZ[o]).join(' oder '),
			dauer: u.dauer,
			material: u.material ?? null,
			ziel: u.ziel,
			schritte: u.schritte,
			hinweis: u.hinweis ?? null
		}))
		.sort((a, b) => a.art.localeCompare(b.art, 'de') || a.name.localeCompare(b.name, 'de'));
	const liste = mitFreigaben(team?.videoFreigaben);
	return {
		uebungen: bibliothek(await vorhandeneDateien(fetch, liste, { lokal: dev }), liste),
		anleitungen,
		gesamt: alle?.length ?? 0,
		filter,
		arten: KATEGORIE_LABEL,
		orte: ORT_KURZ,
		vonTrainer: url.searchParams.get('von') === 'trainer'
	};
}
