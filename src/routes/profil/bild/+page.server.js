// Paket 13: save the card as a PNG. The picture is drawn in the browser (canvas) and only saved on this
// device; nothing is uploaded or published. The server only sends fields that may be on a picture
// (exportFelder: known card fields, never goals, reviews, pact or health data); the player chooses which.
import { gewaehlterSpieler } from '#lib/server/spieler.js';
import { ardorDaten } from '#lib/server/ardorKarte.js';
import { effekteFuer, sichtbarkeitFuer } from '#lib/ardor.js';
import { FELD_IDS, exportFelder } from '#lib/sichtbarkeit.js';

export async function load({ cookies }) {
	const spieler = await gewaehlterSpieler(cookies);
	const { karte } = await ardorDaten(spieler);
	const sichtbarkeit = sichtbarkeitFuer(spieler);
	return {
		felder: exportFelder(karte, FELD_IDS).map((f) => ({
			...f,
			// preselected: what the team may see anyway
			an: f.id === 'name' || sichtbarkeit[f.id] === true
		})),
		figur: { figur: karte.figur, trikot: karte.figurKit, aura: karte.aura },
		effekte: effekteFuer(spieler)
	};
}
