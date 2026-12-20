<script>
	// Paket 08.5 (P085-03): decorative faceted blue crystal for the next task, inspired by the ARDOR XI
	// reference (crystal = potential of every player). It replaces the play triangle, which players read
	// as "play a video" (project feedback 20.12.2026). Always aria-hidden: the text next to it says what
	// the card is. Flat fills only (no gradient ids), so several crystals can share one page.
	let { groesse = 22 } = $props();
</script>

<svg
	class="kristall"
	viewBox="0 0 24 32"
	width={groesse * 0.75}
	height={groesse}
	aria-hidden="true"
	focusable="false"
>
	<polygon points="12,1 3,12 12,15" fill="#9feeff" />
	<polygon points="12,1 21,12 12,15" fill="#d9f8ff" />
	<polygon points="3,12 12,15 12,31" fill="#1f5fd6" />
	<polygon points="21,12 12,15 12,31" fill="#3d8bff" />
	<polygon
		points="12,1 21,12 12,31 3,12"
		fill="none"
		stroke="#48d9ff"
		stroke-width="1.2"
		stroke-linejoin="round"
	/>
	<path d="M8.5 8 L11 5" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.9" />
</svg>

<style>
	.kristall {
		display: block;
		flex: none;
		filter: drop-shadow(0 0 4px rgb(72 217 255 / 0.55));
	}
	/* subtle energy effect: the crystal lights up once when the page appears (no endless loop),
	   only for people who did not ask for reduced motion */
	@media (prefers-reduced-motion: no-preference) {
		.kristall {
			animation: aufleuchten 1.4s ease-out 0.2s 1;
		}
	}
	@keyframes aufleuchten {
		0%,
		100% {
			filter: drop-shadow(0 0 4px rgb(72 217 255 / 0.55));
		}
		45% {
			filter: drop-shadow(0 0 10px rgb(72 217 255 / 0.95));
		}
	}
</style>
