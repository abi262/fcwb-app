<script>
	// Paket 08: the next task on the first screen (like the "Private Quest" card of the clickable
	// prototype): position, time, place, material, a short reason, the appointment that can be moved,
	// and the way to the unit, an own activity or skipping. Below: points to the next jersey.
	import { WOCHENTAGE, WOCHENTAG_LANG } from '#lib/status.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { einheit, position = '', kabine = null, heute = '' } = $props();

	// collision warning only (never an automatic change): team training on Tuesday and Thursday
	const TEAMTAGE = ['Di', 'Do'];

	// only today and the following days can be chosen (no appointment in the past, the server checks too)
	let tage = $derived(WOCHENTAGE.slice(Math.max(0, WOCHENTAGE.indexOf(heute))));
	// planned day already over: preselect the first allowed day (today), so «Termin speichern» works
	let vorbei = $derived(!tage.includes(einheit.wochentag));
	let auswahl = $derived(vorbei ? tage[0] : einheit.wochentag);
</script>

<section class="karte karte-akzent aufgabe" aria-labelledby="aufgabe-titel">
	<p class="label-klein">
		Diese Woche{#if position}&nbsp;· {position}{/if} · {einheit.dauer} Min. {einheit.ort}
		{#if einheit.freiwillig}· freiwillig{/if}
	</p>
	<h2 id="aufgabe-titel">{einheit.titel}</h2>
	{#if einheit.ziel}
		<p class="warum"><strong>Warum:</strong> {einheit.ziel}</p>
	{/if}
	<p class="material"><strong>Material:</strong> {einheit.material}</p>

	<form method="POST" action="?/verschieben" class="termin" {@attach sperreBeimSenden()}>
		<input type="hidden" name="id" value={einheit._id} />
		<label for="termin-tag">Wann passt es dir?</label>
		{#if vorbei}
			<p class="leise klein" id="termin-hinweis">
				Geplant war {WOCHENTAG_LANG[einheit.wochentag]}. Wähle einen neuen Tag.
			</p>
		{/if}
		<div class="termin-zeile">
			<select
				id="termin-tag"
				name="wochentag"
				value={auswahl}
				aria-describedby={vorbei ? 'termin-hinweis' : undefined}
			>
				{#each tage as tag (tag)}
					<option value={tag}>
						{WOCHENTAG_LANG[tag]}{tag === heute ? ' (heute)' : ''}{TEAMTAGE.includes(tag)
							? ' · Teamtraining'
							: ''}
					</option>
				{/each}
			</select>
			<button type="submit" class="btn btn-sekundaer">Termin speichern</button>
		</div>
		{#if TEAMTAGE.includes(einheit.wochentag)}
			<p class="warnung">
				<span aria-hidden="true">⚠</span> Am {WOCHENTAG_LANG[einheit.wochentag]} ist Teamtraining. Plane
				die Einheit besser an einem anderen Tag.
			</p>
		{/if}
	</form>

	<div class="aktionen">
		<a class="btn btn-primaer" href={`/einheiten/${einheit._id}`}>Einheit ansehen →</a>
		<a class="btn btn-sekundaer" href={`/einheiten/${einheit._id}/ersatz`}>Andere Aktivität</a>
	</div>
	<p class="leise klein">
		Keine Zeit? In der Einheit kannst du sie auslassen. Es entsteht kein Nachholdruck.
	</p>

	{#if kabine}
		<a class="spielerkarte" href="/kabine">
			<span class="label-klein">Meine Kabine</span>
			<span>
				{#if kabine.naechster}
					<strong>
						{kabine.punkte} von {kabine.naechster.rang.ab} Punkten bis {kabine.naechster.rang.name}
					</strong>
					<br /><span class="leise">
						Rang {kabine.rang.name} · noch {kabine.naechster.fehlen} Punkte bis zum nächsten Trikot
					</span>
				{:else}
					<strong>{kabine.punkte} Saisonpunkte</strong> · höchster Rang {kabine.rang.name}
				{/if}
			</span>
		</a>
	{/if}
</section>

<style>
	.aufgabe {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.aufgabe p,
	h2 {
		margin: 0;
	}
	.warum,
	.material {
		color: var(--text-leise);
	}
	.warum strong,
	.material strong {
		color: var(--text);
	}
	.termin {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.termin label {
		font-weight: 700;
	}
	.termin-zeile {
		display: grid;
		/* stacked on the phone, so the day text is never cut off; side by side from 480 px */
		grid-template-columns: minmax(0, 1fr);
		gap: 0.5rem;
	}
	select {
		/* long options («Donnerstag · Teamtraining») must not widen the card at 360 px */
		width: 100%;
		min-width: 0;
		min-height: 48px;
		padding: 0.5rem 2.2rem 0.5rem 0.75rem;
		/* own arrow: some mobile browsers draw the native select grey on dark pages */
		appearance: none;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238fe3ff' stroke-width='2'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: right 0.75rem center;
		background-size: 12px 8px;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background-color: var(--weiss);
		color: var(--text);
		font: inherit;
	}
	@media (min-width: 480px) {
		.termin-zeile {
			grid-template-columns: minmax(0, 1fr) auto;
		}
	}
	.warnung {
		color: var(--gelb);
		font-weight: 600;
		font-size: var(--schrift-klein);
	}
	.aktionen {
		display: grid;
		grid-template-columns: 3fr 2fr;
		gap: 0.5rem;
	}
	.aktionen .btn {
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		text-decoration: none;
		padding: 0.6rem 0.5rem;
	}
	.klein {
		font-size: var(--schrift-klein);
	}
	.spielerkarte {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		margin-top: 0.25rem;
		padding: 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--blau-tief);
		color: var(--text);
		text-decoration: none;
	}
	.spielerkarte:hover strong {
		text-decoration: underline;
	}
</style>
