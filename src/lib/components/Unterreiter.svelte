<script>
	// ARDOR XI (A1): sub-tabs of an area as links (?bereich=…), so every tab has its own URL, works without
	// JavaScript and the browser's back button. The current one has aria-current="page".
	let { reiter, aktiv, label, basis } = $props();
</script>

<nav class="unterreiter" aria-label={label}>
	<ul>
		{#each reiter as r (r.id)}
			<li>
				<a
					href={r.id === reiter[0].id ? basis : `${basis}?bereich=${r.id}`}
					aria-current={r.id === aktiv ? 'page' : undefined}
				>
					{r.text}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.unterreiter {
		overflow-x: auto;
		scrollbar-width: none;
		margin: 0 calc(-1 * var(--abstand-4));
		padding: 0 var(--abstand-4);
	}
	ul {
		display: flex;
		gap: 0.4rem;
		margin: 0;
		padding: 0.1rem 0;
		list-style: none;
	}
	a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.9rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-rund);
		background: #0d1d38;
		color: var(--text-leise);
		font-weight: 700;
		font-size: 0.9rem;
		text-decoration: none;
		white-space: nowrap;
	}
	a[aria-current='page'] {
		background: var(--blau-hell);
		border-color: var(--kante);
		color: var(--eis);
	}
	a:focus-visible {
		outline-offset: -3px;
	}
</style>
