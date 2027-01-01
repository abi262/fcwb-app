<script>
	// Paket 14/15: geometric seal of a character type, same geometry as the draft Erwachen.html:
	// a star of `ecken` corners (5 + type number) inside two rings, a crystal diamond in the middle.
	// `stufe` adds the rings of higher kit stages (draft: from stage 4 an inner ring, from 5 a star).
	// Always decorative: the text next to it names the type.
	let { ecken = 5, farbe = '#6eeaff', stufe = 0, groesse = null, zeichnen = false } = $props();

	let punkte = $derived(
		Array.from({ length: ecken }, (_, j) => {
			const r = (j * 2 * Math.PI) / ecken;
			return [100 + 76 * Math.sin(r), 100 - 76 * Math.cos(r)].map((v) => v.toFixed(1)).join(',');
		})
	);
	let linien = $derived(
		punkte.map(
			(p, j) => `M${p} L${punkte[(j + 2 + (stufe % 3)) % ecken]} L${punkte[(j + 1) % ecken]}`
		)
	);
</script>

<svg
	class="siegel"
	class:zeichnen
	viewBox="0 0 200 200"
	aria-hidden="true"
	focusable="false"
	fill="none"
	stroke="currentColor"
	stroke-width="1.6"
	style:color={farbe}
	style:width={groesse}
>
	{#if stufe >= 4}<circle cx="100" cy="100" r="85" />{/if}
	{#if stufe >= 5}<path d="M100 31L117 80L168 100L117 120L100 169L83 120L32 100L83 80Z" />{/if}
	<circle cx="100" cy="100" r="91" />
	<circle cx="100" cy="100" r="77" />
	{#each linien as d (d)}<path {d} />{/each}
	<path fill="#08162b" d="M100 58 130 100 100 142 70 100Z" />
	<path fill="currentColor" d="M100 78 113 100 100 122 87 100Z" />
</svg>

<style>
	.siegel {
		display: block;
		width: 100%;
		filter: drop-shadow(0 0 5px currentColor);
	}
	@media (prefers-reduced-motion: no-preference) {
		.zeichnen :global(path),
		.zeichnen :global(circle) {
			stroke-dasharray: 600;
			stroke-dashoffset: 600;
			animation: ziehen 1.6s ease-out forwards;
		}
	}
	@keyframes ziehen {
		to {
			stroke-dashoffset: 0;
		}
	}
</style>
