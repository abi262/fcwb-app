<script>
	// Paket 29: the next reward in one sentence with the picture of the jersey that is really next. All
	// numbers come from kabine.js (season points), nothing is calculated here except the bar.
	import Icon from './Icon.svelte';
	import KitBild from './KitBild.svelte';

	let { kabine } = $props();

	let n = $derived(kabine.naechster);
	let prozent = $derived(
		n ? Math.round(((kabine.punkte - kabine.rang.ab) / (n.rang.ab - kabine.rang.ab)) * 100) : 100
	);
</script>

<a class="karte belohnung" href="/kabine">
	<span class="bild">
		<KitBild kit={n?.figurKit ?? n?.rang.id ?? kabine.rang.id} traege klein />
	</span>
	<span class="text">
		<span class="label-klein">{n ? 'Nächste Belohnung' : 'Meine Kabine'}</span>
		{#if n}
			<strong>Noch {n.fehlen} Saisonpunkte bis «{n.rang.name}»</strong>
			<span class="balken" aria-hidden="true"><i style:width="{prozent}%"></i></span>
			<span class="leise">
				Trikot von Rang {n.rang.id} · {kabine.punkte} von {n.rang.ab} Punkten
			</span>
		{:else}
			<strong>Alle acht Trikots freigeschaltet</strong>
			<span class="leise">Höchster Rang {kabine.rang.id} «{kabine.rang.name}»</span>
		{/if}
	</span>
	<span class="pfeil"><Icon name="pfeil" groesse={18} /></span>
</a>

<style>
	.belohnung {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		color: var(--text);
		text-decoration: none;
	}
	.bild {
		flex: none;
		width: 84px;
		border-radius: var(--radius);
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--eis) 24%, transparent),
			transparent 70%
		);
	}
	.text {
		display: flex;
		flex-direction: column;
		flex: 1;
		gap: 0.3rem;
		min-width: 0;
	}
	.label-klein {
		margin: 0;
	}
	strong {
		line-height: 1.25;
	}
	.balken {
		display: block;
	}
	.leise {
		font-size: var(--schrift-klein);
	}
	.pfeil {
		color: var(--text-leise);
	}
	@media (hover: hover) {
		.belohnung:hover {
			border-color: var(--eis);
		}
	}
</style>
