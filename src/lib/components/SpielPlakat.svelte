<script>
	// Paket 29: announcement of a game: both teams with their symbols, day, time and place. The club crest is
	// shown with the permission of the club president; opponents only get a neutral shield, never their crest.
	import Vereinsabzeichen from './Vereinsabzeichen.svelte';
	import { datumKurz, wochentagVon } from '#lib/spielplan.js';

	let { spiel, titel, ebene = 'h2', id = 'spiel-titel', countdown = null, children } = $props();
	let heim = $derived(spiel.ort === 'Heim');
</script>

{#snippet wir()}
	<div class="team">
		<Vereinsabzeichen groesse={58} />
		<strong>FCWB 2a</strong>
	</div>
{/snippet}
{#snippet gegner()}
	<div class="team">
		<svg viewBox="0 0 40 46" width="54" height="62" aria-hidden="true" focusable="false">
			<path d="M20 2 37 7v16c0 11-8 17-17 21C11 40 3 34 3 23V7Z" />
			<circle cx="20" cy="21" r="8" />
			<path d="m20 16 4.7 3.5-1.8 5.6h-5.8l-1.8-5.6Z" class="fuenf" />
		</svg>
		<strong>{spiel.gegner}</strong>
	</div>
{/snippet}

<section class="plakat" aria-labelledby={id}>
	<div class="kopf">
		<svelte:element this={ebene} {id}>{titel}</svelte:element>
		<span class="art">{spiel.wettbewerb}</span>
	</div>
	<div class="paarung">
		{#if heim}{@render wir()}{:else}{@render gegner()}{/if}
		<span class="gegen">–<span class="sr-only"> gegen </span></span>
		{#if heim}{@render gegner()}{:else}{@render wir()}{/if}
	</div>
	<p class="wann">
		<strong>{wochentagVon(spiel.datum)}, {datumKurz(spiel.datum)}, {spiel.zeit} Uhr</strong>
		<span>{heim ? 'Heimspiel' : 'Auswärtsspiel'}</span>
	</p>
	{#if countdown}
		<p class="countdown">
			Noch {countdown.tage}&nbsp;Tage, {countdown.stunden}&nbsp;Std. bis zum Anpfiff
		</p>
	{/if}
	{@render children?.()}
</section>

<style>
	.plakat {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		padding: 1rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-gross);
		background:
			radial-gradient(80% 60% at 50% 30%, rgb(11 212 228 / 0.22), transparent), var(--karte-verlauf);
		box-shadow: var(--schatten);
	}
	.kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.3rem 0.8rem;
	}
	.kopf :global(:is(h2, h3)) {
		margin: 0;
		font-size: 1.2rem;
	}
	.art {
		padding: 0.15rem 0.6rem;
		border-radius: var(--radius-rund);
		background: var(--blau-hell);
		font-size: var(--schrift-klein);
		font-weight: 700;
	}
	.paarung {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: center;
		gap: 0.5rem;
	}
	.team {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.4rem;
		min-width: 0;
		text-align: center;
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.team svg {
		fill: var(--flaeche-tief);
		stroke: var(--text-leise);
		stroke-width: 1.6;
	}
	.team svg .fuenf {
		fill: var(--text-leise);
		stroke: none;
	}
	.gegen {
		font: var(--titel-schrift);
		font-size: 1.8rem;
		color: var(--text-leise);
	}
	.wann {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 0;
		text-align: center;
	}
	.countdown {
		margin: 0;
		color: var(--eis);
		font-weight: 800;
		text-align: center;
	}
</style>
