<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import TrikotKarte from '#lib/components/TrikotKarte.svelte';

	import { sperreBeimSenden } from '#lib/formular.js';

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

	<!-- Paket 29: the own figure in this kit first, with the condition; looking unlocks nothing -->
	<section class="karte anprobe" aria-labelledby="show-titel">
		<div class="spiegel" style:--rangfarbe={data.rang.farbe}>
			<CharakterFigur
				figur={data.figur}
				kit={data.kit}
				aura={{ haupt: data.rang.farbe }}
				beschreibung="Vorschau: deine Figur im Trikot {data.rang.name}"
			/>
		</div>
		<h2 id="show-titel">{data.rang.id} · {data.rang.name}</h2>
		<p class="lore">{data.rang.lore}</p>
		{#if data.stand?.angelegt}
			<p><strong>Du trägst dieses Trikot.</strong></p>
		{:else if data.stand?.frei}
			<p><strong>Freigeschaltet.</strong></p>
			<form method="POST" action="/kabine?/anlegen" {@attach sperreBeimSenden('Wird angelegt …')}>
				<input type="hidden" name="rang" value={data.rang.id} />
				<button class="btn btn-primaer">Jetzt anlegen</button>
			</form>
		{:else}
			<p>
				<strong>
					Freischaltung ab {data.rang.ab} Saisonpunkten.{#if data.stand}&nbsp;Dir fehlen noch
						{data.stand.fehlen}.{/if}
				</strong>
			</p>
			<p class="leise">
				Saisonpunkte gibt es für Wochenstatus, Quiz und Rückblick. Nur eine Vorschau.
			</p>
		{/if}
	</section>

	<section aria-labelledby="vergleich-titel">
		<h2 id="vergleich-titel">Im Vergleich</h2>
		{#if data.vorig}
			<div class="vergleich">
				<div>
					<p class="label-klein">Vorher</p>
					<TrikotKarte rang={data.vorig} hinweis="ab {data.vorig.ab} Punkten" />
				</div>
				<div>
					<p class="label-klein">Diese Stufe</p>
					<TrikotKarte rang={data.rang} hinweis="ab {data.rang.ab} Punkten" />
				</div>
			</div>
		{:else}
			<TrikotKarte rang={data.rang} gross hinweis="Startstufe" />
		{/if}

		{#if data.rang.torwartKit}
			<div class="torwart">
				<p class="label-klein">Torwart-Variante</p>
				<TrikotKarte rang={data.rang} kit="TW-{data.rang.id}" hinweis="Gleiche Stufe" />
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
	.anprobe {
		display: grid;
		gap: 0.6rem;
		text-align: center;
	}
	.anprobe h2,
	.anprobe p {
		margin: 0;
	}
	.spiegel {
		width: min(100%, 300px);
		margin: 0 auto;
	}
	.torwart {
		margin-top: 0.75rem;
		max-width: 50%;
	}
</style>
