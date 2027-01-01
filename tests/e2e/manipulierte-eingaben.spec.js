// Paket 31C: values from a manipulated request that every object inherits ("toString", "constructor")
// are rejected. Before, such a recognition was saved and /team answered everybody with 500.
import { test, expect, SPIELER_IDS } from './fixtures.js';

test('Manipulierte Anerkennung wird abgelehnt, die Team-Seite bleibt erreichbar', async ({
	page,
	baseURL
}) => {
	for (const art of ['toString', 'constructor']) {
		const antwort = await page.request.post('/team?/anerkennung', {
			form: { an: SPIELER_IDS.torwart, art },
			headers: { origin: baseURL }
		});
		expect(antwort.status(), art).toBe(400);
	}
	expect((await page.goto('/team'))?.status()).toBe(200);
});

test('Manipulierte Auswahl beim Training wird abgelehnt', async ({ page, baseURL }) => {
	const antwort = await page.request.post('/training?/frei', {
		form: { art: 'toString', minuten: '30' },
		headers: { origin: baseURL }
	});
	expect(antwort.status()).toBe(400);
	expect(await antwort.text()).toContain('Bitte wähle, was du trainiert hast.');
	// the generator ignores an invalid choice from the URL instead of failing
	const seite = await page.goto('/training?kategorie=toString&dauer=30&ort=constructor');
	expect(seite?.status()).toBe(200);
});
