<script>
	// The next task on the first screen (Paket 08, P085-01: the actions are visible before any scrolling,
	// also at 360 × 640). Paket 29: title and facts, one dominant action, the own activity below it, then
	// the appointment, the tip of the trainer and the reason on demand. The next jersey moved to its own
	// card (NaechsteBelohnung.svelte).
	import Icon from './Icon.svelte';
	import { WOCHENTAGE, WOCHENTAG_LANG, tippZurEinheit } from '#lib/status.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let {
		einheit,
		position = '',
		heute = '',
		woche = null,
		tipp = '',
		trainer = 'Trainer',
		zielHinweis = ''
	} = $props();

	let hinweis = $derived(tippZurEinheit(einheit, tipp, trainer));

	// collision warning only (never an automatic change): team training on Tuesday and Thursday
	const TEAMTAGE = ['Di', 'Do'];

	// only today and the following days can be chosen (no appointment in the past, the server checks too)
	let tage = $derived(WOCHENTAGE.slice(Math.max(0, WOCHENTAGE.indexOf(heute))));
	// planned day already over: preselect the first allowed day (today), so «Termin speichern» works
	let vorbei = $derived(!tage.includes(einheit.wochentag));
	let auswahl = $derived(vorbei ? tage[0] : einheit.wochentag);
	let tagText = $derived(
		(WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag) +
			(einheit.wochentag === heute ? ' (heute)' : '')
	);
</script>

<section class="karte aufgabe" aria-labelledby="aufgabe-titel">
	<p class="label-klein">
		{einheit.wochentag === heute ? 'Heute' : 'Als Nächstes'}{#if woche}&nbsp;· Saisonwoche {woche}{/if}{#if position}&nbsp;·
			{position}{/if}{#if einheit.freiwillig}&nbsp;· freiwillig{/if}
	</p>
	<h2 id="aufgabe-titel">{einheit.titel}</h2>
	<ul class="fakten">
		<li><Icon name="uhr" groesse={17} /><span>{einheit.dauer} Min. · {einheit.ort}</span></li>
		<li>
			<Icon name="training" groesse={17} />
			<span><span class="sr-only">Material:</span> {einheit.material}</span>
		</li>
	</ul>

	<div class="aktionen">
		<!-- Paket 29, decision of the project owner: one dominant action. It opens the timer page of this
		     unit; navigation only, the status changes there with «Eintragen» -->
		<a class="btn btn-primaer start" href={`/einheiten/${einheit._id}/training`}>
			Training starten&nbsp;→
		</a>
		<!-- the own activity stays a full button right below (T2 overlooked it in Runde 2, #54) -->
		<a class="btn btn-sekundaer" href={`/einheiten/${einheit._id}/ersatz`}>
			Andere Aktivität erfassen
		</a>
	</div>

	<!-- the appointment stays one visible line; the choice opens on demand (and right away if the
	     planned day is over, so the player sees why) -->
	<details class="termin" open={vorbei}>
		<summary>
			<span class="termin-text">
				<span class="leise">Termin:</span>
				<strong>{tagText}</strong>
			</span>
			<span class="termin-aendern">Termin ändern</span>
		</summary>
		<form method="POST" action="?/verschieben" class="termin-form" {@attach sperreBeimSenden()}>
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
		</form>
	</details>
	{#if TEAMTAGE.includes(einheit.wochentag)}
		<p class="warnung">
			<span aria-hidden="true">⚠</span> Am {WOCHENTAG_LANG[einheit.wochentag]} ist Teamtraining. Plane
			die Einheit besser an einem anderen Tag.
		</p>
	{/if}

	{#if hinweis}
		<p class="tipp"><strong>{hinweis.label}:</strong> {hinweis.text}</p>
	{/if}
	{#if einheit.ziel || zielHinweis}
		<details class="warum">
			<summary>Warum diese Einheit?</summary>
			{#if einheit.ziel}<p>{einheit.ziel}</p>{/if}
			{#if zielHinweis}<p>Passt zu deinem Ziel «{zielHinweis}».</p>{/if}
		</details>
	{/if}
	<!-- the unit page has the instructions, the pictures and «Auslassen» -->
	<a class="ansehen" href={`/einheiten/${einheit._id}`}>
		Einheit ansehen, verkürzen oder auslassen
	</a>
</section>

<style>
	/* focus card of the week (P085-03 design): night blue with an ice-blue light edge, no yellow */
	.aufgabe {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		background:
			linear-gradient(135deg, color-mix(in srgb, var(--kante) 10%, transparent), transparent 38%),
			linear-gradient(160deg, var(--fokus-verlauf), var(--flaeche));
		border: 1px solid var(--kante);
		box-shadow:
			var(--schatten-hoch),
			0 0 0 1px color-mix(in srgb, var(--kante) 12%, transparent),
			0 0 24px color-mix(in srgb, var(--kante) 12%, transparent);
	}
	.aufgabe p,
	h2 {
		margin: 0;
	}
	.label-klein {
		color: var(--eis);
	}
	h2 {
		font-size: 1.45rem;
		overflow-wrap: anywhere;
	}
	.fakten {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15rem 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
		color: var(--text-leise);
	}
	.fakten li {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-width: 0;
	}
	.fakten :global(svg) {
		flex: none;
		color: var(--eis);
	}
	.aktionen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.aktionen .btn {
		min-height: 46px;
		padding-block: 0.4rem;
		text-align: center;
	}
	.aktionen .start {
		min-height: 54px;
		font-size: 1.15rem;
		font-weight: 800;
	}
	@media (max-height: 700px) {
		.aufgabe {
			gap: 0.4rem;
		}
		.aktionen .start {
			min-height: 48px;
		}
	}
	.termin {
		border-top: 1px solid var(--rand-leicht);
		padding-top: 0.15rem;
	}
	summary {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		min-height: 44px;
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.termin-aendern {
		flex: none;
		max-width: 100%;
		color: var(--akzent-text);
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.termin[open] .termin-aendern {
		text-decoration: none;
	}
	.termin-form {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding-bottom: 0.25rem;
	}
	.termin-form label {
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
	/* a real warning keeps the warning colour */
	.warnung {
		color: var(--gelb);
		font-weight: 600;
		font-size: var(--schrift-klein);
	}
	.tipp {
		padding-left: 0.7rem;
		border-left: 3px solid var(--eis);
		font-size: 0.95rem;
	}
	.warum summary {
		justify-content: flex-start;
		color: var(--akzent-text);
		font-weight: 700;
	}
	.warum summary::before {
		content: '+';
		width: 0.7rem;
	}
	.warum[open] summary::before {
		content: '−';
	}
	.warum p {
		margin-bottom: 0.3rem;
		color: var(--text-leise);
	}
	.klein {
		font-size: var(--schrift-klein);
	}
	.ansehen {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		margin-top: -0.4rem;
	}
</style>
