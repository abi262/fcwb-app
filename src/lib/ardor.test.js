import { describe, expect, it } from 'vitest';
import {
	anzeigeName,
	auraFuer,
	charakterInfo,
	effekteFuer,
	erwachenStatus,
	pruefeSpitzname,
	spielerKarte
} from './ardor.js';
import { FIGUREN, FIGUR_IDS, figurBeschreibung, figurFuer, figurZuteilen } from './aussehen.js';
import { kabine } from './kabine.js';

describe('Aussehen', () => {
	it('bietet 8 Figuren mit verschiedenen Hauttönen und Frisuren', () => {
		expect(FIGUREN).toHaveLength(8);
		expect(new Set(FIGUREN.map((f) => f.haut)).size).toBeGreaterThanOrEqual(5);
		expect(new Set(FIGUREN.map((f) => f.frisur)).size).toBe(8);
	});

	it('teilt deterministisch nach Spieler-ID zu, unabhängig von Antworten und Namen', () => {
		const a = figurZuteilen('64b000000000000000000001');
		expect(figurZuteilen('64b000000000000000000001')).toBe(a);
		expect(FIGUR_IDS).toContain(a);
		const mitTest = figurFuer({
			_id: '64b000000000000000000001',
			name: 'X',
			ardor: { charakter: { haupttyp: 'agni' } }
		});
		const ohneTest = figurFuer({ _id: '64b000000000000000000001', name: 'Y' });
		expect(mitTest).toBe(ohneTest);
	});

	it('übernimmt eine freie Wahl, ignoriert aber unbekannte Figuren', () => {
		expect(figurFuer({ _id: 'a', ardor: { aussehen: { figur: 'f5' } } })).toBe('f5');
		expect(FIGUR_IDS).toContain(figurFuer({ _id: 'a', ardor: { aussehen: { figur: 'f99' } } }));
	});

	it('beschreibt nur sichtbare Zeichenmerkmale', () => {
		const t = figurBeschreibung('f3');
		expect(t).toMatch(/^Figur 3: .*Hautton/);
		expect(t).not.toMatch(/Herkunft|afrikan|asiat|europä/i);
	});
});

describe('Aura, Charakter und Karte', () => {
	it('nimmt Haupt- und Nebentyp aus dem Test, ohne Test eine neutrale Aura', () => {
		expect(auraFuer({}).haupt).toBeNull();
		expect(auraFuer({}).name).toBe('Eisblau');
		const a = auraFuer({ ardor: { charakter: { haupttyp: 'agni', nebentyp: 'varuna' } } });
		expect(a).toMatchObject({
			haupt: 'agni',
			neben: 'varuna',
			farbe: '#ff986a',
			akzent: '#78caff'
		});
	});

	it('erlaubt eine eigene Aura-Kombination und «ohne Nebentyp», nie zweimal denselben Typ', () => {
		const s = {
			ardor: {
				charakter: { haupttyp: 'agni', nebentyp: 'varuna' },
				kabine: { aura: { haupt: 'nyx', neben: null } }
			}
		};
		expect(auraFuer(s)).toMatchObject({ haupt: 'nyx', neben: null });
		const doppelt = { ardor: { kabine: { aura: { haupt: 'nyx', neben: 'nyx' } } } };
		expect(auraFuer(doppelt).neben).toBeNull();
	});

	it('Effekte: Standard episch, gespeicherte Stufe 0–2', () => {
		expect(effekteFuer({})).toBe(2);
		expect(effekteFuer({ ardor: { kabine: { effekte: 0 } } })).toBe(0);
		expect(effekteFuer({ ardor: { kabine: { effekte: 7 } } })).toBe(2);
	});

	it('Titel, Fähigkeit und gewählter Leitspruch kommen vom Haupttyp', () => {
		const c = charakterInfo({
			ardor: { charakter: { haupttyp: 'chronos' }, profil: { leitspruch: 2 } }
		});
		expect(c).toMatchObject({
			titel: 'Taktgeber',
			faehigkeit: 'Zeitfenster',
			leitspruch: 'Geduld ist auch ein Tempo.'
		});
		expect(charakterInfo({}).titel).toBeNull();
	});

	it('prüft den Spitznamen auf dem Server', () => {
		expect(pruefeSpitzname('')).toEqual({ gueltig: true, wert: '' });
		expect(pruefeSpitzname('  Blitz  ')).toEqual({ gueltig: true, wert: 'Blitz' });
		expect(pruefeSpitzname('X').gueltig).toBe(false);
		expect(pruefeSpitzname('<script>').gueltig).toBe(false);
		expect(pruefeSpitzname('a'.repeat(21)).gueltig).toBe(false);
		expect(anzeigeName({ name: 'Flügel Test', ardor: { profil: { spitzname: 'Blitz' } } })).toBe(
			'Blitz'
		);
		expect(anzeigeName({ name: 'Flügel Test' })).toBe('Flügel Test');
	});

	it('baut die Karte aus Kabine, Level und OVR, ohne private Daten', () => {
		const spieler = {
			_id: 'a',
			name: 'Flügel Test',
			verlauf: [],
			ardor: {
				charakter: { haupttyp: 'aether' },
				ziele: { haupt: 'tempo' },
				pakt: { besiegelt: true }
			}
		};
		const k = spielerKarte(spieler, {
			kabine: kabine(spieler, []),
			level: { nr: 1, name: 'Anfang' },
			ovr: { wert: 30 },
			positionLabel: 'Flügel'
		});
		expect(k).toMatchObject({
			name: 'Flügel Test',
			titel: 'Himmelsläufer',
			rangId: 'E',
			ovr: '30 OVR · Simulation'
		});
		expect(k).not.toHaveProperty('ziele');
		expect(k).not.toHaveProperty('pakt');
	});

	it('kennt den Stand des Erwachens', () => {
		expect(erwachenStatus({})).toBe('offen');
		expect(erwachenStatus({ ardor: { erwachen: { antworten: [1, 2] } } })).toBe('begonnen');
		expect(erwachenStatus({ ardor: { erwachen: { status: 'verschoben' } } })).toBe('verschoben');
		expect(erwachenStatus({ ardor: { charakter: { haupttyp: 'atlas' } } })).toBe('fertig');
	});
});
