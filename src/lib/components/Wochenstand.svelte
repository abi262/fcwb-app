<script>
	// Personal progress of the week ("2 von 3 Einheiten erledigt"). Skipped units do not count as done.
	let { erledigt, total } = $props();
	let prozent = $derived(total > 0 ? Math.round((erledigt / total) * 100) : 0);
</script>

<section class="wochenstand" aria-label="Wochenstand">
	{#if total === 0}
		<!-- Finding G3: "0 von 0 Einheiten erledigt" for players without units read like a failure -->
		<p class="leer">Diese Woche ist noch nichts geplant.</p>
	{:else}
		<p class="zahl"><strong class="gross">{erledigt} von {total}</strong> Einheiten erledigt</p>
		<div class="balken" aria-hidden="true">
			<div class="fuellung" style="width: {prozent}%"></div>
		</div>
	{/if}
</section>

<style>
	.leer {
		margin: 0;
		font-weight: 700;
		color: var(--akzent-text);
	}
	.zahl {
		margin: 0 0 var(--abstand-2);
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		column-gap: var(--abstand-2);
		font-weight: 700;
	}
	.gross {
		font-size: var(--schrift-gross);
		font-weight: 900;
		line-height: 1;
		letter-spacing: -0.02em;
		color: var(--akzent-text);
	}
	.balken {
		height: 10px;
		background: var(--grau-status-hell);
		border-radius: var(--radius-rund);
		overflow: hidden;
	}
	.fuellung {
		height: 100%;
		background: var(--gruen-flaeche);
		border-radius: var(--radius-rund);
		transition: width var(--dauer-mittel) ease;
	}
</style>
