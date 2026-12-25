<script>
	// Paket 08: the next task on the first screen (like the "Private Quest" card of the clickable
	// prototype). Paket 08.5 (P085-01, finding B1 of the Codex review): new order, so both actions are
	// visible above the bottom navigation before any scrolling, also at 360 × 640:
	//   week · position → title → minutes and place → «Einheit ansehen» / «Andere Aktivität»
	//   → appointment as one line with «Termin ändern» (the choice opens on demand) → reason, material
	//   → points to the next jersey.
	// Space for a player figure next to the head is kept free for later (decision E3: not yet).
	import Kristall from './Kristall.svelte';
	import { WOCHENTAGE, WOCHENTAG_LANG } from '#lib/status.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { einheit, position = '', kabine = null, heute = '', woche = null } = $props();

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
	// progress to the next jersey in percent of the way from the current to the next rank
	let fortschritt = $derived(
		kabine?.naechster
			? Math.round(
					((kabine.punkte - kabine.rang.ab) / (kabine.naechster.rang.ab - kabine.rang.ab)) * 100
				)
			: 100
	);
</script>

<section class="karte aufgabe" aria-labelledby="aufgabe-titel">
	<div class="kopf">
		<Kristall groesse={30} />
		<div class="kopf-text">
			<p class="label-klein">
				{woche ? `Saisonwoche ${woche}` : 'Diese Woche'}{#if position}&nbsp;· {position}{/if}
				{#if einheit.freiwillig}· freiwillig{/if}
			</p>
			<h2 id="aufgabe-titel">{einheit.titel}</h2>
			<p class="meta">{einheit.dauer} Min. · {einheit.ort}</p>
		</div>
	</div>

	<div class="aktionen">
		<a class="btn btn-primaer" href={`/einheiten/${einheit._id}`}>Einheit ansehen&nbsp;→</a>
		<!-- P2 (#54): equal choice, same size and colour -->
		<a class="btn btn-primaer" href={`/einheiten/${einheit._id}/ersatz`}>Andere Aktivität</a>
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

	{#if einheit.ziel}
		<p class="warum"><strong>Warum:</strong> {einheit.ziel}</p>
	{/if}
	<p class="material"><strong>Material:</strong> {einheit.material}</p>
	<p class="leise klein">
		Keine Zeit? In der Einheit kannst du sie auslassen. Es entsteht kein Nachholdruck.
	</p>

	{#if kabine}
		<a class="spielerkarte" href="/kabine">
			<span class="label-klein">Meine Kabine</span>
			{#if kabine.naechster}
				<strong>
					{kabine.punkte} von {kabine.naechster.rang.ab} Punkten bis {kabine.naechster.rang.name}
				</strong>
				<span class="balken" aria-hidden="true"><i style:width="{fortschritt}%"></i></span>
				<span class="leise">
					Noch {kabine.naechster.fehlen} Punkte bis Rang {kabine.naechster.rang.id} · jetzt Rang
					{kabine.rang.id}
					«{kabine.rang.name}»
				</span>
			{:else}
				<strong>{kabine.punkte} Saisonpunkte</strong>
				<span class="leise">Höchster Rang {kabine.rang.id} «{kabine.rang.name}»</span>
			{/if}
		</a>
	{/if}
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
	.kopf {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
	}
	.kopf :global(.kristall) {
		margin-top: 0.15rem;
	}
	.kopf-text {
		min-width: 0;
	}
	.kopf .label-klein {
		margin-bottom: 0.15rem;
	}
	h2 {
		font-size: 1.35rem;
		overflow-wrap: anywhere;
	}
	.meta {
		margin-top: 0.15rem;
		color: var(--text-leise);
	}
	/* side by side in equal width on a phone; with large text settings each action gets its own row
	   instead of running out of the card (B1a) */
	.aktionen {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.aktionen .btn {
		flex: 1 1 8em;
		text-align: center;
		padding: 0.6rem 0.5rem;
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
	.warum,
	.material {
		color: var(--text-leise);
	}
	.warum strong,
	.material strong {
		color: var(--text);
	}
	.klein {
		font-size: var(--schrift-klein);
	}
	.spielerkarte {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		margin-top: 0.15rem;
		padding: 0.75rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: color-mix(in srgb, var(--hintergrund) 55%, transparent);
		color: var(--text);
		text-decoration: none;
	}
	.spielerkarte .label-klein {
		margin: 0;
	}
	.spielerkarte:hover strong {
		text-decoration: underline;
	}
	.spielerkarte .balken {
		display: block;
	}
	.spielerkarte .balken i {
		transition: width var(--dauer-mittel) ease;
	}
</style>
