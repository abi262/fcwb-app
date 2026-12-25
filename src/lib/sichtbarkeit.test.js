import { describe, expect, it } from 'vitest';
import {
	FELD_IDS,
	PRIVAT,
	STANDARD,
	enthaeltPrivates,
	exportFelder,
	sichtbarkeitAusForm,
	sichtbarkeitVon,
	teamAnsicht
} from './sichtbarkeit.js';

const karte = {
	name: 'Flügel Test',
	figur: 'f3',
	position: 'Flügel',
	titel: 'Himmelsläufer',
	rang: 'C · Sturmfront',
	level: 'Level 2',
	ovr: '34 OVR · Simulation',
	faehigkeit: 'Windschritt',
	leitspruch: 'Mein erster Schritt verändert das Spiel.',
	trophaeen: null,
	statistik: null,
	// must never leave: private fields mixed into the object on purpose
	ziele: { haupt: 'tempo' },
	pakt: { besiegelt: true },
	rueckblicke: ['…'],
	notizen: 'privat'
};
const form = (werte) => ({ get: (k) => werte[k] ?? null });

describe('Sichtbarkeit der Teamkarte', () => {
	it('zeigt standardmässig nur Name, Figur, Position und Titel', () => {
		expect(STANDARD).toMatchObject({ position: true, titel: true, rang: false, ovr: false });
		const a = teamAnsicht(karte, undefined);
		expect(Object.keys(a).sort()).toEqual(['figur', 'name', 'position', 'titel']);
	});

	it('zeigt den Rang erst nach Freigabe und behält den OVR für sich', () => {
		const a = teamAnsicht(karte, { rang: true, ovr: false });
		expect(a.rang).toBe('C · Sturmfront');
		expect(a.ovr).toBeUndefined();
	});

	it('gibt private Felder nie weiter, auch wenn alles freigegeben ist', () => {
		const alles = Object.fromEntries(FELD_IDS.map((id) => [id, true]));
		const a = teamAnsicht(karte, { ...alles, ziele: true, pakt: true });
		expect(enthaeltPrivates(a)).toBe(false);
		for (const p of PRIVAT) expect(a).not.toHaveProperty(p);
	});

	it('liest nur bekannte Felder aus dem Formular (ein eingeschleustes «ziele» wird ignoriert)', () => {
		const s = sichtbarkeitAusForm(form({ rang: 'ja', ziele: 'ja', ovr: 'nein' }));
		expect(s).toMatchObject({ rang: true, ovr: false });
		expect(s).not.toHaveProperty('ziele');
		expect(sichtbarkeitVon({ rang: 'ja', ziele: true })).toEqual({ ...STANDARD });
	});
});

describe('PNG-Export', () => {
	it('enthält Name immer und sonst nur gewählte Felder mit Wert', () => {
		const f = exportFelder(karte, ['rang', 'trophaeen']);
		expect(f.map((x) => x.id)).toEqual(['name', 'rang']);
	});

	it('exportiert nie private Daten, auch wenn sie angefragt werden', () => {
		const f = exportFelder(karte, [...FELD_IDS, ...PRIVAT]);
		const text = JSON.stringify(f);
		expect(text).not.toContain('tempo');
		expect(text).not.toContain('besiegelt');
		expect(text).not.toContain('privat');
		expect(f.every((x) => !PRIVAT.includes(x.id))).toBe(true);
	});
});
