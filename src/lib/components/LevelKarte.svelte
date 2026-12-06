<script>
	// Level, progress to the next level and weekly streak (README 4.1.1).
	// Shows personal progress only: no ranking, no comparison, no loss warning.
	let { level, serie, mitLink = true } = $props();

	let serieText = $derived(
		serie.wochen === 0
			? 'Serie: neue Serie startet mit 2 Einheiten pro Woche'
			: `Serie: ${serie.wochen} ${serie.wochen === 1 ? 'Woche' : 'Wochen'} mit mind. 2 Einheiten`
	);
</script>

<section class="karte level" aria-labelledby="level-titel">
	<p class="label-klein">Dein Level</p>
	<h2 id="level-titel">Level {level.nr} · {level.name}</h2>

	{#if level.naechstes}
		<div
			class="balken"
			role="progressbar"
			aria-label={`Fortschritt bis Level ${level.naechstes.nr}`}
			aria-valuemin="0"
			aria-valuemax={level.spanne}
			aria-valuenow={level.imLevel}
			aria-valuetext={`${level.imLevel} von ${level.spanne} XP`}
		>
			<div class="fuellung" style="width: {level.prozent}%"></div>
		</div>
		<p class="zahl">
			<strong>{level.imLevel} von {level.spanne} XP</strong> bis Level {level.naechstes.nr} «{level
				.naechstes.name}»
		</p>
	{:else}
		<p class="zahl"><strong>{level.xp} XP</strong> – höchstes Level erreicht</p>
	{/if}

	<p class="serie">
		{serieText}{#if serie.pause}<span class="pause"> · Pause diese Woche</span>{/if}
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
	.pause {
		color: var(--text-leise);
	}
	.mehr {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
</style>
