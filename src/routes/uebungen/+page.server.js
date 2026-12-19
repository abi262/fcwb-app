import { bibliothek, zuPruefen } from '#lib/uebungsvideos.js';

// Exercise library (README 4.1.7, separate preview page). For released clips, a HEAD request checks
// whether the file in static/videos/uebungen/ really exists (works locally and on Netlify).
export async function load({ fetch }) {
	const pruefen = zuPruefen();
	const ergebnisse = await Promise.all(
		pruefen.map((pfad) =>
			fetch(pfad, { method: 'HEAD' })
				.then((r) => (r.ok ? pfad : null))
				.catch(() => null)
		)
	);
	return { uebungen: bibliothek(ergebnisse.filter(Boolean)) };
}
