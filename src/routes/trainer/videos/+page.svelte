<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Hueftheben from '#lib/components/Hueftheben.svelte';
	import { HUEFTHEBEN } from '#lib/uebungsvideos.js';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Übungsvideos freigeben · Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Übungsvideos"
	untertitel="Einzeln prüfen und freigeben"
	zurueckHref="/trainer?bereich=planung"
	zurueckText="Zum Trainer-Bereich"
/>

<main class="inhalt">
	{#if data.meldung}
		<Meldung text={data.meldung} schliessenHref="/trainer/videos" />
	{/if}
	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}
	<p class="leise ohne-abstand">
		Schau dir jeden Clip an, bevor du ihn freigibst. Die Spieler sehen ein Video nur, wenn es
		freigegeben ist und die Datei vorhanden ist. Die Textanleitung sehen sie immer.
	</p>

	<ul class="liste">
		{#each data.clips as c (c.id)}
			<li class="karte clip">
				<h2>{c.titel}</h2>
				<p class="ohne-abstand">
					<strong>{c.freigegeben ? '✓ Freigegeben' : 'Entwurf'}</strong>
					· Video {c.video ? 'vorhanden' : 'fehlt'} · Vorschaubild {c.poster
						? 'vorhanden'
						: 'fehlt'}
				</p>
				{#if c.id === HUEFTHEBEN.clip}
					<!-- so the trainer sees and checks exactly what the players see -->
					<details>
						<summary>Bildfolge der Spieler ansehen</summary>
						<Hueftheben />
					</details>
				{/if}
				{#if c.video && !c.freigegeben}
					<a class="leise" href={`/videos/uebungen/${c.id}.mp4`} target="_blank" rel="noopener">
						Clip ansehen (neues Fenster)
					</a>
				{/if}
				<form method="POST" {@attach sperreBeimSenden()}>
					<input type="hidden" name="id" value={c.id} />
					{#if c.freigegeben}
						<button class="btn btn-sekundaer" name="freigabe" value="nein">
							Freigabe zurückziehen
						</button>
					{:else}
						<button class="btn btn-primaer" name="freigabe" value="ja">
							«{c.titel}» freigeben
						</button>
					{/if}
				</form>
			</li>
		{/each}
	</ul>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.clip {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	h2 {
		margin: 0;
	}
	summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
		cursor: pointer;
	}
</style>
