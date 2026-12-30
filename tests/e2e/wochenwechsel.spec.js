// Week change: progress of a finished calendar week stays. The clock cannot be moved, so the test moves the
// stored week of the player seven days back: the running week is then a new one, like on Monday.
// Test database and sample data only.
import { MongoClient } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { datumInZuerich, isoWoche, plusTage } from '../../src/lib/planung.js';

const WOCHE = isoWoche(datumInZuerich());
const LETZTE_WOCHE = isoWoche(plusTage(datumInZuerich(), -7));
const siebenTageFrueher = (am) => new Date(am.getTime() - 7 * 24 * 60 * 60 * 1000);

async function mitDb(arbeit) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await arbeit(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

/** Everything the player did «this week» happened last week instead */
const eineWocheSpaeter = (spielerId) =>
	mitDb(async (db) => {
		for (const e of await db.collection('einheiten').find({ spielerId }).toArray()) {
			const neu = {};
			if (e.erstelltAm) neu.erstelltAm = siebenTageFrueher(e.erstelltAm);
			if (e.statusGeaendertAm) neu.statusGeaendertAm = siebenTageFrueher(e.statusGeaendertAm);
			if (e.woche === WOCHE) neu.woche = LETZTE_WOCHE;
			await db.collection('einheiten').updateOne({ _id: e._id }, { $set: neu });
		}
		await db
			.collection('spieler')
			.updateMany(
				{ [`pauseWochen.${WOCHE}`]: { $exists: true } },
				{ $rename: { [`pauseWochen.${WOCHE}`]: `pauseWochen.${LETZTE_WOCHE}` } }
			);
	});

const level = (page) => page.getByRole('region', { name: /Level \d/ });
async function saisonpunkte(page) {
	await page.goto('/kabine');
	const text = await page.getByText(/von 480 Saisonpunkten/).innerText();
	return Number(text.match(/(\d+)\s+von 480/)[1]);
}

test('XP und Saisonpunkte bleiben am Montag, die neue Woche beginnt bei null', async ({
	page,
	startseite
}) => {
	await startseite();
	await page.getByRole('link', { name: /Stabilität für Richtungswechsel/ }).click();
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(page.getByRole('status')).toContainText('+15 XP.');
	const vorher = await saisonpunkte(page);
	await page.goto('/training');
	await expect(page.getByText('Saisonwoche 5 von 12')).toBeVisible();

	await eineWocheSpaeter(SPIELER_IDS.fluegel);

	await page.goto('/fortschritt');
	await expect(level(page)).toContainText('250 XP gesamt · diese Woche +0 XP');
	expect(await saisonpunkte(page)).toBe(vorher);
	await page.goto('/training');
	await expect(page.getByText('Saisonwoche 6 von 12')).toBeVisible();

	// the open unit moved along: done now, it counts once and only for the new week
	await page.goto('/');
	await expect(page.getByRole('link', { name: /Stabilität für Richtungswechsel/ })).toHaveCount(0);
	await page.goto('/training');
	const links = page.locator('a[href^="/einheiten/"]:not([href$="/timer"])');
	const offen = await links.first().getAttribute('href');
	await page.goto(offen);
	await page.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await expect(page.getByRole('status')).toContainText('XP.');
	const meldung = page.url();
	expect(await saisonpunkte(page)).toBe(vorher + 20);

	// undo takes back exactly this unit, never the week before
	await page.goto(meldung);
	await page.getByRole('button', { name: 'Rückgängig' }).click();
	await expect(page).toHaveURL(/meldung=rueckgaengig/);
	await page.goto('/fortschritt');
	await expect(level(page)).toContainText('250 XP gesamt · diese Woche +0 XP');
	expect(await saisonpunkte(page)).toBe(vorher);
});

test('Wochenplan: neue Einheiten, alter Fortschritt, die Pause endet mit der Woche', async ({
	page,
	context,
	baseURL
}) => {
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
	await page.goto('/fortschritt'); // creates the units of this week from the plan
	await page.getByRole('button', { name: 'Diese Woche Pause (verletzt/krank)' }).click();
	await expect(level(page)).toContainText('Pause diese Woche');
	expect(await saisonpunkte(page)).toBe(20);

	await eineWocheSpaeter(SPIELER_IDS.torwart);

	await page.goto('/fortschritt');
	await expect(level(page)).not.toContainText('Pause diese Woche');
	expect(await saisonpunkte(page)).toBe(20);
	await page.goto('/training');
	await expect(page.getByText('Saisonwoche 2 von 12')).toBeVisible();

	// opening pages again never creates the new units twice
	const anzahl = () =>
		mitDb((db) =>
			db.collection('einheiten').countDocuments({ spielerId: SPIELER_IDS.torwart, woche: WOCHE })
		);
	const einmal = await anzahl();
	expect(einmal).toBeGreaterThan(0);
	await page.reload();
	expect(await anzahl()).toBe(einmal);
});
