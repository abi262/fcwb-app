<script>
	// Blue header on every page (design variant "Trikot": jersey stripes and the club crest).
	// Optional back link ("← Zur Wochenübersicht"). ueberlappend: extra space at the bottom,
	// so the first card of the weekly overview can overlap the header.
	let {
		titel,
		untertitel = '',
		zurueckHref = '',
		zurueckText = '',
		ueberlappend = false
	} = $props();
</script>

<header class="app-header" class:ueberlappend>
	<div class="header-inhalt">
		<p class="marke">
			<!-- Crest used with the club's permission; decorative, the text names the club -->
			<img class="logo" src="/fcwb-logo.jpg" alt="" width="40" height="40" />
			<span>FCWB · 2. Mannschaft · Rückrunde</span>
		</p>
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
		color: var(--weiss);
		/* jersey stripes on the FCWB blue: dark stripes (light ones would lower the contrast of the
		   white text below 4.5:1); the lightest spot is the FCWB blue itself (4.66:1) */
		background:
			repeating-linear-gradient(115deg, rgba(0, 0, 0, 0.08) 0 14px, transparent 14px 34px),
			linear-gradient(160deg, var(--blau) 0%, var(--blau-tief) 100%);
	}
	.header-inhalt {
		max-width: 520px;
		margin: 0 auto;
		padding: var(--abstand-3) var(--abstand-4) 1.1rem;
	}
	.ueberlappend .header-inhalt {
		padding-bottom: 3.5rem;
	}
	.marke {
		display: flex;
		align-items: center;
		gap: var(--abstand-2);
		margin: 0 0 var(--abstand-2);
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.logo {
		width: 40px;
		height: 40px;
		border-radius: var(--radius-klein);
		object-fit: cover;
		flex: none;
	}
	.zurueck {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--weiss);
		font-weight: 700;
		text-decoration: none;
		margin-bottom: var(--abstand-1);
	}
	.zurueck:hover {
		text-decoration: underline;
	}
	/* On the blue header the dark blue focus ring would be invisible: use white */
	.zurueck:focus-visible {
		outline-color: var(--weiss);
	}
	h1 {
		font-size: var(--schrift-gross);
		font-weight: 850;
		letter-spacing: -0.02em;
	}
	.untertitel {
		margin: var(--abstand-1) 0 0;
	}
</style>
