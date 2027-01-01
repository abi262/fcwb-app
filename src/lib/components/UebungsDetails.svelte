<script>
	// Paket 23: set-up, movement in pictures, typical errors, easier and harder version of one exercise.
	// Only what the player does not see elsewhere on the page (goal, material and steps stay above).
	import { datumKurz } from '#lib/spielplan.js';
	import { ENTWURF_HINWEIS, detailsFuer, umfangAus } from '#lib/uebungsdetails.js';
	import Bewegungsbild from './Bewegungsbild.svelte';

	// ohneBild: the page shows an own picture sequence already
	let { uebungId, schritte = [], ohneBild = false, kompakt = false } = $props();

	let d = $derived(detailsFuer(uebungId));
	let umfang = $derived(umfangAus(schritte));
</script>

{#snippet inhalt()}
	{#if d.bild && !ohneBild}<Bewegungsbild bild={d.bild} />{/if}
	<dl>
		<dt>Aufbau</dt>
		<dd>{d.aufbau}</dd>
		{#if umfang.length}
			<dt>Umfang</dt>
			<dd>{umfang.join(' · ')}</dd>
		{/if}
		<dt>Typische Fehler</dt>
		<dd>
			<ul>
				{#each d.fehler as f (f)}<li>{f}</li>{/each}
			</ul>
		</dd>
		<dt>Leichter</dt>
		<dd>{d.leichter}</dd>
		<dt>Schwerer</dt>
		<dd>{d.schwerer}</dd>
	</dl>
	{#if d.video}
		<p>
			<a href={d.video.url} rel="external noopener noreferrer" target="_blank">
				Video beim {d.video.anbieter} ansehen<span class="sr-only"> (öffnet eine neue Seite) </span>
			</a>
			<span class="leise">
				{d.video.zeigt} · {d.video.sprache} · geprüft am {datumKurz(d.video.geprueft)}. Du verlässt
				die App.
			</span>
		</p>
	{/if}
	<p class="leise">{ENTWURF_HINWEIS}</p>
{/snippet}

{#if d && kompakt}
	<!-- Paket 29: inside an opened row of the exercise library -->
	<div class="details">{@render inhalt()}</div>
{:else if d}
	<section class="karte details" aria-labelledby="details-titel">
		<h2 id="details-titel">Übung im Detail</h2>
		{@render inhalt()}
	</section>
{/if}

<style>
	.details {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	h2,
	p,
	dl,
	dd {
		margin: 0;
	}
	dt {
		margin-top: 0.55rem;
		color: var(--akzent-text);
		font-weight: 700;
	}
	ul {
		margin: 0;
		padding-left: 1.1rem;
	}
	a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 700;
	}
	.leise {
		display: block;
		color: var(--text-leise);
		font-size: 0.88rem;
	}
</style>
