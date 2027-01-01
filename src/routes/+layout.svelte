<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import { navigating, page } from '$app/state';
	import HauptNavigation from '#lib/components/HauptNavigation.svelte';
	import TrainerNavigation from '#lib/components/TrainerNavigation.svelte';
	import { frueheEingabenZurueck } from '#lib/frueheEingaben.js';

	let { data, children } = $props();
	// the layout is mounted last: all fields of the page are ready
	onMount(() => void frueheEingabenZurueck());

	// no navigation while choosing a player: the other pages need a selected player.
	// Paket 14: «Das Erwachen» is a full-screen scene; «Später» and the ARDOR XI mark lead back.
	let mitNavigation = $derived(
		!['/wer-bist-du', '/erwachen', '/einfuehrung', '/demo'].some((p) =>
			page.url.pathname.startsWith(p)
		)
	);
	// Paket 21: one navigation at a time; the trainer area has its own with a way back to the player view
	let trainerNav = $derived(
		Boolean(data.trainerName) &&
			/^\/trainer(\/|$)/.test(page.url.pathname) &&
			page.url.pathname !== '/trainer/anmelden'
	);
</script>

<!-- Loading state: thin bar at the top while the next page loads (only visible after 150 ms,
     so fast page changes do not flicker) -->
{#if navigating.to}
	<!-- Visual only: screen readers announce the new page title anyway -->
	<div class="ladebalken" aria-hidden="true"></div>
{/if}

<div class="app" class:ohne-bewegung={data.ohneBewegung} class:mit-navigation={mitNavigation}>
	{#if trainerNav}
		<TrainerNavigation rolle={data.trainerName} />
	{:else if mitNavigation}
		<HauptNavigation />
	{/if}
	{@render children()}
</div>

<style>
	.ladebalken {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 10;
		height: 4px;
		background: var(--balken-verlauf);
		transform-origin: left;
		opacity: 0;
		animation:
			einblenden 0s linear 150ms forwards,
			laden 1.5s ease-out 150ms forwards;
	}
	@keyframes einblenden {
		to {
			opacity: 1;
		}
	}
	@keyframes laden {
		from {
			transform: scaleX(0.1);
		}
		to {
			transform: scaleX(0.9);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ladebalken {
			animation: einblenden 0s linear 150ms forwards;
		}
	}
</style>
