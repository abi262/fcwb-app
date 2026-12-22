<script>
	// Personal focus of the player with a short tip from the trainer (information only, not clickable)
	// plan: { name, nr, wochen, phase } if the trainer assigned a training plan (README 4.1.2)
	// children: optional content below a divider, e.g. the weekly progress (design "Trikot", 4.1.3)
	let { fokus, trainer, plan = null, children = null } = $props();
</script>

<section class="karte fokus" aria-labelledby="fokus-titel">
	{#if plan}
		<p class="plan">
			{#if plan.phase}
				Dein Trainingsplan: Woche {plan.nr} von {plan.wochen} · {plan.phase}
			{:else if plan.nr < 1}
				Trainingsplan startet bald
			{:else}
				Trainingsplan abgeschlossen
			{/if}
		</p>
	{/if}
	<p class="label-klein">Dein persönlicher Fokus</p>
	<h2 id="fokus-titel">{fokus.titel}</h2>
	{#if fokus.tipp}
		<p class="tipp"><strong>Tipp von {trainer}:</strong> {fokus.tipp}</p>
	{/if}
	{#if children}
		<div class="unten">
			{@render children()}
		</div>
	{/if}
</section>

<style>
	h2 {
		font-size: var(--schrift-titel);
		margin: 0;
	}
	.tipp {
		margin: var(--abstand-2) 0 0;
		color: var(--text-leise);
	}
	.tipp strong {
		color: var(--text);
	}
	.plan {
		margin: 0 0 var(--abstand-2);
		font-weight: 800;
		color: var(--akzent-text);
	}
	.unten {
		margin-top: var(--abstand-3);
		padding-top: var(--abstand-3);
		border-top: 1px solid var(--rand-leicht);
		display: flex;
		flex-direction: column;
		gap: var(--abstand-3);
	}
</style>
