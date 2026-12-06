<script>
	// Level, total XP, progress to the next level and weekly streak (README 4.1.1).
	// Shows personal progress only: no ranking, no comparison, no loss warning.
	// belohnung: reward for the unit just completed ({ xp, aufstieg, abzeichen }), shown at the top
	// of the card so it is visible right after the action without scrolling.
	let { level, serie, xpWoche = null, belohnung = null, mitLink = true } = $props();

	let serieText = $derived(
		serie.wochen === 0
			? 'Serie: neue Serie startet mit 2 Einheiten pro Woche'
			: `Serie: ${serie.wochen} ${serie.wochen === 1 ? 'Woche' : 'Wochen'} mit mind. 2 Einheiten`
	);
	let fehlt = $derived(level.naechstes ? level.naechstes.ab - level.xp : 0);
</script>

<section class="karte level" aria-labelledby="level-titel">
	<p class="label-klein">Dein Level</p>
	<h2 id="level-titel">Level {level.nr} · {level.name}</h2>

	{#if belohnung}
		<div class="belohnung" class:aufstieg={belohnung.aufstieg}>
			<span class="pokal" aria-hidden="true">🏆</span>
			<div>
				<p class="bonus">+{belohnung.xp} XP für dein Training</p>
				{#if belohnung.aufstieg}
					<p class="feier">
						Wow, du bist aufgestiegen! Jetzt Level {belohnung.aufstieg.nr} «{belohnung.aufstieg
							.name}»
					</p>
				{/if}
				{#each belohnung.abzeichen as name (name)}
					<p class="abzeichen">Neues Abzeichen: «{name}»</p>
				{/each}
			</div>
		</div>
	{/if}

	{#if level.naechstes}
		<div
			class="balken"
			role="progressbar"
			aria-label={`Fortschritt bis Level ${level.naechstes.nr}`}
			aria-valuemin={level.ab}
			aria-valuemax={level.naechstes.ab}
			aria-valuenow={level.xp}
			aria-valuetext={`${level.xp} von ${level.naechstes.ab} XP`}
		>
			<div class="fuellung" style="width: {level.prozent}%"></div>
		</div>
	{/if}
	<p class="zahl">
		<strong>{level.xp} XP gesamt</strong>{#if xpWoche !== null}<span class="leise">
				{` · diese Woche +${xpWoche} XP`}
			</span>{/if}
	</p>
	{#if level.naechstes}
		<p class="zahl">Noch {fehlt} XP bis Level {level.naechstes.nr} «{level.naechstes.name}»</p>
	{:else}
		<p class="zahl">Höchstes Level erreicht</p>
	{/if}

	<p class="serie">
		{serieText}{#if serie.pause}<span class="leise"> · Pause diese Woche</span>{/if}
	</p>

	{#if mitLink}
		<a class="mehr" href="/fortschritt">Mein Fortschritt und Abzeichen</a>
	{/if}
</section>

<style>
	.level {
		border-left: 5px solid var(--gelb);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	h2 {
		margin: 0;
	}
	.balken {
		height: 10px;
		background: var(--rand);
		border-radius: 999px;
		overflow: hidden;
	}
	.fuellung {
		height: 100%;
		background: var(--blau);
		border-radius: 999px;
		transition: width 0.3s ease;
	}
	.zahl,
	.serie {
		margin: 0;
		font-size: 0.95rem;
	}
	.leise {
		color: var(--text-leise);
	}
	.belohnung {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.6rem 0.8rem;
		background: var(--gruen-hell);
		border: 1px solid var(--gruen);
		border-radius: var(--radius);
	}
	.belohnung p {
		margin: 0;
	}
	.pokal {
		font-size: 2rem;
		line-height: 1;
	}
	.bonus {
		font-weight: 700;
	}
	.feier {
		font-weight: 700;
		color: var(--gruen);
	}
	/* short "pop" only for people who did not ask for reduced motion */
	@media (prefers-reduced-motion: no-preference) {
		.pokal {
			animation: pop 0.6s ease-out;
		}
		.aufstieg .pokal {
			animation:
				pop 0.6s ease-out,
				wackeln 0.8s ease-in-out 0.6s;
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
	.mehr {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
</style>
