<script>
	// Paket 23: the painted season map with twelve operable stages. Every stage is a link (?etappe=n), so it
	// works with keyboard, screen reader and without JavaScript; the picture itself is decorative.
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { ETAPPEN_ORTE } from '#lib/saisonreise.js';

	let { data } = $props();

	const ICON = { archiv: 'haken', aktuell: 'stern', wartet: 'uhr', vorschau: 'schloss' };
	// faint line over the painted path, solid up to the current stage
	const linie = (bis) =>
		ETAPPEN_ORTE.slice(0, bis)
			.map((p) => p.join(','))
			.join(' ');
</script>

<svelte:head>
	<title>Saisonreise · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Saisonreise"
	untertitel="12 Etappen · 18. Januar bis 11. April 2027"
	zurueckHref="/training"
	zurueckText="Zum Training"
/>

<main class="inhalt">
	<section class="karte karte-akzent uebersicht" aria-labelledby="reise-titel">
		<h2 id="reise-titel">
			{data.nr ? `Etappe ${data.nr} von 12` : 'Vor dem Saisonstart'}
		</h2>
		<div
			class="balken"
			role="progressbar"
			aria-label="Saisonfortschritt"
			aria-valuemin="0"
			aria-valuemax="100"
			aria-valuenow={data.prozent}
			aria-valuetext={`${data.prozent} Prozent der Saison`}
		>
			<i style:width="{data.prozent}%"></i>
		</div>
		<p class="leise ohne-abstand">Die Reise zeigt, wo die Saison steht, nicht deine Leistung.</p>
	</section>

	<section class="reise" aria-labelledby="karte-titel">
		<h2 id="karte-titel">Aufstieg zur Arena</h2>
		<p class="leise ohne-abstand">Tippe auf eine Etappe.</p>
		<div class="welt">
			<img src="/ardor23/saisonreise.webp" alt="" width="900" height="1600" decoding="async" />
			<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
				<polyline points={linie(12)} class="weg" />
				{#if data.nr}<polyline points={linie(data.nr)} class="weg gegangen" />{/if}
			</svg>
			{#each data.etappen as e, i (e.nr)}
				<a
					class="ort {e.zustand}"
					class:gewaehlt={e.nr === data.wahl.nr}
					href="?etappe={e.nr}"
					data-sveltekit-reset="false"
					data-sveltekit-replacestate
					style:left="{ETAPPEN_ORTE[i][0]}%"
					style:top="{ETAPPEN_ORTE[i][1]}%"
					aria-current={e.nr === data.wahl.nr ? 'true' : undefined}
				>
					<!-- the name as hidden text, so that the visible «Hier» stays part of it -->
					<span class="sr-only">Etappe {e.nr}: {e.name}, {e.label}</span>
					<span class="raute" aria-hidden="true"><span class="nummer">{e.nr}</span></span>
					{#if e.nr === data.nr}<span class="hier">Hier</span>{/if}
				</a>
			{/each}
		</div>
		<!-- shape and text explain the states, not only the colour -->
		<ul class="legende" aria-label="Legende">
			<li><span class="probe archiv"></span>Abgeschlossen</li>
			<li><span class="probe aktuell"></span>Aktuell</li>
			<li><span class="probe wartet"></span>Wartet</li>
			<li><span class="probe vorschau"></span>Vorschau</li>
		</ul>
	</section>

	<section class="karte wahl" aria-labelledby="wahl-titel" aria-live="polite">
		<p class="label-klein ohne-abstand">
			<Icon name={ICON[data.wahl.zustand]} groesse={16} />
			{data.wahl.label}
		</p>
		<h2 id="wahl-titel">{data.wahl.nr}. {data.wahl.name}</h2>
		<p class="leise ohne-abstand">{data.wahl.zeitraum}</p>
		{#if data.wahl.schwerpunkt}
			<p class="ohne-abstand"><strong>Schwerpunkt:</strong> {data.wahl.schwerpunkt}</p>
		{/if}
		<p class="ohne-abstand">{data.wahl.hinweis}</p>
		{#each data.wahl.spiele as s (s.datum)}
			<p class="ohne-abstand spiel">{s.wettbewerb} am {s.datum} · {s.gegner}</p>
		{/each}
		{#if data.nr && data.wahl.nr !== data.nr}
			<a class="btn btn-sekundaer" href="?etappe={data.nr}" data-sveltekit-reset="false">
				Zur aktuellen Etappe
			</a>
		{/if}
	</section>

	<details class="karte alle">
		<summary>Alle 12 Etappen als Liste</summary>
		<p class="leise">
			Eine Etappe öffnet sich, wenn die Woche da ist und {data.trainer} den Schwerpunkt freigegeben hat.
			Dein persönlicher Trainingsplan zählt eigene Wochen. Darum können die Zahlen verschieden sein.
		</p>
		<ol class="etappen">
			{#each data.etappen as e (e.nr)}
				<li class="etappe {e.zustand}" aria-current={e.zustand === 'aktuell' ? 'step' : undefined}>
					<span class="symbol"><Icon name={ICON[e.zustand]} groesse={20} /></span>
					<div class="text">
						<p class="label-klein">Etappe {e.nr} · {e.label}</p>
						<h3>{e.name}</h3>
						<p class="leise ohne-abstand">{e.zeitraum}</p>
						{#if e.schwerpunkt}
							<p class="ohne-abstand"><strong>Schwerpunkt:</strong> {e.schwerpunkt}</p>
						{/if}
						{#each e.spiele as s (s.datum)}
							<p class="ohne-abstand spiel">{s.wettbewerb} am {s.datum} · {s.gegner}</p>
						{/each}
					</div>
				</li>
			{/each}
		</ol>
	</details>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.uebersicht {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.uebersicht h2 {
		margin: 0;
	}
	.reise h2 {
		margin: 0;
	}
	.welt {
		position: relative;
		max-width: 560px;
		margin: 0.6rem auto 0;
		overflow: hidden;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-gross);
		background: var(--flaeche-tief);
	}
	.welt img {
		display: block;
		width: 100%;
		height: auto;
	}
	.welt svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.weg {
		fill: none;
		stroke: rgb(170 240 255 / 0.4);
		stroke-width: 2;
		stroke-dasharray: 3 5;
		vector-effect: non-scaling-stroke;
	}
	.gegangen {
		stroke: var(--eis);
		stroke-width: 3;
		stroke-dasharray: none;
	}
	.ort {
		position: absolute;
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		transform: translate(-50%, -50%);
		text-decoration: none;
	}
	.raute {
		display: grid;
		place-items: center;
		width: 29px;
		height: 29px;
		border: 2px solid #9fb6d8;
		border-radius: 5px;
		background: var(--flaeche-tief);
		box-shadow: 0 2px 8px rgb(2 8 24 / 0.8);
		color: var(--text-leise);
		transform: rotate(45deg);
	}
	.nummer {
		font:
			800 0.9rem/1 Arial,
			sans-serif;
		transform: rotate(-45deg);
	}
	.ort.archiv .raute {
		border-color: var(--eis);
		background: var(--blau-hell);
		color: #fff;
	}
	.ort.aktuell .raute,
	.ort.wartet .raute {
		border-color: #ffd97a;
	}
	.ort.aktuell .raute {
		background: #ffd15c;
		color: #1a1204;
		box-shadow: 0 0 20px #ffd15c;
	}
	.ort.vorschau .raute {
		border-style: dashed;
	}
	.ort.gewaehlt .raute {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	.ort:hover .raute {
		filter: brightness(1.25);
	}
	.hier {
		position: absolute;
		top: -0.75rem;
		padding: 0.1rem 0.45rem;
		border-radius: 99px;
		background: #ffd15c;
		color: #1a1204;
		font-size: 0.72rem;
		font-weight: 800;
	}
	.legende {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 1rem;
		justify-content: center;
		margin: 0.6rem 0 0;
		padding: 0;
		list-style: none;
		font-size: 0.85rem;
	}
	.legende li {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
	.probe {
		width: 11px;
		height: 11px;
		border: 2px solid #9fb6d8;
		border-radius: 2px;
		transform: rotate(45deg);
	}
	.probe.archiv {
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	.probe.aktuell {
		border-color: #ffd97a;
		background: #ffd15c;
	}
	.probe.wartet {
		border-color: #ffd97a;
	}
	.probe.vorschau {
		border-style: dashed;
	}
	.wahl {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.wahl h2 {
		margin: 0;
	}
	.wahl .label-klein {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
	.alle summary {
		min-height: 44px;
		padding: 0.6rem 0;
		font-weight: 700;
		cursor: pointer;
	}
	.etappen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.etappe {
		display: flex;
		gap: 0.75rem;
		padding: 0.75rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--karte-verlauf);
	}
	.etappe.aktuell {
		border-color: var(--kante);
		box-shadow: 0 0 22px color-mix(in srgb, var(--kante) 15%, transparent);
	}
	.etappe.vorschau {
		background: var(--flaeche-tief);
	}
	.symbol {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		flex: none;
		border-radius: 12px;
		background: var(--blau-hell);
		color: var(--eis);
	}
	.vorschau .symbol,
	.wartet .symbol {
		color: var(--text-leise);
	}
	.text {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		min-width: 0;
	}
	.text .label-klein,
	h3 {
		margin: 0;
	}
	.spiel {
		color: var(--eis);
		font-weight: 700;
	}
</style>
