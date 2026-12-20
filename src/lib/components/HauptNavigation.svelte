<script>
	// Main navigation (README 4.1.12). On the phone (below 768 px) fixed at the bottom of the screen like
	// in the clickable prototype, with icon, visible label and the active item marked; on the desktop at
	// the top and sticky. The space below the content and the sticky action bar of a unit sit above it
	// (--nav-unten in app.css), the iPhone home indicator below it (safe-area-inset-bottom).
	// Paket 08: "Team" is reached from "Woche" and "Mehr", so the bar keeps four items.
	import { page } from '$app/state';

	// Simple line icons (24 × 24), decorative: the label names the item
	const ICONS = {
		woche: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
		verlauf: 'M5 20V11M10 20V6M15 20v-9M20 20V9M3 20h18',
		profil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
		mehr: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z'
	};

	const PUNKTE = [
		{
			href: '/',
			text: 'Woche',
			icon: ICONS.woche,
			aktiv: (p) => p === '/' || p.startsWith('/einheiten') || p.startsWith('/woche')
		},
		{
			href: '/fortschritt',
			text: 'Verlauf',
			icon: ICONS.verlauf,
			aktiv: (p) => p.startsWith('/fortschritt')
		},
		{ href: '/profil', text: 'Profil', icon: ICONS.profil, aktiv: (p) => p.startsWith('/profil') },
		{
			href: '/mehr',
			text: 'Mehr',
			icon: ICONS.mehr,
			aktiv: (p) => ['/mehr', '/kabine', '/team', '/uebungen'].some((s) => p.startsWith(s))
		}
	];

	let pfad = $derived(page.url.pathname);
</script>

<nav class="hauptnavigation" aria-label="Hauptnavigation">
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
		background: rgb(8 20 42 / 0.97);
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
		background: #122e57;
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
			padding-bottom: env(safe-area-inset-bottom);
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
