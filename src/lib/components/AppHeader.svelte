<script>
	// Blue header on every page. Optional back link ("← Zur Wochenübersicht").
	let { titel, untertitel = '', zurueckHref = '', zurueckText = '' } = $props();
</script>

<header class="app-header">
	<div class="header-inhalt">
		<p class="marke">FCWB · 2. Mannschaft · Rückrunde</p>
		{#if zurueckHref}
			<a class="zurueck" href={zurueckHref}>← {zurueckText}</a>
		{/if}
		<h1>{titel}</h1>
		{#if untertitel}
			<p class="untertitel">{untertitel}</p>
		{/if}
	</div>
</header>

<style>
	.app-header {
		background: var(--blau);
		color: var(--weiss);
	}
	.header-inhalt {
		max-width: 520px;
		margin: 0 auto;
		padding: 0.9rem 1rem 1.1rem;
	}
	.marke {
		margin: 0 0 0.35rem;
		font-size: 0.8rem;
		/* full white: with opacity 0.9 the small text only reached 4.2:1 on the blue (axe check) */
		letter-spacing: 0.03em;
	}
	.zurueck {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--weiss);
		font-weight: 600;
		text-decoration: none;
		margin-bottom: 0.25rem;
	}
	.zurueck:hover {
		text-decoration: underline;
	}
	/* On the blue header the dark blue focus ring would be invisible: use white */
	.zurueck:focus-visible {
		outline-color: var(--weiss);
	}
	h1 {
		font-size: 1.5rem;
	}
	.untertitel {
		margin: 0.25rem 0 0;
	}
</style>
