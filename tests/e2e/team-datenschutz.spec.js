// Codex review P1–P3: the team area sends only what a player released, the roster and the profile
// preview «So sieht dich das Team» show the same values from one source, and no player page sends
// private data of another player in its COMPLETE server response (not only in the visible HTML).
// Test database and sample data only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

const ALLE_FELDER = [
	'position',
	'titel',
	'rang',
	'level',
	'ovr',
	'faehigkeit',
	'leitspruch',
	'trophaeen',
	'statistik'
];
const nurFelder = (...an) => Object.fromEntries(ALLE_FELDER.map((f) => [f, an.includes(f)]));

async function mitDb(arbeit) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		return await arbeit(client.db(process.env.DB_NAME));
	} finally {
		await client.close();
	}
}

const setze = (id, felder) =>
	mitDb((db) => db.collection('spieler').updateOne({ _id: new ObjectId(id) }, { $set: felder }));

/** The goalkeeper with a nickname, a character, private data with unique markers and given fields */
async function torwartMit(sichtbarkeit) {
	await setze(SPIELER_IDS.torwart, {
		'ardor.charakter': { haupttyp: 'nyx', nebentyp: null, ursprung: 'nyx' },
		// a position label that appears nowhere else in the team data (the sample name is «Torwart Test»)
		'profil.position': 'mittelfeld',
		'ardor.profil': { spitzname: 'Wand', sichtbarkeit },
		'ardor.ziele': { haupt: 'kraft', neben: ['tempo', 'ausdauer'], notiz: 'GEHEIM-ZIEL' },
		'ardor.pakt': { besiegelt: true, am: new Date(), art: 'halten', satz: 'GEHEIM-PAKT' },
		'saison.rueckblick': { 1: { text: 'GEHEIM-RUECKBLICK' } }
	});
}

/** A confirmed match report with one goal and 90 minutes of the goalkeeper */
const bestaetigterBericht = () =>
	mitDb((db) =>
		db.collection('spielberichte').insertOne({
			terminId: 'test-spiel-1',
			toreFuer: 1,
			toreGegen: 0,
			ereignisse: [{ art: 'tor', spielerId: SPIELER_IDS.torwart }],
			minuten: { [SPIELER_IDS.torwart]: 90 },
			bestaetigt: true
		})
	);

/** Complete server data of a page (what the browser receives, visible or not) */
async function serverDaten(page, pfad) {
	const url = new URL(pfad, 'http://x');
	const antwort = await page.request.get(
		`${url.pathname.replace(/\/$/, '')}/__data.json${url.search}`
	);
	expect(antwort.ok()).toBe(true);
	return antwort.text();
}

test('a hidden position is not part of the server response, a released one is', async ({
	page
}) => {
	await torwartMit(nurFelder('titel'));
	const versteckt = await serverDaten(page, '/team?bereich=kader');
	expect(versteckt).toContain('Wand');
	expect(versteckt).not.toContain('Mittelfeld');
	expect(versteckt).not.toContain('positionLabel');

	await page.goto('/team?bereich=kader');
	const eintrag = page.getByRole('listitem').filter({ hasText: 'Wand' });
	await expect(eintrag).toContainText('Schattenläufer');
	await expect(eintrag).not.toContainText('Mittelfeld');

	await torwartMit(nurFelder('position'));
	expect(await serverDaten(page, '/team?bereich=kader')).toContain('Mittelfeld');
});

test('every visibility field appears in the roster exactly as in the profile preview', async ({
	page,
	context,
	baseURL
}) => {
	await bestaetigterBericht();
	for (const feld of ALLE_FELDER) {
		await torwartMit(nurFelder(feld));
		// the preview of the goalkeeper himself
		await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.torwart, url: baseURL }]);
		await page.goto('/profil?ansicht=team');
		const vorschau = await page.getByRole('article', { name: /Spielerkarte von Wand/ }).innerText();
		// the roster as a team mate sees it
		await context.addCookies([{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: baseURL }]);
		await page.goto('/team?bereich=kader');
		const eintrag = page.getByRole('listitem').filter({ hasText: 'Wand' });
		const wert = await eintrag.locator('.kader-feld, .leise').allInnerTexts();
		const ohneLabel = wert.map((w) => w.replace(/^[^:]+:\s*/, '').trim()).filter(Boolean);
		// trophies only exist when earned (none in the sample data): then neither view shows them
		if (feld === 'trophaeen' && ohneLabel.length === 0) {
			expect(vorschau).not.toContain('Trophäen');
			continue;
		}
		expect(ohneLabel, `Feld ${feld}`).toHaveLength(1);
		// the same value in both views (the preview shows OVR and rank in short form)
		const kern = ['ovr', 'rang'].includes(feld)
			? ohneLabel[0].split(' ')[0]
			: ohneLabel[0].replace(/^«|»$/g, '');
		expect(vorschau.toLowerCase(), `Feld ${feld}`).toContain(kern.toLowerCase());
	}
});

test('match statistics of a player appear in the team only when he released them', async ({
	page
}) => {
	await bestaetigterBericht();
	await torwartMit(nurFelder('statistik'));
	await page.goto('/team?bereich=kader');
	await expect(page.getByRole('listitem').filter({ hasText: 'Wand' })).toContainText(
		'1 Einsatz · 1 Tor · 0 Assists'
	);
	await page.goto('/team?bereich=statistik');
	await expect(page.locator('tbody tr')).toHaveCount(1);

	await torwartMit(nurFelder('titel'));
	await page.goto('/team?bereich=statistik');
	await expect(page.locator('tbody tr')).toHaveCount(0);
	await expect(page.getByText('1 Spieler zeigt die eigene Statistik nicht im Team.')).toBeVisible();
	// Paket 29: the team numbers are tiles now (games, goals, goals against)
	await expect(page.locator('.zahlen').first()).toHaveText(/Spiele\s*1\s*Tore\s*1\s*Gegentore\s*0/);
});

test('no player page sends private data of another player', async ({ page }) => {
	await torwartMit(Object.fromEntries(ALLE_FELDER.map((f) => [f, true])));
	for (const pfad of [
		'/',
		'/team',
		'/team?bereich=spieltag',
		'/team?bereich=kader',
		'/team?bereich=statistik',
		'/team?bereich=trophaeen',
		'/profil',
		'/kabine'
	]) {
		const text = await serverDaten(page, pfad);
		expect(text, pfad).not.toContain('GEHEIM');
		expect(text, pfad).not.toContain('besiegelt');
	}
});

test('no trainer page sends private goals, reviews or the pact of a player', async ({ page }) => {
	await torwartMit(nurFelder('titel'));
	for (const pfad of [
		'/trainer',
		'/trainer?bereich=mannschaft',
		`/trainer/spieler/${SPIELER_IDS.torwart}`,
		'/trainer/team',
		'/trainer/aufstellung',
		'/trainer/einsaetze',
		'/trainer/live'
	]) {
		const text = await serverDaten(page, pfad);
		expect(text, pfad).not.toContain('GEHEIM');
		expect(text, pfad).not.toContain('besiegelt');
	}
	// the training profile the trainer needs for the plan is still there
	await page.goto(`/trainer/spieler/${SPIELER_IDS.torwart}`);
	await expect(page.getByRole('region', { name: 'Profil' })).toContainText('Mittelfeld');
});

test('the privacy note is honest about the study version', async ({ page }) => {
	const hinweis =
		'Diese Studienversion verwendet Beispieldaten und besitzt noch keine persönlichen Spielerzugänge.';
	for (const pfad of [
		'/profil/ziele',
		'/profil/sichtbarkeit',
		'/profil?ansicht=team',
		'/team?bereich=kader'
	]) {
		await page.goto(pfad);
		await expect(page.getByText(hinweis), pfad).toBeVisible();
		await expect(page.getByText(/nur du siehst/i)).toHaveCount(0);
	}
});
