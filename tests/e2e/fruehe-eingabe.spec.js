// Paket 24: entries made before the JavaScript has started are kept. The scripts are held back, so the
// slow phone (or a busy test computer) is reproduced exactly and not by chance. Test database only.
import { test, expect } from './fixtures.js';

/** Opens the page without its scripts; the returned function lets them load and waits for the start */
async function ohneJavaScript(page, pfad) {
	let frei;
	const halt = new Promise((r) => (frei = r));
	await page.route('**/_app/**/*.js', async (route) => {
		await halt;
		await route.continue();
	});
	await page.goto(pfad, { waitUntil: 'commit' });
	return async () => {
		frei();
		// set to null as soon as the layout is mounted
		await page.waitForFunction(() => window.fcwbFrueh === null);
	};
}

test('Trainer: Texte, Auswahl und Datum bleiben beim Start der Seite erhalten', async ({
	page
}) => {
	const start = await ohneJavaScript(page, '/trainer/einsaetze');
	await page.locator('#neu-titel').fill('Material tragen');
	await page.locator('#neu-art').selectOption('material');
	await page.locator('#neu-datum').fill('2027-02-21');
	await start();
	await expect(page.locator('#neu-titel')).toHaveValue('Material tragen');
	await expect(page.locator('#neu-art')).toHaveValue('material');
	await expect(page.locator('#neu-datum')).toHaveValue('2027-02-21');
});

test('Aufstellung: früh gewählte Formation bleibt und wird gespeichert', async ({ page }) => {
	const start = await ohneJavaScript(page, '/trainer/aufstellung');
	await page.getByLabel('Formation').selectOption('3-5-2');
	await start();
	await expect(page.getByLabel('Formation')).toHaveValue('3-5-2');
	await page.getByRole('button', { name: 'Formation übernehmen' }).click();
	await expect(page.getByRole('heading', { name: 'Spielfeld 3-5-2' })).toBeVisible();
});

test('Spieler: vorbelegtes Feld und Häkchen bleiben wie eingegeben', async ({ page }) => {
	const start = await ohneJavaScript(page, '/profil/sichtbarkeit');
	const name = page.getByLabel(/Name auf deiner Karte/);
	const rang = page.getByRole('checkbox', { name: /Saisonrang/ });
	await expect(rang).not.toBeChecked();
	await name.fill('Blitz');
	await rang.check();
	await start();
	await expect(name).toHaveValue('Blitz');
	await expect(rang).toBeChecked();
});
