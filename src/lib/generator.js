// ARDOR XI (A4, design draft Paket 11 «Training»): «Training zusammenstellen». Builds ONE voluntary
// unit from the exercise library by position, weakness (category), duration, place, equipment and the
// load of the week. Pure function, unit-tested. Rules:
//  - game day or the day before a game: recovery only (prevention, entry level, at most 15 min.),
//    no extra load before games (Paket 09, trainer rule);
//  - already two voluntary units this week: no further unit, rest is recommended;
//  - the result is voluntary: it never counts for the weekly target.
import { passendeUebungen } from '#lib/planung.js';
import { folgetag } from '#lib/tageslage.js';

export const DAUERN = [10, 15, 20, 30, 45];
export const MAX_FREIWILLIG_PRO_WOCHE = 2;
export const ERHOLUNG_MAX_MIN = 15;

// equipment that needs a gym or more than a mat at home
const GERAET =
	/hantel|kabelzug|box|ergometer|velo|bank|hütchen|ball|markierung|partner|band|hügel/i;

/** Can the exercise be done without equipment (at most a mat, a chair or a pillow)? */
export function ohneGeraet(uebung) {
	return !GERAET.test(uebung.material ?? '');
}

/**
 * @returns {{ modus: 'normal'|'erholung'|'genug'|'leer', grund: string, uebung: object|null, dauer: number }}
 */
export function trainingVorschlag({
	uebungen,
	profil,
	kategorie,
	dauer,
	ort,
	material = 'mit',
	tag,
	spieleTage = [],
	freiwilligDieseWoche = 0
}) {
	if (freiwilligDieseWoche >= MAX_FREIWILLIG_PRO_WOCHE) {
		return {
			modus: 'genug',
			grund:
				'Du hast diese Woche schon zwei freiwillige Einheiten. Erholung ist jetzt das beste Training.',
			uebung: null,
			dauer: 0
		};
	}
	const vorSpiel = spieleTage.some((s) => s.tag === tag || s.tag === folgetag(tag));
	const zielKategorie = vorSpiel ? 'praevention' : kategorie;
	const zielDauer = vorSpiel ? Math.min(dauer, ERHOLUNG_MAX_MIN) : dauer;
	const suchProfil = {
		position: profil?.position ?? 'mittelfeld',
		orte: [ort],
		niveau: vorSpiel ? 'einstieg' : (profil?.niveau ?? 'mittel'),
		zeit: zielDauer
	};
	let kandidaten = passendeUebungen(uebungen, suchProfil, zielKategorie, 'fit', { saison: true });
	if (material === 'ohne') kandidaten = kandidaten.filter(ohneGeraet);
	const uebung = kandidaten[0] ?? null;
	if (!uebung) {
		return {
			modus: 'leer',
			grund:
				'Für diese Auswahl passt keine Übung. Wähle mehr Zeit, einen anderen Ort oder «mit Material».',
			uebung: null,
			dauer: 0
		};
	}
	return {
		modus: vorSpiel ? 'erholung' : 'normal',
		grund: vorSpiel
			? 'Spiel am selben oder nächsten Tag: nur lockere Erholung, keine Zusatzbelastung.'
			: 'Passt zu Position, Zeit, Ort und Material. Freiwillig, zählt nicht für das Wochenziel.',
		uebung,
		dauer: Math.min(uebung.dauer, zielDauer)
	};
}

/** Short version of a unit: half the time, rounded to 5 minutes, at least 5 */
export function kurzDauer(dauer) {
	return Math.max(5, Math.round(Number(dauer) / 2 / 5) * 5);
}
