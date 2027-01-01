<script>
	// Level, total XP, progress to the next level and weekly streak (README 4.1.1).
	// Shows personal progress only: no ranking, no comparison, no loss warning.
	// The reward after a completed unit is shown separately (Belohnung.svelte, top of the overview).
	let { level, serie, xpWoche = null, mitLink = true } = $props();

	// Paket 08.5: with the proposed rule (season plans) the compulsory unit is enough;
	// the voluntary unit stays voluntary
	let bedingung = $derived(serie.pflichtRegel ? 'erledigter Pflichteinheit' : 'mind. 2 Einheiten');
	let serieText = $derived(
		serie.wochen === 0
			? serie.pflichtRegel
				? 'Serie: neue Serie startet mit deiner Pflichteinheit'
				: 'Serie: neue Serie startet mit 2 Einheiten pro Woche'
			: `Serie: ${serie.wochen} ${serie.wochen === 1 ? 'Woche' : 'Wochen'} mit ${bedingung}`
	);
	let fehlt = $derived(level.naechstes ? level.naechstes.ab - level.xp : 0);
</script>

<section class="karte level" aria-labelledby="level-titel">
	<div class="kopf">
		<span class="abzeichen-nr" aria-hidden="true">{level.nr}</span>
		<div>
			<p class="label-klein">Dein Level</p>
			<h2 id="level-titel">Level {level.nr} · {level.name}</h2>
		</div>
	</div>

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
		border-left: 4px solid var(--kante);
		display: flex;
		flex-direction: column;
		gap: var(--abstand-2);
	}
	.kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--abstand-3);
	}
	.kopf > div {
		min-width: 0;
	}
	.kopf .label-klein {
		margin: 0;
	}
	/* level number as a small crystal-blue badge (Paket 08.5: no yellow outside warnings) */
	.abzeichen-nr {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		flex: none;
		border-radius: var(--radius);
		border: 1px solid var(--kante);
		background: linear-gradient(160deg, var(--blau-dunkel), var(--fokus-verlauf));
		box-shadow: 0 0 14px color-mix(in srgb, var(--kante) 25%, transparent);
		color: var(--auf-farbe);
		font-size: 1.25rem;
		font-weight: 900;
	}
	h2 {
		margin: 0;
	}
	.balken {
		height: 10px;
		background: var(--grau-status-hell);
		border-radius: var(--radius-rund);
		overflow: hidden;
	}
	.fuellung {
		height: 100%;
		background: var(--balken-verlauf);
		border-radius: var(--radius-rund);
		transition: width var(--dauer-mittel) ease;
	}
	.zahl,
	.serie {
		margin: 0;
		font-size: 0.95rem;
	}
	.leise {
		color: var(--text-leise);
	}
	.mehr {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 700;
	}
</style>
