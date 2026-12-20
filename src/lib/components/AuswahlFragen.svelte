<script>
	import { sperreBeimSenden } from '#lib/formular.js';

	// Single-choice questions in one form (weekly quiz and weekly review, README 4.1.8).
	// Same pattern as ProfilFormular: validation on the server, errors below each question,
	// chosen answers are kept, the first invalid question gets the focus.
	let {
		fragen,
		werte = {},
		fehler = {},
		action,
		woche,
		knopf,
		sperrText = 'Wird gespeichert …'
	} = $props();

	let anzahlFehler = $derived(Object.keys(fehler).filter((k) => k !== 'allgemein').length);

	let formular;
	$effect(() => {
		if (!anzahlFehler) return;
		formular?.querySelector('[aria-invalid="true"] input')?.focus();
	});
</script>

<form
	method="POST"
	{action}
	novalidate
	class="formular"
	bind:this={formular}
	{@attach sperreBeimSenden(sperrText)}
>
	{#if fehler.allgemein}
		<p class="fehler-zusammenfassung" role="alert">{fehler.allgemein}</p>
	{/if}
	<input type="hidden" name="woche" value={woche} />

	{#each fragen as frage, i (frage.id)}
		<fieldset class="feld" class:ungueltig={fehler[frage.id]}>
			<legend>
				<span class="frage-nr">Frage {i + 1} von {fragen.length}</span>
				{frage.text}
			</legend>
			<div
				class="optionen"
				role="radiogroup"
				aria-label={frage.text}
				aria-invalid={fehler[frage.id] ? 'true' : undefined}
				aria-describedby={fehler[frage.id] ? `${frage.id}-fehler` : undefined}
			>
				{#each frage.optionen as option (option.id)}
					<label class="option">
						<input
							type="radio"
							name={frage.id}
							value={option.id}
							checked={werte[frage.id] === option.id}
						/>
						{option.text}
					</label>
				{/each}
			</div>
			{#if fehler[frage.id]}<p class="fehler" id={`${frage.id}-fehler`}>{fehler[frage.id]}</p>{/if}
		</fieldset>
	{/each}

	<div class="aktionen">
		<button type="submit" class="btn btn-primaer">{knopf}</button>
	</div>
</form>

<style>
	.formular {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
	fieldset {
		min-width: 0;
		border: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	legend {
		padding: 0;
		margin-bottom: 0.4rem;
		font-weight: 600;
	}
	.frage-nr {
		display: block;
		font-size: var(--schrift-klein);
		color: var(--text-leise);
		font-weight: 400;
	}
	.optionen {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.5rem;
	}
	.option {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 48px;
		padding: 0.5rem 0.75rem;
		background: var(--flaeche, var(--weiss));
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		cursor: pointer;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.option input {
		flex: none;
		width: 1.2rem;
		height: 1.2rem;
		margin: 0;
		accent-color: var(--blau);
	}
	.ungueltig .option {
		border-color: var(--rot);
	}
	.fehler {
		margin: 0;
		color: var(--rot);
		font-size: 0.9rem;
	}
	.fehler-zusammenfassung {
		margin: 0;
		padding: 0.75rem 1rem;
		background: var(--rot-hell);
		border: 1px solid var(--rot);
		border-radius: var(--radius);
		color: var(--rot);
		font-weight: 600;
	}
</style>
