<script>
	// Personal focus of the player with a short tip from the trainer (information only, not clickable)
	// plan: { name, nr, wochen, phase } if the trainer assigned a training plan (README 4.1.2)
	let { fokus, trainer, plan = null } = $props();
</script>

<section class="karte fokus" aria-labelledby="fokus-titel">
	{#if plan}
		<p class="plan">
			{#if plan.phase}
				Trainingsplan: Woche {plan.nr} von {plan.wochen} · {plan.phase}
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
</section>

<style>
	.fokus {
		border-left: 5px solid var(--blau);
	}
	h2 {
		font-size: 1.2rem;
		margin: 0;
	}
	.tipp {
		margin: 0.5rem 0 0;
	}
	.plan {
		margin: 0 0 0.5rem;
		font-weight: 700;
		color: var(--blau-dunkel);
	}
</style>
