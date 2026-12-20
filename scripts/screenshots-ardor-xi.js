// ARDOR XI: before/after screenshots of the main pages at the widths of the brief (docs only).
// Usage (a server with the TEST database must already run, e.g. "npm run preview"):
//   node scripts/screenshots-ardor-xi.js http://localhost:4174 docs/screenshots/ardor-xi/vorher
// Personal pictures (static/lokal/) are blocked, so no person image ends up in the repository.
import { chromium, webkit } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { SPIELER_IDS } from '../src/lib/server/beispieldaten.js';

const [basis = 'http://localhost:4174', ordner = 'docs/screenshots/ardor-xi/vorher', ...extra] =
	process.argv.slice(2);
if (!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(basis)) {
	throw new Error('Screenshots only from a local test server.');
}
const trainerCookie = extra.find((x) => x.startsWith('trainer='))?.slice(8) ?? null;

const SEITEN = [
	['/', 'heute'],
	['/training', 'training'],
	['/training/saisonreise', 'saisonreise'],
	['/team', 'team'],
	['/team?bereich=spieltag', 'team-spieltag'],
	['/profil', 'profil'],
	['/fortschritt', 'verlauf'],
	['/mehr', 'mehr'],
	['/trainer', 'trainer']
];
const BREITEN = [320, 360, 375, 390, 412];

mkdirSync(ordner, { recursive: true });
const browser = process.env.WEBKIT ? await webkit.launch() : await chromium.launch();

async function seite(breite, hoehe, mobil) {
	const context = await browser.newContext({
		viewport: { width: breite, height: hoehe },
		deviceScaleFactor: 1,
		isMobile: mobil && !process.env.WEBKIT ? true : undefined,
		hasTouch: mobil,
		locale: 'de-CH',
		reducedMotion: 'reduce'
	});
	const cookies = [{ name: 'fcwb_spieler', value: SPIELER_IDS.fluegel, url: basis }];
	if (trainerCookie) cookies.push({ name: 'fcwb_trainer', value: trainerCookie, url: basis });
	await context.addCookies(cookies);
	await context.route('**/lokal/**', (route) => route.abort());
	return context.newPage();
}

const ergebnisse = [];
// all widths for the start page, 360 px and desktop for every page
for (const breite of BREITEN) {
	const page = await seite(breite, 740, true);
	const antwort = await page.goto(basis + '/');
	await page.screenshot({ path: `${ordner}/heute-${breite}.png`, fullPage: false });
	ergebnisse.push(`/ @ ${breite}: ${antwort?.status()}`);
	await page.context().close();
}
for (const [pfad, name] of SEITEN) {
	for (const [breite, hoehe, mobil] of [
		[360, 740, true],
		[1280, 800, false]
	]) {
		const page = await seite(breite, hoehe, mobil);
		const antwort = await page.goto(basis + pfad);
		await page.screenshot({ path: `${ordner}/${name}-${breite}.png`, fullPage: true });
		ergebnisse.push(`${pfad} @ ${breite}: ${antwort?.status()}`);
		await page.context().close();
	}
}
await browser.close();
console.log(ergebnisse.join('\n'));
