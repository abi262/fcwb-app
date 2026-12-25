<script>
	// «Flutlicht im Regen» (Paket 14, new picture in Paket 23): stadium tunnel, rain, floodlights and the wet
	// pitch. The figure is an anonymous outline without face, name or number, so the own character is not
	// revealed before the end of the Erwachen. One public picture for all scenes; always decorative.
	// art: 'cover' (start), 'bild' (story), 'strip' (narrow picture above a question);
	// panel: part of the picture for the strips (0 floodlight, 1 figure, 2 wet pitch)
	let { art = 'cover', panel = 1 } = $props();
	const AUSSCHNITT = ['30% 34%', '50% 44%', '64% 84%'];
</script>

<div class="manga {art}" aria-hidden="true">
	<img
		src="/ardor23/flutlicht.webp"
		alt=""
		width="1000"
		height="720"
		decoding="async"
		style:object-position={art === 'strip' ? AUSSCHNITT[panel] : null}
		style:--gross={panel === 1 ? 1 : 1.35}
	/>
	<span class="regen"></span>
</div>

<style>
	.manga {
		position: relative;
		overflow: hidden;
		height: clamp(230px, 46dvh, 460px);
		margin: 0 calc(-1 * var(--abstand-4)) var(--abstand-3);
		background: #030a18;
		mask-image: linear-gradient(black 80%, transparent);
	}
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 60%;
	}
	.cover {
		height: clamp(280px, 56dvh, 520px);
		margin-bottom: -44px;
	}
	.strip {
		height: clamp(110px, 20dvh, 180px);
		margin: var(--abstand-3) 0;
		border: 1px solid #294764;
		border-radius: 14px;
		mask-image: none;
	}
	.strip img {
		transform: scale(var(--gross));
	}
	.regen {
		position: absolute;
		inset: -20% 0;
		background: repeating-linear-gradient(
			102deg,
			transparent 0 26px,
			rgb(200 240 255 / 0.13) 26px 27px,
			transparent 27px 61px
		);
	}
	@media (prefers-reduced-motion: no-preference) {
		:global(.app:not(.ohne-bewegung)) .regen {
			animation: fallen 0.9s linear infinite;
		}
	}
	@keyframes fallen {
		to {
			transform: translate(-13px, 60px);
		}
	}
</style>
