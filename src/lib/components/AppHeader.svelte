<script>
	// Blue header on every page (design variant "Trikot": jersey stripes and the club crest).
	// Optional back link ("← Zur Wochenübersicht"). ueberlappend: extra space at the bottom,
	// so the first card of the weekly overview can overlap the header.
	// aktionHref/aktionText: optional link next to the title, visible without scrolling
	// (finding R1-1: the trainer area was hard to find at the bottom of the page).
	let {
		titel,
		untertitel = '',
		zurueckHref = '',
		zurueckText = '',
		aktionHref = '',
		aktionText = '',
		ueberlappend = false
	} = $props();
</script>

<header class="app-header" class:ueberlappend>
	<div class="header-inhalt">
		<p class="marke">
			<!-- Crest used with the club's permission; decorative, the text names the club.
			     Since 4.1.5 the PNG delivered by the club contact (whole crest, original aspect ratio);
			     the former static/fcwb-logo.jpg stays in the repository as the original. -->
			<img class="logo" src="/fcwb/vereinswappen.png" alt="" width="40" height="40" />
			<span>FCWB · 2. Mannschaft · Rückrunde</span>
		</p>
		{#if zurueckHref}
			<a class="zurueck" href={zurueckHref}>← {zurueckText}</a>
		{/if}
		<div class="titelzeile">
			<h1>{titel}</h1>
			{#if aktionHref}
				<a class="aktion" href={aktionHref}>{aktionText}</a>
			{/if}
		</div>
		{#if untertitel}
			<p class="untertitel">{untertitel}</p>
		{/if}
	</div>
</header>

<style>
	.app-header {
		color: var(--auf-farbe);
		/* jersey stripes on the FCWB blue: dark stripes (light ones would lower the contrast of the
		   white text below 4.5:1); the lightest spot is the FCWB blue itself (4.66:1) */
		background:
			repeating-linear-gradient(115deg, rgba(0, 0, 0, 0.1) 0 14px, transparent 14px 34px),
			linear-gradient(160deg, var(--blau) 0%, var(--blau-tief) 78%);
		border-bottom: 1px solid var(--rand-leicht);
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
		object-fit: contain;
		flex: none;
	}
	.zurueck {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--auf-farbe);
		font-weight: 700;
		text-decoration: none;
		margin-bottom: var(--abstand-1);
	}
	.zurueck:hover {
		text-decoration: underline;
	}
	/* wraps below the title on very small phones */
	.titelzeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--abstand-1) var(--abstand-3);
	}
	.aktion {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 var(--abstand-3);
		border: 2px solid var(--auf-farbe);
		border-radius: var(--radius);
		color: var(--auf-farbe);
		font-weight: 700;
		text-decoration: none;
	}
	.aktion:hover {
		text-decoration: underline;
	}
	/* On the blue header the dark blue focus ring would be invisible: use white */
	.aktion:focus-visible,
	.zurueck:focus-visible {
		outline-color: var(--auf-farbe);
	}
	/* Title like the prototype (font from app.css): large italic capitals */
	h1 {
		font-size: 2.3rem;
		text-shadow: 0 2px 18px rgb(0 0 0 / 0.35);
		overflow-wrap: anywhere;
	}
	.untertitel {
		margin: var(--abstand-1) 0 0;
	}
</style>
