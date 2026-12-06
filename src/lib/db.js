import { MongoClient, ObjectId } from 'mongodb'; // See https://www.mongodb.com/docs/drivers/node/current/quick-start/
import { DB_URI, DB_NAME } from '$app/env/private';
import { building } from '$app/env';
import { STATUS, STATUS_WERTE, WOCHENTAGE } from '#lib/status.js';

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
// Spieler (player) – one player in the prototype, no login
//////////////////////////////////////////

// returns: player object or null (not found or database error)
async function getSpieler() {
	try {
		const spieler = await db.collection('spieler').findOne({});
		return toPlain(spieler);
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

// returns: array of units (sorted by weekday) or null on database error
async function getEinheiten() {
	try {
		const einheiten = await db.collection('einheiten').find({}).toArray();
		return einheiten.map(toPlain).sort(sortByWeekday);
	} catch (error) {
		console.log(error.message);
		return null;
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
	const entfernen = status === STATUS.ERLEDIGT ? { ersatz: '' } : { ersatz: '', feedback: '' };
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
async function setzePause(pause) {
	try {
		const result = await db
			.collection('spieler')
			.updateOne({}, { $set: { pauseDieseWoche: Boolean(pause) } });
		return result.matchedCount === 1;
	} catch (error) {
		console.log(error.message);
		return false;
	}
}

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

// export all functions so that they can be used in other files
export default {
	getSpieler,
	getTeam,
	getEinheiten,
	getEinheit,
	createEinheit,
	updateEinheit,
	updateStatus,
	setzeErsatz,
	setzeFeedback,
	setzePause,
	deleteEinheit
};
