<script>
	import { ERSATZ_ART_BEISPIEL, ERSATZ_ART_LABEL } from '#lib/status.js';
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';
	import { XP_MAX_PRO_AKTIVITAET } from '#lib/belohnung.js';

	// Own activity instead of the planned unit (README 4.1.1). Validation on the server
	// (pruefeErsatz in #lib/validation.js), errors below the fields, entered values are kept.
	let { werte, fehler = {}, abbrechenHref } = $props();

	let hatFehler = $derived(Object.keys(fehler).length > 0);

	// Same pattern as EinheitFormular: focus the first invalid field after an error
</script>

<form
	method="POST"
	action="?/ersetzen"
	novalidate
	class="formular"
	{@attach fokusAufFehler(fehler)}
	{@attach sperreBeimSenden()}
>
	{#if hatFehler}
		<p class="fehler-zusammenfassung" role="alert">
			Bitte prüfe die markierten Felder ({Object.keys(fehler).length}).
		</p>
	{/if}

	<fieldset class="feld" class:ungueltig={fehler.art}>
		<legend>Was hast du gemacht? <span class="pflicht">*</span></legend>
		<div
			class="optionen"
			role="radiogroup"
			aria-label="Was hast du gemacht?"
			aria-invalid={fehler.art ? 'true' : undefined}
			aria-describedby={fehler.art ? 'art-fehler' : undefined}
		>
			{#each Object.entries(ERSATZ_ART_LABEL) as [wert, label] (wert)}
				<label class="option">
					<input type="radio" name="art" value={wert} checked={werte.art === wert} />
					<span>
						{label}
						{#if ERSATZ_ART_BEISPIEL[wert]}
							<small class="beispiel">{ERSATZ_ART_BEISPIEL[wert]}</small>
						{/if}
					</span>
				</label>
			{/each}
		</div>
		{#if fehler.art}<p class="fehler" id="art-fehler">{fehler.art}</p>{/if}
	</fieldset>

	<!-- Always visible (works without JavaScript); only required for «Etwas anderes» -->
	<div class="feld">
		<label for="artText">
			Was genau? <span class="leise">(nur bei «{ERSATZ_ART_LABEL.andere}»)</span>
		</label>
		<input
			id="artText"
			name="artText"
			type="text"
			value={werte.artText}
			maxlength="40"
			placeholder="z. B. Velotour"
			aria-invalid={fehler.artText ? 'true' : undefined}
			aria-describedby={fehler.artText ? 'artText-fehler' : undefined}
		/>
		{#if fehler.artText}<p class="fehler" id="artText-fehler">{fehler.artText}</p>{/if}
	</div>

	<div class="feld">
		<label for="dauer">Dauer in Minuten <span class="pflicht">*</span></label>
		<input
			id="dauer"
			name="dauer"
			type="number"
			inputmode="numeric"
			min="5"
			max="300"
			step="1"
			value={werte.dauer}
			aria-invalid={fehler.dauer ? 'true' : undefined}
			aria-describedby={fehler.dauer ? 'dauer-fehler' : 'dauer-hilfe'}
		/>
		{#if fehler.dauer}
			<p class="fehler" id="dauer-fehler">{fehler.dauer}</p>
		{:else}
			<p class="leise hilfe" id="dauer-hilfe">
				1 Minute = 1 XP, höchstens {XP_MAX_PRO_AKTIVITAET} XP pro Aktivität.
			</p>
		{/if}
	</div>

	<div class="feld">
		<label for="notiz">Notiz für den Trainer <span class="leise">(optional)</span></label>
		<textarea
			id="notiz"
			name="notiz"
			rows="2"
			maxlength="200"
			placeholder="z. B. Beine und Rumpf"
			aria-invalid={fehler.notiz ? 'true' : undefined}
			aria-describedby={fehler.notiz ? 'notiz-fehler' : undefined}>{werte.notiz}</textarea
		>
		{#if fehler.notiz}<p class="fehler" id="notiz-fehler">{fehler.notiz}</p>{/if}
	</div>

	<p class="leise"><span class="pflicht">*</span> Pflichtfeld</p>

	<div class="aktionen">
		<button type="submit" class="btn btn-primaer">Aktivität eintragen</button>
		<a class="btn btn-sekundaer" href={abbrechenHref}>Abbrechen</a>
	</div>
</form>

<style>
	.formular {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.feld {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		margin: 0;
	}
	fieldset {
		border: none;
		padding: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 0.3rem;
	}
	label,
	legend {
		font-weight: 600;
	}
	.optionen {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem;
	}
	.option {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 48px;
		padding: 0.5rem 0.75rem;
		background: var(--weiss);
		border: 1px solid var(--rand);
		border-radius: 8px;
		font-weight: 500;
		cursor: pointer;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.beispiel {
		display: block;
		font-weight: 400;
		color: var(--text-leise);
	}
	.option input {
		flex: none; /* never smaller next to a long text */
		width: 1.2rem;
		height: 1.2rem;
		margin: 0;
		accent-color: var(--blau);
	}
	.ungueltig .option {
		border-color: var(--rot);
	}
	input[type='text'],
	input[type='number'],
	textarea {
		width: 100%;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--rand);
		border-radius: 8px;
		font: inherit;
		background: var(--weiss);
		color: var(--text);
	}
	textarea {
		resize: vertical;
	}
	input[aria-invalid='true'],
	textarea[aria-invalid='true'] {
		border: 2px solid var(--rot);
	}
	.hilfe {
		margin: 0;
	}
	.pflicht {
		color: var(--rot);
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
