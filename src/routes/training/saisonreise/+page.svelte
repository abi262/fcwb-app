<script>
	import { dev } from '$app/environment';
	// without it the drawn crystal path is shown. The list is the content, the drawing is decorative.
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Icon from '#lib/components/Icon.svelte';

	let { data } = $props();

	// points of the path (viewBox 100 × 240), a winding line from the bottom (stage 1) to the top
	const PUNKTE = Array.from({ length: 12 }, (_, i) => ({
		x: 50 + Math.sin(i * 0.95) * 32,
		y: 228 - i * 19.5
	}));
	const PFAD = PUNKTE.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(
		' '
	);

	const ICON = { archiv: 'haken', aktuell: 'stern', wartet: 'uhr', vorschau: 'schloss' };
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
		<p class="leise ohne-abstand">
			Die Reise zeigt, wo die Saison steht, nicht deine Leistung. Eine Etappe öffnet sich, wenn die
			Woche da ist und {data.trainer} den Schwerpunkt freigegeben hat. Spätere Wochen sind eine Vorschau.
		</p>
		<p class="leise ohne-abstand">
			Dein persönlicher Trainingsplan zählt eigene Wochen. Darum können die Zahlen verschieden sein.
		</p>
	</section>

	<div
		style:--welt={dev ? 'url(/lokal/saisonreise-karte.png)' : 'none'}
		class="karte-bild"
		aria-hidden="true"
	>
		<svg viewBox="0 0 100 240" focusable="false">
			<path d={PFAD} class="pfad" />
			{#each PUNKTE as p, i (i)}
				<g class="punkt {data.etappen[i].zustand}">
					{#if i + 1 === data.nr}<path
							d={`M${p.x} ${p.y - 9}l9 9 -9 9 -9 -9Z`}
							fill="#00cfff"
							stroke="#fff"
							stroke-width="0.7"
						/>{/if}
					<circle cx={p.x} cy={p.y} r="6" />
					<text x={p.x} y={p.y + 2.2} text-anchor="middle">{i + 1}</text>
				</g>
			{/each}
		</svg>
	</div>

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
	.karte-bild {
		position: relative;
		height: clamp(320px, 54vh, 480px);
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-gross);
		background:
			linear-gradient(180deg, rgb(3 17 42 / 0.2), rgb(8 21 44 / 0.85)),
			var(--welt, none) center / cover no-repeat,
			url('/ardor17/berge.svg') center / cover no-repeat,
			radial-gradient(circle at 50% 20%, #17407a, #070f20 70%);
		overflow: hidden;
	}
	.karte-bild svg {
		display: block;
		height: 100%;
		margin: 0 auto;
	}
	.pfad {
		fill: none;
		stroke: rgb(107 235 255 / 0.55);
		stroke-width: 1.4;
		stroke-dasharray: 3 2;
	}
	.punkt circle {
		fill: #0b1a33;
		stroke: var(--rand);
		stroke-width: 1;
	}
	.punkt text {
		fill: var(--text-leise);
		font:
			700 5.5px Arial,
			sans-serif;
	}
	.punkt.archiv circle {
		fill: #143a5a;
		stroke: var(--akzent-text);
	}
	.punkt.aktuell circle {
		fill: var(--eis);
		stroke: #fff;
	}
	.punkt.aktuell text {
		fill: #04121f;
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
		box-shadow: 0 0 22px rgb(72 217 255 / 0.15);
	}
	.etappe.vorschau {
		background: #0b1a33;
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
