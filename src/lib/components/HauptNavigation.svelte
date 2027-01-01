<script>
	// Main navigation (README 4.1.12). On the phone (below 768 px) fixed at the bottom of the screen like
	// in the clickable prototype, with icon, visible label and the active item marked; on the desktop at
	// the top and sticky. The space below the content and the sticky action bar of a unit sit above it
	// (--nav-unten in app.css), the iPhone home indicator or the Netlify badge below it (--nav-rand-unten).
	// ARDOR XI (A1, brief of 21.12.2026): Heute · Training · Team · Profil. The earlier pages stay at their
	// URLs and belong to one of the four areas: Verlauf, Kabine and the settings ("Mehr") to Profil,
	// the exercise library to Training, the schedule to Team.
	import { page } from '$app/state';
	import { ICON_PFADE } from '#lib/components/icons.js';
	import { navHoeheMelden } from '#lib/navHoehe.js';

	const beginntMit = (p, liste) => liste.some((s) => p === s || p.startsWith(`${s}/`));

	const PUNKTE = [
		{
			href: '/',
			text: 'Heute',
			icon: ICON_PFADE.heute,
			aktiv: (p) => p === '/' || beginntMit(p, ['/einheiten', '/woche'])
		},
		{
			href: '/training',
			text: 'Training',
			icon: ICON_PFADE.training,
			aktiv: (p) => beginntMit(p, ['/training', '/uebungen'])
		},
		{ href: '/team', text: 'Team', icon: ICON_PFADE.team, aktiv: (p) => beginntMit(p, ['/team']) },
		{
			href: '/profil',
			text: 'Profil',
			icon: ICON_PFADE.profil,
			aktiv: (p) =>
				beginntMit(p, ['/profil', '/fortschritt', '/kabine', '/mehr', '/hilfe', '/trainer'])
		}
	];

	let pfad = $derived(page.url.pathname);
</script>

<nav class="hauptnavigation" aria-label="Hauptnavigation" {@attach navHoeheMelden}>
	<ul>
		{#each PUNKTE as punkt (punkt.href)}
			<li>
				<a href={punkt.href} aria-current={punkt.aktiv(pfad) ? 'page' : undefined}>
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
						<path d={punkt.icon} />
					</svg>
					<span>{punkt.text}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.hauptnavigation {
		position: sticky;
		top: 0;
		z-index: 5;
		background: color-mix(in srgb, var(--hintergrund) 97%, transparent);
		border-bottom: 1px solid var(--rand-leicht);
	}
	ul {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		max-width: 520px;
		margin: 0 auto;
		padding: 0 var(--abstand-2);
		list-style: none;
	}
	a {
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
		transition:
			background-color var(--dauer-kurz) ease,
			color var(--dauer-kurz) ease;
	}
	a:active {
		background: var(--blau-hell);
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
	a:hover {
		color: var(--text);
	}
	a[aria-current='page'] {
		color: var(--eis);
		background: var(--flaeche);
		border-bottom-color: var(--eis);
	}
	a:focus-visible {
		outline-offset: -3px;
	}
	/* Phone: bar at the bottom, icon above the label, the marker of the active item on top */
	@media (max-width: 767px) {
		.hauptnavigation {
			position: fixed;
			top: auto;
			bottom: 0;
			left: 0;
			right: 0;
			z-index: 5;
			border-bottom: 0;
			border-top: 1px solid var(--rand-leicht);
			padding-bottom: var(--nav-rand-unten);
			box-shadow: 0 -4px 16px rgb(0 0 0 / 0.35);
		}
		ul {
			padding: 0.3rem var(--abstand-1) 0.3rem;
			gap: 0.2rem;
		}
		a {
			flex-direction: column;
			gap: 0.15rem;
			min-height: calc(var(--nav-hoehe) - 0.6rem);
			font-size: 0.72rem;
			border-bottom: 0;
			border-top: 3px solid transparent;
			border-radius: 10px;
		}
		a[aria-current='page'] {
			border-top-color: transparent;
		}
	}
</style>
