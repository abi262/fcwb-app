<script>
	// Main navigation (README 4.1.12). On the phone (below 768 px) fixed at the bottom of the screen like
	// in the clickable prototype, with visible labels and the active item marked; on the desktop at the
	// top and sticky. The space below the content and the sticky action bar of a unit sit above it
	// (--nav-unten in app.css), the iPhone home indicator below it (safe-area-inset-bottom).
	import { page } from '$app/state';

	const PUNKTE = [
		{
			href: '/',
			text: 'Woche',
			aktiv: (p) => p === '/' || p.startsWith('/einheiten') || p.startsWith('/woche')
		},
		{ href: '/fortschritt', text: 'Verlauf', aktiv: (p) => p.startsWith('/fortschritt') },
		{ href: '/profil', text: 'Profil', aktiv: (p) => p.startsWith('/profil') },
		{
			href: '/mehr',
			text: 'Mehr',
			aktiv: (p) => ['/mehr', '/kabine', '/team', '/uebungen'].some((s) => p.startsWith(s))
		}
	];

	let pfad = $derived(page.url.pathname);
</script>

<nav class="hauptnavigation" aria-label="Hauptnavigation">
	<ul>
		{#each PUNKTE as punkt (punkt.href)}
			<li>
				<a href={punkt.href} aria-current={punkt.aktiv(pfad) ? 'page' : undefined}>{punkt.text}</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.hauptnavigation {
		position: sticky;
		top: 0;
		z-index: 5;
		background: var(--hintergrund);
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
		min-height: 48px;
		color: var(--text-leise);
		font-weight: 700;
		text-decoration: none;
		border-bottom: 3px solid transparent;
	}
	a:hover {
		color: var(--text);
	}
	a[aria-current='page'] {
		color: var(--text);
		border-bottom-color: var(--gelb);
	}
	a:focus-visible {
		outline-offset: -3px;
	}
	/* Phone: bar at the bottom, the marker of the active item on top of the label */
	@media (max-width: 767px) {
		.hauptnavigation {
			position: fixed;
			top: auto;
			bottom: 0;
			left: 0;
			right: 0;
			z-index: 5;
			border-bottom: 0;
			border-top: 1px solid var(--rand);
			padding-bottom: env(safe-area-inset-bottom);
			box-shadow: 0 -4px 12px rgb(0 0 0 / 0.25);
		}
		a {
			min-height: var(--nav-hoehe);
			border-bottom: 0;
			border-top: 3px solid transparent;
		}
		a[aria-current='page'] {
			border-top-color: var(--gelb);
			background: var(--blau-hell);
		}
	}
</style>
