import { MongoClient, ObjectId } from 'mongodb'; // See https://www.mongodb.com/docs/drivers/node/current/quick-start/
import { DB_URI, DB_NAME } from '$app/env/private';
import { building } from '$app/env';
import { STATUS, STATUS_WERTE, WOCHENTAGE } from '#lib/status.js';
import { planvorlagen, schreibeBeispieldaten } from '#lib/server/beispieldaten.js';

// Clean up common copy/paste mistakes in the connection string (spaces, quotes, duplicated "DB_URI=")
const uri = (DB_URI ?? '')
	.trim()
	.replace(/^["'<]+|["'>]+$/g, '')
	.replace(/^(DB_URI\s*=\s*)+/i, '')
	.trim();

const client = new MongoClient(uri);

if (!building) await client.connect();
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
  name: "Abilasan",
  profil: { position: "fluegel", orte: ["gym", "zuhause"], niveau: "fit", fokus: "gemischt" }, // or null
  plan: { vorlageId: "gemischt", start: "2026-12-07", anpassungen: [{ woche, slot, uebungId }],
          extras: [{ woche, tag, uebungId }] },                                                 // or null
  fokus: { titel, tipp }, verlauf: [...], pauseDieseWoche: false
}
*/

// returns: all players (oldest first) or null on database error
async function getSpielerListe() {
	try {
		const liste = await db.collection('spieler').find({}).sort({ _id: 1 }).toArray();
		return liste.map(toPlain);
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
		return toPlain(await db.collection('spieler').findOne({ _id: objectId }));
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
			.findOne({}, { sort: { _id: 1 }, projection: { _id: 1 } });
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

// Release the saved draft of a week in one atomic step (copies the draft, adds the date)
// returns: true if released, false if there is no draft or on error
async function gibTeamwocheFrei(nr) {
	if (!Number.isInteger(nr)) return false;
	const entwurf = `wochen.${nr}.entwurf`;
	try {
		const result = await db.collection('team').updateOne({ [entwurf]: { $exists: true } }, [
			{
				$set: {
					[`wochen.${nr}.freigabe`]: { $mergeObjects: [`$${entwurf}`, { am: '$$NOW' }] }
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
//  - units planned by hand (no "woche", they are "this week" like before the plans existed)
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
		return einheiten.map(toPlain).sort(sortByWeekday);
	} catch (error) {
		console.log(error.message);
		return null;
	}
}

// Create the units of a plan week once. Idempotent: one document per player, week and slot
// (two page loads at the same time do not create duplicates).
// returns: true if all units exist, otherwise false
async function erzeugePlanEinheiten(einheiten) {
	try {
		for (const einheit of einheiten) {
			const { spielerId, woche, slot } = einheit;
			await db
				.collection('einheiten')
				.updateOne(
					{ spielerId, woche, slot },
					{ $setOnInsert: { ...einheit, status: STATUS.OFFEN, erstelltAm: new Date() } },
					{ upsert: true }
				);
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

// returns: unit or null (invalid id, not found or database error)
async function getEinheit(id) {
	const objectId = toObjectId(id);
	if (!objectId) return null;
	try {
		const einheit = await db.collection('einheiten').findOne({ _id: objectId });
		if (!einheit) console.log('No unit with id ' + id);
		return toPlain(einheit);
	} catch (error) {
		console.log(error.message);
		return null;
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
// returns: true if saved, otherwise false
async function setzeErsatz(id, ersatz) {
	const objectId = toObjectId(id);
	if (!objectId) return false;
	try {
		const result = await db.collection('einheiten').updateOne(
			{ _id: objectId },
			{
				$set: { status: STATUS.ERSETZT, ersatz, statusGeaendertAm: new Date() },
				$unset: { feedback: '' }
			}
		);
		if (result.matchedCount === 0) console.log('No unit with id ' + id);
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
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

// Pause week (injured/ill): the weekly streak pauses instead of breaking
// returns: true if saved, otherwise false
const setzePause = (spielerId, pause) =>
	updateSpieler(spielerId, { pauseDieseWoche: Boolean(pause) });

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
		await schreibeBeispieldaten(db);
		return true;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

// export all functions so that they can be used in other files
export default {
	getSpielerListe,
	getSpieler,
	getErsterSpielerId,
	setzeProfil,
	setzePlan,
	setzeSpielerkarte,
	setzeTrikot,
	speichereWochenabschluss,
	getUebungen,
	getPlanvorlagen,
	getTeam,
	speichereTeamwocheEntwurf,
	gibTeamwocheFrei,
	setzeVideoFreigabe,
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
	setzeTestdatenZurueck
};
