// Paket 23: more help for every exercise of the library (data/uebungen.json): set-up, typical errors, an
// easier and a harder version, a drawn movement and, only where a real original source was opened and
// checked, a text link to an external video.
//
// STATUS: draft. The texts were prepared with AI from the existing steps and hints. No coach has checked
// them yet, so every view says «Entwurf». They change neither the plan nor the points.
//
// Videos: a link is only text. Nothing is embedded, loaded or requested before the player taps it.

export const ENTWURF_HINWEIS = 'Entwurf: vom Trainer noch nicht geprüft.';

/** Checked original sources: provider, page, what it shows, language and date of the check */
export const VIDEOQUELLEN = {
	rumpf: {
		anbieter: 'FIFA Training Centre',
		titel: 'Core Strength',
		zeigt: 'Stütz, Seitstütz und Copenhagen-Stütz',
		sprache: 'Englisch',
		url: 'https://www.fifatrainingcentre.com/en/practice/training-perspectives/athleticism-for-young-players/athleticism-for-young-players-core-strength.php',
		geprueft: '2026-12-22'
	},
	beine: {
		anbieter: 'FIFA Training Centre',
		titel: 'Functional lower-body strength',
		zeigt: 'Ausfallschritte und einbeinige Kniebeugen',
		sprache: 'Englisch',
		url: 'https://www.fifatrainingcentre.com/en/practice/training-perspectives/athleticism-for-young-players/athleticism-for-young-players-functional-lower-body-strength.php',
		geprueft: '2026-12-22'
	}
};

const LANDUNG = 'Das Knie knickt bei der Landung nach innen.';
const EINLAUFEN = 'Zu schnell begonnen, ohne sich einzulaufen.';

export const UEBUNGSDETAILS = {
	'fifa11-laufteil': {
		aufbau: 'Zwei Reihen mit je drei Hütchen, etwa 5 Meter Abstand. Start am ersten Paar.',
		fehler: ['Die Knie fallen bei Richtungswechseln nach innen.', EINLAUFEN],
		leichter: 'Alles im lockeren Trab, ohne Richtungswechsel am Schluss.',
		schwerer: 'Die letzten Läufe zügiger, mit Ball.',
		bild: 'antritt'
	},
	'balance-landung': {
		aufbau: 'Fester, rutschfreier Boden, rundum 1 Meter Platz.',
		fehler: [LANDUNG, 'Mit gestreckten Beinen und laut landen.'],
		leichter: 'Für das Gleichgewicht mit einer Hand an der Wand abstützen, Sprünge weglassen.',
		schwerer: 'Beim Stehen auf einem Bein einen Ball um den Körper führen.',
		bild: 'einbeinstand'
	},
	'stabilitaet-richtungswechsel': {
		aufbau: 'Matte auslegen, daneben 1 Meter Platz für die seitlichen Sprünge.',
		fehler: [
			'Das Knie wandert nach innen statt über die Zehen.',
			'Die Hüfte sinkt im Seitstütz ab.'
		],
		leichter: 'Kniebeuge beidbeinig, Seitstütz auf den Knien.',
		schwerer: 'Im Seitstütz das obere Bein anheben.',
		bild: 'seitstuetz',
		video: 'rumpf'
	},
	'nordic-hamstring': {
		aufbau: 'Auf die Matte knien. Partner hält die Fersen oder sie liegen fest unter dem Sofa.',
		fehler: [
			'Die Hüfte knickt ein, statt mit dem Körper eine Linie zu bilden.',
			'Zu schnell fallen lassen.'
		],
		leichter: 'Nur ein kleines Stück nach vorne sinken und wieder hochkommen.',
		schwerer: 'Langsamer absenken, etwa 5 Sekunden.',
		bild: 'nordic'
	},
	'copenhagen-adduktion': {
		aufbau: 'Matte neben Bank oder Sofa. Die Bank darf nicht wegrutschen.',
		fehler: ['Die Hüfte sinkt ab.', 'Eine Stufe zu früh gewählt.'],
		leichter: 'Bei Stufe 1 bleiben.',
		schwerer: 'Erst wenn Stufe 2 ruhig geht: Stufe 3.',
		bild: 'seitstuetz',
		video: 'rumpf'
	},
	sprunggelenk: {
		aufbau: 'Kissen auf festem Boden, eine Wand in Griffnähe.',
		fehler: ['Der Fuss kippt nach innen.', 'Zu grosse Hüpfer.'],
		leichter: 'Ohne Kissen und mit einer Hand an der Wand.',
		schwerer: 'Auf dem Kissen die Augen schliessen, Wand in der Nähe.',
		bild: 'einbeinstand'
	},
	'stuetz-varianten': {
		aufbau: 'Matte auslegen, Ellbogen unter den Schultern.',
		fehler: ['Hohlkreuz oder Gesäss zu hoch.', 'Luft anhalten.'],
		leichter: 'Auf den Knien stützen oder nur 15 Sekunden halten.',
		schwerer: 'Haltezeit um 10 Sekunden verlängern.',
		bild: 'stuetz',
		video: 'rumpf'
	},
	'einbeinkraft-zuhause': {
		aufbau: 'Stuhl an die Wand stellen, damit er nicht rutscht. Matte daneben.',
		fehler: ['Der Oberkörper kippt nach vorne.', 'Beim Hüftheben ins Hohlkreuz drücken.'],
		leichter: 'Ausfallschritt ohne Stuhl, Hüftheben beidbeinig.',
		schwerer: 'Langsamer absenken, etwa 4 Sekunden.',
		bild: 'ausfallschritt',
		video: 'beine'
	},
	'kniebeuge-gym': {
		aufbau: 'Rack mit Sicherungen auf Kniehöhe einstellen. Für das Hüftheben eine stabile Bank.',
		fehler: ['Der Rücken wird rund.', 'Die Fersen heben ab.', 'Zu viel Gewicht.'],
		leichter: 'Kniebeuge ohne Gewicht oder mit einer Kurzhantel vor der Brust.',
		schwerer: 'Gewicht nur wenig erhöhen, wenn alle Wiederholungen sauber sind.',
		bild: 'kniebeuge'
	},
	'ganzkoerper-gym': {
		aufbau: 'Kurzhanteln bereitlegen, Kabelzug auf Bauchhöhe, niedrige Box mit freier Fläche.',
		fehler: ['Runder Rücken beim Kreuzheben.', 'Von der Box springen statt steigen.'],
		leichter: 'Leichtere Hanteln, auf die Box steigen statt springen.',
		schwerer: 'Ein zusätzlicher Satz beim Kreuzheben.',
		bild: 'ausfallschritt',
		video: 'beine'
	},
	'torwart-rumpf-oberkoerper': {
		aufbau: 'Matte auslegen, Ball griffbereit.',
		fehler: ['Die Hüfte hängt beim Liegestütz durch.', 'Mit Schwung aufsitzen.'],
		leichter: 'Liegestütz auf den Knien oder an der Wand.',
		schwerer: 'Liegestütz mit einer Hand auf dem Ball.',
		bild: 'stuetz',
		video: 'rumpf'
	},
	'sprintkraft-gym': {
		aufbau: 'Rack mit Sicherungen, daneben 2 Meter freie Fläche für die Sprünge.',
		fehler: ['Tempo geht vor Technik.', LANDUNG],
		leichter: 'Leichteres Gewicht und Sprünge aus dem Stand.',
		schwerer: 'Längere Pausen und dafür schnellere Sprünge.',
		bild: 'kniebeuge'
	},
	'dauerlauf-locker': {
		aufbau: 'Flache Strecke wählen, am besten Waldweg oder Wiese.',
		fehler: ['Zu schnell: Sprechen muss möglich bleiben.', EINLAUFEN],
		leichter: 'Abwechselnd 3 Minuten laufen und 1 Minute gehen.',
		schwerer: 'Den mittleren Teil um 5 Minuten verlängern.',
		bild: 'antritt'
	},
	'intervall-4x4': {
		aufbau: 'Runde oder gerade Strecke ohne Verkehr, Uhr mit Timer.',
		fehler: ['Das erste Intervall zu schnell laufen.', 'In der Pause stehen bleiben statt traben.'],
		leichter: '4-mal 3 Minuten.',
		schwerer: 'Gleiches Tempo mit leichter Steigung.',
		bild: 'antritt'
	},
	'intervall-velo': {
		aufbau: 'Sattel auf Hüfthöhe einstellen: Das Knie bleibt unten leicht gebeugt.',
		fehler: ['Zu hoher Widerstand und dadurch langsames Treten.', 'Der Oberkörper wippt.'],
		leichter: '4-mal 2 Minuten.',
		schwerer: 'Ein fünftes Intervall.'
	},
	'zirkel-zuhause': {
		aufbau: 'Matte und 2 Meter Platz, Timer auf 40 und 20 Sekunden.',
		fehler: ['Im Bergsteiger das Gesäss zu hoch.', 'Tempo auf Kosten der Haltung.'],
		leichter: '30 Sekunden Belastung, 30 Sekunden Pause.',
		schwerer: 'Eine vierte Runde.',
		bild: 'stuetz'
	},
	'wiederholte-sprints': {
		aufbau: 'Zwei Markierungen im Abstand von 30 Metern auf ebenem Boden.',
		fehler: ['Zu wenig aufgewärmt.', 'Pausen verkürzen.'],
		leichter: '2 Serien mit je 4 Läufen.',
		schwerer: 'Zurück locker traben statt gehen.',
		bild: 'antritt'
	},
	'antritt-10m': {
		aufbau: 'Start und Ziel mit Hütchen bei 0, 10 und 20 Metern markieren.',
		fehler: ['Zu früh aufrichten.', 'Pausen zu kurz.'],
		leichter: '4 statt 6 Antritte.',
		schwerer: 'Start aus dem Liegen oder aus der Drehung.',
		bild: 'antritt'
	},
	steigerungslaeufe: {
		aufbau: '40 Meter ebene Strecke und genug Auslauf danach.',
		fehler: ['Zu früh Vollgas geben.', 'Verkrampfte Schultern.'],
		leichter: '4 Läufe bis etwa 80 Prozent.',
		schwerer: 'Das hohe Tempo am Ende 10 Meter länger halten.',
		bild: 'antritt'
	},
	'antritt-widerstand': {
		aufbau: 'Kurzer, leichter Anstieg oder Partner mit Band um die Hüfte.',
		fehler: ['Zu viel Widerstand: Der Laufstil bricht.', 'Der Schritt wird zu lang.'],
		leichter: '4 Läufe über 10 Meter.',
		schwerer: 'Einen Lauf ohne Widerstand mehr am Schluss.',
		bild: 'antritt'
	},
	'spruenge-antritt': {
		aufbau: 'Ebener, leicht federnder Boden, zum Beispiel Rasen oder Matte.',
		fehler: [LANDUNG, 'Zwischen den Hocksprüngen lange stehen.'],
		leichter: 'Kleine Sprünge und jede Landung kurz halten.',
		schwerer: 'Weitsprünge hintereinander ohne Halt.',
		bild: 'sprung'
	},
	'antritt-richtungswechsel': {
		aufbau: 'Drei Hütchen in einer Linie, je 5 Meter Abstand. Start in der Mitte.',
		fehler: ['Aufrecht abbremsen statt tief gehen.', 'Das Knie knickt nach innen.'],
		leichter: 'Mit 70 Prozent Tempo laufen.',
		schwerer: 'Richtung auf Zuruf eines Partners.',
		bild: 'antritt'
	},
	'torwart-reaktion': {
		aufbau: '2–3 Meter vor einer freien Wand stehen, rutschfester Boden.',
		fehler: ['Auf den Fersen stehen.', 'Die Füsse beim Seitwärtsschritt kreuzen.'],
		leichter: 'Grösserer Abstand zur Wand.',
		schwerer: 'Näher an die Wand oder kleinerer Ball.',
		bild: 'sprung'
	},
	'torwart-sprungkraft': {
		aufbau: 'Matte auf rutschfestem Boden, 2 Meter Platz zur Seite.',
		fehler: [LANDUNG, 'Ohne Armschwung springen.'],
		leichter: 'Kleinere Sprünge und beidbeinig landen.',
		schwerer: 'Nach der Landung sofort in die Gegenrichtung.',
		bild: 'sprung'
	},
	'sturm-tiefe': {
		aufbau: 'Hütchen am Startpunkt und bei 15 Metern.',
		fehler: ['Die Täuschung dauert zu lange.', 'Vor dem Antritt aufrichten.'],
		leichter: 'Täuschung im Gehen.',
		schwerer: 'Start auf Zuruf oder mit Ball in den Lauf.',
		bild: 'antritt'
	}
};

/** Sets, repetitions or times named in the steps, e.g. ["3 × 8", "2 × 10"] (never invented) */
export function umfangAus(schritte = []) {
	const muster =
		/\d+(?:[–-]\d+)? × (?:je )?\d+(?:[–-]\d+)?(?:-mal)?(?: (?:Sekunden|Minuten|Metern?))?|\d+-mal \d+ Minuten/g;
	return [...new Set(schritte.flatMap((s) => s.match(muster) ?? []))];
}

/** Details of an exercise with its checked video source, or null (hand-made units have none) */
export function detailsFuer(uebungId) {
	const d = UEBUNGSDETAILS[uebungId];
	return d ? { ...d, video: d.video ? VIDEOQUELLEN[d.video] : null } : null;
}
