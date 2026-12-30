import { MongoClient, ObjectId } from 'mongodb'; // See https://www.mongodb.com/docs/drivers/node/current/quick-start/
import { DB_URI, DB_NAME } from '$app/env/private';
import { STATUS, STATUS_WERTE, WOCHENTAGE } from '#lib/status.js';
import { beispielSammlungen, planvorlagen } from '#lib/server/beispieldaten.js';
import { waehlerSchluessel } from '#lib/teamlogik.js';
import { DEMO_MAX, demoDokumente, demoErlaubt } from '#lib/server/demo.js';
import { datumInZuerich, isoWoche } from '#lib/planung.js';
import { istDieseWoche, mitFrueherenWochen } from '#lib/wochenwechsel.js';

// Clean up common copy/paste mistakes in the connection string (spaces, quotes, duplicated "DB_URI=")
const uri = (DB_URI ?? '')
	.trim()
	.replace(/^["'<]+|["'>]+$/g, '')
	.replace(/^(DB_URI\s*=\s*)+/i, '')
	.trim();

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

// Connect with the first request (hooks.server.js), not when the module loads: if the database cannot be
// reached at that moment, the next request simply tries again instead of the app staying down until a restart.
let verbindung = null;
function verbinden() {
	verbindung ??= client.connect().catch((error) => {
		verbindung = null;
		console.log(error.message);
	});
	return verbindung;
}

// select database: "fcwbDB" (live) by default, a separate one for tests and deploy previews
const db = client.db(DB_NAME);

// Convert a MongoDB document into a plain object (ObjectId -> string), so it can be sent to the browser
function toPlain(doc) {
	if (!doc) return null;
	return { ...doc, _id: doc._id.toString() };
}

// Returns an ObjectId or null if the id is not valid (e.g. someone types a wrong URL)
function toObjectId(id) {
	return typeof id === 'string' && ObjectId.isValid(id) ? new ObjectId(id) : null;
}

// Sort units by weekday (Mo..So), then by their order within the day
function sortByWeekday(a, b) {
	const day = WOCHENTAGE.indexOf(a.wochentag) - WOCHENTAGE.indexOf(b.wochentag);
	return day !== 0 ? day : (a.reihenfolge ?? 0) - (b.reihenfolge ?? 0);
}

//////////////////////////////////////////
// Spieler (players) – selected without a password (cookie), see README 4.1.2
//////////////////////////////////////////

// Example player:
/*
{
  name: "Flügel Test",
  profil: { position: "fluegel", orte: ["gym", "zuhause"], niveau: "fit", fokus: "gemischt" }, // or null
  plan: { vorlageId: "gemischt", start: "2026-12-07", anpassungen: [{ woche, slot, uebungId }],
          extras: [{ woche, tag, uebungId }] },                                                 // or null
  fokus: { titel, tipp }, verlauf: [...], pauseDieseWoche: false
}
*/

// Paket 21: players of an own demo never appear in the roster, call-up or statistics of the shared team
const OHNE_DEMO = { demo: { $exists: false } };

// Progress of finished weeks: read together with the player, so every page counts the same (never stored,
// rules in wochenwechsel.js). Units without a player belong to the first player. Throws on database errors.
async function mitWochen(liste) {
	if (!liste.length) return liste;
	const ids = liste.map((s) => s._id);
	const [ersterId, einheiten] = await Promise.all([
		getErsterSpielerId(),
		db
			.collection('einheiten')
			.find({ $or: [{ spielerId: { $in: ids } }, { spielerId: { $exists: false } }] })
			.toArray()
	]);
	const nachSpieler = Object.groupBy(einheiten, (e) => e.spielerId ?? ersterId);
	const woche = isoWoche(datumInZuerich());
	return liste.map((s) => mitFrueherenWochen(s, nachSpieler[s._id] ?? [], woche));
}

// returns: all players of the team (oldest first, without demos) or null on database error
async function getSpielerListe() {
	try {
		const liste = await db.collection('spieler').find(OHNE_DEMO).sort({ _id: 1 }).toArray();
		return await mitWochen(liste.map(toPlain));
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Paket 25: only the players who switched the weekly ranking on themselves (never a demo)
// returns: array of players or null on database error
async function getRanglisteTeilnehmer() {
	try {
		const filter = { ...OHNE_DEMO, 'ardor.rangliste.an': true };
		const liste = await db.collection('spieler').find(filter).sort({ _id: 1 }).toArray();
		return await mitWochen(liste.map(toPlain));
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// returns: player object or null (invalid id, not found or database error)
async function getSpieler(id) {
	const objectId = toObjectId(id);
	if (!objectId) return null;
	try {
		const spieler = await db.collection('spieler').findOne({ _id: objectId });
		return spieler ? (await mitWochen([toPlain(spieler)]))[0] : null;
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Units without a player (created before players existed) belong to the first player.
// returns: id of the first player or null
async function getErsterSpielerId() {
	try {
		const erster = await db
			.collection('spieler')
			.findOne(OHNE_DEMO, { sort: { _id: 1 }, projection: { _id: 1 } });
		return erster?._id.toString() ?? null;
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Update fields of a player document (profile, plan, pause week)
// returns: true if saved, otherwise false
async function updateSpieler(id, felder) {
	const objectId = toObjectId(id);
	if (!objectId) return false;
	try {
		const result = await db.collection('spieler').updateOne({ _id: objectId }, { $set: felder });
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

const setzeProfil = (id, profil) => updateSpieler(id, { profil });
const setzePlan = (id, plan) => updateSpieler(id, { plan });
// Player card (README 4.1.11): { zeit, antworten, typ, typSelbstGewaehlt, figur, siegel } + date
const setzeSpielerkarte = (id, karte) =>
	updateSpieler(id, { karte: { ...karte, gespeichertAm: new Date() } });
// Equipped jersey in the Kabine (stable rank id "E" … "SSS"; the route checks that it is unlocked)
// and the highest rank at that moment (to show a newly unlocked rank later)
const setzeTrikot = (id, rangId, stand) => updateSpieler(id, { kabine: { trikot: rangId, stand } });
// ARDOR XI (A3): voluntary extra mission of a calendar week ("2026-W51"), private, 0 XP and 0 points.
// Only a tick in the player's own document; it never changes units, XP or season points.
const setzeMission = (id, woche, erledigt) =>
	/^\d{4}-W\d{2}$/.test(woche)
		? updateSpieler(id, { [`missionen.${woche}`]: Boolean(erledigt) })
		: Promise.resolve(false);

// ARDOR XI Pakete 13–15: fields below `spieler.ardor` (character, Erwachen draft, appearance, pact, goals,
// card settings, aura and effects, achievements; schema in src/lib/ardor.js). Only these sub-objects can
// be written, each as a dot path ("erwachen.antworten"), so other player data is never overwritten.
// None of them changes units, XP or season points.
const ARDOR_BEREICHE = [
	'charakter',
	'erwachen',
	'aussehen',
	'pakt',
	'ziele',
	'profil',
	'kabine',
	'erfolge',
	'einfuehrung', // Paket 21: step of the introduction { schritt, fertig }
	'rangliste' // Paket 25: voluntary weekly ranking { an, seit }, off by default
];
function setzeArdor(id, felder) {
	const pfade = Object.keys(felder ?? {});
	if (!pfade.length || !pfade.every((p) => ARDOR_BEREICHE.includes(p.split('.')[0]))) {
		return Promise.resolve(false);
	}
	return updateSpieler(id, Object.fromEntries(pfade.map((p) => [`ardor.${p}`, felder[p]])));
}

// Weekly quiz or review of one season week (Paket 07, README 4.1.8): saved once, never overwritten.
// The filter only matches while this week has no entry yet, so a double click or two requests at the
// same time give at most one entry (and the points are computed from the entries, never sent).
// art: "quiz" | "rueckblick", nr: season week 1 … 12, antworten: validated choice ids
// returns: "gespeichert", "vorhanden" (already done before) or null on error
async function speichereWochenabschluss(id, art, nr, antworten) {
	const objectId = toObjectId(id);
	if (!objectId || !['quiz', 'rueckblick'].includes(art) || !Number.isInteger(nr)) return null;
	const feld = `saison.${art}.${nr}`;
	try {
		const result = await db
			.collection('spieler')
			.updateOne(
				{ _id: objectId, [feld]: { $exists: false } },
				{ $set: { [feld]: { antworten, am: new Date() } } }
			);
		if (result.modifiedCount === 1) return 'gespeichert';
		const vorhanden = await db
			.collection('spieler')
			.countDocuments({ _id: objectId, [feld]: { $exists: true } });
		return vorhanden ? 'vorhanden' : null;
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

//////////////////////////////////////////
// Übungsbibliothek and plan templates (versioned in data/*.json, loaded by the seed)
//////////////////////////////////////////

// returns: array (sorted by name) or null on database error
async function getUebungen() {
	try {
		const liste = await db.collection('uebungen').find({}).toArray();
		return liste.map(toPlain).sort((a, b) => a.name.localeCompare(b.name, 'de'));
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// returns: array or null on database error.
// Templates from the repo that the database does not have yet (e.g. the 12-week season templates of
// Paket 08 before the next "npm run seed") are added read-only; existing templates are never changed,
// so plans already assigned keep their template and history.
async function getPlanvorlagen() {
	try {
		const ausDb = (await db.collection('planvorlagen').find({}).toArray()).map(toPlain);
		const ids = new Set(ausDb.map((v) => v.id));
		return [...ausDb, ...planvorlagen.filter((v) => !ids.has(v.id)).map((v) => structuredClone(v))];
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

//////////////////////////////////////////
// Team (team goal, trainer name)
//////////////////////////////////////////

// returns: team object or null
async function getTeam() {
	try {
		const team = await db.collection('team').findOne({});
		return toPlain(team);
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Team week (README 4.1.9): the trainer saves a draft, players only see the released version.
// team.wochen = { "5": { entwurf: {...}, freigabe: {..., am} } }
// returns: true if saved, otherwise false
async function speichereTeamwocheEntwurf(nr, inhalt) {
	if (!Number.isInteger(nr)) return false;
	try {
		const result = await db
			.collection('team')
			.updateOne(
				{},
				{ $set: { [`wochen.${nr}.entwurf`]: { ...inhalt, gespeichertAm: new Date() } } }
			);
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// Release the saved draft of a week in one atomic step (copies the draft, adds the date and who released it).
// Paket 16: with rev only the draft version the trainer previewed is released (no release of a draft the
// other trainer changed in the meantime).
// returns: true if released, false if there is no draft (or another version) or on error
async function gibTeamwocheFrei(nr, rev = null, von = null) {
	if (!Number.isInteger(nr)) return false;
	const entwurf = `wochen.${nr}.entwurf`;
	const bedingung = Number.isInteger(rev) ? revFilter(`${entwurf}.rev`, rev) : {};
	try {
		const result = await db
			.collection('team')
			.updateOne({ [entwurf]: { $exists: true }, ...bedingung }, [
				{
					$set: {
						[`wochen.${nr}.freigabe`]: {
							$mergeObjects: [`$${entwurf}`, { am: '$$NOW', freigegebenVon: { $literal: von } }]
						}
					}
				}
			]);
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// Trainer releases or withdraws one exercise clip (README 4.1.7): team.videoFreigaben.<id> = true/false
// id: checked by the route against the exercise list. returns: true if saved, otherwise false
async function setzeVideoFreigabe(id, freigegeben) {
	if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) return false;
	try {
		const result = await db
			.collection('team')
			.updateOne({}, { $set: { [`videoFreigaben.${id}`]: Boolean(freigegeben) } });
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

//////////////////////////////////////////
// ARDOR XI (A5): team area – game days, replies, announcements, line-up, match reports, vote,
// recognition. The routes validate every value (src/lib/teamlogik.js) and check the role on the
// server; these functions only store. Ids of games are the OFV game numbers (spielplan.js),
// ids of team trainings "training-YYYY-MM-DD".
//////////////////////////////////////////

// Run a database call; on an error log it and return the fallback (null or false)
async function versuch(aufruf, fallback) {
	try {
		return await aufruf();
	} catch (error) {
		console.log(error.message);
		return fallback;
	}
}

const ohneId = ({ _id, ...rest }) => ({ ...rest, _id: _id?.toString() });

// Example game day:
/*
{ terminId: "711975", aufgebot: ["64b…01", …], aufgebotAm: Date, version: 2,
  zeit: "17:00", aenderungen: [{ am, alt: "16:30", neu: "17:00", grund }] }
*/

// returns: game day document of one appointment, null if none (or on error)
const getSpieltag = (terminId) =>
	versuch(async () => {
		const doc = await db.collection('spieltage').findOne({ terminId: String(terminId) });
		return doc ? ohneId(doc) : null;
	}, null);

// returns: all game day documents ([] on error is avoided: null so the page can show an error)
const getSpieltage = () =>
	versuch(async () => (await db.collection('spieltage').find({}).toArray()).map(ohneId), null);

// Call-up by the trainer (players chosen by id). Saves a new version only for the call-up list.
// returns: true if saved
const setzeAufgebot = (terminId, spielerIds) =>
	versuch(async () => {
		const result = await db
			.collection('spieltage')
			.updateOne(
				{ terminId: String(terminId) },
				{ $set: { aufgebot: spielerIds, aufgebotAm: new Date() }, $setOnInsert: { version: 1 } },
				{ upsert: true }
			);
		return result.acknowledged;
	}, false);

// Short-notice change of the kick-off time: keeps the old time in the history and raises the
// version, so earlier replies must be confirmed again. returns: true if saved
const aendereSpielzeit = (terminId, altZeit, neuZeit, grund) =>
	versuch(async () => {
		const result = await db.collection('spieltage').updateOne(
			{ terminId: String(terminId) },
			{
				$set: { zeit: neuZeit },
				$inc: { version: 1 },
				$push: { aenderungen: { am: new Date(), alt: altZeit, neu: neuZeit, grund } }
			},
			{ upsert: true }
		);
		return result.acknowledged;
	}, false);

// Reply of a player to an appointment (one per player and appointment, replaced on change).
// grund is stored for the trainers only; the routes never send it to players.
// returns: true if saved
const speichereRueckmeldung = (terminId, spielerId, rueckmeldung) =>
	versuch(async () => {
		const result = await db
			.collection('rueckmeldungen')
			.updateOne(
				{ terminId: String(terminId), spielerId },
				{ $set: { ...rueckmeldung, terminId: String(terminId), spielerId, am: new Date() } },
				{ upsert: true }
			);
		return result.acknowledged;
	}, false);

// Read receipt of a changed appointment: the player saw version n
const markiereGelesen = (terminId, spielerId, version) =>
	versuch(async () => {
		const result = await db
			.collection('rueckmeldungen')
			.updateOne(
				{ terminId: String(terminId), spielerId },
				{ $set: { gelesenVersion: version } },
				{ upsert: true }
			);
		return result.acknowledged;
	}, false);

// returns: replies of one appointment, or of one player when spielerId is given; null on error
const getRueckmeldungen = (terminId, spielerId = null) =>
	versuch(async () => {
		const filter = { terminId: String(terminId), ...(spielerId ? { spielerId } : {}) };
		return (await db.collection('rueckmeldungen').find(filter).toArray()).map(ohneId);
	}, null);

// Announcements of the trainer with reactions and an optional poll.
// { text, umfrage: { frage, optionen: [..] } | null, am, reaktionen: { spielerId: "👍" },
//   stimmen: { spielerId: optionIndex } }
const getAnkuendigungen = () =>
	versuch(
		async () =>
			(await db.collection('ankuendigungen').find({}).sort({ am: -1 }).limit(20).toArray()).map(
				ohneId
			),
		null
	);

const erstelleAnkuendigung = (ankuendigung) =>
	versuch(async () => {
		const result = await db
			.collection('ankuendigungen')
			.insertOne({ ...ankuendigung, am: new Date(), reaktionen: {}, stimmen: {} });
		return result.acknowledged;
	}, false);

// one reaction or one poll answer per player (replaced on change); feld: "reaktionen" | "stimmen"
const setzeAntwortAufAnkuendigung = (id, feld, spielerId, wert) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId || !['reaktionen', 'stimmen'].includes(feld)) return false;
		const result = await db
			.collection('ankuendigungen')
			.updateOne({ _id: objectId }, { $set: { [`${feld}.${spielerId}`]: wert } });
		return result.matchedCount === 1;
	}, false);

// Line-up of a game: { terminId, entwurf: { spots: { tw: spielerId, … }, bank: [ids], hinweis,
//   aufgaben: { spotId: text } }, veroeffentlicht: { …same, am } | null }
const getAufstellung = (terminId) =>
	versuch(async () => {
		const doc = await db.collection('aufstellungen').findOne({ terminId: String(terminId) });
		return doc ? ohneId(doc) : null;
	}, null);

const speichereAufstellungsEntwurf = (terminId, entwurf) =>
	versuch(async () => {
		const result = await db
			.collection('aufstellungen')
			.updateOne(
				{ terminId: String(terminId) },
				{ $set: { entwurf: { ...entwurf, gespeichertAm: new Date() } } },
				{ upsert: true }
			);
		return result.acknowledged;
	}, false);

// Publish the saved draft in one atomic step (players only ever see the published version)
const veroeffentlicheAufstellung = (terminId) =>
	versuch(async () => {
		const result = await db
			.collection('aufstellungen')
			.updateOne({ terminId: String(terminId), entwurf: { $exists: true } }, [
				{ $set: { veroeffentlicht: { $mergeObjects: ['$entwurf', { am: '$$NOW' }] } } }
			]);
		return result.matchedCount === 1;
	}, false);

// Match report entered by the trainer: { terminId, toreFuer, toreGegen, ereignisse: [{ spielerId,
//   art, minute }], minuten: { spielerId: n }, bestaetigt: true|false }. Only confirmed reports count.
const getSpielberichte = () =>
	versuch(async () => (await db.collection('spielberichte').find({}).toArray()).map(ohneId), null);

const speichereSpielbericht = (terminId, bericht) =>
	versuch(async () => {
		const result = await db
			.collection('spielberichte')
			.updateOne(
				{ terminId: String(terminId) },
				{ $set: { ...bericht, terminId: String(terminId), gespeichertAm: new Date() } },
				{ upsert: true }
			);
		return result.acknowledged;
	}, false);

// Player of the match (demo): who voted is stored apart from the ballots, so a ballot carries no
// voter. A unique index on (terminId, waehler) makes a second vote of the same person fail, also for
// requests at the same time (the database refuses the second insert).
// Paket 16 (B1): the shared trainer vote (waehler "trainerteam") first renames an old participation
// "trainer" of this game, so an old and a new trainer vote can never both count. "von": role label.
// returns: "gespeichert", "vorhanden" or null on error
async function gibStimme(terminId, waehler, fuer, gewicht, von = null) {
	try {
		const teilnahmen = db.collection('abstimmung_teilnahmen');
		await teilnahmen.createIndex({ terminId: 1, waehler: 1 }, { unique: true });
		const [schluessel, ...alte] = waehlerSchluessel(waehler);
		if (alte.length) {
			try {
				await teilnahmen.updateMany(
					{ terminId: String(terminId), waehler: { $in: alte } },
					{ $set: { waehler: schluessel } }
				);
			} catch (error) {
				// both keys exist already (not possible with this code): the vote is given
				if (error.code === 11000) return 'vorhanden';
				throw error;
			}
		}
		try {
			await teilnahmen.insertOne({
				terminId: String(terminId),
				waehler: schluessel,
				am: new Date(),
				...(von ? { von } : {})
			});
		} catch (error) {
			if (error.code === 11000) return 'vorhanden';
			throw error;
		}
		await db
			.collection('abstimmung_zettel')
			.insertOne({ terminId: String(terminId), fuer, gewicht });
		return 'gespeichert';
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

const hatAbgestimmt = (terminId, waehler) =>
	versuch(
		async () =>
			Boolean(
				await db
					.collection('abstimmung_teilnahmen')
					.findOne({ terminId: String(terminId), waehler: { $in: waehlerSchluessel(waehler) } })
			),
		false
	);

// ballots only (no voter), plus the number of participants
const getAbstimmung = (terminId) =>
	versuch(async () => {
		const zettel = await db
			.collection('abstimmung_zettel')
			.find({ terminId: String(terminId) }, { projection: { _id: 0, fuer: 1, gewicht: 1 } })
			.toArray();
		return { zettel };
	}, null);

// Recognition between players: { von, an, art, am } – shown to the team without the sender
const getAnerkennungen = () =>
	versuch(
		async () =>
			(
				await db
					.collection('anerkennungen')
					.find({}, { projection: { von: 0 } })
					.sort({ am: -1 })
					.limit(30)
					.toArray()
			).map(ohneId),
		null
	);

const gibAnerkennung = (von, an, art) =>
	versuch(async () => {
		const result = await db.collection('anerkennungen').insertOne({ von, an, art, am: new Date() });
		return result.acknowledged;
	}, false);

//////////////////////////////////////////
// Paket 16: trainer area (trainer and co-trainer, same rights). Optimistic versions (decision 2a/4):
// an editable object carries `rev`; a change is only saved when the number sent by the form is still
// the stored one, otherwise the function returns "konflikt" and nothing is overwritten.
// `von` is the role ("trainer" | "co") of who saved, shown as «Trainer» / «Co-Trainer».
//////////////////////////////////////////

// filter part "the stored version is still `rev`" (0 = never saved with a version)
const revFilter = (feld, rev) =>
	rev === 0 ? { $or: [{ [feld]: { $exists: false } }, { [feld]: 0 }] } : { [feld]: rev };

// unique indexes the version checks rely on (one document per game); created once per server start
let eindeutigBereit = null;
function eindeutigeIndexe() {
	eindeutigBereit ??= Promise.all([
		db.collection('aufstellungen').createIndex({ terminId: 1 }, { unique: true }),
		db.collection('spielberichte').createIndex({ terminId: 1 }, { unique: true }),
		db.collection('live_spiele').createIndex({ terminId: 1 }, { unique: true }),
		// a lock of a player for the sign-up check lasts at most 30 seconds (see sperreSpieler)
		db.collection('einsatz_sperren').createIndex({ am: 1 }, { expireAfterSeconds: 30 })
	]).catch((error) => {
		eindeutigBereit = null;
		throw error;
	});
	return eindeutigBereit;
}

// Save the line-up draft only if it is still version `rev`.
// returns: "gespeichert", "konflikt" or null on error
async function speichereAufstellungMitVersion(terminId, entwurf, rev, von) {
	try {
		await eindeutigeIndexe();
		const result = await db
			.collection('aufstellungen')
			.updateOne(
				{ terminId: String(terminId), ...revFilter('entwurf.rev', rev) },
				{ $set: { entwurf: { ...entwurf, rev: rev + 1, von, gespeichertAm: new Date() } } },
				{ upsert: rev === 0 }
			);
		return result.matchedCount === 1 || result.upsertedCount === 1 ? 'gespeichert' : 'konflikt';
	} catch (error) {
		if (error.code === 11000) return 'konflikt';
		console.log(error.message);
		return null;
	}
}

// Publish exactly the draft the trainer saw (version `rev`). returns: "gespeichert", "konflikt" or null
const veroeffentlicheAufstellungMitVersion = (terminId, rev, von) =>
	versuch(async () => {
		const result = await db
			.collection('aufstellungen')
			.updateOne({ terminId: String(terminId), 'entwurf.rev': rev }, [
				{ $set: { veroeffentlicht: { $mergeObjects: ['$entwurf', { am: '$$NOW', von }] } } }
			]);
		return result.matchedCount === 1 ? 'gespeichert' : 'konflikt';
	}, null);

// Match report with version: one document per game (unique index), so statistics never count a game
// twice. returns: "gespeichert", "konflikt" or null on error
async function speichereSpielberichtMitVersion(terminId, bericht, rev, von) {
	try {
		await eindeutigeIndexe();
		const result = await db.collection('spielberichte').updateOne(
			{ terminId: String(terminId), ...revFilter('rev', rev) },
			{
				$set: {
					...bericht,
					terminId: String(terminId),
					rev: rev + 1,
					von,
					gespeichertAm: new Date()
				}
			},
			{ upsert: rev === 0 }
		);
		return result.matchedCount === 1 || result.upsertedCount === 1 ? 'gespeichert' : 'konflikt';
	} catch (error) {
		if (error.code === 11000) return 'konflikt';
		console.log(error.message);
		return null;
	}
}

// Confirm the report the trainer saw (version `rev`); only then it counts in the statistics
const bestaetigeSpielbericht = (terminId, rev, von) =>
	versuch(async () => {
		const result = await db.collection('spielberichte').updateOne(
			{ terminId: String(terminId), rev },
			{
				$set: { bestaetigt: true, bestaetigtVon: von, bestaetigtAm: new Date(), korrigiert: false },
				$inc: { rev: 1 }
			}
		);
		return result.matchedCount === 1 ? 'gespeichert' : 'konflikt';
	}, null);

// Team week draft with version (team.wochen.<nr>.entwurf.rev). returns: "gespeichert", "konflikt" or null
const speichereTeamwocheMitVersion = (nr, inhalt, rev, von) =>
	versuch(async () => {
		if (!Number.isInteger(nr)) return null;
		const feld = `wochen.${nr}.entwurf`;
		const result = await db.collection('team').updateOne(revFilter(`${feld}.rev`, rev), {
			$set: { [feld]: { ...inhalt, rev: rev + 1, von, gespeichertAm: new Date() } }
		});
		return result.matchedCount === 1 ? 'gespeichert' : 'konflikt';
	}, null);

// Team goal shown to all players, with version. returns: "gespeichert", "konflikt" or null
const setzeTeamziel = (teamziel, rev, von) =>
	versuch(async () => {
		const result = await db.collection('team').updateOne(revFilter('teamzielRev', rev), {
			$set: { teamziel, teamzielRev: rev + 1, teamzielVon: von, teamzielAm: new Date() }
		});
		return result.matchedCount === 1 ? 'gespeichert' : 'konflikt';
	}, null);

// Reminder PREPARED by the trainer (nothing is sent): spieltage.erinnert.<spielerId> = date
const markiereErinnert = (terminId, spielerIds) =>
	versuch(async () => {
		const jetzt = new Date();
		const result = await db.collection('spieltage').updateOne(
			{ terminId: String(terminId) },
			{
				$set: Object.fromEntries(spielerIds.map((id) => [`erinnert.${id}`, jetzt])),
				$setOnInsert: { version: 1 }
			},
			{ upsert: true }
		);
		return result.acknowledged;
	}, false);

// Assignments (helper slots, club events, test games, material, car pools, single tasks):
// { titel, art, datum, von, bis, ort, plaetze, hinweis, zusagen: [{ spielerId, am }],
//   anfragen: [{ spielerId, am, status: 'offen' | 'abgelehnt' }] (Paket 23, missing in older ones), rev, von… }
// Places held at the moment: confirmed sign-ups plus open requests (used inside the atomic updates)
const BELEGT = {
	$add: [
		{ $size: '$zusagen' },
		{
			$size: {
				$filter: {
					input: { $ifNull: ['$anfragen', []] },
					cond: { $eq: ['$$this.status', 'offen'] }
				}
			}
		}
	]
};
const getEinsaetze = () =>
	versuch(
		async () =>
			(await db.collection('einsaetze').find({}).sort({ datum: 1, von: 1 }).toArray()).map(ohneId),
		null
	);

const getEinsatz = (id) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return null;
		const doc = await db.collection('einsaetze').findOne({ _id: objectId });
		return doc ? ohneId(doc) : null;
	}, null);

const erstelleEinsatz = (werte, rolle) =>
	versuch(async () => {
		const result = await db.collection('einsaetze').insertOne({
			...werte,
			zusagen: [],
			anfragen: [],
			rev: 1,
			erstelltVon: rolle,
			am: new Date()
		});
		return result.insertedId.toString();
	}, null);

// Change an assignment only if it is still version `rev` and keeps room for the existing sign-ups.
// returns: "gespeichert", "konflikt", "zuwenig" (fewer places than sign-ups) or null
const aendereEinsatz = (id, rev, werte, rolle) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return null;
		const result = await db
			.collection('einsaetze')
			.updateOne(
				{ _id: objectId, rev, $expr: { $lte: [BELEGT, werte.plaetze] } },
				{ $set: { ...werte, geaendertVon: rolle, geaendertAm: new Date() }, $inc: { rev: 1 } }
			);
		if (result.matchedCount === 1) return 'gespeichert';
		const jetzt = await db.collection('einsaetze').findOne({ _id: objectId });
		if (!jetzt) return null;
		return jetzt.rev !== rev ? 'konflikt' : 'zuwenig';
	}, null);

const loescheEinsatz = (id, rev) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return null;
		const result = await db.collection('einsaetze').deleteOne({ _id: objectId, rev });
		return result.deletedCount === 1 ? 'gespeichert' : 'konflikt';
	}, null);

// A short lock per player, so two sign-ups of the same player at the same time are checked one after
// the other (time overlap across assignments). The lock document expires after 30 s (TTL index) if a
// server function stops in between. returns: true if this request holds the lock
async function sperreSpieler(spielerId) {
	await eindeutigeIndexe();
	for (let versuchNr = 0; versuchNr < 40; versuchNr++) {
		try {
			await db
				.collection('einsatz_sperren')
				.insertOne({ _id: `spieler:${spielerId}`, am: new Date() });
			return true;
		} catch (error) {
			if (error.code !== 11000) throw error;
			await new Promise((r) => setTimeout(r, 50));
		}
	}
	return false;
}

const gibSpielerFrei = (spielerId) =>
	versuch(() => db.collection('einsatz_sperren').deleteOne({ _id: `spieler:${spielerId}` }), null);

// Sign-up in ONE atomic step: only if there is still a free place and the player is not signed up yet
// (no overbooking, no double booking, also for requests at the same time).
// returns: "gespeichert", "voll", "doppelt", "unbekannt" or null on error
const sageEinsatzZu = (id, spielerId) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return 'unbekannt';
		// an own open request already holds the place: it becomes the confirmation
		const angefragt = await db.collection('einsaetze').updateOne(
			{
				_id: objectId,
				'zusagen.spielerId': { $ne: spielerId },
				anfragen: { $elemMatch: { spielerId, status: 'offen' } }
			},
			{ $pull: { anfragen: { spielerId } }, $push: { zusagen: { spielerId, am: new Date() } } }
		);
		if (angefragt.modifiedCount === 1) return 'gespeichert';
		const result = await db.collection('einsaetze').updateOne(
			{
				_id: objectId,
				'zusagen.spielerId': { $ne: spielerId },
				$expr: { $lt: [BELEGT, '$plaetze'] }
			},
			// a player who declined before may change his mind while a place is free
			{ $pull: { anfragen: { spielerId } }, $push: { zusagen: { spielerId, am: new Date() } } }
		);
		if (result.modifiedCount === 1) return 'gespeichert';
		const jetzt = await db.collection('einsaetze').findOne({ _id: objectId });
		if (!jetzt) return 'unbekannt';
		return jetzt.zusagen.some((z) => z.spielerId === spielerId) ? 'doppelt' : 'voll';
	}, null);

const sageEinsatzAb = (id, spielerId) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return false;
		const result = await db
			.collection('einsaetze')
			.updateOne({ _id: objectId }, { $pull: { zusagen: { spielerId } } });
		return result.matchedCount === 1;
	}, false);

// Paket 23: the trainer asks a player. Atomic: only while a place is free and the player is neither
// confirmed nor asked. returns: "gespeichert", "voll", "doppelt", "unbekannt" or null on error
const frageEinsatzAn = (id, spielerId) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return 'unbekannt';
		const result = await db.collection('einsaetze').updateOne(
			{
				_id: objectId,
				'zusagen.spielerId': { $ne: spielerId },
				'anfragen.spielerId': { $ne: spielerId },
				$expr: { $lt: [BELEGT, '$plaetze'] }
			},
			{ $push: { anfragen: { spielerId, am: new Date(), status: 'offen' } } }
		);
		if (result.modifiedCount === 1) return 'gespeichert';
		const jetzt = await db.collection('einsaetze').findOne({ _id: objectId });
		if (!jetzt) return 'unbekannt';
		return [...jetzt.zusagen, ...(jetzt.anfragen ?? [])].some((z) => z.spielerId === spielerId)
			? 'doppelt'
			: 'voll';
	}, null);

// The player declines an open request (no reason stored). returns: true if there was one
const lehneAnfrageAb = (id, spielerId) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return false;
		const result = await db
			.collection('einsaetze')
			.updateOne(
				{ _id: objectId, anfragen: { $elemMatch: { spielerId, status: 'offen' } } },
				{ $set: { 'anfragen.$.status': 'abgelehnt', 'anfragen.$.beantwortetAm': new Date() } }
			);
		return result.modifiedCount === 1;
	}, false);

// The trainer takes a request back or clears a declined one (the player can then be asked again)
const nimmAnfrageZurueck = (id, spielerId) =>
	versuch(async () => {
		const objectId = toObjectId(id);
		if (!objectId) return false;
		const result = await db
			.collection('einsaetze')
			.updateOne({ _id: objectId }, { $pull: { anfragen: { spielerId } } });
		return result.modifiedCount === 1;
	}, false);

// Live mode of a game (B6): { terminId, rev, status, abschnitte: [{ nr, start, ende }],
//   ereignisse: [{ id, art, spielerId, minute, text, am }], formulare: [ids] }
// Times are server time stamps, so a reload or a second device shows the same clock.
const getLive = (terminId) =>
	versuch(async () => {
		const doc = await db.collection('live_spiele').findOne({ terminId: String(terminId) });
		return doc ? ohneId(doc) : null;
	}, null);

// One live action in one atomic step. formularId: id of the sent form; a second submit of the same form
// (double click, reload) changes nothing. bedingung: extra filter (e.g. status), aenderung: update.
// returns: "gespeichert", "doppelt", "konflikt" (state changed meanwhile) or null on error
async function liveAktion(terminId, formularId, bedingung, aenderung) {
	try {
		await eindeutigeIndexe();
		const filter = { terminId: String(terminId), ...bedingung };
		const update = {
			...aenderung,
			$push: { ...(aenderung.$push ?? {}), formulare: formularId },
			$inc: { ...(aenderung.$inc ?? {}), rev: 1 }
		};
		const result = await db
			.collection('live_spiele')
			.updateOne({ ...filter, formulare: { $ne: formularId } }, update);
		if (result.matchedCount === 1) return 'gespeichert';
		const jetzt = await db.collection('live_spiele').findOne({ terminId: String(terminId) });
		if (jetzt?.formulare?.includes(formularId)) return 'doppelt';
		return 'konflikt';
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Start the live mode of a game once (a second start finds the document and changes nothing)
async function starteLive(terminId, formularId, rolle) {
	try {
		await eindeutigeIndexe();
		const result = await db.collection('live_spiele').updateOne(
			{ terminId: String(terminId) },
			{
				$setOnInsert: {
					terminId: String(terminId),
					rev: 1,
					status: 'laeuft',
					abschnitte: [{ nr: 1, start: new Date(), ende: null }],
					ereignisse: [],
					formulare: [formularId],
					gestartetVon: rolle
				}
			},
			{ upsert: true }
		);
		return result.upsertedCount === 1 ? 'gespeichert' : 'doppelt';
	} catch (error) {
		if (error.code === 11000) return 'doppelt';
		console.log(error.message);
		return null;
	}
}

//////////////////////////////////////////
// Einheiten (training units)
//////////////////////////////////////////

// Example unit:
/*
{
  titel: "Stabilität für Richtungswechsel",
  wochentag: "Mi",
  reihenfolge: 2,
  dauer: 15,                       // minutes
  ort: "Zuhause",
  material: "Matte",
  ziel: "...",
  schritte: ["...", "...", "..."],
  hinweis: "...",
  status: "offen",                 // "offen" | "erledigt" | "ausgelassen" | "ersetzt"
  ersatz: { art: "gym", dauer: 60, notiz: "..." },        // only if "ersetzt"
  feedback: { bewertung: "passend", kommentar: "...", am } // optional, only if done
}
*/

// Units of a player in the current week:
//  - units planned by hand (no "woche"): "this week" while open, afterwards in the week they were finished
//  - units created from the plan for this ISO week (e.g. "2026-W50")
// mitOhneSpieler: also units without a player (only for the first player, see getErsterSpielerId)
// returns: array of units (sorted by weekday) or null on database error
async function getEinheiten(spielerId, woche, mitOhneSpieler = false) {
	const oder = [
		{ spielerId, woche: { $exists: false } },
		{ spielerId, woche }
	];
	if (mitOhneSpieler) oder.push({ spielerId: { $exists: false }, woche: { $exists: false } });
	try {
		const einheiten = await db.collection('einheiten').find({ $or: oder }).toArray();
		return einheiten
			.map(toPlain)
			.filter((e) => istDieseWoche(e, woche))
			.sort(sortByWeekday);
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Unique per player, week and slot, so two server instances cannot create the same plan unit twice
// (an upsert alone does not guarantee this). Only plan units have a slot. If the index cannot be created,
// the app works as before.
let planIndexBereit = null;
function planIndex() {
	planIndexBereit ??= db
		.collection('einheiten')
		.createIndex(
			{ spielerId: 1, woche: 1, slot: 1 },
			{ unique: true, partialFilterExpression: { slot: { $exists: true } } }
		)
		.catch((error) => {
			planIndexBereit = null;
			console.log(error.message);
		});
	return planIndexBereit;
}

// Create the units of a plan week once. Idempotent: one document per player, week and slot
// (two page loads at the same time do not create duplicates).
// returns: true if all units exist, otherwise false
async function erzeugePlanEinheiten(einheiten) {
	try {
		await planIndex();
		for (const einheit of einheiten) {
			const { spielerId, woche, slot } = einheit;
			await db
				.collection('einheiten')
				.updateOne(
					{ spielerId, woche, slot },
					{ $setOnInsert: { ...einheit, status: STATUS.OFFEN, erstelltAm: new Date() } },
					{ upsert: true }
				)
				.catch((error) => {
					if (error.code !== 11000) throw error; // another request was faster: the unit exists
				});
		}
		return true;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// A new plan was chosen (or removed): delete the open plan units of the current week,
// so the week is created again from the new plan. Done units stay (history, XP).
// returns: true if no error occurred
async function loeschePlanEinheiten(spielerId, woche) {
	try {
		await db
			.collection('einheiten')
			.deleteMany({ spielerId, woche, herkunft: 'plan', status: STATUS.OFFEN });
		return true;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// The trainer replaced an exercise: update the already created unit of this week,
// but only while it is still open (done units stay as they were)
// returns: true if no error occurred
async function ersetzePlanEinheit(einheit) {
	const { spielerId, woche, slot } = einheit;
	try {
		await db
			.collection('einheiten')
			.updateOne(
				{ spielerId, woche, slot, status: STATUS.OFFEN },
				{ $set: { ...einheit, geaendertAm: new Date() } }
			);
		return true;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// returns: unit, null (invalid id or not found) or undefined (database error). Both are falsy; pages use
// ladeEinheit() in server/spieler.js, so an outage is not shown as "this unit does not exist".
async function getEinheit(id) {
	const objectId = toObjectId(id);
	if (!objectId) return null;
	try {
		const einheit = await db.collection('einheiten').findOne({ _id: objectId });
		if (!einheit) console.log('No unit with id ' + id);
		return toPlain(einheit);
	} catch (error) {
		console.log(error.message);
		return undefined;
	}
}

// Create a new unit (status is always "offen" at the beginning)
// returns: id of the new unit or null
async function createEinheit(einheit) {
	try {
		const collection = db.collection('einheiten');
		const anzahl = await collection.countDocuments({ wochentag: einheit.wochentag });
		const result = await collection.insertOne({
			...einheit,
			reihenfolge: anzahl + 1,
			status: STATUS.OFFEN,
			erstelltAm: new Date()
		});
		return result.insertedId.toString();
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Update the content of a unit (not the status)
// returns: id of the updated unit or null
async function updateEinheit(id, felder) {
	const objectId = toObjectId(id);
	if (!objectId) return null;
	try {
		const { _id, status, ...erlaubt } = felder; // _id and status cannot be changed here
		const result = await db
			.collection('einheiten')
			.updateOne({ _id: objectId }, { $set: { ...erlaubt, geaendertAm: new Date() } });
		if (result.matchedCount === 0) {
			console.log('No unit with id ' + id);
			return null;
		}
		return id;
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Change the status of a unit ("offen", "erledigt" or "ausgelassen"; "ersetzt" only via setzeErsatz)
// An own activity is removed with every other status; feedback stays only while the unit counts as done.
// returns: true if the status was saved, otherwise false
async function updateStatus(id, status) {
	const objectId = toObjectId(id);
	if (!objectId || !STATUS_WERTE.includes(status) || status === STATUS.ERSETZT) return false;
	// the actual minutes of the timer only belong to "erledigt via timer" (setzeErledigtMitDauer)
	const entfernen =
		status === STATUS.ERLEDIGT
			? { ersatz: '', istDauer: '' }
			: { ersatz: '', feedback: '', istDauer: '' };
	try {
		const result = await db
			.collection('einheiten')
			.updateOne(
				{ _id: objectId },
				{ $set: { status, statusGeaendertAm: new Date() }, $unset: entfernen }
			);
		if (result.matchedCount === 0) {
			console.log('No unit with id ' + id);
			return false;
		}
		return true;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// Unit trained with the timer (README 4.1.10): "erledigt" with the actual minutes.
// Only an open unit: a second submit (double click, back button) does not change anything.
// returns: "gespeichert", "vorhanden" (no longer open) or null (not found or error)
async function setzeErledigtMitDauer(id, minuten) {
	const objectId = toObjectId(id);
	if (!objectId || !Number.isInteger(minuten)) return null;
	try {
		const result = await db.collection('einheiten').updateOne(
			{ _id: objectId, status: STATUS.OFFEN },
			{
				$set: { status: STATUS.ERLEDIGT, istDauer: minuten, statusGeaendertAm: new Date() },
				$unset: { ersatz: '', feedback: '' }
			}
		);
		if (result.modifiedCount === 1) return 'gespeichert';
		const einheit = await db.collection('einheiten').findOne({ _id: objectId });
		return einheit ? 'vorhanden' : null;
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// The player did an own activity instead of the planned unit: status "ersetzt" + details
// ersatz: { art, artText?, dauer, notiz } (validated with pruefeErsatz)
// Only an open unit: an outdated form must not overwrite a finished unit and its feedback.
// returns: "gespeichert", "vorhanden" (no longer open) or null (not found or error)
async function setzeErsatz(id, ersatz) {
	const objectId = toObjectId(id);
	if (!objectId) return null;
	try {
		const result = await db.collection('einheiten').updateOne(
			{ _id: objectId, status: STATUS.OFFEN },
			{
				$set: { status: STATUS.ERSETZT, ersatz, statusGeaendertAm: new Date() },
				$unset: { feedback: '' }
			}
		);
		if (result.modifiedCount === 1) return 'gespeichert';
		const einheit = await db.collection('einheiten').findOne({ _id: objectId });
		return einheit ? 'vorhanden' : null;
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Feedback of the player on a unit that counts as done ("erledigt" or "ersetzt")
// feedback: { bewertung, kommentar } (validated with pruefeFeedback)
// returns: true if saved, otherwise false (also if the unit is not done)
async function setzeFeedback(id, feedback) {
	const objectId = toObjectId(id);
	if (!objectId) return false;
	try {
		const result = await db
			.collection('einheiten')
			.updateOne(
				{ _id: objectId, status: { $in: [STATUS.ERLEDIGT, STATUS.ERSETZT] } },
				{ $set: { feedback: { ...feedback, am: new Date() } } }
			);
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// Pause week (injured/ill): the weekly streak pauses instead of breaking. Stored per calendar week, so it
// ends with the week; the earlier switch without a week is cleared.
// returns: true if saved, otherwise false
const setzePause = (spielerId, pause) =>
	updateSpieler(spielerId, {
		[`pauseWochen.${isoWoche(datumInZuerich())}`]: Boolean(pause),
		pauseDieseWoche: false
	});

// Delete a unit permanently (trainer area, after a confirmation step)
// returns: true if exactly one unit was deleted, otherwise false
async function deleteEinheit(id) {
	const objectId = toObjectId(id);
	if (!objectId) return false;
	try {
		const result = await db.collection('einheiten').deleteOne({ _id: objectId });
		if (result.deletedCount === 0) console.log('No unit with id ' + id);
		return result.deletedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

//////////////////////////////////////////
// Testdaten (prototype only, usability test Runde 2, README 3.4.1)
//////////////////////////////////////////

// Reset ALL data to the sample data (same state as `npm run seed`) in the database of the app
// returns: true if done, otherwise false
async function setzeTestdatenZurueck() {
	try {
		// Codex review P7: the sample data module is pure; the writing happens here
		// Paket 23: a database that was seeded with the sample squad gets it back
		const kader = (await db.collection('spieler').countDocuments({ nurKader: true })) > 0;
		const { leeren, dokumente } = beispielSammlungen({ kader });
		// Paket 21: running demos of other people are not part of the shared sample data and stay
		const demos = await db
			.collection('spieler')
			.find({ demo: { $exists: true } }, { projection: { _id: 1 } })
			.toArray();
		const loeschen = {
			spieler: OHNE_DEMO,
			einheiten: { spielerId: { $nin: demos.map((d) => d._id.toString()) } }
		};
		for (const name of leeren) await db.collection(name).deleteMany(loeschen[name] ?? {});
		for (const [name, docs] of Object.entries(dokumente)) {
			if (docs.length > 0) await db.collection(name).insertMany(docs);
		}
		return true;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

//////////////////////////////////////////
// Own demo per test person (Paket 21, src/lib/server/demo.js). Only in test and preview databases.
//////////////////////////////////////////

const demoAktiv = demoErlaubt(DB_NAME);

async function loescheDemos(filter) {
	const demos = await db
		.collection('spieler')
		.find({ demo: { $exists: true }, ...filter }, { projection: { _id: 1 } })
		.toArray();
	if (!demos.length) return;
	await db
		.collection('einheiten')
		.deleteMany({ spielerId: { $in: demos.map((d) => d._id.toString()) } });
	await db.collection('spieler').deleteMany({ _id: { $in: demos.map((d) => d._id) } });
}

// Start a demo: removes expired demos and the earlier demo of this device (no growing pile of data).
// returns: id of the new player, "voll" (too many demos) or null on error
const starteDemo = (vorlage, { schluesselHash, alterHash = null, tag, heuteIso }) =>
	versuch(async () => {
		if (!demoAktiv) return null;
		const id = new ObjectId().toString();
		const neu = demoDokumente(vorlage, { id, schluesselHash, tag, heuteIso });
		if (!neu) return null;
		await loescheDemos({ 'demo.ablauf': { $lte: new Date() } });
		const anzahl = await db.collection('spieler').countDocuments({ demo: { $exists: true } });
		if (anzahl >= DEMO_MAX) return 'voll';
		if (neu.einheiten.length) await db.collection('einheiten').insertMany(neu.einheiten);
		await db.collection('spieler').insertOne(neu.spieler);
		// only after the new demo exists, so a failure never costs the running one
		if (alterHash) await loescheDemos({ 'demo.schluessel': alterHash });
		return id;
	}, null);

// returns: player of the running demo with this key hash, or null
const getDemo = (schluesselHash) =>
	versuch(async () => {
		if (!demoAktiv || !schluesselHash) return null;
		return toPlain(
			await db
				.collection('spieler')
				.findOne({ 'demo.schluessel': schluesselHash, 'demo.ablauf': { $gt: new Date() } })
		);
	}, null);

// Put exactly one demo back to its start state (same id and key). returns: true if done
const setzeDemoZurueck = (schluesselHash, { tag, heuteIso }) =>
	versuch(async () => {
		const alt = await getDemo(schluesselHash);
		if (!alt) return false;
		const neu = demoDokumente(alt.demo.vorlage, { id: alt._id, schluesselHash, tag, heuteIso });
		const { _id, ...felder } = neu.spieler;
		const result = await db
			.collection('spieler')
			.replaceOne({ _id, 'demo.schluessel': schluesselHash }, felder);
		if (result.matchedCount !== 1) return false;
		await db.collection('einheiten').deleteMany({ spielerId: alt._id });
		if (neu.einheiten.length) await db.collection('einheiten').insertMany(neu.einheiten);
		return true;
	}, false);

// export all functions so that they can be used in other files
export default {
	verbinden,
	getRanglisteTeilnehmer,
	getSpielerListe,
	getSpieler,
	getErsterSpielerId,
	setzeProfil,
	setzePlan,
	setzeSpielerkarte,
	setzeTrikot,
	setzeMission,
	setzeArdor,
	speichereWochenabschluss,
	getUebungen,
	getPlanvorlagen,
	getTeam,
	speichereTeamwocheEntwurf,
	gibTeamwocheFrei,
	setzeVideoFreigabe,
	getSpieltag,
	getSpieltage,
	setzeAufgebot,
	aendereSpielzeit,
	speichereRueckmeldung,
	markiereGelesen,
	getRueckmeldungen,
	getAnkuendigungen,
	erstelleAnkuendigung,
	setzeAntwortAufAnkuendigung,
	getAufstellung,
	speichereAufstellungsEntwurf,
	veroeffentlicheAufstellung,
	getSpielberichte,
	speichereSpielbericht,
	gibStimme,
	hatAbgestimmt,
	getAbstimmung,
	getAnerkennungen,
	gibAnerkennung,
	speichereAufstellungMitVersion,
	veroeffentlicheAufstellungMitVersion,
	speichereSpielberichtMitVersion,
	bestaetigeSpielbericht,
	speichereTeamwocheMitVersion,
	setzeTeamziel,
	markiereErinnert,
	getEinsaetze,
	getEinsatz,
	erstelleEinsatz,
	aendereEinsatz,
	loescheEinsatz,
	sperreSpieler,
	gibSpielerFrei,
	sageEinsatzZu,
	sageEinsatzAb,
	frageEinsatzAn,
	lehneAnfrageAb,
	nimmAnfrageZurueck,
	getLive,
	liveAktion,
	starteLive,
	getEinheiten,
	erzeugePlanEinheiten,
	ersetzePlanEinheit,
	loeschePlanEinheiten,
	getEinheit,
	createEinheit,
	updateEinheit,
	updateStatus,
	setzeErledigtMitDauer,
	setzeErsatz,
	setzeFeedback,
	setzePause,
	deleteEinheit,
	setzeTestdatenZurueck,
	demoAktiv,
	starteDemo,
	getDemo,
	setzeDemoZurueck
};
