<script>
	// Paket 13: spider chart of the six development attributes, geometry of the draft Profil.html
	// (scale 0–99, rings at 25/50/75/99). Coloured area = today, dashed line = comparison. The chart is
	// an image with a short label; the exact numbers are always next to it as text bars (page Entwicklung).
	let { werte = [], vergleich = null, farbe = '#6eeaff', beschreibung = '' } = $props();

	const n = 6;
	const punkt = (i, v) => [
		165 + v * Math.sin((i * 2 * Math.PI) / n),
		116 - v * Math.cos((i * 2 * Math.PI) / n)
	];
	const kette = (liste) =>
		liste
			.map((v, i) =>
				punkt(i, v)
					.map((z) => z.toFixed(1))
					.join(',')
			)
			.join(' ');
	let heute = $derived(kette(werte.map((w) => w.wert)));
	let davor = $derived(vergleich ? kette(vergleich) : null);
</script>

<svg
	class="netz"
	viewBox="0 0 330 235"
	role="img"
	aria-label={beschreibung || 'Sechs Attribute im Vergleich'}
	style:--farbe={farbe}
>
	{#each [25, 50, 75, 99] as ring (ring)}
		<polygon points={kette(Array(n).fill(ring))} fill="none" stroke="#345579" />
	{/each}
	{#each [0, 1, 2, 3, 4, 5] as i (i)}
		<line x1="165" y1="116" x2={punkt(i, 99)[0]} y2={punkt(i, 99)[1]} stroke="#24406a" />
	{/each}
	{#if davor}
		<polygon points={davor} fill="none" stroke="#ffffff" stroke-dasharray="4 3" />
	{/if}
	<polygon class="flaeche" points={heute} />
	{#each werte as w, i (w.id ?? w.name)}
		<text
			x={165 + 134 * Math.sin((i * 2 * Math.PI) / n)}
			y={120 - 109 * Math.cos((i * 2 * Math.PI) / n)}
			text-anchor="middle"
		>
			{w.kurz ?? w.name}
		</text>
	{/each}
</svg>

<style>
	.netz {
		display: block;
		width: 100%;
		max-width: 420px;
		margin: 0 auto;
	}
	.flaeche {
		fill: color-mix(in srgb, var(--farbe) 30%, transparent);
		stroke: var(--farbe);
		stroke-width: 2;
	}
	text {
		fill: #ffffff;
		font-size: 12px;
		font-weight: 600;
	}
</style>
