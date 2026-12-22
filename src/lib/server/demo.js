// Paket 21: own demo per test person. All personal data of a player hangs on the player document and on the
// units with its id, so an independent copy of both is a separate game state. No account and no e-mail: a
// random key sits only in an httpOnly cookie of the device; the database stores its SHA-256 hash.
// Pure functions (time and weekday are parameters); the writing happens in src/lib/db.js.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { ObjectId } from 'mongodb';
import { figurZuteilen } from '#lib/aussehen.js';
import { montagVon } from '#lib/planung.js';
import { STATUS } from '#lib/status.js';
import { SPIELER_IDS, einheiten, spieler, weitereSpieler } from '#lib/server/beispieldaten.js';

export const LIVE_DB = 'fcwbDB';
export const DEMO_TAGE = 7;
export const DEMO_DAUER_MS = DEMO_TAGE * 24 * 60 * 60 * 1000;
/** Upper limit, so nobody can fill the shared preview database */
export const DEMO_MAX = 60;

export const DEMO_COOKIE_OPTIONEN = {
	path: '/',
	httpOnly: true,
	sameSite: 'lax',
	maxAge: DEMO_DAUER_MS / 1000
};

/** Shared team functions are read-only in an own demo: one text for all refused actions */
export const DEMO_TEAM_HINWEIS =
	'In deiner eigenen Demo ist das Team nur zum Ansehen. Antworten und Abstimmen gehören zum gemeinsamen Team.';

/** Start states of a demo. `quelle`: key of SPIELER_IDS; "neu" starts without a profile. */
export const DEMO_VORLAGEN = {
	neu: { titel: 'Neu starten', text: 'Mit Einführung: Position, Training und Figur' },
	fluegel: {
		titel: 'Flügel mit laufender Woche',
		text: 'Drei Einheiten, eine davon heute offen',
		quelle: 'fluegel'
	},
	torwart: {
		titel: 'Torwart mit Trainingsplan',
		text: 'Woche 4 von 10',
		quelle: 'torwart'
	},
	verteidiger: {
		titel: 'Verteidigung ohne Plan',
		text: 'Profil vorhanden, noch keine Einheiten',
		quelle: 'verteidiger'
	}
};

/** Demos exist only in test and preview databases, never in the live database */
export function demoErlaubt(dbName) {
	return Boolean(dbName) && dbName !== LIVE_DB;
}

export const neuerSchluessel = () => randomBytes(32).toString('base64url');

export const pruefsumme = (schluessel) =>
	createHash('sha256').update(String(schluessel)).digest('hex');

/** Does the key of this device open this demo player, and has the demo not expired yet? */
export function demoGueltig(spieler, schluessel, jetzt = new Date()) {
	const demo = spieler?.demo;
	if (!demo?.schluessel || !schluessel) return false;
	if (!(new Date(demo.ablauf) > jetzt)) return false;
	const a = Buffer.from(String(demo.schluessel));
	const b = Buffer.from(pruefsumme(schluessel));
	return a.length === b.length && timingSafeEqual(a, b);
}

/** Documents of one demo: { spieler, einheiten }. id: 24 hex characters of the player (kept on a reset).
 *  tag: weekday of the start. The first open unit is moved to it, so every person starts with the same
 *  situation ("Heute") on every test day. returns null for an unknown template. */
export function demoDokumente(vorlage, { id, schluesselHash, tag, heuteIso, jetzt = new Date() }) {
	if (!Object.hasOwn(DEMO_VORLAGEN, vorlage)) return null;
	const { quelle } = DEMO_VORLAGEN[vorlage];
	const demo = {
		vorlage,
		schluessel: schluesselHash,
		start: jetzt,
		ablauf: new Date(jetzt.getTime() + DEMO_DAUER_MS)
	};
	const _id = new ObjectId(id);
	if (!quelle) {
		return {
			spieler: {
				_id,
				name: 'Neuer Spieler',
				profil: null,
				// existing plan template, so «Heute» shows units after the introduction (shown as sample plan)
				plan: { vorlageId: 'gemischt', start: montagVon(heuteIso), anpassungen: [], extras: [] },
				fokus: {
					titel: 'Gut in die Vorbereitung starten',
					tipp: 'Beginne ruhig und bleib regelmässig dran.'
				},
				verlauf: [],
				pauseDieseWoche: false,
				demo
			},
			einheiten: []
		};
	}
	const original =
		quelle === 'fluegel'
			? spieler
			: weitereSpieler(heuteIso).find((s) => String(s._id) === SPIELER_IDS[quelle]);
	const kopie = {
		...structuredClone({ ...original, _id: null }),
		_id,
		// the assignment depends on the id: keep the figure of the template, so all copies start alike
		ardor: { aussehen: { figur: figurZuteilen(SPIELER_IDS[quelle]) } },
		demo
	};
	const eigene = quelle === 'fluegel' ? structuredClone(einheiten) : [];
	const offen = eigene.find((e) => e.status === STATUS.OFFEN);
	if (offen) offen.wochentag = tag;
	return {
		spieler: kopie,
		einheiten: eigene.map((e) => ({ ...e, spielerId: id, erstelltAm: jetzt }))
	};
}

/** The demo data a page may see: never the hash of the key */
export const demoInfo = (demo) => (demo ? { vorlage: demo.vorlage, ablauf: demo.ablauf } : null);
