// ARDOR XI connections (Pakete 13–15): character on «Heute», dismissable Erwachen invitation, goal hint
// without extra units, the team roster shows only released fields, shared promotions are labelled.
// Test database and sample data only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function setze(id, felder) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		await client
			.db(process.env.DB_NAME)
			.collection('spieler')
			.updateOne({ _id: new ObjectId(id) }, { $set: felder });
	} finally {
		await client.close();
	}
}

test('Heute shows the figure in the worn kit and the character title, without local pictures', async ({
	page
}) => {
	await page.route('**/lokal/**', (r) => r.abort());
	await setze(SPIELER_IDS.fluegel, {
		ardor: { charakter: { haupttyp: 'chronos', nebentyp: 'surya', ursprung: 'chronos' } }
	});
	await page.goto('/');
	const karte = page.locator('header.spielerkarte');
	await expect(karte).toContainText('Taktgeber');
	const figur = karte.locator('.figur[data-kit]');
	await expect(figur).toBeVisible();
	await expect(figur).toHaveAttribute('data-kit', 'C');
	for (const teil of ['.person', '.stoff', '.wappen']) {
		await expect.poll(() => figur.locator(teil).evaluate((i) => i.naturalWidth)).toBeGreaterThan(0);
	}
	await expect(page.getByRole('heading', { name: 'Dein Erwachen' })).toHaveCount(0);
});

test('the Erwachen invitation can be dismissed and stays reachable in the profile', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Dein Erwachen' })).toBeVisible();
	await page.getByRole('button', { name: 'Nicht mehr anzeigen' }).click();
	await expect(page.getByRole('heading', { name: 'Dein Erwachen' })).toHaveCount(0);
	await page.goto('/profil');
	await expect(page.getByRole('link', { name: 'Erwachen starten' })).toBeVisible();
});

test('a saved goal adds a hint to the next task, the plan stays the same', async ({ page }) => {
	await page.goto('/');
	const einheiten = await page.getByRole('heading', { level: 3 }).count();
	await expect(page.getByText(/Passt zu deinem Ziel/)).toHaveCount(0);
	// the three goals cover all four exercise categories
	await setze(SPIELER_IDS.fluegel, {
		ardor: { ziele: { haupt: 'ausdauer', neben: ['tempo', 'stabilitaet'] } }
	});
	await page.reload();
	await page.waitForLoadState('networkidle');
	// Paket 29: the reason opens on demand
	await page.getByText('Warum diese Einheit?').click();
	await expect(
		page.getByText(/Passt zu deinem Ziel «(Ausdauer|Tempo|Stabilität)»\./)
	).toBeVisible();
	expect(await page.getByRole('heading', { level: 3 }).count()).toBe(einheiten);
});

test('the roster shows only the fields each player released', async ({ page }) => {
	await setze(SPIELER_IDS.verteidiger, {
		ardor: {
			charakter: { haupttyp: 'nyx', nebentyp: null, ursprung: 'nyx' },
			ziele: { haupt: 'kraft', neben: ['tempo', 'ausdauer'] },
			profil: { spitzname: 'Schatten', sichtbarkeit: { position: false, titel: true } }
		}
	});
	await page.goto('/team?bereich=kader');
	const eintrag = page.getByRole('listitem').filter({ hasText: 'Schatten' });
	await expect(eintrag).toBeVisible();
	await expect(eintrag).toContainText('Schattenläufer');
	await expect(eintrag).not.toContainText('Verteidigung');
	const html = await page.content();
	expect(html).not.toContain('kraft');
	expect(html).not.toContain('ziele');
});

test('a promotion shared from the Kabine is labelled as shared by the player', async ({ page }) => {
	await page.goto('/kabine');
	await page.getByRole('button', { name: 'Im Team teilen' }).click();
	await expect(
		page.getByText('Dein Aufstieg steht jetzt in den Team-Ankündigungen.')
	).toBeVisible();
	await page.goto('/team');
	await expect(page.getByText('Aufstieg · vom Spieler selbst geteilt')).toBeVisible();
	await expect(page.getByText('Testspieler hat Rang C «Sturmfront» erreicht.')).toBeVisible();
});
