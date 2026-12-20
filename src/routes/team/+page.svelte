<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import TeamwocheKarte from '#lib/components/TeamwocheKarte.svelte';
	import { SPOTS } from '#lib/aufstellung.js';
	import { datumKurz, wochentagVon } from '#lib/spielplan.js';

	let { data } = $props();
</script>

<svelte:head>
	<title>Team · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Team" untertitel="{data.team.name} · {data.system}" />

<main class="inhalt">
	<section class="karte karte-akzent feld-karte" aria-labelledby="feld-titel">
		<p class="label-klein">Unser System</p>
		<h2 id="feld-titel">4-3-3</h2>
		<!-- pitch: text alternative in the list below, the drawing is decorative -->
		<svg viewBox="0 0 100 140" class="feld" aria-hidden="true" focusable="false">
			<rect x="2" y="2" width="96" height="136" rx="3" class="linie" />
			<line x1="2" y1="70" x2="98" y2="70" class="linie" />
			<circle cx="50" cy="70" r="11" class="linie" />
			<rect x="26" y="114" width="48" height="24" class="linie" />
			<rect x="26" y="2" width="48" height="24" class="linie" />
			{#each SPOTS as s (s.id)}
				<g class="spot" class:markiert={data.markiert.includes(s.id)}>
					<circle cx={s.x} cy={s.y} r="7" />
					<text x={s.x} y={s.y + 2.4} text-anchor="middle">{s.kurz}</text>
				</g>
			{/each}
		</svg>
		<p class="leise ohne-abstand">
			Ballbesitz und Pressing: Torwart, Viererkette, drei im Zentrum, zwei Flügel und eine Spitze.
			{#if data.position}Deine Position ist hervorgehoben.{/if}
		</p>
	</section>

	{#if data.position}
		<section class="karte" aria-labelledby="rolle-titel">
			<p class="label-klein">Für dich · {data.position.label}</p>
			<h2 id="rolle-titel" class="klein">Deine Rolle im 4-3-3</h2>
			<p class="ohne-abstand">{data.position.rolle}</p>
			<p class="leise ohne-abstand klein-text">
				Allgemeiner Hinweis (Entwurf Co-Trainer). Was diese Woche gilt, steht im Schwerpunkt von
				{data.team.trainer}.
			</p>
		</section>
	{/if}

	{#if data.teamwoche}
		<TeamwocheKarte woche={data.teamwoche} trainer={data.team.trainer} system={data.system} />
	{:else if data.nr}
		<p class="karte leise ohne-abstand">
			Teamwoche {data.nr}: {data.team.trainer} hat den Schwerpunkt noch nicht freigegeben.
		</p>
	{:else}
		<p class="karte leise ohne-abstand">
			Die Rückrunde beginnt am 18.01.2027. Ab dann steht hier der Schwerpunkt der Woche.
		</p>
	{/if}

	<section class="karte" aria-labelledby="spiele-titel">
		<h2 id="spiele-titel" class="klein">Spiele</h2>
		{#each data.spiele as spiel (spiel)}
			<p class="ohne-abstand"><strong>Diese Woche:</strong> {spiel}</p>
		{/each}
		{#if data.saison && data.saison.modus !== 'Aufbau'}
			<p class="ohne-abstand"><span class="chip">{data.saison.modusLabel}</span></p>
		{/if}
		{#if data.naechstesSpiel && data.spiele.length === 0}
			<p class="ohne-abstand">
				Nächstes Spiel: <strong>
					{wochentagVon(data.naechstesSpiel.datum)}, {datumKurz(data.naechstesSpiel.datum)}, {data
						.naechstesSpiel.zeit} Uhr
				</strong>
				· {data.naechstesSpiel.ort === 'Heim' ? 'gegen' : 'bei'}
				{data.naechstesSpiel.gegner}
			</p>
		{/if}
		<a class="btn btn-sekundaer" href="/team/spielplan">Ganzer Spielplan und Tabelle</a>
	</section>

	{#if data.team.teamziel}
		<p class="teamziel"><strong>Teamziel:</strong> {data.team.teamziel}</p>
	{/if}
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	section h2,
	.label-klein {
		margin: 0;
	}
	h2.klein {
		font-size: 1.2rem;
	}
	.klein-text {
		font-size: var(--schrift-klein);
	}
	.feld {
		display: block;
		width: 100%;
		max-width: 320px;
		margin: 0 auto;
		background: linear-gradient(180deg, #0f3b2e, #0b2c23);
		border-radius: var(--radius);
	}
	.linie {
		fill: none;
		stroke: rgba(255, 255, 255, 0.35);
		stroke-width: 0.6;
	}
	.spot circle {
		fill: #132644;
		stroke: var(--akzent-text);
		stroke-width: 0.8;
	}
	.spot text {
		fill: var(--text);
		font:
			700 5.2px Arial,
			sans-serif;
	}
	.spot.markiert circle {
		fill: var(--eis);
		stroke: #fff;
	}
	.spot.markiert text {
		fill: #04121f;
	}
	.chip {
		display: inline-block;
	}
	.teamziel {
		margin: 0;
		padding: var(--abstand-3) var(--abstand-4);
		background: var(--blau-hell);
		border-radius: var(--radius-gross);
	}
</style>
