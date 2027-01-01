<script>
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import { BEWERTUNG_LABEL, STATUS, WOCHENTAG_LANG, ersatzText } from '#lib/status.js';

	// One unit in the trainer area: status, own activity and feedback of the player (README 4.1.1)
	let { einheit, bearbeitenHref = null } = $props();

	// " – «comment»" with a guaranteed space (whitespace around {#if} blocks gets lost)
	const mitKommentar = (text) => (text ? ` – «${text}»` : '');
</script>

<li class="karte zeile">
	<div class="info">
		<span class="titel">{einheit.titel}</span>
		<span class="leise">
			{WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag} · {einheit.dauer} Min. · {einheit.ort}
		</span>
		{#if einheit.status === STATUS.ERSETZT && einheit.ersatz}
			<span class="rueckmeldung ersatz">
				<strong>Andere Aktivität:</strong>
				{ersatzText(einheit.ersatz)}{mitKommentar(einheit.ersatz.notiz)}
			</span>
		{/if}
		{#if einheit.feedback}
			<span class="rueckmeldung feedback feedback-{einheit.feedback.bewertung}">
				<strong>Feedback:</strong>
				{BEWERTUNG_LABEL[einheit.feedback.bewertung] ?? einheit.feedback.bewertung}{mitKommentar(
					einheit.feedback.kommentar
				)}
			</span>
		{/if}
	</div>
	<div class="rechts">
		<StatusBadge status={einheit.status} />
		{#if bearbeitenHref}
			<a class="bearbeiten" href={bearbeitenHref}>
				Bearbeiten<span class="sr-only">: {einheit.titel}</span>
			</a>
		{/if}
	</div>
</li>

<style>
	.zeile {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
	}
	.info {
		display: flex;
		flex-direction: column;
	}
	.titel {
		font-weight: 700;
	}
	.rueckmeldung {
		margin-top: 0.35rem;
		padding: 0.3rem 0.5rem;
		border-radius: 6px;
		font-size: 0.9rem;
	}
	.ersatz {
		background: var(--gruen-hell);
	}
	/* text says the rating, colour only supports it */
	.feedback {
		background: var(--blau-hell);
	}
	.feedback-zu-schwer,
	.feedback-zu-leicht {
		background: var(--gelb-hell);
	}
	.rechts {
		flex: none;
		max-width: 50%;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.25rem;
	}
	.bearbeiten {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
</style>
