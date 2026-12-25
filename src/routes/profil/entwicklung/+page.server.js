// Paket 13 «Entwicklung»: six attributes as a marked simulation, compared with the last week, the season
// start, the last fitness check and earlier seasons (only when such data exists: nothing is invented),
// and «Wie entsteht mein OVR?»: the displayed OVR of Paket 09 next to the attribute value of Paket 13.
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { ardorDaten, entwicklungVon } from '#lib/server/ardorKarte.js';
import { ATTRIBUT_IDS, ENTWICKLUNG_VORSCHLAG, MAX_PRO_SAISON, START } from '#lib/entwicklung.js';
import { OVR_GRENZEN } from '#lib/ovr.js';
import { POSITION_LABEL } from '#lib/planung.js';

const VERGLEICHE = [
	{ id: 'vorwoche', name: 'Vorwoche' },
	{ id: 'saisonstart', name: 'Saisonstart' },
	{ id: 'fitnesscheck', name: 'Letzter Fitnesscheck' },
	{ id: 'frueher', name: 'Frühere Saisons' }
];

export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const { einheiten, ovr, karte } = await ardorDaten(spieler);
	const e = await entwicklungVon(spieler, einheiten);
	const gewaehlt =
		VERGLEICHE.find((v) => v.id === url.searchParams.get('vergleich')) ?? VERGLEICHE[0];
	const werte = e.vergleiche[gewaehlt.id];
	return {
		sichtbar: ENTWICKLUNG_VORSCHLAG,
		farbe: karte.aura.farbe,
		position: POSITION_LABEL[e.position] ?? 'ohne Position',
		attribute: e.attribute,
		gewichtQuelle: e.gewichtQuelle,
		vergleiche: VERGLEICHE,
		vergleich: {
			...gewaehlt,
			werte: werte ? ATTRIBUT_IDS.map((id) => werte[id] ?? START) : null
		},
		alternativ: e.alternativ,
		ovr,
		grenzen: OVR_GRENZEN,
		start: START,
		maxProSaison: MAX_PRO_SAISON
	};
}
