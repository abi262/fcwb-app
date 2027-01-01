<script>
	// Paket 21/23: season points just earned with the weekly quiz or review, shown once after saving.
	// g: { plus, vorher, nachher, max, naechster } from kabine.js wochenGutschrift()
	let { titel, g, was } = $props();
</script>

<section class="karte gutschrift" aria-labelledby="gutschrift-titel">
	<h2 id="gutschrift-titel">{titel}</h2>
	<p class="plus">+{g.plus} Saisonpunkte</p>
	<p>Dein Stand: {g.vorher} → <strong>{g.nachher} von {g.max}</strong> Saisonpunkten</p>
	<progress aria-label="Saisonpunkte" value={g.nachher} max={g.max}></progress>
	{#if g.naechster}
		<p>Noch {g.naechster.fehlen} Punkte bis zum Trikot «{g.naechster.name}».</p>
	{/if}
	<p class="leise">XP sammelst du mit Trainingsminuten. {was} gibt Saisonpunkte.</p>
</section>

<style>
	.gutschrift {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	h2,
	p {
		margin: 0;
	}
	.gutschrift {
		border: 2px solid var(--eis);
		background: radial-gradient(ellipse at top right, var(--blau-hell), var(--weiss) 70%);
		animation: aufleuchten 0.9s ease-out;
	}
	.plus {
		font-size: 1.7rem;
		font-weight: 900;
		color: var(--eis);
	}
	progress {
		width: 100%;
		height: 10px;
		accent-color: var(--eis);
	}
	@keyframes aufleuchten {
		from {
			box-shadow: 0 0 0 0 var(--eis);
			transform: scale(0.98);
		}
		60% {
			box-shadow: 0 0 28px 2px var(--eis);
		}
	}
	:global(.ohne-bewegung) .gutschrift {
		animation: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.gutschrift {
			animation: none;
		}
	}
</style>
