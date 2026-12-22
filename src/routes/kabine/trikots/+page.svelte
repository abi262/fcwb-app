<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import TrikotKarte from '#lib/components/TrikotKarte.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Trikot-Show {data.rang.id} · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Trikot-Show"
	untertitel="Acht Trikots von Ursprung bis Apotheosis"
	zurueckHref="/kabine"
	zurueckText="Zur Kabine"
/>

<main class="inhalt">
	<nav aria-label="Stufe wählen">
		<ul class="stufen">
			{#each data.raenge as r (r.id)}
				<li>
					<a
						href="?stufe={r.id}"
						class="stufe"
						aria-current={r.id === data.rang.id ? 'page' : undefined}
						style="--rangfarbe: {r.farbe}"
					>
						{r.id}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<section aria-labelledby="show-titel">
		<h2 id="show-titel">{data.rang.id} · {data.rang.name}</h2>
		<p class="lore">{data.rang.lore}</p>
		<p class="leise">Freischaltung ab {data.rang.ab} Saisonpunkten.</p>

		{#if data.vorig}
			<div class="vergleich">
				<div>
					<p class="label-klein">Vorher</p>
					<TrikotKarte figur={data.figur} rang={data.vorig} hinweis="ab {data.vorig.ab} Punkten" />
				</div>
				<div>
					<p class="label-klein">Diese Stufe</p>
					<TrikotKarte figur={data.figur} rang={data.rang} hinweis="ab {data.rang.ab} Punkten" />
				</div>
			</div>
		{:else}
			<TrikotKarte figur={data.figur} rang={data.rang} gross hinweis="Startstufe" />
		{/if}

		{#if data.rang.torwartKit}
			<div class="torwart">
				<p class="label-klein">Torwart-Variante</p>
				<TrikotKarte
					figur={data.figur}
					rang={data.rang}
					bild={data.rang.torwartKit}
					hinweis="Gleiche Stufe"
				/>
			</div>
		{/if}
	</section>

	<a class="btn btn-sekundaer" href="/kabine">Zurück zur Kabine</a>
</main>

<style>
	.stufen {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.5rem;
	}
	.stufe {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 48px;
		border-radius: var(--radius);
		border: 2px solid var(--blau-tief);
		background: var(--weiss);
		color: var(--akzent-text);
		font-weight: 900;
		text-decoration: none;
	}
	.stufe[aria-current='page'] {
		background: var(--blau-tief);
		color: var(--auf-farbe);
		box-shadow: inset 0 -5px 0 var(--rangfarbe);
	}
	section h2 {
		margin: 1rem 0 0.25rem;
	}
	.lore {
		margin: 0 0 0.25rem;
		font-style: italic;
	}
	.vergleich {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem;
	}
	.vergleich .label-klein,
	.torwart .label-klein {
		margin: 0 0 0.3rem;
	}
	.torwart {
		margin-top: 0.75rem;
		max-width: 50%;
	}
</style>
