<script>
	// Mark of the start page. Paket 23: the real ARDOR XI logo; next to it the club crest, which exists only
	// on this computer (never in git or a build), so the public start page shows the logo alone.
	import { dev } from '$app/environment';
	import { WAPPEN_LOKAL } from '#lib/kitBild.js';
	import ArdorMarke from './ArdorMarke.svelte';

	let wappenFehlt = $state(false);
</script>

<p class="logo">
	<ArdorMarke gross verein="FCWB · 2. Mannschaft" />
	{#if dev && !wappenFehlt}
		<img src={WAPPEN_LOKAL} alt="" onerror={() => (wappenFehlt = true)} />
	{/if}
</p>

<style>
	.logo {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.8rem;
		margin: 0;
	}
	img {
		flex: none;
		width: clamp(2.2rem, 11vw, 3.2rem);
		height: auto;
	}
	@media (prefers-reduced-motion: no-preference) {
		:global(.app:not(.ohne-bewegung)) .logo :global(.ardor-marke img) {
			animation: glimmen 1.8s ease-in-out;
		}
	}
	@keyframes glimmen {
		45% {
			filter: drop-shadow(0 0 10px #42ebff);
		}
	}
</style>
