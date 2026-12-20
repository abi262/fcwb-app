<script>
	import StatusBadge from './StatusBadge.svelte';
	import { STATUS, WOCHENTAG_LANG, ersatzText, hervorhebungLabel } from '#lib/status.js';

	// Clickable card of a unit in the weekly overview.
	// The next open unit is highlighted in yellow: "Heute" if it is planned for today,
	// otherwise "Nächste · Mittwoch" (later this week) or "Nachholen · Montag" (day already passed).
	// Status = colour bar + icon + text (badge), never colour only (design "Trikot", README 4.1.3).
	// frisch: the unit was just completed, the check mark pops once (success animation).
	let { einheit, istNaechste = false, heute = '', frisch = false } = $props();

	let tag = $derived(WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag);
	let icon = $derived(
		einheit.status === STATUS.ERLEDIGT || einheit.status === STATUS.ERSETZT
			? 'erledigt'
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
			<svg viewBox="0 0 24 24" width="16" height="16">
				<path d="M8 5v14l11-7z" fill="currentColor" />
			</svg>
		{:else}
			<svg viewBox="0 0 24 24" width="16" height="16">
				<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.5" />
			</svg>
		{/if}
	</span>
	<span class="text">
		<span class="kopf">
			<span class="titel">{einheit.titel}</span>
			<StatusBadge status={einheit.status} pfeil />
		</span>
		<span class="details">
			{#if einheit.status === STATUS.ERSETZT && einheit.ersatz}
				<!-- Paket 08 / T2 in Runde 2: the own activity is visible in the overview -->
				<strong class="ersatz">Ersetzt · {ersatzText(einheit.ersatz, ' · ')}</strong>
			{:else if istNaechste}
				<strong class="label">{hervorhebungLabel(einheit.wochentag, heute)}</strong>
			{:else}
				{tag}
			{/if}
			{#if !(einheit.status === STATUS.ERSETZT && einheit.ersatz)}
				· {einheit.dauer} Min. · {einheit.ort}{#if einheit.freiwillig}
					· <span class="freiwillig">freiwillig</span>{/if}
			{/if}
		</span>
	</span>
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
	/* colour bar on the left: blue = offen, green = erledigt/ersetzt, grey = ausgelassen, yellow = next */
	.einheit-karte::before {
		content: '';
		position: absolute;
		inset: 0 auto 0 0;
		width: 6px;
		background: var(--blau);
	}
	.status-erledigt::before,
	.status-ersetzt::before {
		background: var(--gruen-flaeche);
	}
	.status-ausgelassen::before {
		background: var(--grau-status);
	}
	.einheit-karte:hover {
		border-color: var(--blau);
		box-shadow: var(--schatten-hoch);
	}
	@media (prefers-reduced-motion: no-preference) {
		.einheit-karte:hover {
			transform: translateY(-1px);
		}
	}
	.einheit-karte.hervorgehoben {
		border-color: var(--gelb);
		background: var(--gelb-hell);
		box-shadow: var(--schatten-hoch);
	}
	.einheit-karte.hervorgehoben::before {
		background: var(--gelb);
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
		background: var(--gelb);
		color: var(--auf-gelb);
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
		justify-content: space-between;
		align-items: flex-start;
		gap: var(--abstand-3);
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
	.ersatz {
		color: var(--gruen);
	}
	.freiwillig {
		color: var(--akzent-text);
		font-weight: 600;
	}
</style>
