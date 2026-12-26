<script>
	// Paket 23: one section of a long trainer page. Closed sections keep the page short; the line shows
	// what is inside and its state. Native <details>, so it works with the keyboard and without JavaScript.
	// A link to #id opens the section (the id is on the heading inside the summary).
	import { onMount } from 'svelte';

	let { id, titel, status = '', wichtig = false, offen = false, children } = $props();
	let element = $state();

	onMount(() => {
		const oeffne = () => {
			if (location.hash === `#${id}` && element) {
				element.open = true;
				element.scrollIntoView({ block: 'start' });
			}
		};
		oeffne();
		addEventListener('hashchange', oeffne);
		return () => removeEventListener('hashchange', oeffne);
	});
</script>

<details class="karte klappe" bind:this={element} open={offen}>
	<summary>
		<h2 {id}>{titel}</h2>
		{#if status}<span class="status" class:wichtig>{status}</span>{/if}
	</summary>
	<section class="inhalt-klappe" aria-labelledby={id}>
		{@render children()}
	</section>
</details>

<style>
	.klappe {
		padding: 0;
		scroll-margin-top: 4rem;
	}
	summary {
		position: relative;
		display: flex;
		flex-wrap: wrap; /* large text: the status moves below the title */
		align-items: center;
		gap: 0.3rem 0.6rem;
		min-height: 56px;
		padding: 0.6rem 40px 0.6rem 1rem;
		list-style: none;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary::after {
		content: '';
		position: absolute;
		top: calc(50% - 6px);
		right: 16px;
		width: 9px;
		height: 9px;
		border: solid var(--eis);
		border-width: 0 2px 2px 0;
		transform: rotate(45deg);
	}
	details[open] > summary::after {
		transform: rotate(-135deg);
	}
	h2 {
		flex: 1 1 8rem;
		min-width: min(8rem, 100%);
		margin: 0;
		font-size: clamp(1rem, 5vw, 1.12rem);
		overflow-wrap: break-word;
	}
	.status {
		flex: 0 1 auto;
		min-width: min-content;
		overflow-wrap: break-word;
		padding: 0.15rem 0.6rem;
		border-radius: var(--radius-rund);
		background: var(--blau-hell);
		color: var(--text);
		font-size: 0.8rem;
		font-weight: 700;
		text-align: center;
	}
	.status.wichtig {
		background: #4a3608;
		color: #ffe39b;
	}
	.inhalt-klappe {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 0.2rem 1rem 1rem;
	}
	@media (prefers-reduced-motion: no-preference) {
		summary::after {
			transition: transform 0.18s;
		}
	}
</style>
