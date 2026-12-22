// Paket 21: own demo per test person (pure logic; two browsers against the database: tests/e2e/demo.spec.js)
import { describe, expect, it } from 'vitest';
import {
	DEMO_DAUER_MS,
	DEMO_VORLAGEN,
	demoDokumente,
	demoErlaubt,
	demoGueltig,
	demoInfo,
	neuerSchluessel,
	pruefsumme
} from './demo.js';
import { SPIELER_IDS, einheiten } from './beispieldaten.js';
import { figurFuer, figurZuteilen } from '#lib/aussehen.js';

const JETZT = new Date('2026-12-23T10:00:00Z');
const start = (id, schluesselHash = pruefsumme('a')) => ({
	id,
	schluesselHash,
	tag: 'Do',
	heuteIso: '2026-12-24',
	jetzt: JETZT
});
const A = 'a'.repeat(24);
const B = 'b'.repeat(24);

describe('eigene Demo', () => {
	it('gibt es nie in der Live-Datenbank', () => {
		expect(demoErlaubt('fcwbDB')).toBe(false);
		expect(demoErlaubt('')).toBe(false);
		expect(demoErlaubt('fcwbDB_test')).toBe(true);
		expect(demoErlaubt('fcwbDB_preview')).toBe(true);
	});

	it('öffnet nur mit dem eigenen Schlüssel und nur bis zum Ablauf', () => {
		const schluessel = neuerSchluessel();
		const { spieler } = demoDokumente('fluegel', start(A, pruefsumme(schluessel)));
		expect(demoGueltig(spieler, schluessel, JETZT)).toBe(true);
		expect(demoGueltig(spieler, neuerSchluessel(), JETZT)).toBe(false);
		expect(demoGueltig(spieler, undefined, JETZT)).toBe(false);
		expect(demoGueltig(spieler, spieler.demo.schluessel, JETZT)).toBe(false);
		expect(demoGueltig(spieler, schluessel, new Date(JETZT.getTime() + DEMO_DAUER_MS))).toBe(false);
		expect(demoGueltig({ name: 'ohne Demo' }, schluessel, JETZT)).toBe(false);
	});

	it('gibt den gespeicherten Hash nie an eine Seite', () => {
		const { spieler } = demoDokumente('fluegel', start(A));
		expect(demoInfo(spieler.demo)).toEqual({ vorlage: 'fluegel', ablauf: spieler.demo.ablauf });
		expect(demoInfo(undefined)).toBeNull();
	});

	it.each(Object.keys(DEMO_VORLAGEN))('%s: zwei Kopien teilen keine Daten', (vorlage) => {
		const a = demoDokumente(vorlage, start(A));
		const b = demoDokumente(vorlage, start(B));
		expect(String(a.spieler._id)).toBe(A);
		a.spieler.fokus.titel = 'geändert';
		a.spieler.plan?.anpassungen?.push('x');
		expect(b.spieler.fokus.titel).not.toBe('geändert');
		expect(b.spieler.plan?.anpassungen ?? []).toHaveLength(0);
		expect(a.einheiten.every((e) => e.spielerId === A)).toBe(true);
		expect(b.einheiten.every((e) => e.spielerId === B)).toBe(true);
	});

	it('legt die erste offene Einheit auf den Starttag und lässt die Vorlage unverändert', () => {
		const vorher = structuredClone(einheiten);
		const { einheiten: eigene } = demoDokumente('fluegel', start(A));
		expect(eigene.find((e) => e.status === 'offen').wochentag).toBe('Do');
		expect(einheiten).toEqual(vorher);
	});

	it('behält die Figur der Vorlage; «Neu starten» beginnt ohne Profil', () => {
		const { spieler } = demoDokumente('torwart', start(A));
		expect(figurFuer(spieler)).toBe(figurZuteilen(SPIELER_IDS.torwart));
		expect(demoDokumente('neu', start(A)).spieler).toMatchObject({ profil: null, verlauf: [] });
	});

	it('kennt keine anderen Vorlagen', () => {
		expect(demoDokumente('admin', start(A))).toBeNull();
		expect(demoDokumente('constructor', start(A))).toBeNull();
	});
});
