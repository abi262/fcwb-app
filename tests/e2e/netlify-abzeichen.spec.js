// Finding L-1 (01.01.2027, live app): on the free plan Netlify shows a fixed badge bottom right to every
// visitor. On the phone it covered «Team» and «Profil» and caught the taps. The badge is added by Netlify,
// so it does not exist locally: these tests add a frame with the same id, size and position.
import { test, expect } from './fixtures.js';

const ABZEICHEN = {
	position: 'fixed',
	bottom: '0px',
	right: '0px',
	width: '197px',
	height: '64px',
	border: '0px',
	zIndex: '2147483645'
};

async function abzeichenZeigen(page) {
	await page.evaluate((stil) => {
		const rahmen = document.createElement('iframe');
		rahmen.id = 'nl-badge-frame';
		rahmen.title = 'Powered by Netlify';
		Object.assign(rahmen.style, stil);
		document.body.append(rahmen);
	}, ABZEICHEN);
}

/** Labels of the links and buttons in the navigation whose middle is covered by something else. */
const verdeckt = (page, auswahl) =>
	page.locator(auswahl).evaluateAll((elemente) =>
		elemente
			.filter((e) => {
				const r = e.getBoundingClientRect();
				if (!r.width || r.top >= innerHeight) return false;
				const oben = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
				return !(oben && e.contains(oben));
			})
			.map((e) => e.textContent.trim())
	);

for (const breite of [320, 360, 390, 767]) {
	test(`Abzeichen von Netlify verdeckt bei ${breite} px keine Navigation`, async ({
		page,
		startseite
	}) => {
		await page.setViewportSize({ width: breite, height: 740 });
		await startseite();
		await abzeichenZeigen(page);
		expect(await verdeckt(page, '.hauptnavigation a')).toEqual([]);

		await page.locator('.hauptnavigation').getByRole('link', { name: 'Team' }).click();
		await expect(page).toHaveURL(/\/team$/);
		await page.locator('.hauptnavigation').getByRole('link', { name: 'Profil' }).click();
		await expect(page).toHaveURL(/\/profil$/);

		await page.goto('/trainer');
		await abzeichenZeigen(page);
		expect(await verdeckt(page, '.trainer-nav li a')).toEqual([]);
	});
}

test('Abzeichen von Netlify verdeckt die Knöpfe einer Einheit nicht', async ({
	page,
	startseite
}) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await startseite();
	await page
		.getByRole('link', { name: 'Einheit ansehen, verkürzen oder auslassen' })
		.first()
		.click();
	await expect(page.getByRole('button', { name: 'Als erledigt markieren' })).toBeVisible();
	await abzeichenZeigen(page);
	expect(await verdeckt(page, '.aktionen-fix button, .aktionen-fix a')).toEqual([]);
});

test('der Platz für das Abzeichen entsteht nur, wenn es da ist', async ({ page, startseite }) => {
	await page.setViewportSize({ width: 390, height: 740 });
	await startseite();
	const vorher = await page.locator('.hauptnavigation').evaluate((e) => e.offsetHeight);
	await abzeichenZeigen(page);
	const nachher = await page.locator('.hauptnavigation').evaluate((e) => e.offsetHeight);
	expect(nachher - vorher).toBe(64);
});
