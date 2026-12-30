import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import {
	DATEN_FEHLER,
	einheitenDerWoche,
	gewaehlterSpieler,
	planDieserWoche
} from '#lib/server/spieler.js';
import { heute as heuteInZuerich, saisonTag } from '#lib/server/heute.js';
import { spielWoche } from '#lib/spielplan.js';
import { aktuelleSaisonWoche } from '#lib/kabine.js';
import { freigegebeneTeamwoche } from '#lib/teamwoche.js';
import { etappen } from '#lib/saisonreise.js';
import {
	TEAMTRAINING_ZEIT,
	pflichtStand,
	spieleDieserWoche,
	tagesDetails,
	teamTageDerWoche,
	wochenStreifen
} from '#lib/tageslage.js';
import { aufgebotFuer } from '#lib/server/team.js';
import { DAUERN, trainingVorschlag } from '#lib/generator.js';
import { KATEGORIE_LABEL, ORT_KURZ, ORT_LABEL, montagVon, positionText } from '#lib/planung.js';
import { STATUS_LABEL, WOCHENTAGE, WOCHENTAG_LANG } from '#lib/status.js';
import { SELBST_EINGETRAGEN } from '#lib/rangliste.js';

// ARDOR XI (A4, design draft Paket 11): week calendar with own units, team trainings and games,
// the stage of the season journey, «Training zusammenstellen» and free training.

// Generator choice from the URL or a form; every value is checked against a fixed list
function auswahlAus(werte, heute, profil) {
	const tage = WOCHENTAGE.slice(Math.max(0, WOCHENTAGE.indexOf(heute)));
	const kategorie = String(werte.get('kategorie') ?? '');
	const dauer = Number(werte.get('dauer'));
	const ort = String(werte.get('ort') ?? '');
	const material = werte.get('material') === 'ohne' ? 'ohne' : 'mit';
	const tag = String(werte.get('tag') ?? heute);
	// hasOwn instead of "in": inherited names like "toString" are no valid choice
	if (!Object.hasOwn(KATEGORIE_LABEL, kategorie) || !Object.hasOwn(ORT_LABEL, ort)) return null;
	if (!DAUERN.includes(dauer)) return null;
	if (!tage.includes(tag)) return null;
	return { kategorie, dauer, ort, material, tag, position: profil?.position };
}

async function grundlagen(cookies) {
	const spieler = await gewaehlterSpieler(cookies);
	const { woche, fehler } = await planDieserWoche(spieler);
	const [team, einheiten, uebungen] = await Promise.all([
		db.getTeam(),
		einheitenDerWoche(spieler, woche),
		db.getUebungen()
	]);
	if (fehler || !team || !einheiten || !uebungen) error(503, DATEN_FEHLER);
	const nr = aktuelleSaisonWoche(spieler);
	return {
		spieler,
		woche,
		team,
		einheiten,
		uebungen,
		nr,
		spiele: spieleDieserWoche(saisonTag()),
		heute: heuteInZuerich()
	};
}

const freiwilligeAnzahl = (einheiten) =>
	einheiten.filter((e) => SELBST_EINGETRAGEN.includes(e.herkunft)).length;

export async function load({ cookies, url }) {
	const { spieler, team, einheiten, uebungen, nr, spiele, heute } = await grundlagen(cookies);
	const teamTage = teamTageDerWoche(saisonTag());

	const kalender = WOCHENTAGE.map((tag) => ({
		tag,
		lang: WOCHENTAG_LANG[tag],
		heute: tag === heute,
		einheiten: einheiten
			.filter((e) => e.wochentag === tag)
			.map((e) => ({
				_id: e._id,
				titel: e.titel,
				dauer: e.dauer,
				status: e.status,
				statusLabel: STATUS_LABEL[e.status],
				freiwillig: Boolean(e.freiwillig)
			})),
		team: teamTage.includes(tag) ? { zeit: TEAMTRAINING_ZEIT, dauer: 90 } : null,
		spiele: spiele.filter((s) => s.tag === tag)
	}));

	// the same strip and day details as on «Heute» (reading only)
	const tagesInfo = {
		heute,
		einheiten,
		pause: spieler.pauseDieseWoche,
		teamTage,
		spieleTage: await Promise.all(
			spiele.map(async (s) => ({ ...s, aufgebot: await aufgebotFuer(s.id, spieler._id) }))
		)
	};
	const tag = url.searchParams.get('tag');
	const wahl = url.searchParams.get('wahl');

	const reise = etappen(nr, (n) => freigegebeneTeamwoche(team, n));
	const auswahl = auswahlAus(url.searchParams, heute, spieler.profil);
	const vorschlag = auswahl
		? trainingVorschlag({
				uebungen,
				profil: spieler.profil,
				...auswahl,
				spieleTage: spiele,
				freiwilligDieseWoche: freiwilligeAnzahl(einheiten)
			})
		: null;

	return {
		nr,
		etappe: nr ? reise[nr - 1] : null,
		naechsteEtappe: nr && nr < 12 ? reise[nr] : reise[0],
		kalender,
		stand: pflichtStand(einheiten),
		streifen: wochenStreifen(tagesInfo),
		tagesDetails: tagesDetails({
			...tagesInfo,
			montag: montagVon(saisonTag()),
			schwerpunkt: freigegebeneTeamwoche(team, spielWoche(saisonTag()))?.titel ?? null
		}),
		// the proposal form uses «tag» as well: there it is the day of the new unit
		tagWahl: !auswahl && WOCHENTAGE.includes(tag) ? tag : null,
		wahl: auswahl
			? 'erstellen'
			: ['erstellen', 'erfassen', 'challenges'].includes(wahl)
				? wahl
				: null,
		heute,
		position: positionText(spieler.profil) ?? '',
		auswahl,
		vorschlag: vorschlag
			? {
					...vorschlag,
					uebung: vorschlag.uebung
						? {
								id: vorschlag.uebung.id,
								name: vorschlag.uebung.name,
								ziel: vorschlag.uebung.ziel,
								material: vorschlag.uebung.material
							}
						: null
				}
			: null,
		optionen: {
			kategorien: KATEGORIE_LABEL,
			orte: ORT_LABEL,
			dauern: DAUERN,
			tage: WOCHENTAGE.slice(Math.max(0, WOCHENTAGE.indexOf(heute)))
		},
		freiwillig: freiwilligeAnzahl(einheiten),
		meldung:
			url.searchParams.get('meldung') === 'eingetragen' ? 'Freiwillige Einheit eingetragen.' : null
	};
}

export const actions = {
	// the proposal is computed again on the server: the browser only sends the choice
	eintragen: async ({ request, cookies }) => {
		const { spieler, woche, einheiten, uebungen, spiele, heute } = await grundlagen(cookies);
		const auswahl = auswahlAus(await request.formData(), heute, spieler.profil);
		if (!auswahl)
			return fail(400, { fehler: 'Bitte wähle Fokus, Dauer, Ort und Tag aus der Liste.' });
		const v = trainingVorschlag({
			uebungen,
			profil: spieler.profil,
			...auswahl,
			spieleTage: spiele,
			freiwilligDieseWoche: freiwilligeAnzahl(einheiten)
		});
		if (!v.uebung) return fail(409, { fehler: v.grund });
		const u = v.uebung;
		const id = await db.createEinheit({
			spielerId: spieler._id,
			woche,
			herkunft: 'generator',
			uebungId: u.id,
			titel: u.name,
			wochentag: auswahl.tag,
			dauer: v.dauer,
			ort: ORT_KURZ[auswahl.ort],
			material: u.material,
			ziel: u.ziel,
			schritte: u.schritte,
			hinweis: v.modus === 'erholung' ? `Nur locker: ${v.grund} ${u.hinweis}` : u.hinweis,
			quelle: u.quelle,
			freiwillig: true
		});
		if (!id) return fail(500, { fehler: 'Die Einheit konnte nicht gespeichert werden.' });
		redirect(303, `/einheiten/${id}`);
	},

	// free training: the player trained without a plan and enters the real minutes (5 – 90)
	frei: async ({ request, cookies }) => {
		const { spieler, woche, heute } = await grundlagen(cookies);
		const daten = await request.formData();
		const art = String(daten.get('art') ?? '');
		const minuten = Number(daten.get('minuten'));
		if (!Object.hasOwn(KATEGORIE_LABEL, art))
			return fail(400, { freiFehler: 'Bitte wähle, was du trainiert hast.' });
		if (!Number.isInteger(minuten) || minuten < 5 || minuten > 90) {
			return fail(400, { freiFehler: 'Bitte gib die Minuten als ganze Zahl von 5 bis 90 ein.' });
		}
		const id = await db.createEinheit({
			spielerId: spieler._id,
			woche,
			herkunft: 'frei',
			titel: `Freies Training · ${KATEGORIE_LABEL[art]}`,
			wochentag: heute,
			dauer: minuten,
			ort: 'Frei gewählt',
			material: 'Frei gewählt',
			ziel: 'Selbst gewähltes Training ohne Plan.',
			schritte: ['Frei trainiert, die Minuten hast du selbst eingetragen.'],
			hinweis: '',
			freiwillig: true
		});
		if (!id || !(await db.setzeErledigtMitDauer(id, minuten))) {
			return fail(500, { freiFehler: 'Das Training konnte nicht gespeichert werden.' });
		}
		redirect(303, `/?meldung=erledigt&id=${id}`);
	}
};
