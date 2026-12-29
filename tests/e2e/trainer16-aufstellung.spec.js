// Paket 16 (B5): tactics board. A short-notice absence → the board marks it and suggests the bench player
// with the matching home position first; works with the keyboard; players only see the published line-up;
// a change of the other trainer is never overwritten silently. Test database and sample data only (one
// extra test player in fcwbDB_test).
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS, TRAINER_COOKIE } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';
import { trainerToken } from '../../src/lib/server/rolle.js';
import { SPIELE } from '../../src/lib/spielplan.js';

const SPIEL = SPIELE[0].id;
const ERSATZ = new ObjectId('64b0000000000000000000e1');

async function mitDb(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await fn(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

async function vorbereiten() {
	await mitDb(async (db) => {
		await db.collection('spieler').insertOne({
			_id: ERSATZ,
			name: 'Ersatz Verteidiger',
			profil: { position: 'verteidigung', orte: ['draussen'], niveau: 'fit', fokus: 'gemischt' }
		});
		const aufgebot = [
			SPIELER_IDS.fluegel,
			SPIELER_IDS.torwart,
			SPIELER_IDS.verteidiger,
			ERSATZ.toString()
		];
		await db.collection('spieltage').insertOne({ terminId: SPIEL, aufgebot, version: 1 });
		await db.collection('rueckmeldungen').insertOne({
			terminId: SPIEL,
			spielerId: SPIELER_IDS.verteidiger,
			antwort: 'abwesend',
			grund: 'krank',
			version: 1
		});
		await db.collection('aufstellungen').insertOne({
			terminId: SPIEL,
			entwurf: {
				formation: '4-3-3',
				spots: { tw: SPIELER_IDS.torwart, lv: SPIELER_IDS.verteidiger, lf: SPIELER_IDS.fluegel },
				aufgaben: {},
				hinweis: '',
				rev: 1
			}
		});
	});
}

test('Ausfall: Vorschlag mit passender Stammposition, per Tastatur, erst nach Veröffentlichung sichtbar', async ({
	page
}) => {
	await vorbereiten();
	await page.goto(`/trainer/aufstellung?spiel=${SPIEL}`);
	await expect(page.getByRole('link', { name: 'Aufstellung' })).toHaveAttribute(
		'aria-current',
		'page'
	);
	const lv = page.getByRole('link', { name: /^LV .*hat abgesagt/ });
	await expect(lv).toBeVisible();

	// keyboard: focus the spot and press Enter
	await lv.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('heading', { name: /Position LV/ })).toBeVisible();
	const vorschlaege = page.getByRole('region', { name: /Position LV/ }).getByRole('listitem');
	await expect(vorschlaege.first()).toContainText('Ersatz Verteidiger');
	await expect(vorschlaege.first()).toContainText('Passende Stammposition');
	// the absent player is never suggested
	await expect(vorschlaege).toHaveCount(1);
	await expect(vorschlaege.filter({ hasText: 'Verteidiger Test' })).toHaveCount(0);

	await vorschlaege.first().getByRole('button').click();
	await expect(
		page.getByText('Entwurf gespeichert. Die Spieler sehen ihn noch nicht.')
	).toBeVisible();
	await expect(page.getByRole('link', { name: /^LV Ersatz Verteidiger/ })).toBeVisible();

	// players do not see the draft
	await page.goto('/team?bereich=spieltag');
	await expect(page.getByText('hat die Aufstellung noch nicht veröffentlicht')).toBeVisible();

	await page.goto(`/trainer/aufstellung?spiel=${SPIEL}`);
	await page.getByRole('button', { name: 'Aufstellung veröffentlichen' }).click();
	await expect(page.getByText('Aufstellung veröffentlicht.')).toBeVisible();
	await page.goto('/team?bereich=spieltag');
	const aufstellung = page.getByRole('region', { name: 'Aufstellung' });
	await expect(aufstellung).toContainText('Formation: 4-3-3');
	await expect(aufstellung).toContainText('Ersatz Verteidiger');
	await expect(aufstellung).not.toContainText('Verteidiger Test');
});

test('Formationswechsel behält passende Positionen, der Rest kommt auf die Bank', async ({
	page
}) => {
	await vorbereiten();
	await page.goto(`/trainer/aufstellung?spiel=${SPIEL}`);
	await page.waitForLoadState('networkidle');
	await page.getByLabel('Formation').selectOption('4-4-2');
	await page.getByRole('button', { name: 'Übernehmen' }).click();
	await expect(page.getByRole('heading', { name: 'Spielfeld 4-4-2' })).toBeVisible();
	await expect(page.getByRole('link', { name: /^TW Torwart Test/ })).toBeVisible();
	// LF does not exist in 4-4-2: the winger is on the bench now
	await expect(page.getByRole('region', { name: /Ersatzbank/ })).toContainText('Testspieler');
});

test('Änderung des Co-Trainers wird nicht still überschrieben', async ({
	page,
	browser,
	baseURL
}) => {
	await vorbereiten();
	const co = await browser.newContext({ baseURL });
	await co.addCookies([
		{
			name: TRAINER_COOKIE,
			value: trainerToken(process.env.CO_TRAINER_CODE, Date.now(), 'co'),
			url: baseURL
		}
	]);
	const coSeite = await co.newPage();
	try {
		await page.goto(`/trainer/aufstellung?spiel=${SPIEL}`);
		await coSeite.goto(`/trainer/aufstellung?spiel=${SPIEL}`);
		await page.waitForLoadState('networkidle');
		await coSeite.waitForLoadState('networkidle');
		await coSeite.getByLabel('Formation').selectOption('3-5-2');
		await coSeite.getByRole('button', { name: 'Übernehmen' }).click();
		await expect(coSeite.getByRole('heading', { name: 'Spielfeld 3-5-2' })).toBeVisible();

		await page.getByLabel('Formation').selectOption('4-2-3-1');
		await page.getByRole('button', { name: 'Übernehmen' }).click();
		await expect(page.getByRole('alert')).toContainText(
			'Inzwischen von Trainer/Co-Trainer geändert'
		);
	} finally {
		await co.close();
	}
	const doc = await mitDb((db) => db.collection('aufstellungen').findOne({ terminId: SPIEL }));
	expect(doc.entwurf.formation).toBe('3-5-2');
	expect(doc.entwurf.von).toBe('co');
});

test('K3: ohne Aufgebot führt die Position direkt zum Aufbieten, ohne leere Tauschliste', async ({
	page
}) => {
	const pfad = `/trainer/aufstellung?spiel=${SPIEL}&wahl=st`;
	await page.goto(pfad);
	const auswahl = page.getByRole('region', { name: /Position ST/ });
	await expect(auswahl.getByLabel('Tauschen mit')).toHaveCount(0);
	await auswahl.getByRole('link', { name: 'Spieler für diese Position aufbieten' }).click();
	await expect(page).toHaveURL(new RegExp(`/trainer/team\\?spiel=${SPIEL}#aufgebot-titel`));

	// with a call-up and at least one taken position, swapping is there again
	await vorbereiten();
	await page.goto(pfad);
	await expect(auswahl.getByLabel('Tauschen mit')).toBeVisible();
	await expect(auswahl.getByRole('link', { name: /aufbieten/ })).toHaveCount(0);
	await auswahl.getByLabel('Tauschen mit').selectOption('lf');
	await auswahl.getByRole('button', { name: 'Tauschen' }).click();
	await expect(page.getByRole('status')).toContainText('Entwurf gespeichert.');
	await page.goto(pfad);
	await expect(page.getByRole('heading', { name: /Position ST: Testspieler/ })).toBeVisible();
});
