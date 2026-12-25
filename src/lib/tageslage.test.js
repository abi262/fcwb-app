import { describe, expect, it } from 'vitest';
import {
	folgetag,
	pflichtStand,
	spieleTage,
	tagesDetails,
	tageslage,
	wochenStreifen
} from './tageslage.js';
import { missionFuer } from './mission.js';

describe('Zusatzmission (Vorschlag, 0 Punkte)', () => {
	it('nie am Spieltag, am Vortag oder in der Pause', () => {
		for (const art of ['spieltag', 'spielvortag', 'pause'])
			expect(missionFuer(art, 'sturm', 2)).toBeNull();
	});
	it('gibt nie Punkte oder XP', () => {
		const m = missionFuer('training', 'fluegel', 0);
		expect(m).toMatchObject({ id: 'fussgelenk', punkte: 0, xp: 0 });
		expect(missionFuer('ruhetag', 'unbekannt', 7).punkte).toBe(0);
	});
});

const e = (wochentag, status = 'offen', felder = {}) => ({
	_id: wochentag + status,
	wochentag,
	status,
	...felder
});

describe('Tageslage für «Heute»', () => {
	it('Pause geht allem vor', () => {
		expect(tageslage({ heute: 'Mi', einheiten: [e('Mi')], pause: true }).art).toBe('pause');
	});

	it('Spieltag und Spielvortag: keine Zusatzbelastung', () => {
		const spiele = [{ tag: 'Sa', aufgeboten: true }];
		expect(tageslage({ heute: 'Sa', einheiten: [e('Sa')], spieleTage: spiele }).art).toBe(
			'spieltag'
		);
		const vortag = tageslage({ heute: 'Fr', einheiten: [e('Fr')], spieleTage: spiele });
		expect(vortag.art).toBe('spielvortag');
		expect(vortag.einheit.wochentag).toBe('Fr');
	});

	it('eine offene Einheit heute ist die Hauptaufgabe, auch am Teamtrainingstag', () => {
		expect(tageslage({ heute: 'Di', einheiten: [e('Di')] }).art).toBe('training');
		expect(tageslage({ heute: 'Mi', einheiten: [e('Mi')] }).einheit.wochentag).toBe('Mi');
	});

	it('Teamtraining, wenn heute keine eigene Einheit offen ist', () => {
		expect(tageslage({ heute: 'Do', einheiten: [e('Fr')] }).art).toBe('teamtraining');
		expect(tageslage({ heute: 'Do', einheiten: [], teamTage: [] }).art).toBe('ruhetag');
	});

	it('sonst die nächste offene Einheit, Pflicht vor freiwillig', () => {
		const r = tageslage({
			heute: 'Mi',
			einheiten: [e('Fr', 'offen', { freiwillig: true }), e('Sa')]
		});
		expect(r.einheit.wochentag).toBe('Sa');
	});

	it('erledigt nur, wenn alle Pflichteinheiten erledigt oder ersetzt sind', () => {
		expect(
			tageslage({ heute: 'Mi', einheiten: [e('Mo', 'erledigt'), e('Mi', 'ersetzt')] }).art
		).toBe('erledigt');
		const neutral = tageslage({
			heute: 'Mi',
			einheiten: [e('Mo', 'erledigt'), e('Mi', 'ausgelassen')]
		});
		expect(neutral.art).toBe('ausgelassen');
		expect(neutral.motivation).not.toMatch(/stark|super|toll/i);
	});

	it('ohne Einheiten Ruhetag', () => {
		expect(tageslage({ heute: 'So', einheiten: [] }).art).toBe('ruhetag');
	});
});

describe('Pflichtstand und Wochenstreifen', () => {
	it('nie «0 von 0»', () => {
		expect(pflichtStand([]).text).toBeNull();
		expect(pflichtStand([e('Mo', 'offen', { freiwillig: true })]).text).toBeNull();
		expect(pflichtStand([e('Mo', 'erledigt')]).text).toBe('1 von 1 Pflichteinheit erledigt');
		expect(pflichtStand([e('Mo', 'erledigt'), e('Mi')]).text).toBe(
			'1 von 2 Pflichteinheiten erledigt'
		);
	});

	it('Spiele der Saisonwoche als Wochentage', () => {
		expect(spieleTage(5)).toMatchObject([{ tag: 'So', gegner: 'FC Amriswil 3b', zeit: '16:30' }]);
		expect(spieleTage(11).map((s) => s.tag)).toEqual(['Sa']);
		expect(spieleTage(null)).toEqual([]);
	});

	it('Folgetag endet am Sonntag', () => {
		expect(folgetag('Fr')).toBe('Sa');
		expect(folgetag('So')).toBeNull();
	});

	it('markiert Spiel, Training, Team und freie Tage', () => {
		const tage = wochenStreifen({
			heute: 'Mi',
			einheiten: [e('Mi', 'erledigt')],
			spieleTage: [{ tag: 'Sa' }]
		});
		expect(tage.map((t) => t.art)).toEqual([
			'frei',
			'team',
			'training',
			'team',
			'frei',
			'spiel',
			'frei'
		]);
		expect(tage[2]).toMatchObject({ heute: true, erledigt: true });
	});
});

describe('Vorschau eines Tages (Paket 23)', () => {
	const tage = (p = {}) =>
		tagesDetails({ heute: 'Di', montag: '2026-12-21', einheiten: [e('Mi')], ...p });

	it('zeigt Datum, Heute und Morgen und nur echte Einträge', () => {
		const [mo, di, mi, , fr] = tage();
		expect(di).toMatchObject({ datum: '2026-12-22', bezug: 'Heute', heute: true });
		expect(mi).toMatchObject({ datum: '2026-12-23', bezug: 'Morgen', heute: false });
		expect(mo.bezug).toBeNull();
		expect(di.eintraege.map((x) => x.art)).toEqual(['team']);
		expect(mi.eintraege.map((x) => x.art)).toEqual(['einheit']);
		expect(fr).toMatchObject({ frei: true, eintraege: [] });
	});

	it('listet alle Einträge eines Tages, Pflicht vor freiwillig', () => {
		const [, di] = tage({ einheiten: [e('Di', 'offen', { freiwillig: true }), e('Di')] });
		expect(di.eintraege.map((x) => [x.art, x.freiwillig])).toEqual([
			['team', undefined],
			['einheit', false],
			['einheit', true]
		]);
	});

	it('Pause ist nicht frei; vor dem Spiel hat Erholung Vorrang', () => {
		expect(tage({ pause: true, teamTage: [] })[4]).toMatchObject({ pause: true, frei: false });
		const mitSpiel = tage({
			spieleTage: [{ tag: 'Sa', wettbewerb: 'Cup', gegner: 'FC X', ort: 'Heim', zeit: '16:00' }]
		});
		expect(mitSpiel[4].erholung).toBe(true);
		expect(mitSpiel[5].erholung).toBe(false);
		expect(mitSpiel[5].eintraege[0]).toMatchObject({ titel: 'Cup gegen FC X', aufgeboten: null });
	});

	it('nennt den Schwerpunkt nur, wenn er übergeben (freigegeben) ist', () => {
		expect(tage()[1].eintraege[0].schwerpunkt).toBeNull();
		expect(tage({ schwerpunkt: 'Pressing' })[1].eintraege[0].schwerpunkt).toBe('Pressing');
	});
});
