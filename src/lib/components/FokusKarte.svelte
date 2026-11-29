<script>
	// Personal focus of the player with a short tip from the trainer (information only, not clickable)
	let { fokus, trainer } = $props();
</script>

<section class="karte fokus" aria-labelledby="fokus-titel">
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
</style>
