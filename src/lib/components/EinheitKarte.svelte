<script>
	import StatusBadge from './StatusBadge.svelte';
	import { WOCHENTAG_LANG, WOCHENTAGE } from '#lib/status.js';

	// Clickable card of a unit in the weekly overview.
	// The next open unit is highlighted in yellow: "Heute" if it is planned for today,
	// otherwise "Nächste · Mi" (later this week) or "Nachholen · Mo" (day already passed).
	let { einheit, istNaechste = false, heute = '' } = $props();

	let istHeute = $derived(istNaechste && einheit.wochentag === heute);
	let istVorbei = $derived(WOCHENTAGE.indexOf(einheit.wochentag) < WOCHENTAGE.indexOf(heute));
	let tag = $derived(WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag);
</script>

<a class="einheit-karte" class:hervorgehoben={istNaechste} href={'/einheiten/' + einheit._id}>
	<div class="kopf">
		<span class="titel">{einheit.titel}</span>
		<StatusBadge status={einheit.status} pfeil />
	</div>
	<p class="details">
		{#if istHeute}
			<strong class="label">Heute</strong>
		{:else if istNaechste}
			<strong class="label">{istVorbei ? 'Nachholen' : 'Nächste'} · {einheit.wochentag}</strong>
		{:else}
			{tag}
		{/if}
		· {einheit.dauer} Min. · {einheit.ort}
	</p>
</a>

<style>
	.einheit-karte {
		display: block;
		background: var(--weiss);
		border: 2px solid var(--rand);
		border-radius: var(--radius);
		padding: 0.9rem 1rem;
		color: var(--text);
		text-decoration: none;
		box-shadow: var(--schatten);
	}
	.einheit-karte:hover {
		border-color: var(--blau);
	}
	.einheit-karte.hervorgehoben {
		border-color: var(--gelb);
		background: var(--gelb-hell);
	}
	.kopf {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem;
	}
	.titel {
		font-weight: 700;
	}
	.details {
		margin: 0.3rem 0 0;
		color: var(--text-leise);
		font-size: 0.9rem;
	}
	.label {
		color: var(--text);
	}
</style>
