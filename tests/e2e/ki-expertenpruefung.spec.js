// The corrected findings of the AI expert review (docs/usability/ki-expertenpruefung-30.md, KE-1, KE-2, KE-4)
import AxeBuilder from '@axe-core/playwright';
import { MongoClient, ObjectId } from 'mongodb';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { test, expect, SPIELER_IDS } from './fixtures.js';

async function aendereTorwart(felder) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		const r = await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne({ _id: new ObjectId(SPIELER_IDS.torwart) }, { $set: felder });
		expect(r.matchedCount).toBe(1);
	} finally {
		await client.close();
	}
}

async function alsTorwart(context, baseURL) {
	await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
}

const luecke = (page) => page.locator('.luecke');

test('KE-1: only outside → the place is named, and a second place fills the gap', async ({
	page,
	context,
	baseURL
}) => {
	await aendereTorwart({ 'profil.orte': ['draussen'] });
	await alsTorwart(context, baseURL);
	await page.goto('/');
	await expect(luecke(page)).toContainText('Für deinen Trainingsort fehlt diese Woche');
	await expect(luecke(page)).not.toContainText('Zeit');
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations.map((v) => v.id)).toEqual([]);

	await luecke(page).getByRole('link', { name: 'Trainingsort ändern' }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('checkbox', { name: 'Zuhause' }).check();
	await page.getByRole('button', { name: 'Profil speichern' }).click();
	await expect(page).toHaveURL((url) => url.pathname === '/');
	await expect(luecke(page)).toHaveCount(0);
});

test('KE-1: too little time is still named as the time', async ({ page, context, baseURL }) => {
	await aendereTorwart({ 'plan.vorlageId': 'saison-gemischt', 'karte.zeit': 5 });
	await alsTorwart(context, baseURL);
	await page.goto('/');
	await expect(luecke(page)).toContainText('Für deine Zeit pro Einheit fehlt diese Woche');
	await expect(
		luecke(page).getByRole('link', { name: 'Zeit in der Spielerkarte ändern' })
	).toHaveAttribute('href', '/profil/karte');
});

test('KE-2: the card shows the note of the shown unit, also after skipping', async ({
	page,
	startseite
}) => {
	await startseite();
	const karte = page.getByRole('region', { name: 'Stabilität für Richtungswechsel' });
	await expect(karte).toContainText('Achte bei der Landung darauf');
	await karte.getByRole('link', { name: 'Einheit ansehen, verkürzen oder auslassen' }).click();
	await page.getByRole('button', { name: 'Heute auslassen' }).click();

	const naechste = page.getByRole('region', { name: 'Antritt und Sprint' });
	await expect(naechste).toContainText('Jeder Antritt soll maximal schnell sein');
	await expect(naechste).not.toContainText('Lieber langsam');
});

test('KE-4: no «nichts offen» above a tile with «Zu tun»', async ({ page }) => {
	await page.goto('/trainer');
	await expect(
		page.getByRole('region', { name: 'Steuerzentrale' }).getByText('Zu tun').first()
	).toBeVisible();
	const erledigen = page.getByRole('region', { name: 'Zu erledigen' });
	await expect(erledigen).toContainText('siehst du in der Steuerzentrale bei «Zu tun»');
	await expect(erledigen).not.toContainText('nichts Weiteres offen');
});
