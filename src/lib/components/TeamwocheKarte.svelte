<script>
	// Released team week as the players see it (README 4.1.9); also used for the trainer preview.
	// The two team trainings (Tuesday, Thursday) are the trainer's; private units stay on top.
	let { woche, trainer = 'Trainer', system, vorschau = false } = $props();
</script>

<section class="karte teamwoche" class:vorschau aria-labelledby="teamwoche-titel">
	<p class="label-klein">
		{#if vorschau}Vorschau · noch nicht freigegeben ·{/if}
		Teamwoche {woche.nr} · {system}
	</p>
	<h2 id="teamwoche-titel">{woche.schwerpunkt}</h2>
	<p class="leise ohne-abstand">Schwerpunkt von {trainer} · «{woche.titel}»</p>
	{#if woche.hinweis}
		<p class="hinweis"><strong>Hinweis für alle:</strong> {woche.hinweis}</p>
	{/if}
	<details>
		<summary>Mannschaftstrainings Dienstag und Donnerstag</summary>
		<h3>Dienstag</h3>
		<ul>
			{#each woche.dienstag as inhalt, i (i)}<li>{inhalt}</li>{/each}
		</ul>
		<h3>Donnerstag</h3>
		<ul>
			{#each woche.donnerstag as inhalt, i (i)}<li>{inhalt}</li>{/each}
		</ul>
	</details>
</section>

<style>
	.teamwoche {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.teamwoche h2 {
		margin: 0;
	}
	.vorschau {
		border: 2px dashed var(--blau);
	}
	.ohne-abstand,
	.hinweis {
		margin: 0;
	}
	summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
		color: var(--blau-dunkel);
		cursor: pointer;
	}
	h3 {
		font-size: 1rem;
		margin: 0.5rem 0 0.2rem;
	}
	ul {
		margin: 0;
		padding-left: 1.2rem;
	}
</style>
