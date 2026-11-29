<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { STATUS, WOCHENTAG_LANG } from '#lib/status.js';

	let { data, form } = $props();

	let einheit = $derived(data.einheit);
</script>

<svelte:head>
	<title>{einheit.titel} · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel={einheit.titel} zurueckHref="/" zurueckText="Zur Wochenübersicht" />

<main class="inhalt">
	<div class="status-zeile">
		<span class="leise">Geplant am {WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag}</span>
		<StatusBadge status={einheit.status} />
	</div>

	<dl class="fakten karte">
		<div>
			<dt>Dauer</dt>
			<dd>{einheit.dauer} Min.</dd>
		</div>
		<div>
			<dt>Ort</dt>
			<dd>{einheit.ort}</dd>
		</div>
		<div>
			<dt>Material</dt>
			<dd>{einheit.material}</dd>
		</div>
	</dl>

	<section class="karte" aria-labelledby="ziel-titel">
		<h2 id="ziel-titel">Ziel</h2>
		<p class="ohne-abstand">{einheit.ziel}</p>
	</section>

	<section class="karte" aria-labelledby="schritte-titel">
		<h2 id="schritte-titel">So gehst du vor</h2>
		<ol class="schritte">
			{#each einheit.schritte as schritt}
				<li>{schritt}</li>
			{/each}
		</ol>
	</section>

	{#if einheit.hinweis}
		<aside class="hinweis" aria-label="Hinweis des Trainers">
			<p class="label-klein">Hinweis von {data.trainer}</p>
			<p class="ohne-abstand">{einheit.hinweis}</p>
		</aside>
	{/if}

	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}

	<!-- Actions directly below the content (learning from the mockup tests, Übung 10) -->
	<section class="aktionen" aria-label="Status ändern">
		{#if einheit.status === STATUS.OFFEN}
			<form method="POST" action="?/erledigt">
				<button type="submit" class="btn btn-primaer">Als erledigt markieren</button>
			</form>
			<form method="POST" action="?/auslassen">
				<button type="submit" class="btn btn-sekundaer">{data.istHeute ? 'Heute auslassen' : 'Auslassen'}</button>
			</form>
		{:else}
			<p class="status-info status-info-{einheit.status}">
				{#if einheit.status === STATUS.ERLEDIGT}
					<span aria-hidden="true">✓</span> Als erledigt markiert
				{:else}
					<span aria-hidden="true">–</span> Ausgelassen
				{/if}
			</p>
			<form method="POST" action="?/offen">
				<button type="submit" class="btn btn-sekundaer">Wieder als offen markieren</button>
			</form>
		{/if}
	</section>
</main>

<style>
	.status-zeile {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}
	.fakten {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
		margin: 0;
	}
	.fakten dt {
		font-size: 0.8rem;
		color: var(--text-leise);
	}
	.fakten dd {
		margin: 0;
		font-weight: 600;
		overflow-wrap: anywhere;
	}
	.ohne-abstand {
		margin: 0;
	}
	.schritte {
		margin: 0;
		padding-left: 1.4rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.hinweis {
		padding: 0.9rem 1rem;
		background: var(--gelb-hell);
		border-left: 5px solid var(--gelb);
		border-radius: var(--radius);
	}
	.status-info {
		margin: 0;
		padding: 0.75rem 1rem;
		border-radius: var(--radius);
		font-weight: 600;
		text-align: center;
	}
	.status-info-erledigt {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.status-info-ausgelassen {
		background: var(--grau-status-hell);
		color: var(--grau-status);
	}
</style>
