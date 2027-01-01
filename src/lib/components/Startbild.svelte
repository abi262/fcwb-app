<script>
	// Paket 22: motif of the start page (approved variant D, KI draft chosen by the project owner). The
	// picture is only cut and optimised, never redrawn; the two light layers are the cyan parts of the
	// same picture. Order on entry: eye light, light impulse, aura. Everything ends after 5 seconds and
	// the end state is the plain picture, which is also what people with reduced motion see at once.
	const PARTIKEL = [
		[16, 78, 1.1, 3.2],
		[30, 88, 1.7, 3.0],
		[62, 90, 1.3, 3.4],
		[78, 72, 1.9, 2.9],
		[88, 84, 1.5, 3.3],
		[8, 60, 2.1, 2.7]
	];
</script>

<div class="motiv" aria-hidden="true">
	<div class="bild">
		<img
			src="/ardor22/start-spieler.webp"
			alt=""
			width="852"
			height="1052"
			fetchpriority="high"
			decoding="async"
		/>
		<img class="licht augen" src="/ardor22/start-augen.webp" alt="" width="320" height="395" />
		<img class="licht aura" src="/ardor22/start-aura.webp" alt="" width="320" height="395" />
		<svg viewBox="0 -26 852 1052" focusable="false">
			<!-- traces of the picture: from the eye upwards, and the energy trail on the lower right -->
			<path
				class="impuls"
				pathLength="100"
				d="M512 392C560 350 620 320 668 282 720 240 790 170 756 148 720 136 668 158 640 190"
			/>
			<path class="impuls zwei" pathLength="100" d="M640 914 852 782" />
		</svg>
	</div>
	{#each PARTIKEL as [x, y, start, dauer], i (i)}
		<span
			class="partikel"
			style:left="{x}%"
			style:top="{y}%"
			style:--start="{start}s"
			style:--dauer="{dauer}s"
		></span>
	{/each}
</div>

<style>
	.motiv {
		position: relative;
		container-type: size;
		overflow: hidden;
		mask-image: linear-gradient(transparent, #000 6%, #000 72%, transparent);
	}
	/* On low screens the picture gets smaller instead of losing the chin: at least 3/4 of its height
	   (head and shoulders) stay visible; the sides then fade into the night blue */
	.bild {
		--breite: min(100cqw, 112cqh);
		--rand: clamp(0px, (100cqw - var(--breite)) / 2, 3rem);
		position: relative;
		width: var(--breite);
		aspect-ratio: 852 / 1052;
		margin: 0 auto;
		mask-image: linear-gradient(
			90deg,
			transparent,
			#000 var(--rand),
			#000 calc(100% - var(--rand)),
			transparent
		);
	}
	img,
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.licht {
		opacity: 0;
		mix-blend-mode: screen;
	}
	.impuls {
		fill: none;
		stroke: #d9fdff;
		stroke-width: 7;
		stroke-linecap: round;
		stroke-dasharray: 14 120;
		stroke-dashoffset: 15;
		opacity: 0;
	}
	.partikel {
		position: absolute;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: #a9f6ff;
		box-shadow: 0 0 8px 2px rgb(66 235 255 / 0.7);
		opacity: 0;
	}
	/* one soft rise and fall each, no loop, no blinking; delays only count while motion is allowed */
	@media (prefers-reduced-motion: no-preference) {
		:global(.app:not(.ohne-bewegung)) .augen {
			animation: leuchten 1.5s ease-in-out 0.25s;
		}
		:global(.app:not(.ohne-bewegung)) .impuls {
			animation: laufen 1.2s ease-in-out 0.7s;
		}
		:global(.app:not(.ohne-bewegung)) .impuls.zwei {
			animation-delay: 1.6s;
		}
		:global(.app:not(.ohne-bewegung)) .aura {
			animation: leuchten 2.4s ease-in-out 1.3s;
		}
		:global(.app:not(.ohne-bewegung)) .partikel {
			animation: schweben var(--dauer) ease-out var(--start);
		}
	}
	@keyframes leuchten {
		45% {
			opacity: 1;
		}
	}
	@keyframes laufen {
		0% {
			stroke-dashoffset: 15;
			opacity: 0;
		}
		25% {
			opacity: 0.9;
		}
		100% {
			stroke-dashoffset: -100;
			opacity: 0;
		}
	}
	@keyframes schweben {
		30% {
			opacity: 0.85;
		}
		100% {
			transform: translateY(-5rem);
			opacity: 0;
		}
	}
</style>
