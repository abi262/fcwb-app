<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Wochenstand from '#lib/components/Wochenstand.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { STATUS, WOCHENTAG_LANG } from '#lib/status.js';

	let { data } = $props();

	let anzahlErledigt = $derived(data.einheiten.filter((e) => e.status === STATUS.ERLEDIGT).length);
</script>

<svelte:head>
	<title>Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Trainer-Bereich"
	untertitel={`Einheiten für ${data.spieler.name}`}
	zurueckHref="/"
	zurueckText="Zur Wochenübersicht"
/>

<main class="inhalt">
	<p class="leise hinweis-prototyp">
		Prototyp: ohne Login, mit einem Beispielspieler. Hier erfasst, bearbeitet und löscht der Trainer
		die Einheiten.
	</p>

	{#if data.meldung}
		<Meldung text={data.meldung.text} schliessenHref="/trainer" />
	{/if}

	<a class="btn btn-primaer" href="/trainer/neu">+ Neue Einheit erfassen</a>

	<Wochenstand erledigt={anzahlErledigt} total={data.einheiten.length} />

	<section aria-labelledby="liste-titel">
		<h2 id="liste-titel">Alle Einheiten dieser Woche</h2>
		{#if data.einheiten.length === 0}
			<p class="leise">
				Noch keine Einheiten erfasst. Lege mit «+ Neue Einheit erfassen» die erste Einheit an.
			</p>
		{:else}
			<ul class="liste">
				{#each data.einheiten as einheit (einheit._id)}
					<li class="karte zeile">
						<div class="info">
							<span class="titel">{einheit.titel}</span>
							<span class="leise">
								{WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag} · {einheit.dauer} Min. · {einheit.ort}
							</span>
						</div>
						<div class="rechts">
							<StatusBadge status={einheit.status} />
							<a class="bearbeiten" href={`/trainer/${einheit._id}/bearbeiten`}>
								Bearbeiten<span class="sr-only">: {einheit.titel}</span>
							</a>
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</main>

<style>
	.hinweis-prototyp {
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
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
	}
	.info {
		display: flex;
		flex-direction: column;
	}
	.titel {
		font-weight: 700;
	}
	.rechts {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.25rem;
	}
	.bearbeiten {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
</style>
