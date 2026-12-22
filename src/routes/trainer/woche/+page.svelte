<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Teamwochen · Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Teamwochen"
	untertitel={data.system}
	zurueckHref="/trainer?bereich=planung"
	zurueckText="Zum Trainer-Bereich"
/>

<main class="inhalt">
	{#if data.meldung}
		<Meldung text={data.meldung} schliessenHref="/trainer/woche" />
	{/if}
	{#if data.aktuell}
		<section class="karte karte-akzent aktuell" aria-labelledby="aktuell-titel">
			<p class="label-klein">Diese Woche · Woche {data.aktuell.nr} von {data.wochen.length}</p>
			<h2 id="aktuell-titel">{data.aktuell.schwerpunkt}</h2>
			<p class="ohne-abstand">Status: <strong>{data.aktuell.statusLabel}</strong></p>
			<a class="btn btn-primaer" href="/trainer/woche/{data.aktuell.nr}">Aktuelle Woche öffnen</a>
		</section>
	{/if}
	<h2 class="ohne-abstand">Alle Wochen</h2>
	<p class="ohne-abstand">{data.freigegeben} von {data.wochen.length} Wochen freigegeben</p>
	<p class="leise ohne-abstand">
		Vorschlag aus dem Saisonplan für zwölf Wochen. Du passt den Schwerpunkt an, prüfst die
		Spieleransicht und gibst die Woche frei. Erst dann sehen die Spieler sie.
	</p>
	<ol class="liste">
		{#each data.wochen as w (w.nr)}
			<li>
				<a class="karte zeile" href={`/trainer/woche/${w.nr}`}>
					<span class="label-klein">Woche {w.nr} · {w.titel}</span>
					<span class="titel">{w.schwerpunkt}</span>
					{#each w.spiele as spiel (spiel)}
						<span class="spiel">{spiel}</span>
					{/each}
					{#if w.modus && w.modus !== 'Aufbau'}
						<span class="chip">{w.modusLabel}</span>
					{/if}
					{#each w.warnungen as warnung (warnung)}
						<span class="warnung"><span aria-hidden="true">⚠</span> {warnung}</span>
					{/each}
					<span class="status status-{w.status}">{w.statusLabel}</span>
				</a>
			</li>
		{/each}
	</ol>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.aktuell {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.aktuell h2 {
		margin: 0;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.zeile {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 0.75rem 1rem;
		color: var(--text);
		text-decoration: none;
		min-height: 48px;
	}
	.zeile:hover .titel {
		text-decoration: underline;
	}
	.label-klein {
		margin: 0;
	}
	.titel {
		font-weight: 700;
		color: var(--akzent-text);
	}
	.spiel {
		font-size: var(--schrift-klein);
		font-weight: 600;
	}
	.spiel::before {
		content: '⚽ ';
	}
	.chip {
		align-self: flex-start;
	}
	.warnung {
		font-size: var(--schrift-klein);
		font-weight: 600;
		color: var(--gelb);
	}
	.status {
		align-self: flex-start;
		padding: 0.05rem 0.6rem;
		border-radius: var(--radius-rund);
		font-size: var(--schrift-klein);
		font-weight: 600;
		border: 1px dashed var(--grau-status);
		color: var(--grau-status);
	}
	.status-freigegeben {
		border: 1px solid var(--gruen);
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.status-freigegeben::before {
		content: '✓ ';
	}
	.status-entwurf,
	.status-geaendert {
		border: 1px solid var(--blau);
		background: var(--blau-hell);
		color: var(--akzent-text);
	}
</style>
