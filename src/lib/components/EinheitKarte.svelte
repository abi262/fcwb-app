<script>
	import StatusBadge from './StatusBadge.svelte';
	import Kristall from './Kristall.svelte';
	import { STATUS, WOCHENTAG_LANG, ersatzText, hervorhebungLabel } from '#lib/status.js';

	// Clickable card of a unit in the weekly overview; the whole card opens the details.
	// The next open unit is highlighted (Paket 08.5, P085-03: night blue with an ice-blue edge and a
	// crystal instead of the yellow card with a play triangle, which read as "play a video"):
	// "Heute" if it is planned for today, otherwise "Nächste · Mittwoch" (later this week) or
	// "Nachholen · war am Montag geplant" (day already passed, as plain text without warning colours).
	// A separate arrow on the right shows that the card leads to the details.
	// Status = colour bar + icon + text (badge), never colour only (design "Trikot", README 4.1.3).
	// frisch: the unit was just completed, the check mark pops once (success animation).
	let { einheit, istNaechste = false, heute = '', frisch = false } = $props();

	let tag = $derived(WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag);
	// P4 (#56): after an own activity the card shows what was really done; the plan is only the addition
	let eigene = $derived(einheit.status === STATUS.ERSETZT && Boolean(einheit.ersatz));
	let icon = $derived(
		einheit.status === STATUS.ERLEDIGT
			? 'erledigt'
			: einheit.status === STATUS.ERSETZT
				? 'ersetzt'
				: einheit.status === STATUS.AUSGELASSEN
					? 'ausgelassen'
					: istNaechste
						? 'naechste'
						: 'offen'
	);
</script>

<a
	class="einheit-karte status-{einheit.status}"
	class:hervorgehoben={istNaechste}
	href={'/einheiten/' + einheit._id}
>
	<span class="icon icon-{icon}" class:frisch aria-hidden="true">
		{#if icon === 'erledigt'}
			<svg viewBox="0 0 24 24" width="18" height="18">
				<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" />
			</svg>
		{:else if icon === 'ersetzt'}
			<svg viewBox="0 0 24 24" width="18" height="18">
				<path
					d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		{:else if icon === 'ausgelassen'}
			<svg viewBox="0 0 24 24" width="18" height="18">
				<path
					d="M4 15a8 8 0 0 1 14-5.3M18 4v5.7h-5.7"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
				/>
			</svg>
		{:else if icon === 'naechste'}
			<Kristall groesse={24} />
		{:else}
			<svg viewBox="0 0 24 24" width="16" height="16">
				<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.5" />
			</svg>
		{/if}
	</span>
	<span class="text">
		<span class="kopf">
			<span class="titel">{eigene ? ersatzText(einheit.ersatz) : einheit.titel}</span>
			<StatusBadge status={einheit.status} />
		</span>
		<span class="details">
			{#if eigene}
				{tag} · statt «{einheit.titel}»
			{:else if istNaechste}
				<strong class="label">{hervorhebungLabel(einheit.wochentag, heute)}</strong>
			{:else}
				{tag}
			{/if}
			{#if !eigene}
				· {einheit.dauer} Min. · {einheit.ort}{#if einheit.freiwillig}
					· <span class="freiwillig">freiwillig</span>{/if}
			{/if}
		</span>
	</span>
	<svg
		class="pfeil"
		viewBox="0 0 24 24"
		width="20"
		height="20"
		aria-hidden="true"
		focusable="false"
	>
		<path
			d="M9 5l7 7-7 7"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
</a>

<style>
	.einheit-karte {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--abstand-3);
		min-height: 64px;
		background: var(--weiss);
		border: 2px solid transparent;
		border-radius: var(--radius-gross);
		padding: var(--abstand-3) var(--abstand-4) var(--abstand-3) 1.25rem;
		color: var(--text);
		text-decoration: none;
		box-shadow: var(--schatten);
		overflow: hidden;
		transition:
			border-color var(--dauer-kurz) ease,
			box-shadow var(--dauer-kurz) ease,
			transform var(--dauer-kurz) ease;
	}
	/* colour bar on the left: blue = offen, green = erledigt, violet = ersetzt, grey = ausgelassen, ice = next */
	.einheit-karte::before {
		content: '';
		position: absolute;
		inset: 0 auto 0 0;
		width: 6px;
		background: var(--blau);
	}
	.status-ersetzt::before {
		background: var(--ersetzt);
	}
	.status-erledigt::before {
		background: var(--gruen-flaeche);
	}
	.status-ausgelassen::before {
		background: var(--grau-status);
	}
	@media (hover: hover) {
		.einheit-karte:hover {
			border-color: var(--blau);
			box-shadow: var(--schatten-hoch);
		}
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.einheit-karte:hover {
			transform: translateY(-1px);
		}
	}
	/* highlighted next unit: focus gradient, fine ice-blue edge, soft glow (no yellow, no brown) */
	.einheit-karte.hervorgehoben {
		border: 1px solid var(--kante);
		background:
			linear-gradient(135deg, color-mix(in srgb, var(--kante) 10%, transparent), transparent 40%),
			linear-gradient(160deg, var(--fokus-verlauf), var(--flaeche));
		box-shadow:
			var(--schatten-hoch),
			0 0 18px color-mix(in srgb, var(--kante) 16%, transparent);
	}
	.einheit-karte.hervorgehoben::before {
		background: var(--kante);
	}
	/* the keyboard focus looks different from the highlight: a white ring outside the card */
	.einheit-karte:focus-visible {
		outline: 3px solid var(--auf-farbe);
		outline-offset: 3px;
	}
	.pfeil {
		flex: none;
		margin-left: var(--abstand-1);
		color: var(--akzent-text);
		transition: transform var(--dauer-kurz) ease;
	}
	@media (prefers-reduced-motion: no-preference) {
		.einheit-karte:hover .pfeil {
			transform: translateX(2px);
		}
	}

	.icon {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		flex: none;
		border-radius: var(--radius);
	}
	.icon-offen {
		background: var(--blau-hell);
		color: var(--akzent-text);
	}
	.icon-naechste {
		background: color-mix(in srgb, var(--hintergrund) 55%, transparent);
		box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--kante) 35%, transparent);
	}
	.icon-ersetzt {
		background: var(--ersetzt-hell);
		color: var(--ersetzt);
	}
	.icon-erledigt {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.icon-ausgelassen {
		background: var(--grau-status-hell);
		color: var(--grau-status);
	}
	@media (prefers-reduced-motion: no-preference) {
		.frisch {
			animation: haken 0.6s ease-out;
		}
	}
	@keyframes haken {
		0% {
			transform: scale(0.4);
		}
		60% {
			transform: scale(1.25);
		}
		100% {
			transform: scale(1);
		}
	}

	.text {
		flex: 1;
		min-width: 0;
	}
	.kopf {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.25rem var(--abstand-3);
	}
	.titel {
		font-weight: 800;
	}
	.details {
		display: block;
		margin-top: 0.2rem;
		color: var(--text-leise);
		font-size: 0.9rem;
	}
	.label {
		color: var(--text);
	}
	.freiwillig {
		color: var(--akzent-text);
		font-weight: 600;
	}
</style>
