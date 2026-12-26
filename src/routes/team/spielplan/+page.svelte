<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import { datumKurz, wochentagVon } from '#lib/spielplan.js';

	let { data } = $props();

	let naechstes = $derived(data.spiele.find((s) => s.id === data.naechstesId) ?? null);
</script>

<svelte:head>
	<title>Spielplan · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Spielplan"
	untertitel="{data.team.name} · {data.team.liga}"
	zurueckHref="/"
	zurueckText="Zur Wochenübersicht"
/>

<main class="inhalt">
	<section class="karte" aria-labelledby="woche-titel">
		<h2 id="woche-titel">Wo stehen wir?</h2>
		<p class="ohne-abstand">
			{#if data.aktuelleWoche}
				Heute ist <strong>Saisonwoche {data.aktuelleWoche}</strong> der Rückrunde.
			{:else}
				Die Rückrunde hat noch nicht begonnen. Erstes Teamtraining am
				{wochentagVon(data.trainingsstart)}, {datumKurz(data.trainingsstart)}.
			{/if}
		</p>
		{#if naechstes}
			<p class="ohne-abstand">
				Nächstes Spiel: <strong>
					{naechstes.wochentag}, {datumKurz(naechstes.datum)}, {naechstes.zeit} Uhr
				</strong>
				· {naechstes.ort === 'Heim' ? 'gegen' : 'bei'}
				{naechstes.gegner} ({naechstes.wettbewerb}, Woche {naechstes.woche})
			</p>
		{:else}
			<p class="ohne-abstand">Alle aufgeführten Spiele sind gespielt.</p>
		{/if}
	</section>

	<section aria-labelledby="spiele-titel">
		<h2 id="spiele-titel">Offizieller Spielplan 2027 (OFV)</h2>
		<ol class="spiele">
			{#each data.spiele as s (s.id)}
				<li class="karte spiel" class:vorbei={s.vorbei} class:naechstes={s.id === data.naechstesId}>
					<p class="wann">
						<span>{s.wochentag}, {datumKurz(s.datum)} · {s.zeit} Uhr</span>
						<span class="leise">Woche&nbsp;{s.woche}</span>
					</p>
					<p class="gegner">{s.ort === 'Heim' ? 'Heim gegen' : 'Auswärts bei'} {s.gegner}</p>
					<p class="details">
						<span class="marke">{s.wettbewerb}</span>
						{#if s.sonntag}<span class="marke sonntag">Sonntagsspiel</span>{/if}
						{#if s.id === data.naechstesId}<span class="marke naechstes-marke">
								{s.heute ? 'Heute' : 'Nächstes Spiel'}
							</span>{/if}
						{#if s.vorbei}<span class="leise">Gespielt</span>{/if}
					</p>
				</li>
			{/each}
		</ol>
		<p class="leise">
			Quelle: <a href={data.quellen.spielplan} rel="external">OFV-Matchcenter, Team-Spielplan</a>.
			Verschiebungen sind dort zuerst sichtbar.
		</p>
	</section>

	<section class="karte" aria-labelledby="tabelle-titel">
		<h2 id="tabelle-titel">Tabelle: OFV-Stand nach {data.tabelle.nachSpielen} Spielen</h2>
		<table>
			<thead>
				<tr>
					<th scope="col">Rang</th>
					<th scope="col">Spiele</th>
					<th scope="col">S-U-N</th>
					<th scope="col">Tore</th>
					<th scope="col">Punkte</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>{data.tabelle.rang}.</td>
					<td>{data.tabelle.nachSpielen}</td>
					<td>{data.tabelle.siege}-{data.tabelle.unentschieden}-{data.tabelle.niederlagen}</td>
					<td>{data.tabelle.tore}</td>
					<td>{data.tabelle.punkte}</td>
				</tr>
			</tbody>
		</table>
		<p class="leise ohne-abstand">
			Nur unsere Zeile, Stand Winterpause. Ganze Tabelle:
			<a href={data.quellen.rangliste} rel="external">OFV-Rangliste</a>.
		</p>
	</section>

	<section class="karte" aria-labelledby="training-titel">
		<h2 id="training-titel">Training</h2>
		<p class="ohne-abstand">
			Teamtraining dienstags und donnerstags, je 90 Minuten. Ob und wie sich das Training rund um
			ein Spiel ändert, gibt der Trainer frei. Der Spielplan oben ändert keine Einheiten.
		</p>
	</section>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	section h2 {
		margin: 0;
	}
	.spiele {
		list-style: none;
		margin: 0.75rem 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.spiel p {
		margin: 0;
	}
	.spiel {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 0.75rem 1rem;
	}
	/* next game: highlight like the next task (ice blue), not a warning (Paket 08.5) */
	.spiel.naechstes {
		border-color: var(--kante);
		background: linear-gradient(160deg, var(--fokus-verlauf), var(--flaeche));
	}
	.spiel.vorbei {
		background: var(--grau-status-hell);
	}
	.wann {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-weight: 700;
	}
	.wann {
		flex-wrap: wrap;
	}
	.wann span:first-child {
		flex: 1 1 10rem;
	}
	/* «Woche 11» stays in one piece */
	.wann span:last-child {
		flex: none;
		overflow-wrap: normal;
	}
	.gegner {
		overflow-wrap: anywhere;
	}
	.details {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		align-items: center;
	}
	.marke {
		padding: 0.1rem 0.5rem;
		border-radius: var(--radius-rund);
		background: var(--blau-hell);
		color: var(--akzent-text);
		font-size: var(--schrift-klein);
		font-weight: 700;
	}
	.sonntag {
		background: var(--blau-dunkel);
		color: var(--auf-farbe);
	}
	.naechstes-marke {
		background: var(--eis);
		color: var(--hintergrund);
	}
	table {
		width: 100%;
		border-collapse: collapse;
		text-align: center;
	}
	th,
	td {
		padding: 0.4rem 0.2rem;
		border-bottom: 1px solid var(--rand);
	}
	th {
		font-size: var(--schrift-klein);
		color: var(--text-leise);
	}
</style>
