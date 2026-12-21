<script>
	// Paket 16: navigation of the trainer area like the prototype (Übersicht | Planung | Aufstellung | Live).
	// Trainer and co-trainer see the same; the role is shown next to it. The player navigation
	// (Heute | Training | Team | Profil) stays as it is.
	import { page } from '$app/state';

	let { rolle = null } = $props();

	const PUNKTE = [
		{ href: '/trainer', text: 'Übersicht', pfade: ['/trainer', '/trainer/einsaetze'] },
		{ href: '/trainer/woche', text: 'Planung', pfade: ['/trainer/woche'] },
		{
			href: '/trainer/aufstellung',
			text: 'Aufstellung',
			pfade: ['/trainer/aufstellung', '/trainer/team']
		},
		{ href: '/trainer/live', text: 'Live', pfade: ['/trainer/live'] }
	];

	const aktiv = (p, pfad) =>
		p.pfade.some((x) => pfad === x || (x !== '/trainer' && pfad.startsWith(`${x}/`)));
</script>

<nav class="trainer-nav" aria-label="Trainer-Bereich">
	<ul>
		{#each PUNKTE as p (p.href)}
			<li>
				<a href={p.href} aria-current={aktiv(p, page.url.pathname) ? 'page' : undefined}>
					{p.text}
				</a>
			</li>
		{/each}
	</ul>
	{#if rolle}
		<p class="rolle">Angemeldet als {rolle}</p>
	{/if}
</nav>

<style>
	.trainer-nav {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0.25rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		border-radius: var(--radius);
		background: var(--weiss);
		border: 1px solid var(--rand);
	}
	li {
		flex: 1 1 auto;
		min-width: 0;
	}
	a {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		padding: 0.3rem 0.2rem;
		border-radius: var(--radius-klein);
		color: var(--text);
		font-weight: 700;
		font-size: var(--schrift-klein);
		text-align: center;
		text-decoration: none;
	}
	a:hover {
		text-decoration: underline;
	}
	a[aria-current='page'] {
		background: var(--akzent-text);
		color: #04101f;
	}
	.rolle {
		margin: 0;
		font-size: var(--schrift-klein);
		color: var(--text-leise);
	}
</style>
