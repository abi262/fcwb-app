<script>
	// Collectible card of one jersey (Kabine, Trikot-Show). Paket 23: the real kit picture with one crest
	// (KitBild.svelte), large and never cropped. gesperrt: dark outline in the rank colour with the clear
	// condition below; looking at a kit never unlocks it.
	import KitBild from '#lib/components/KitBild.svelte';

	// kit: other picture for the same rank (goalkeeper «TW-E», «TW-D»)
	let { rang, kit = rang.id, gesperrt = false, gross = false, hinweis = '' } = $props();
</script>

<figure class="trikot-karte" class:gesperrt class:gross style="--rangfarbe: {rang.farbe}">
	<div class="bildrahmen">
		<div
			class={gesperrt ? 'silhouette' : 'figur-kit'}
			data-kit={kit}
			role="img"
			aria-label="Trikot {rang.name}{gesperrt ? ', gesperrt' : ''}"
		>
			<KitBild {kit} {gesperrt} traege klein={!gross} />
			{#if gesperrt}
				<svg class="schloss" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<rect x="5" y="11" width="14" height="9" rx="2" />
					<path d="M8 11V8a4 4 0 0 1 8 0v3" />
				</svg>
			{/if}
		</div>
		{#if !gesperrt}<span class="glanz" aria-hidden="true"></span>{/if}
	</div>
	<figcaption>
		<span class="rang">{rang.id}</span>
		<span class="name">{rang.name}</span>
		<span class="status">{gesperrt ? `Gesperrt · ab ${rang.ab} Punkten` : hinweis}</span>
	</figcaption>
</figure>

<style>
	.trikot-karte {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: 0.6rem;
		border-radius: var(--radius);
		background: linear-gradient(160deg, var(--blau-tief), var(--flaeche-tief));
		border: 2px solid var(--rangfarbe);
		color: var(--auf-farbe);
	}
	.bildrahmen {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius-klein);
		aspect-ratio: 1 / 1;
		background: var(--flaeche-tief);
	}
	/* drawn kit (public version): the figure on a glow in the rank colour */
	.figur-kit {
		height: 100%;
		display: grid;
		place-items: center;
		background: radial-gradient(
			circle at 50% 40%,
			color-mix(in srgb, var(--rangfarbe) 45%, transparent),
			transparent 70%
		);
	}
	/* Paket 15: silhouette with a glow in the rank colour; the condition is in the text */
	.silhouette {
		height: 100%;
		display: grid;
		place-items: center;
		background: radial-gradient(
			circle at 50% 45%,
			color-mix(in srgb, var(--rangfarbe) 25%, transparent),
			transparent 65%
		);
	}
	.figur-kit,
	.silhouette {
		position: relative;
		padding: 3%;
	}
	.schloss {
		position: absolute;
		left: 50%;
		top: 52%;
		width: 22%;
		transform: translate(-50%, -50%);
		fill: color-mix(in srgb, var(--hintergrund) 80%, transparent);
		stroke: var(--rangfarbe);
		stroke-width: 1.6;
	}
	/* soft light reflex, switched off for reduced motion */
	.glanz {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			115deg,
			transparent 35%,
			rgba(255, 255, 255, 0.22) 50%,
			transparent 65%
		);
		transform: translateX(-100%);
		animation: glanz 4.5s ease-in-out infinite;
		pointer-events: none;
	}
	@keyframes glanz {
		0%,
		60% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.glanz {
			animation: none;
			display: none;
		}
	}
	figcaption {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.2rem 0.5rem;
	}
	.rang {
		font-weight: 900;
		color: var(--rangfarbe);
	}
	.name {
		font-weight: 800;
	}
	.status {
		flex-basis: 100%;
		font-size: var(--schrift-klein);
	}
	.gross .name,
	.gross .rang {
		font-size: var(--schrift-titel);
	}
</style>
