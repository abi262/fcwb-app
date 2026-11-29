<script>
	// Personal progress of the week ("2 von 3 Einheiten erledigt"). Skipped units do not count as done.
	let { erledigt, total } = $props();
	let prozent = $derived(total > 0 ? Math.round((erledigt / total) * 100) : 0);
</script>

<section class="wochenstand" aria-label="Wochenstand">
	<p class="zahl"><strong>{erledigt} von {total}</strong> Einheiten erledigt</p>
	<div class="balken" aria-hidden="true">
		<div class="fuellung" style="width: {prozent}%"></div>
	</div>
</section>

<style>
	.zahl {
		margin: 0 0 0.4rem;
	}
	.balken {
		height: 10px;
		background: var(--rand);
		border-radius: 999px;
		overflow: hidden;
	}
	.fuellung {
		height: 100%;
		background: var(--gruen);
		border-radius: 999px;
		transition: width 0.3s ease;
	}
</style>
