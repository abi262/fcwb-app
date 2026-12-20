<script>
	// Collectible card of one jersey (Kabine, Trikot-Show). Square image, never cropped.
	// gesperrt: shown dimmed with a lock text; the image stays visible (preview is allowed).
	let { rang, bild = rang.kit, gesperrt = false, gross = false, hinweis = '' } = $props();
</script>

<figure class="trikot-karte" class:gesperrt class:gross style="--rangfarbe: {rang.farbe}">
	<div class="bildrahmen">
		<img src={bild} alt="Trikot {rang.name}" width="512" height="512" loading="lazy" />
		<span class="glanz" aria-hidden="true"></span>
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
	.gesperrt img {
		filter: grayscale(0.7) brightness(0.6);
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
