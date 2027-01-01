// Extension 4.1.1: own activity instead of the planned unit (status "Ersetzt")
import AxeBuilder from '@axe-core/playwright';
import { test, expect, wochenstand } from './fixtures.js';

const FREITAG = 'Antritt und Sprint';

// Open the replacement form of the Friday unit and wait for hydration (see trainer.spec.js)
async function oeffneErsatz(page, startseite) {
	await startseite();
	await page.getByRole('link', { name: new RegExp(FREITAG) }).click();
	// the start page has a link with the same name: wait until the unit is open
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	await page.getByRole('link', { name: 'Andere Aktivität eintragen' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Andere Aktivität' })).toBeVisible();
	await page.waitForLoadState('networkidle');
}

test('Andere Aktivität eintragen: zählt im Wochenstand, Trainer sieht sie', async ({
	page,
	startseite
}) => {
	await oeffneErsatz(page, startseite);
	// Opening the form is navigation only
	await page.getByRole('link', { name: '← Zur Einheit' }).click();
	await expect(page.getByText('Offen', { exact: true })).toBeVisible();
	await page.getByRole('link', { name: 'Andere Aktivität eintragen' }).click();
	await page.waitForLoadState('networkidle');

	await page.getByRole('radio', { name: 'Gym' }).check();
	await page.getByLabel(/Dauer/).fill('60');
	await page.getByLabel(/Notiz/).fill('Beine und Rumpf');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	await expect(page).toHaveURL(/\/\?meldung=ersetzt/);
	await expect(page.getByRole('status')).toContainText(
		`Eingetragen: Die andere Aktivität ersetzt «${FREITAG}». +60 XP.`
	);
	await expect(wochenstand(page)).toContainText('2 von 3');
	await expect(page.getByRole('link', { name: new RegExp(FREITAG) })).toContainText('Ersetzt');

	await page.goto('/trainer?bereich=planung');
	await expect(page.getByText('Andere Aktivität: Gym, 60 Min. – «Beine und Rumpf»')).toBeVisible();
	await expect(wochenstand(page)).toContainText('2 von 3');
});

test('Ersetzen lässt sich rückgängig machen', async ({ page, startseite }) => {
	await oeffneErsatz(page, startseite);
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('240');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	// Capped at 90 XP per activity
	await expect(page.getByRole('status')).toContainText('+90 XP.');
	await page.getByRole('button', { name: 'Rückgängig' }).click();

	await expect(wochenstand(page)).toContainText('1 von 3');
	await expect(page.getByRole('link', { name: new RegExp(FREITAG) })).toContainText('Offen');
	await page.goto('/trainer?bereich=planung');
	await expect(page.getByText('Andere Aktivität:')).toHaveCount(0);
});

// Follow-up to Runde 2 (T2 did not find the entry): at 360 px the three choices are visible
// without scrolling, a private tournament is saved once and can be undone
test('360 px: «Andere Aktivität eintragen» neben Erledigen und Auslassen, Turnier genau einmal', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await startseite();
	await page.getByRole('link', { name: new RegExp(FREITAG) }).click();
	await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
	const detail = page.url();

	const leiste = page.getByRole('region', { name: 'Status ändern' });
	for (const ziel of [
		leiste.getByRole('button', { name: 'Als erledigt markieren' }),
		leiste.getByRole('button', { name: 'Auslassen' }),
		leiste.getByRole('link', { name: 'Andere Aktivität eintragen' })
	]) {
		await expect(ziel).toBeInViewport();
		const box = await ziel.boundingBox();
		expect(box.height).toBeGreaterThanOrEqual(44);
	}
	await expect(page.getByRole('link', { name: 'Mit Timer trainieren' })).toBeVisible();
	const breite = await page.evaluate(() => document.documentElement.scrollWidth);
	expect(breite).toBeLessThanOrEqual(360);

	await leiste.getByRole('link', { name: 'Andere Aktivität eintragen' }).click();
	await page.waitForLoadState('networkidle');
	await page.getByRole('radio', { name: 'Privates Turnier' }).check();
	await page.getByLabel(/Dauer/).fill('120');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	await expect(page.getByRole('status')).toContainText('+90 XP.');

	// after a reload the tournament is there exactly once
	await page.goto('/');
	await expect(page.getByRole('link', { name: new RegExp(FREITAG) })).toHaveCount(1);
	await expect(page.getByRole('link', { name: new RegExp(FREITAG) })).toContainText('Ersetzt');
	await expect(page.getByRole('link', { name: /Ersetzt/ })).toHaveCount(1);
	await page.goto(detail);
	await expect(page.getByText('Privates Turnier, 120 Min.')).toHaveCount(1);

	// undo on the detail page: open again, the three choices are back
	await page.getByRole('button', { name: 'Wieder als offen markieren' }).click();
	await page.waitForURL(/\/\?meldung=offen/);
	await page.goto(detail);
	await expect(page.getByText('Privates Turnier, 120 Min.')).toHaveCount(0);
	await expect(
		page.getByRole('region', { name: 'Status ändern' }).getByRole('link', {
			name: 'Andere Aktivität eintragen'
		})
	).toBeInViewport();
});

test('Ein veraltetes Formular überschreibt keine erledigte Einheit', async ({
	page,
	context,
	startseite
}) => {
	await oeffneErsatz(page, startseite);
	const einheit = page.url().replace(/\/ersatz.*$/, '');
	// the same unit is finished with feedback in a second tab
	const tab2 = await context.newPage();
	await tab2.goto(einheit);
	await tab2.waitForLoadState('networkidle');
	await tab2.getByRole('button', { name: 'Als erledigt markieren' }).click();
	await tab2.waitForURL(/meldung=erledigt/);
	await tab2.goto(einheit);
	await tab2.waitForLoadState('networkidle');
	await tab2.getByRole('radio', { name: 'Passend' }).check();
	await tab2.getByLabel(/Kommentar/).fill('Bleibt erhalten');
	await tab2.getByRole('button', { name: 'Feedback senden' }).click();
	await tab2.waitForURL(/feedback/);
	await expect(tab2.getByLabel(/Kommentar/)).toHaveValue('Bleibt erhalten');

	await page.getByRole('radio', { name: 'Gym' }).check();
	await page.getByLabel(/Dauer/).fill('60');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();
	await page.waitForURL(/meldung=veraltet/);
	await expect(page.getByText('Diese Einheit war nicht mehr offen.')).toBeVisible();
	await expect(page.getByText('Erledigt', { exact: true })).toBeVisible();
	await expect(page.getByLabel(/Kommentar/)).toHaveValue('Bleibt erhalten');
});

test('Formular prüft die Eingaben und behält sie', async ({ page, startseite }) => {
	await oeffneErsatz(page, startseite);
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	await expect(page.getByRole('alert')).toContainText('Bitte prüfe die markierten Felder (2)');
	await expect(page.getByText('Bitte wähle, was du gemacht hast.')).toBeVisible();
	await expect(page.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true');
	await expect(page.getByRole('radio', { name: 'Fussball / Match' })).toBeFocused();
	await page.waitForLoadState('networkidle'); // new page after the error: wait for hydration

	await page.getByRole('radio', { name: 'Etwas anderes' }).check();
	await page.getByLabel(/Dauer/).fill('30');
	await page.getByRole('button', { name: 'Aktivität eintragen' }).click();

	await expect(page.getByText('Bitte beschreibe kurz, was du gemacht hast')).toBeVisible();
	await expect(page.getByRole('radio', { name: 'Etwas anderes' })).toBeChecked();
	await expect(page.getByLabel(/Dauer/)).toHaveValue('30');
	await expect(page.getByLabel(/Was genau/)).toBeFocused();
});

test('Ersatz-Formular ohne Barrierefreiheits-Fehler', async ({ page, startseite }) => {
	await oeffneErsatz(page, startseite);
	const ergebnis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
	expect(ergebnis.violations, ergebnis.violations.map((v) => v.id).join()).toEqual([]);
});

// P2 (#54): on the unit the own activity is an equal choice, not an addition below the other two.
// Paket 29 (decision of the project owner): on «Heute» exactly one action is dominant; the own activity is a
// full button of the same width right below it.
for (const breite of [360, 320]) {
	test(`${breite} px: drei gleich grosse Aktionen, «Andere Aktivität» wie «Erledigt»`, async ({
		page,
		startseite
	}) => {
		await page.setViewportSize({ width: breite, height: 740 });
		await startseite();
		const start = page.getByRole('region', { name: 'Stabilität für Richtungswechsel' });
		const farbe = (ziel) => ziel.evaluate((el) => getComputedStyle(el).backgroundImage);
		const haupt = start.getByRole('link', { name: /^Training starten/ });
		const zweite = start.getByRole('link', { name: 'Andere Aktivität erfassen' });
		await expect(haupt).toHaveClass(/btn-primaer/);
		await expect(zweite).toHaveClass(/btn-sekundaer/);
		const [h, z] = await Promise.all([haupt, zweite].map((l) => l.boundingBox()));
		expect(Math.abs(h.width - z.width)).toBeLessThanOrEqual(1);
		expect(z.height).toBeGreaterThanOrEqual(44);

		await page.getByRole('link', { name: new RegExp(FREITAG) }).click();
		await page.waitForURL(/\/einheiten\/[0-9a-f]{24}$/);
		const leiste = page.getByRole('region', { name: 'Status ändern' });
		const erledigt = leiste.getByRole('button', { name: 'Als erledigt markieren' });
		const andere = leiste.getByRole('link', { name: 'Andere Aktivität eintragen' });
		const auslassen = leiste.getByRole('button', { name: 'Auslassen' });
		const [a, b, c] = await Promise.all([erledigt, andere, auslassen].map((z) => z.boundingBox()));
		for (const box of [b, c]) {
			expect(Math.abs(box.width - a.width)).toBeLessThanOrEqual(1);
			expect(Math.abs(box.height - a.height)).toBeLessThanOrEqual(1);
			expect(Math.abs(box.y - a.y)).toBeLessThanOrEqual(1);
		}
		expect(await farbe(andere)).toBe(await farbe(erledigt));
		// also free if the Netlify badge (64 px, bottom right) is shown
		expect(c.y + c.height).toBeLessThanOrEqual(740 - 64);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
			breite
		);
	});
}
