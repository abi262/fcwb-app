import db from '#lib/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { kabine, trikotZulaessig } from '#lib/kabine.js';
import {
	DATEN_FEHLER,
	einheitenDerWoche,
	gewaehlterSpieler,
	planDieserWoche
} from '#lib/server/spieler.js';

// Kabine (README 4.1.5, separate preview page): equipped jersey, season points, locked ranks
async function ladeKabine(cookies) {
	const spieler = await gewaehlterSpieler(cookies);
	const { woche, fehler } = await planDieserWoche(spieler);
	const einheiten = await einheitenDerWoche(spieler, woche);
	if (fehler || !einheiten) error(503, DATEN_FEHLER);
	return { spieler, ...kabine(spieler, einheiten) };
}

export async function load({ url, cookies }) {
	const { spieler, ...daten } = await ladeKabine(cookies);
	// The message is only shown if it matches the jersey that is really equipped
	const angelegt = url.searchParams.get('angelegt');
	return {
		...daten,
		spielerName: spieler.name,
		meldung:
			angelegt && angelegt === daten.ausgeruestet.id
				? `Trikot «${daten.ausgeruestet.name}» angelegt.`
				: null
	};
}

export const actions = {
	// Equip an unlocked jersey. Viewing or equipping never changes points.
	anlegen: async ({ request, cookies }) => {
		const rang = String((await request.formData()).get('rang') ?? '');
		const { spieler, punkte, rang: hoechster } = await ladeKabine(cookies);
		if (!trikotZulaessig(rang, punkte)) {
			return fail(400, { fehler: 'Dieses Trikot ist noch gesperrt.' });
		}
		if (!(await db.setzeTrikot(spieler._id, rang, hoechster.id))) {
			return fail(500, {
				fehler: 'Das Trikot konnte nicht gespeichert werden. Bitte versuche es nochmals.'
			});
		}
		redirect(303, `/kabine?angelegt=${encodeURIComponent(rang)}`);
	}
};
