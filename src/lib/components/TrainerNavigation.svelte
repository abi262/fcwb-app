<script>
	// Paket 16/21: the only navigation in the trainer area (Übersicht | Planung | Aufstellung | Live). Placed
	// by the layout like the player navigation: fixed at the bottom on the phone, sticky on the desktop.
	// The line above the content shows the role, the way back to the player view and the sign-out.
	import { page } from '$app/state';
	import { ICON_PFADE } from '#lib/components/icons.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { rolle } = $props();

	const PUNKTE = [
		{ href: '/trainer', text: 'Übersicht', icon: ICON_PFADE.heute, pfade: [] },
		{
			href: '/trainer/woche',
			text: 'Planung',
			icon: ICON_PFADE.kalender,
			pfade: ['/trainer/woche']
		},
		{
			href: '/trainer/aufstellung',
			text: 'Aufstellung',
			icon: ICON_PFADE.team,
			pfade: ['/trainer/aufstellung', '/trainer/team'],
			mitSpiel: true
		},
		{
			href: '/trainer/live',
			text: 'Live',
			icon: ICON_PFADE.uhr,
			pfade: ['/trainer/live'],
			mitSpiel: true
		}
	];

	// always exactly one active item: every other trainer page belongs to the overview
	let aktiv = $derived(
		PUNKTE.find((p) =>
			p.pfade.some((x) => page.url.pathname === x || page.url.pathname.startsWith(`${x}/`))
		) ?? PUNKTE[0]
	);
	// the chosen game stays when changing between line-up and live
	let spiel = $derived(page.url.searchParams.get('spiel'));
	const ziel = (p) =>
		p.mitSpiel && spiel ? `${p.href}?spiel=${encodeURIComponent(spiel)}` : p.href;
</script>

<nav class="trainer-nav" aria-label="Trainer-Bereich">
	<ul>
		{#each PUNKTE as p (p.href)}
			<li>
				<a href={ziel(p)} aria-current={p === aktiv ? 'page' : undefined}>
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={p.icon} /></svg>
					<span>{p.text}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>
<div class="rolle">
	<p>Angemeldet als {rolle}</p>
	<div>
		<a href="/">Zur Spieleransicht</a>
		<form method="POST" action="/trainer/anmelden?/abmelden" {@attach sperreBeimSenden()}>
			<button type="submit">Abmelden</button>
		</form>
	</div>
</div>

<style>
	.trainer-nav {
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
		background: #122e57;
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
		ul {
			padding: 0.3rem var(--abstand-1);
			gap: 0.2rem;
		}
		nav a {
			flex-direction: column;
			gap: 0.15rem;
			min-height: calc(var(--nav-hoehe) - 0.6rem);
			font-size: 0.72rem;
			text-align: center;
			hyphens: auto;
			border-bottom: 0;
			border-radius: 10px;
		}
	}
</style>
