// Paket 13 Profil: player card (Karte, Ganzkörper, Teamansicht), development as a marked simulation,
// private goals with a suggestion taken over only on consent, team visibility per field, nickname and
// motto, PNG export without private data, forged forms refused. Test database and sample data only.
import { MongoClient, ObjectId } from 'mongodb';
import { test, expect, SPIELER_IDS } from './fixtures.js';
import { bereinigeUri } from '../../scripts/seed-data.js';

async function mitSpieler(fn) {
	const client = new MongoClient(bereinigeUri(process.env.DB_URI));
	try {
		await client.connect();
		const col = client.db(process.env.DB_NAME).collection('spieler');
		return await fn(col, { _id: new ObjectId(SPIELER_IDS.fluegel) });
	} finally {
		await client.close();
	}
}
const setzeArdor = (ardor) => mitSpieler((col, id) => col.updateOne(id, { $set: { ardor } }));
const ardorVon = () => mitSpieler(async (col, id) => (await col.findOne(id)).ardor);

const post = (page, pfad, form) =>
	page.request.post(pfad, {
		form,
		headers: { origin: new URL(page.url()).origin },
		maxRedirects: 0
	});

const MIT_CHARAKTER = {
	charakter: { haupttyp: 'chronos', nebentyp: 'surya', ursprung: 'chronos' },
	aussehen: { figur: 'f3' },
	ziele: { haupt: 'spieluebersicht', neben: ['tempo', 'kraft'] },
	pakt: { besiegelt: true, art: 'klick' }
};

test('overview: card with OVR as simulation, rank, all areas and the Erwachen invitation', async ({
	page
}) => {
	await page.goto('/profil');
	const karte = page.getByRole('article', { name: 'Spielerkarte von Testspieler' });
	await expect(karte).toContainText('OVR · Simulation');
	await expect(karte).toContainText('C');
	await expect(karte).toContainText('Level');
	const gruppen = page.getByRole('navigation', { name: 'Bereiche im Profil' });
	for (const bereich of [
		// Paket 29: grouped in Meine Entwicklung, Meine Sammlung and Mein Account
		'Attribute',
		'Persönliche Ziele · Privat',
		'Kabine',
		'Trikots',
		'Trophäen',
		'Spielerkarte speichern',
		'Privatsphäre',
		'Einstellungen'
	]) {
		await expect(gruppen.getByRole('link', { name: new RegExp(`^${bereich}`) })).toBeVisible();
	}
	await expect(page.getByRole('link', { name: 'Erwachen starten' })).toBeVisible();
	// the profile form of the first start is still there (Paket 19: folded behind «Trainingsprofil bearbeiten»)
	await page.getByText('Trainingsprofil bearbeiten', { exact: true }).click();
	await expect(page.getByRole('radio', { name: 'Flügel' })).toBeChecked();

	await page.getByRole('link', { name: 'Ganzkörper' }).click();
	await expect(page.getByRole('img', { name: /Deine Figur im Trikot/ })).toBeVisible();
});

test('team view shows only released fields, never private data', async ({ page }) => {
	await setzeArdor(MIT_CHARAKTER);
	await page.goto('/profil?ansicht=team');
	const karte = page.getByRole('article', { name: 'Spielerkarte von Testspieler' });
	await expect(karte).toContainText('Flügel');
	await expect(karte).toContainText('Taktgeber'); // character title of Chronos
	await expect(karte).not.toContainText('OVR');
	await expect(karte).not.toContainText('Spielübersicht');

	// release the OVR; a forged private field in the form is ignored
	await page.goto('/profil/sichtbarkeit');
	await post(page, '/profil/sichtbarkeit?/sichtbarkeit', {
		position: 'ja',
		titel: 'ja',
		ovr: 'ja',
		ziele: 'ja',
		pakt: 'ja'
	});
	const s = (await ardorVon()).profil.sichtbarkeit;
	expect(Object.keys(s)).not.toContain('ziele');
	expect(Object.keys(s)).not.toContain('pakt');
	expect(s.ovr).toBe(true);
	await page.goto('/profil?ansicht=team');
	await expect(karte).toContainText('OVR · Simulation');
	await expect(karte).not.toContainText('Spielübersicht');
});

test('development: six attributes, comparison without invented data, both OVR models', async ({
	page
}) => {
	await page.goto('/profil/entwicklung');
	await expect(page.getByText('Simulation · Flügel')).toBeVisible();
	const liste = page.getByRole('list', { name: 'Attribute' });
	for (const a of ['Tempo', 'Ausdauer', 'Kraft', 'Agilität', 'Stabilität', 'Reaktionsfähigkeit']) {
		await expect(liste).toContainText(a);
	}
	await expect(page.getByRole('img', { name: /Netzdiagramm der sechs Attribute/ })).toBeVisible();
	await page.getByRole('link', { name: 'Letzter Fitnesscheck' }).click();
	await expect(page.getByText('Noch keine Daten für «Letzter Fitnesscheck».')).toBeVisible();
	await expect(page.getByText(/OVR · Simulation/).first()).toBeVisible();
	await expect(page.getByText(/wäre der gewichtete Mittelwert/)).toBeVisible();
	// a string match normalises the line break of the source text (a RegExp does not)
	await expect(page.getByText('keine Fitness-, Gesundheits- oder Leistungsmessung')).toBeVisible();
});

test('goals: three different goals, a suggestion only after consent', async ({ page }) => {
	await page.goto('/profil/ziele');
	await page.waitForLoadState('networkidle');
	// the label also contains the option names: select by field name
	const feld = (name) => page.locator(`select[name="${name}"]`);
	await feld('neben1').selectOption('tempo'); // same as the default main goal
	await page.getByRole('button', { name: 'Ziele speichern' }).click();
	await expect(page.getByText('Bitte wähle drei verschiedene Ziele.')).toBeVisible();
	expect((await ardorVon())?.ziele).toBeUndefined();
	await page.waitForLoadState('networkidle');

	await feld('haupt').selectOption('zusammenspiel');
	await feld('neben1').selectOption('tempo');
	await feld('neben2').selectOption('agilitaet');
	await page.getByRole('button', { name: 'Ziele speichern' }).click();
	await expect(page.getByText('Ziele gespeichert.')).toBeVisible();

	// the suggestion is shown, but nothing changes until the player takes it over
	const vorschlag = page.getByRole('region', { name: /als Hauptziel\?/ });
	await expect(vorschlag).toBeVisible();
	expect((await ardorVon()).ziele.haupt).toBe('zusammenspiel');
	expect((await post(page, '/profil/ziele?/vorschlag', { ziel: 'zusammenspiel' })).status()).toBe(
		400
	);
	await vorschlag.getByRole('button', { name: /übernehmen/ }).click();
	await expect(page.getByText('Vorschlag übernommen.')).toBeVisible();
	const ziele = (await ardorVon()).ziele;
	expect(ziele.haupt).not.toBe('zusammenspiel');
	expect(ziele.neben).toEqual(['tempo', 'agilitaet']);
});

test('nickname and motto are checked on the server', async ({ page }) => {
	await setzeArdor(MIT_CHARAKTER);
	await page.goto('/profil/sichtbarkeit');
	await page.waitForLoadState('networkidle'); // hydration resets an input filled before (WebKit)
	await page.getByLabel(/Name auf deiner Karte/).fill('<script>');
	await page.getByRole('button', { name: 'Spitzname speichern' }).click();
	await expect(page.getByText('Bitte nur Buchstaben, Zahlen')).toBeVisible();
	await page.waitForLoadState('networkidle');
	await page.getByLabel(/Name auf deiner Karte/).fill('Blitz 7');
	await page.getByRole('button', { name: 'Spitzname speichern' }).click();
	await expect(page.getByText('Spitzname gespeichert.')).toBeVisible();

	await expect(
		page.getByRole('radio', { name: '«Der richtige Moment gehört mir.»' })
	).toBeChecked();
	await page.locator('input[name="leitspruch"]').nth(1).check();
	await page.getByRole('button', { name: 'Leitspruch speichern' }).click();
	await expect(page.getByText('Leitspruch gespeichert.')).toBeVisible();
	expect((await ardorVon()).profil.leitspruch).toBe(1);
	expect((await post(page, '/profil/sichtbarkeit?/leitspruch', { leitspruch: '5' })).status()).toBe(
		400
	);
	expect((await post(page, '/profil/sichtbarkeit?/effekte', { effekte: '9' })).status()).toBe(400);

	await page.goto('/profil');
	await expect(page.getByRole('article', { name: 'Spielerkarte von Blitz 7' })).toBeVisible();
});

test('PNG export: only chosen card fields, never goals or the pact', async ({ page }) => {
	await setzeArdor(MIT_CHARAKTER);
	await page.goto('/profil/bild');
	await expect(page.getByRole('link', { name: 'PNG speichern' })).toHaveAttribute(
		'href',
		/^data:image\/png;base64,/
	);
	await expect(page.getByRole('checkbox', { name: /^Name/ })).toBeDisabled();
	const html = await page.content();
	expect(html).not.toContain('Spielübersicht');
	expect(html).not.toContain('besiegelt');
	expect(html).not.toContain('spieluebersicht');
});
