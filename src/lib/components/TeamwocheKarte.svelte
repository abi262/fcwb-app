<script>
	// Released team week as the players see it (README 4.1.9); also used for the trainer preview.
	// The two team trainings (Tuesday, Thursday) are the trainer's; private units stay on top.
	// teamLink: on the weekly overview a link to the team page (4-3-3 and own role, Paket 08)
	let { woche, trainer = 'Trainer', system, vorschau = false, teamLink = false } = $props();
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
	{#if teamLink}
		<a class="team-link" href="/team">4-3-3 und deine Rolle ansehen →</a>
	{/if}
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
		color: var(--akzent-text);
		cursor: pointer;
	}
	.team-link {
		display: flex;
		align-items: center;
		min-height: 44px;
		font-weight: 700;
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
