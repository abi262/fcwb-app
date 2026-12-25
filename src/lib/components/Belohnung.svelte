<script>
	// Reward for the unit just completed (README 4.1.1): XP, level-up and new badges.
	// Shown in the top card of the weekly overview, so it is visible right after the action
	// without scrolling (design "Trikot", 4.1.3; before it was at the top of the level card).
	// belohnung: { xp, saisonpunkte, aufstieg: { nr, name } | null, abzeichen: [names] }
	// ARDOR XI (A3): the celebration can be skipped (it then shrinks to one line); with reduced motion
	// (system or switch in «Einstellungen») there is no animation anyway
	let { belohnung } = $props();
	let kurz = $state(false);
</script>

<section class="belohnung" class:aufstieg={belohnung.aufstieg} class:kurz aria-label="Belohnung">
	<span class="pokal" aria-hidden="true">🏆</span>
	<div class="inhalt-belohnung">
		<p class="bonus">+{belohnung.xp} XP für dein Training</p>
		{#if belohnung.saisonpunkte}
			<p class="saison">+{belohnung.saisonpunkte} Saisonpunkte: Deine Woche zählt.</p>
		{/if}
		{#if !kurz}
			<button type="button" class="ueberspringen" onclick={() => (kurz = true)}>
				Überspringen
			</button>
		{/if}
		{#if belohnung.aufstieg}
			<p class="feier">
				Wow, du bist aufgestiegen! Jetzt Level {belohnung.aufstieg.nr} «{belohnung.aufstieg.name}»
			</p>
		{/if}
		{#each belohnung.abzeichen as name (name)}
			<p class="abzeichen">Neues Abzeichen: «{name}»</p>
		{/each}
	</div>
</section>

<style>
	.saison {
		font-weight: 700;
	}
	.belohnung {
		display: flex;
		align-items: center;
		gap: var(--abstand-3);
		padding: var(--abstand-2) var(--abstand-3);
		background: var(--gruen-hell);
		border: 1px solid var(--gruen);
		border-radius: var(--radius);
	}
	p {
		margin: 0;
	}
	.pokal {
		font-size: 2rem;
		line-height: 1;
	}
	.bonus {
		font-weight: 800;
	}
	.inhalt-belohnung {
		flex: 1;
		min-width: 0;
	}
	.ueberspringen {
		float: right;
		min-height: 44px;
		margin: -0.4rem -0.4rem 0 0.5rem;
		padding: 0 0.6rem;
		border: 0;
		background: none;
		color: var(--akzent-text);
		font: inherit;
		font-size: 0.85rem;
		font-weight: 700;
		text-decoration: underline;
		cursor: pointer;
	}
	.kurz .feier,
	.kurz .abzeichen {
		font-size: 0.85rem;
	}
	.kurz,
	.kurz .pokal {
		animation: none !important;
	}
	.feier {
		font-weight: 800;
		color: var(--gruen);
	}
	/* short "pop" (success animation) only for people who did not ask for reduced motion */
	@media (prefers-reduced-motion: no-preference) {
		.belohnung {
			animation: einblenden var(--dauer-mittel) ease-out;
		}
		.pokal {
			animation: pop 0.6s ease-out;
		}
		.aufstieg .pokal {
			animation:
				pop 0.6s ease-out,
				wackeln 0.8s ease-in-out 0.6s;
		}
	}
	@keyframes einblenden {
		from {
			transform: translateY(-6px);
		}
		to {
			transform: none;
		}
	}
	@keyframes pop {
		0% {
			transform: scale(0.5);
			opacity: 0;
		}
		60% {
			transform: scale(1.2);
			opacity: 1;
		}
		100% {
			transform: scale(1);
		}
	}
	@keyframes wackeln {
		25% {
			transform: rotate(-12deg);
		}
		75% {
			transform: rotate(12deg);
		}
	}
</style>
