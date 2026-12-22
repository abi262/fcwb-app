<script>
	// Collectible card of one jersey (Kabine, Trikot-Show). Square image, never cropped.
	// gesperrt: silhouette with a lock text and the condition (Paket 15).
	// Paket 15: a locked kit is shown as a silhouette of the figure in that kit (the kit photos have an
	// opaque background, so a CSS filter would only give a black square).
	// Since 21.12.2026 the kit photos are LOCAL only (static/lokal/fcwb/kits/, rights not cleared): the public
	// version always draws the kit as SVG figure (goalkeepers in black for E and D). Only `npm run dev` on
	// this computer tries the local photo first and falls back to the drawing when it is missing.
	import { dev } from '$app/environment';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';

	// figur (Paket 21): the player sees every kit on the own figure
	let {
		rang,
		bild = rang.kit,
		gesperrt = false,
		gross = false,
		hinweis = '',
		figur = 'f1'
	} = $props();

	let figurKit = $derived(rang.torwartKit && bild === rang.torwartKit ? `TW-${rang.id}` : rang.id);
	let bildFehlt = $state(false);
</script>

<figure class="trikot-karte" class:gesperrt class:gross style="--rangfarbe: {rang.farbe}">
	<div class="bildrahmen">
		{#if gesperrt}
			<div class="silhouette">
				<CharakterFigur
					{figur}
					kit={rang.id}
					silhouette
					effekte={0}
					beschreibung="Trikot {rang.name}, gesperrt (Silhouette)"
				/>
			</div>
		{:else if dev && !bildFehlt}
			<img
				src={bild}
				alt="Trikot {rang.name}"
				width="512"
				height="512"
				loading="lazy"
				onerror={() => (bildFehlt = true)}
			/>
			<span class="glanz" aria-hidden="true"></span>
		{:else}
			<div class="figur-kit" data-kit={figurKit}>
				<CharakterFigur {figur} kit={figurKit} effekte={0} beschreibung="Trikot {rang.name}" />
			</div>
			<span class="glanz" aria-hidden="true"></span>
		{/if}
	</div>
	<figcaption>
		<span class="rang">{rang.id}</span>
		<span class="name">{rang.name}</span>
		<span class="status">{gesperrt ? `🔒 Gesperrt · ab ${rang.ab} Punkten` : hinweis}</span>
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
		background: linear-gradient(160deg, var(--blau-tief), #0c2547);
		border: 2px solid var(--rangfarbe);
		color: var(--auf-farbe);
	}
	.bildrahmen {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius-klein);
		aspect-ratio: 1 / 1;
		background: #0a1d38;
	}
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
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
	.figur-kit :global(svg),
	.silhouette :global(svg) {
		height: 92%;
		width: auto;
		filter: drop-shadow(0 0 4px var(--rangfarbe));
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
	.gesperrt .glanz {
		display: none;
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
