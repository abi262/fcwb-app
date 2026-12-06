<script>
	import { BEWERTUNG_LABEL } from '#lib/status.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	// Optional feedback on a completed unit: "zu leicht / passend / zu schwer" + short comment.
	// The trainer sees it in the trainer area. Validation on the server (pruefeFeedback).
	let { werte, fehler = {} } = $props();

	let hatFehler = $derived(Object.keys(fehler).length > 0);
	let formular;
	$effect(() => {
		if (!hatFehler) return;
		// a radio group cannot take the focus itself: focus its first option
		const feld = formular?.querySelector('[aria-invalid="true"]');
		(feld?.getAttribute('role') === 'radiogroup' ? feld.querySelector('input') : feld)?.focus();
	});
</script>

<form
	id="feedback"
	method="POST"
	action="?/feedback"
	novalidate
	class="karte formular"
	bind:this={formular}
	{@attach sperreBeimSenden('Wird gesendet …')}
>
	<fieldset class:ungueltig={fehler.bewertung}>
		<legend>Wie war die Übung für dich? <span class="leise">(optional)</span></legend>
		<div
			class="optionen"
			role="radiogroup"
			aria-label="Wie war die Übung für dich?"
			aria-invalid={fehler.bewertung ? 'true' : undefined}
			aria-describedby={fehler.bewertung ? 'bewertung-fehler' : undefined}
		>
			{#each Object.entries(BEWERTUNG_LABEL) as [wert, label] (wert)}
				<label class="option">
					<input type="radio" name="bewertung" value={wert} checked={werte.bewertung === wert} />
					{label}
				</label>
			{/each}
		</div>
		{#if fehler.bewertung}
			<p class="fehler" id="bewertung-fehler">{fehler.bewertung}</p>
		{/if}
	</fieldset>

	<div class="feld">
		<label for="kommentar">Kommentar für den Trainer <span class="leise">(optional)</span></label>
		<textarea
			id="kommentar"
			name="kommentar"
			rows="2"
			maxlength="200"
			placeholder="z. B. Seitstütz war zu lang"
			aria-invalid={fehler.kommentar ? 'true' : undefined}
			aria-describedby={fehler.kommentar ? 'kommentar-fehler' : undefined}
			>{werte.kommentar}</textarea
		>
		{#if fehler.kommentar}<p class="fehler" id="kommentar-fehler">{fehler.kommentar}</p>{/if}
	</div>

	<button type="submit" class="btn btn-sekundaer">Feedback senden</button>
</form>

<style>
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	fieldset {
		border: none;
		padding: 0;
		margin: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 0.4rem;
		font-weight: 600;
	}
	.optionen {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.4rem;
	}
	.option {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		min-height: 48px;
		padding: 0.4rem;
		border: 1px solid var(--rand);
		border-radius: 8px;
		font-size: 0.95rem;
		cursor: pointer;
		text-align: center;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.option input {
		margin: 0;
		accent-color: var(--blau);
	}
	.ungueltig .option {
		border-color: var(--rot);
	}
	.feld {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	label[for='kommentar'] {
		font-weight: 600;
	}
	textarea {
		width: 100%;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--rand);
		border-radius: 8px;
		font: inherit;
		resize: vertical;
	}
	textarea[aria-invalid='true'] {
		border: 2px solid var(--rot);
	}
	.fehler {
		margin: 0.3rem 0 0;
		color: var(--rot);
		font-size: 0.9rem;
	}
</style>
