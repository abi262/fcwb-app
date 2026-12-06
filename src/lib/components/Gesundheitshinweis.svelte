<script>
	// General health note (README 4.1.2): the exercises are general recommendations
	let { quelle = null } = $props();
</script>

<aside class="gesundheit" aria-label="Hinweis zur Gesundheit">
	{#if quelle}
		<p>
			Basierend auf: {#if quelle.url}<a href={quelle.url} rel="external noopener" target="_blank">
					{quelle.text}
				</a>{:else}{quelle.text}{/if}
		</p>
	{/if}
	<p>
		Allgemeine Empfehlungen, kein Ersatz für Trainer, Physio oder Arzt. Bei Schmerzen oder
		Verletzung pausieren.
	</p>
</aside>

<style>
	.gesundheit {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.85rem;
		color: var(--text-leise);
	}
	p {
		margin: 0;
	}
	a {
		display: inline-block;
		padding: 0.6rem 0;
	}
</style>
