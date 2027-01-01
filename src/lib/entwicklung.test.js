import { describe, expect, it } from 'vitest';
import {
	ATTRIBUT_IDS,
	GEWICHTE,
	MAX_PRO_SAISON,
	START,
	attributWerte,
	entwicklung,
	gewichteterWert,
	kategorieVon,
	kategorienDerWoche,
	passtZuZiel,
	pruefeZiele,
	standardZiele,
	zielVorschlag
} from './entwicklung.js';

const form = (werte) => ({ get: (k) => werte[k] ?? null });

describe('Entwicklung: sechs Attribute (Simulation)', () => {
	it('startet jedes Attribut bei 30', () => {
		expect(Object.values(attributWerte([]))).toEqual(Array(6).fill(START));
		expect(START).toBeLessThanOrEqual(30);
	});

	it('Gewichte jeder Position ergeben 100 %; Flügel und Mittelfeld wie in Paket 13', () => {
		for (const g of Object.values(GEWICHTE)) expect(g.werte.reduce((s, x) => s + x, 0)).toBe(100);
		expect(GEWICHTE.fluegel).toEqual({ werte: [30, 15, 10, 25, 10, 10], quelle: 'paket13' });
		expect(GEWICHTE.mittelfeld).toEqual({ werte: [10, 25, 10, 10, 25, 20], quelle: 'paket13' });
		expect(GEWICHTE.torwart.quelle).toBe('vorschlag');
	});

	it('gibt höchstens +1 pro Attribut und Woche: zusätzliche Einheiten bringen nichts', () => {
		const eine = attributWerte([['ausdauer']]);
		const drei = attributWerte([['ausdauer', 'ausdauer']]);
		expect(eine.ausdauer).toBe(31);
		expect(drei).toEqual(eine);
	});

	it('begrenzt den Zuwachs auf +12 pro Saison', () => {
		const w = attributWerte(Array(20).fill(['antritt']));
		expect(w.tempo).toBe(START + MAX_PRO_SAISON);
		expect(w.agilitaet).toBe(START + MAX_PRO_SAISON);
		expect(w.ausdauer).toBe(START);
	});

	it('gewichtet nach Position und rundet (Startwert 30 bleibt 30)', () => {
		expect(gewichteterWert(attributWerte([]), 'fluegel')).toBe(30);
		const werte = {
			tempo: 40,
			ausdauer: 30,
			kraft: 30,
			agilitaet: 40,
			stabilitaet: 30,
			reaktion: 30
		};
		expect(gewichteterWert(werte, 'fluegel')).toBe(36); // 30*... + 55 % von 10
		expect(gewichteterWert(werte, 'mittelfeld')).toBe(32);
	});

	it('erkennt Kategorien aus der Übung, sonst vorsichtig aus dem Titel', () => {
		expect(kategorieVon({ uebungId: 'x' }, { x: { kategorie: 'praevention' } })).toBe(
			'praevention'
		);
		expect(kategorieVon({ titel: 'Lockerer Ausdauerlauf' })).toBe('ausdauer');
		expect(kategorieVon({ titel: 'Antritt und Sprint' })).toBe('antritt');
		expect(kategorieVon({ titel: 'Stabilität für Richtungswechsel' })).toBe('kraft-rumpf');
		expect(kategorieVon({ titel: 'Teamabend' })).toBeNull();
	});

	it('zählt nur erledigte oder ersetzte Einheiten der Woche', () => {
		const k = kategorienDerWoche([
			{ titel: 'Ausdauerlauf', status: 'erledigt' },
			{ titel: 'Sprint', status: 'ausgelassen' },
			{ titel: 'Rumpfkraft', status: 'offen' }
		]);
		expect(k).toEqual(['ausdauer']);
	});

	it('vergleicht mit Vorwoche und Saisonstart; Fitnesscheck und frühere Saisons ohne erfundene Werte', () => {
		const spieler = { profil: { position: 'fluegel' }, verlauf: [{ kategorien: ['antritt'] }, {}] };
		const e = entwicklung(spieler, [{ titel: 'Ausdauerlauf', status: 'erledigt' }]);
		const tempo = e.attribute.find((a) => a.id === 'tempo');
		const ausdauer = e.attribute.find((a) => a.id === 'ausdauer');
		expect(tempo).toMatchObject({ wert: 31, vorwoche: 31, saisonstart: 30, gewicht: 30 });
		expect(ausdauer).toMatchObject({ wert: 31, vorwoche: 30 });
		expect(e.vergleiche.fitnesscheck).toBeNull();
		expect(e.vergleiche.frueher).toBeNull();
		expect(e.gewichtQuelle).toBe('paket13');
		expect(e.alternativ).toBeGreaterThanOrEqual(30);
	});

	it('ändert die Spielerdaten nicht', () => {
		const spieler = { verlauf: [{ kategorien: ['ausdauer'] }] };
		const kopie = structuredClone(spieler);
		entwicklung(spieler, []);
		expect(spieler).toEqual(kopie);
	});
});

describe('Persönliche Ziele', () => {
	it('verlangt ein Hauptziel und zwei verschiedene Nebenziele', () => {
		expect(pruefeZiele(form({ haupt: 'tempo', neben1: 'kraft', neben2: 'reaktion' })).gueltig).toBe(
			true
		);
		expect(
			pruefeZiele(form({ haupt: 'tempo', neben1: 'tempo', neben2: 'kraft' })).fehler.allgemein
		).toBeTruthy();
		const r = pruefeZiele(form({ haupt: 'fliegen', neben1: '', neben2: 'kraft' }));
		expect(r.gueltig).toBe(false);
		expect(r.fehler.haupt).toBeTruthy();
		expect(r.fehler.neben1).toBeTruthy();
	});

	it('schlägt Standardziele nach Positionsgewicht vor', () => {
		expect(standardZiele('fluegel')).toEqual({ haupt: 'tempo', neben: ['agilitaet', 'ausdauer'] });
	});

	it('schlägt das tiefste übrige Attribut vor, bei Gleichstand das wichtigere für die Position', () => {
		const e = entwicklung({
			profil: { position: 'mittelfeld' },
			verlauf: [{ kategorien: ['ausdauer'] }]
		});
		const v = zielVorschlag({ haupt: 'tempo', neben: ['kraft', 'agilitaet'] }, e.attribute);
		expect(v.ziel).toBe('stabilitaet'); // 30, weight 25 (Ausdauer is 31)
		expect(v.grund).toContain('Stabilität');
		const alle = { haupt: 'tempo', neben: ['kraft', 'agilitaet'] };
		expect(zielVorschlag({ ...alle }, [])).toBeNull();
	});

	it('erkennt, ob eine Einheit zu einem Ziel passt', () => {
		const ziele = { haupt: 'tempo', neben: ['kraft', 'reaktion'] };
		expect(passtZuZiel({ titel: 'Antritt und Sprint' }, ziele)?.id).toBe('tempo');
		expect(passtZuZiel({ titel: 'Lockerer Ausdauerlauf' }, ziele)).toBeNull();
		expect(ATTRIBUT_IDS).toHaveLength(6);
	});
});
