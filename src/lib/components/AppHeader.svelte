<script>
	// Blue header on every page (design variant "Trikot": jersey stripes and the club crest).
	// Optional back link ("← Zur Wochenübersicht"). ueberlappend: extra space at the bottom,
	// so the first card of the weekly overview can overlap the header.
	// aktionHref/aktionText: optional link next to the title, visible without scrolling
	// (finding R1-1: the trainer area was hard to find at the bottom of the page).
	import CharakterFigur from './CharakterFigur.svelte';
	import Vereinsabzeichen from './Vereinsabzeichen.svelte';
	import { dev } from '$app/environment';
	let {
		titel,
		untertitel = '',
		zurueckHref = '',
		zurueckText = '',
		aktionHref = '',
		aktionText = '',
		ueberlappend = false,
		// Paket 21: own figure of the player on the team banner
		figur = 'f6'
	} = $props();
</script>

<header class="app-header" class:ueberlappend>
	<div class="header-inhalt" class:team={titel === 'Team'}>
		{#if titel === 'Team'}<div class="banner" aria-hidden="true">
				<CharakterFigur {figur} ansicht="portrait" effekte={0} />
			</div>{/if}
		<p class="marke">
			{#if dev}<Vereinsabzeichen />{:else}<img
					src="/ardor17/flamme.svg"
					width="38"
					height="38"
					alt="ARDOR XI"
				/>{/if}
			<span>FCWB · 2. Mannschaft · Rückrunde</span>
		</p>
		{#if zurueckHref}
			<a class="zurueck" href={zurueckHref}>← {zurueckText}</a>
		{/if}
		<h1>{titel}</h1>
		<!-- Paket 08.5 (P085-02): greeting and the trainer link share one line, so the header is lower
		     and the next task starts higher; the link stays visible without scrolling (R1-1) -->
		{#if untertitel || aktionHref}
			<div class="unterzeile">
				{#if untertitel}
					<p class="untertitel">{untertitel}</p>
				{/if}
				{#if aktionHref}
					<a class="aktion" href={aktionHref}>{aktionText}</a>
				{/if}
			</div>
		{/if}
	</div>
</header>

<style>
	.team {
		position: relative;
		isolation: isolate;
		background: #051831;
		overflow: hidden;
	}
	.team .marke,
	.team h1,
	.team .unterzeile {
		position: relative;
		width: 64%;
		text-shadow: 0 2px 4px #020a1d;
	}
	.banner {
		position: absolute;
		inset: 0 0 0 auto;
		width: 46%;
		mask-image: linear-gradient(90deg, transparent, black 42%);
		pointer-events: none;
	}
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
		padding-bottom: 3rem;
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
	/* greeting left, trainer link right; wraps on very small phones or with large text */
	.unterzeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--abstand-1) var(--abstand-3);
		margin-top: var(--abstand-1);
	}
	/* compact, but a full 44 px touch target */
	.aktion {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 var(--abstand-3);
		border: 1px solid rgb(255 255 255 / 0.7);
		border-radius: var(--radius-rund);
		background: rgb(7 15 32 / 0.25);
		color: var(--auf-farbe);
		font-size: 0.9rem;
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
	/* Paket 08.5: long German words are hyphenated at syllables («RICHTUNGS-WECHSEL») instead of
	   being cut anywhere; the size shrinks a little on narrow phones */
	h1 {
		font-size: clamp(1.85rem, 9vw, 2.3rem);
		text-shadow: 0 2px 18px rgb(0 0 0 / 0.35);
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.untertitel {
		margin: 0;
	}
</style>
