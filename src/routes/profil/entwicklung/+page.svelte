<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Netzdiagramm from '#lib/components/Netzdiagramm.svelte';

	let { data } = $props();

	const KURZ = { reaktion: 'Reaktion' };
	let werte = $derived(data.attribute.map((a) => ({ ...a, kurz: KURZ[a.id] ?? a.name })));
	let beschreibung = $derived(
		`Netzdiagramm der sechs Attribute: ${data.attribute.map((a) => `${a.name} ${a.wert}`).join(', ')}`
	);
	let pfeil = (a, i) => {
		const v = data.vergleich.werte?.[i];
		if (v === undefined || v === null) return '';
		const d = a.wert - v;
		return d > 0 ? `+${d}` : d < 0 ? `${d}` : '±0';
	};
</script>

<svelte:head>
	<title>Entwicklung · Profil · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Entwicklung" zurueckHref="/profil" zurueckText="Zum Profil" />

<main class="inhalt" style:--c={data.farbe}>
	{#if !data.sichtbar}
		<p>Das Entwicklungsprofil ist ausgeschaltet, bis der Trainer entschieden hat.</p>
	{:else}
		<p class="tag">Simulation · {data.position}</p>
		<p class="hinweis">
			Ein Spielwert aus deiner Trainingsaktivität, keine Fitness-, Gesundheits- oder
			Leistungsmessung.
		</p>

		<nav class="vergleich" aria-label="Vergleich wählen">
			{#each data.vergleiche as v (v.id)}
				<a
					href="?vergleich={v.id}"
					class:aktiv={data.vergleich.id === v.id}
					aria-current={data.vergleich.id === v.id ? 'true' : undefined}
				>
					{v.name}
				</a>
			{/each}
		</nav>
		{#if data.vergleich.werte}
			<p class="klein">Gestrichelt = {data.vergleich.name} · Farbe = heute</p>
		{:else}
			<p class="klein">
				Noch keine Daten für «{data.vergleich.name}». Die App erfindet keine Werte.
			</p>
		{/if}

		<Netzdiagramm {werte} vergleich={data.vergleich.werte} farbe={data.farbe} {beschreibung} />

		<ul class="werte" aria-label="Attribute">
			{#each data.attribute as a, i (a.id)}
				<li>
					<span class="name">{a.name}</span>
					<span class="spur" aria-hidden="true"><span style:width="{a.wert}%"></span></span>
					<b>{a.wert}</b>
					<span class="diff" title="Unterschied zu {data.vergleich.name}">
						{#if data.vergleich.werte}<span class="sr-only">
								gegenüber {data.vergleich.name}
							</span>{pfeil(a, i)}{/if}
					</span>
					<span class="gewicht">{a.gewicht} %</span>
				</li>
			{/each}
		</ul>
		<p class="klein">
			Prozent = Gewicht für deine Position ({data.gewichtQuelle === 'paket13'
				? 'aus dem Entwurf Paket 13'
				: 'KI-Vorschlag, vom Trainer noch zu bestätigen'}).
		</p>

		<section class="kasten" aria-labelledby="ovr-titel">
			<h2 id="ovr-titel">Wie entsteht mein OVR?</h2>
			{#if data.ovr}
				<p>
					<strong>Angezeigt: {data.ovr.wert} OVR · Simulation</strong> (Modell Paket 09, Entscheid
					der Projektleitung). Start {data.ovr.start}, dazu:
				</p>
				<ul>
					<li>
						+{data.ovr.teile.wochen} aktive Wochen (erledigt, Ersatz oder Pause; höchstens {data
							.grenzen.wochen})
					</li>
					<li>
						+{data.ovr.teile.rueckblicke} Wochenrückblicke (höchstens {data.grenzen.rueckblicke})
					</li>
					<li>
						+{data.ovr.teile.ziele} erreichte Entwicklungsziele (höchstens {data.grenzen.ziele})
					</li>
				</ul>
			{/if}
			<p>
				<strong>Zum Vergleich: {data.alternativ}</strong> wäre der gewichtete Mittelwert der sechs
				Attribute (Entwurf Paket 13). Jedes Attribut startet bei {data.start} und steigt höchstens um
				1 pro Woche mit passendem Training, höchstens um {data.maxProSaison} pro Saison. Mehr Einheiten
				in derselben Woche zählen nicht mehr.
			</p>
			<p class="klein">
				Beide Formeln sind Vorschläge und vom Trainer nicht bestätigt. Fitnesschecks und
				Trainerfeedback sind als spätere Quellen geplant. Bestehende Daten werden nie rückwirkend
				geändert.
			</p>
		</section>
	{/if}
</main>

<style>
	.tag {
		margin: 0;
		font:
			bold 0.75rem Arial,
			sans-serif;
		letter-spacing: 1.6px;
		text-transform: uppercase;
		color: var(--c);
	}
	.hinweis {
		margin: 0;
		color: var(--text-leise);
	}
	.klein {
		margin: 0;
		font-size: 0.85rem;
		color: var(--text-leise);
	}
	.vergleich {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.4rem;
	}
	.vergleich a {
		display: grid;
		place-items: center;
		min-height: 44px;
		padding: 0.3rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 12px;
		background: var(--flaeche);
		color: var(--text);
		font-size: 0.88rem;
		text-align: center;
		text-decoration: none;
	}
	.vergleich a.aktiv {
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	.werte {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.werte li {
		display: grid;
		/* no fixed rem columns: with 200 % text the row must still fit 360 px */
		grid-template-columns: minmax(0, 1.3fr) minmax(1.5rem, 1fr) auto auto auto;
		gap: 0.5rem;
		align-items: center;
		min-height: 36px;
		font-size: 0.92rem;
	}
	.name {
		hyphens: auto;
		overflow-wrap: anywhere;
	}
	.spur {
		height: 6px;
		border-radius: 5px;
		background: var(--blau-hell);
	}
	.spur span {
		display: block;
		height: 100%;
		border-radius: 5px;
		background: linear-gradient(90deg, var(--blau), var(--c));
	}
	.werte b {
		text-align: right;
	}
	.diff,
	.gewicht {
		color: var(--text-leise);
		font-size: 0.82rem;
		text-align: right;
	}
	.kasten {
		padding: 0.9rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 16px;
		background: var(--flaeche-tief);
	}
	.kasten h2 {
		margin-top: 0;
	}
	.kasten p,
	.kasten li {
		color: var(--text-leise);
	}
	.kasten strong {
		color: var(--text);
	}
</style>
