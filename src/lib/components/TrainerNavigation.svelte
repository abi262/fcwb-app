<script>
	// Paket 16/21/23: the only navigation in the trainer area, one item per area (trainerbereich.js). Placed
	// by the layout like the player navigation: fixed at the bottom on the phone, sticky on the desktop.
	// The line above the content shows the role, the way back to the player view and the sign-out.
	import { page } from '$app/state';
	import { ICON_PFADE } from '#lib/components/icons.js';
	import { navHoeheMelden } from '#lib/navHoehe.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { rolle } = $props();

	const PUNKTE = [
		{ id: 'uebersicht', href: '/trainer', text: 'Übersicht', icon: ICON_PFADE.heute, pfade: [] },
		{
			id: 'planung',
			href: '/trainer?bereich=planung',
			text: 'Planung',
			icon: ICON_PFADE.kalender,
			pfade: ['/trainer/woche', '/trainer/neu', '/trainer/videos']
		},
		{
			id: 'mannschaft',
			href: '/trainer?bereich=mannschaft',
			text: 'Mannschaft',
			icon: ICON_PFADE.team,
			pfade: ['/trainer/team', '/trainer/spieler']
		},
		{
			id: 'spieltag',
			href: '/trainer?bereich=spieltag',
			text: 'Spieltag',
			icon: ICON_PFADE.spiel ?? ICON_PFADE.uhr,
			pfade: ['/trainer/aufstellung', '/trainer/live']
		},
		{
			id: 'organisation',
			href: '/trainer?bereich=organisation',
			text: 'Organisation',
			icon: ICON_PFADE.haken,
			pfade: ['/trainer/einsaetze']
		}
	];
	// switch between the two tools of a match day, the chosen game stays
	const SPIELTAG = [
		{ href: '/trainer/aufstellung', text: 'Aufstellung' },
		{ href: '/trainer/live', text: 'Live' }
	];

	// always exactly one active item: every other trainer page belongs to the overview
	let pfad = $derived(page.url.pathname);
	let aktiv = $derived(
		(pfad === '/trainer'
			? PUNKTE.find((p) => p.id === page.data.bereich)
			: PUNKTE.find((p) => p.pfade.some((x) => pfad === x || pfad.startsWith(`${x}/`)))) ??
			(pfad.endsWith('/bearbeiten') ? PUNKTE[1] : PUNKTE[0])
	);
	// the chosen game stays when changing between line-up and live
	let spiel = $derived(page.url.searchParams.get('spiel'));
	const ziel = (p) => (spiel ? `${p.href}?spiel=${encodeURIComponent(spiel)}` : p.href);
</script>

<nav class="trainer-nav" aria-label="Trainer-Bereich" {@attach navHoeheMelden}>
	<ul>
		{#each PUNKTE as p (p.href)}
			<li>
				<a href={p.href} aria-current={p === aktiv ? 'page' : undefined}>
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={p.icon} /></svg>
					<span>{p.text}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>
<section class="rolle" aria-label="Anmeldung">
	<p>Angemeldet als {rolle}</p>
	<div>
		<a href="/">Zur Spieleransicht</a>
		<form method="POST" action="/trainer/anmelden?/abmelden" {@attach sperreBeimSenden()}>
			<button type="submit">Abmelden</button>
		</form>
	</div>
</section>
{#if SPIELTAG.some((s) => s.href === pfad)}
	<nav class="spieltag" aria-label="Spieltag">
		{#each SPIELTAG as s (s.href)}
			<a href={ziel(s)} aria-current={s.href === pfad ? 'page' : undefined}>{s.text}</a>
		{/each}
	</nav>
{/if}

<style>
	.spieltag {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem;
		max-width: 520px;
		margin: 0 auto;
		padding: 0 var(--abstand-4) 0.6rem;
	}
	.spieltag a {
		border: 1px solid var(--rand);
		border-radius: 12px;
	}
	.spieltag a[aria-current='page'] {
		border-bottom-color: var(--eis);
	}
	.trainer-nav {
		position: sticky;
		top: 0;
		z-index: 5;
		background: color-mix(in srgb, var(--hintergrund) 97%, transparent);
		border-bottom: 1px solid var(--rand-leicht);
	}
	ul {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		max-width: 520px;
		margin: 0 auto;
		padding: 0 var(--abstand-2);
		list-style: none;
	}
	nav a {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 48px;
		color: var(--text-leise);
		font-weight: 700;
		text-decoration: none;
		border-bottom: 3px solid transparent;
		border-radius: 10px 10px 0 0;
	}
	nav a:hover {
		color: var(--text);
	}
	nav a[aria-current='page'] {
		color: var(--eis);
		background: var(--flaeche);
		border-bottom-color: var(--eis);
	}
	nav a:focus-visible {
		outline-offset: -3px;
	}
	svg {
		width: 19px;
		height: 19px;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.9;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.rolle,
	.rolle div {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 0.6rem;
	}
	.rolle {
		max-width: 520px;
		margin: 0 auto;
		padding: 0 var(--abstand-4);
		font-size: var(--schrift-klein);
		color: var(--text-leise);
	}
	.rolle p,
	.rolle form {
		margin: 0;
	}
	.rolle a,
	.rolle button {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--akzent-text);
		font: inherit;
		font-weight: 700;
		text-decoration: underline;
		cursor: pointer;
	}
	/* five long labels next to their icons need more room than the player navigation */
	@media (min-width: 768px) {
		.trainer-nav ul {
			max-width: 760px;
		}
	}
	@media (max-width: 767px) {
		.trainer-nav {
			position: fixed;
			top: auto;
			bottom: 0;
			left: 0;
			right: 0;
			border-bottom: 0;
			border-top: 1px solid var(--rand-leicht);
			padding-bottom: env(safe-area-inset-bottom);
			box-shadow: 0 -4px 16px rgb(0 0 0 / 0.35);
		}
		/* width by label, not five equal columns: with a wide system font «Organisation» broke inside the word */
		.trainer-nav ul {
			display: flex;
			padding: 0.3rem var(--abstand-1);
			gap: 0.2rem;
		}
		.trainer-nav li {
			flex: 1 1 auto;
			min-width: 0;
		}
		.trainer-nav a {
			flex-direction: column;
			gap: 0.15rem;
			min-height: calc(var(--nav-hoehe) - 0.6rem);
			font-size: clamp(0.6rem, 2.9vw, 0.72rem);
			overflow-wrap: anywhere;
			text-align: center;
			hyphens: auto;
			border-bottom: 0;
			border-radius: 10px;
		}
	}
</style>
