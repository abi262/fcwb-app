// Paket 25: weekly ranking (rules in src/lib/rangliste.js). Voluntary, off by default. The page only gets
// places 1 to 3 of players who take part and the own entry: no ids, no lower places, no reasons, no pause.
// Limit (README 4.1.25): players choose their profile without a password, so the consent is stored per
// player but cannot prove who gave it. Real names need a login first.
import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { DATEN_FEHLER, einheitenDerWoche, gewaehlterSpieler } from '#lib/server/spieler.js';
import { teamKarten } from '#lib/server/ardorKarte.js';
import { datumInZuerich, isoWoche, montagVon, plusTage } from '#lib/planung.js';
import { anzahlInWoche, nimmtTeil, ranglisteFuer } from '#lib/rangliste.js';

const FEHLER = 'Das konnte nicht gespeichert werden. Bitte versuche es nochmals.';

export async function load({ cookies, url }) {
	const spieler = await gewaehlterSpieler(cookies);
	const heute = datumInZuerich();
	const woche = isoWoche(heute);
	const [team, teilnehmer] = await Promise.all([db.getTeam(), db.getRanglisteTeilnehmer()]);
	if (!team || !teilnehmer) error(503, DATEN_FEHLER);

	const dabei = nimmtTeil(spieler);
	// an own demo is never part of the shared list: only its own player sees it there
	const alle = spieler.demo && dabei ? [...teilnehmer, spieler] : teilnehmer;
	const listen = await Promise.all(alle.map((s) => einheitenDerWoche(s, woche)));
	if (listen.includes(null)) error(503, DATEN_FEHLER);
	const karten = await teamKarten(alle);
	const zaehlung = alle.map((s, i) => ({
		id: s._id,
		name: karten[i].name,
		anzahl: anzahlInWoche(listen[i], heute)
	}));
	const { oben, eigene, zusammen } = ranglisteFuer(zaehlung, spieler._id);
	const eintrag = ({ id, name, platz, anzahl }) => {
		const { figur, trikot, aura } = karten.find((k) => k._id === id);
		return { name, platz, anzahl, figur, trikot, aura, ich: id === spieler._id };
	};
	const eigeneAnzahl = zaehlung.find((z) => z.id === spieler._id)?.anzahl ?? null;

	const meldung = url.searchParams.get('meldung');
	return {
		teamziel: team.teamziel,
		trainer: team.trainer,
		dabei,
		seit: dabei ? (spieler.ardor.rangliste.seit ?? null) : null,
		demo: Boolean(spieler.demo),
		von: montagVon(heute),
		bis: plusTage(montagVon(heute), 6),
		oben: oben.map(eintrag),
		eigene: eigene ? eintrag(eigene) : null,
		eigeneAnzahl,
		zusammen,
		// only when it matches the saved choice (an old link never shows a wrong message)
		meldung: (meldung === 'dabei' && dabei) || (meldung === 'aus' && !dabei) ? meldung : null
	};
}

// Only the chosen player himself can be switched, and only in his own document (idempotent)
async function setzeTeilnahme(cookies, an) {
	const spieler = await gewaehlterSpieler(cookies);
	if (nimmtTeil(spieler) !== an) {
		const rangliste = an ? { an: true, seit: datumInZuerich() } : { an: false };
		if (!(await db.setzeArdor(spieler._id, { rangliste }))) return fail(500, { fehler: FEHLER });
	}
	redirect(303, `/team/rangliste?meldung=${an ? 'dabei' : 'aus'}`);
}

export const actions = {
	mitmachen: ({ cookies }) => setzeTeilnahme(cookies, true),
	aussteigen: ({ cookies }) => setzeTeilnahme(cookies, false)
};
