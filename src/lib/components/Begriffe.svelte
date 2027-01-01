<script>
	// Paket 29: the explanation of XP, Level, Rang, Saisonpunkte and OVR, reachable where the values are
	// shown. Native <details>: works with the keyboard and without JavaScript. One source: ZahlenErklaert.
	import ZahlenErklaert from './ZahlenErklaert.svelte';

	let { titel = 'Was bedeuten Level, Rang und OVR?' } = $props();
</script>

<details class="begriffe">
	<summary>{titel}</summary>
	<div class="text"><ZahlenErklaert /></div>
</details>

<style>
	.begriffe {
		position: relative;
		font-size: 0.88rem;
	}
	summary {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
		list-style: none;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary::before {
		content: '?';
		display: grid;
		place-items: center;
		flex: none;
		width: 1.35rem;
		height: 1.35rem;
		border: 1.5px solid currentcolor;
		border-radius: 50%;
		font-size: 0.8rem;
		font-weight: 800;
	}
	.text {
		margin-bottom: 0.4rem;
		padding: 0.2rem 0.8rem 0.8rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
</style>
