<script>
	import { WOCHENTAGE, WOCHENTAG_LANG } from '#lib/status.js';
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';

	// Form to create or edit a unit. Validation happens on the server (see #lib/validation.js);
	// error messages are shown below the fields, entered values are kept.
	// fuer: name of the player who gets the unit (K4), null if unknown
	let {
		werte,
		fehler = {},
		action,
		submitText,
		abbrechenHref = '/trainer',
		fuer = null
	} = $props();

	let optionalOffen = $derived(
		Boolean(werte.material || werte.hinweis || fehler.material || fehler.hinweis)
	);
	let hatFehler = $derived(Object.keys(fehler).length > 0);

	// After a validation error, put the focus on the first invalid field, so the user
	// (and a screen reader) lands directly where something has to be fixed (finding of 30.11.)
</script>

<form
	method="POST"
	{action}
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

	{#if fuer}
		<p class="fuer">Diese Einheit gilt für <strong>{fuer}</strong>.</p>
	{/if}

	<div class="feld">
		<label for="titel">Titel <span class="pflicht">*</span></label>
		<input
			id="titel"
			name="titel"
			type="text"
			value={werte.titel}
			maxlength="60"
			placeholder="z. B. Stabilität für Richtungswechsel"
			aria-invalid={fehler.titel ? 'true' : undefined}
			aria-describedby={fehler.titel ? 'titel-fehler' : undefined}
		/>
		{#if fehler.titel}<p class="fehler" id="titel-fehler">{fehler.titel}</p>{/if}
	</div>

	<div class="zwei-spalten">
		<div class="feld">
			<label for="wochentag">Wochentag <span class="pflicht">*</span></label>
			<select
				id="wochentag"
				name="wochentag"
				aria-invalid={fehler.wochentag ? 'true' : undefined}
				aria-describedby={fehler.wochentag ? 'wochentag-fehler' : undefined}
			>
				<option value="" selected={!werte.wochentag}>Bitte wählen</option>
				{#each WOCHENTAGE as tag (tag)}
					<option value={tag} selected={werte.wochentag === tag}>{WOCHENTAG_LANG[tag]}</option>
				{/each}
			</select>
			{#if fehler.wochentag}<p class="fehler" id="wochentag-fehler">{fehler.wochentag}</p>{/if}
		</div>

		<div class="feld">
			<label for="dauer">Dauer in Minuten <span class="pflicht">*</span></label>
			<input
				id="dauer"
				name="dauer"
				type="number"
				inputmode="numeric"
				min="5"
				max="120"
				step="1"
				value={werte.dauer}
				aria-invalid={fehler.dauer ? 'true' : undefined}
				aria-describedby={fehler.dauer ? 'dauer-fehler' : undefined}
			/>
			{#if fehler.dauer}<p class="fehler" id="dauer-fehler">{fehler.dauer}</p>{/if}
		</div>
	</div>

	<div class="feld">
		<label for="ort">Ort <span class="pflicht">*</span></label>
		<input
			id="ort"
			name="ort"
			type="text"
			value={werte.ort}
			maxlength="40"
			placeholder="z. B. Zuhause"
			aria-invalid={fehler.ort ? 'true' : undefined}
			aria-describedby={fehler.ort ? 'ort-fehler' : undefined}
		/>
		{#if fehler.ort}<p class="fehler" id="ort-fehler">{fehler.ort}</p>{/if}
	</div>

	<div class="feld">
		<label for="ziel">Ziel der Einheit <span class="pflicht">*</span></label>
		<textarea
			id="ziel"
			name="ziel"
			rows="2"
			maxlength="200"
			placeholder="Was bringt die Einheit dem Spieler?"
			aria-invalid={fehler.ziel ? 'true' : undefined}
			aria-describedby={fehler.ziel ? 'ziel-fehler' : undefined}>{werte.ziel}</textarea
		>
		{#if fehler.ziel}<p class="fehler" id="ziel-fehler">{fehler.ziel}</p>{/if}
	</div>

	<fieldset class="feld">
		<legend>
			Schritte <span class="pflicht">*</span> <span class="leise">(mind. 1, max. 3)</span>
		</legend>
		{#each ['schritt1', 'schritt2', 'schritt3'] as feld, i (feld)}
			<label class="sr-only" for={feld}>
				Schritt {i + 1}{i === 0 ? ' (Pflichtfeld)' : ' (optional)'}
			</label>
			<div class="schritt">
				<span class="nummer" aria-hidden="true">{i + 1}</span>
				<input
					id={feld}
					name={feld}
					type="text"
					value={werte[feld]}
					maxlength="150"
					placeholder={i === 0 ? 'z. B. 2 × 10 Kniebeugen pro Seite' : 'optional'}
					aria-invalid={fehler[feld] ? 'true' : undefined}
					aria-describedby={fehler[feld] ? feld + '-fehler' : undefined}
				/>
			</div>
			{#if fehler[feld]}<p class="fehler" id={feld + '-fehler'}>{fehler[feld]}</p>{/if}
		{/each}
	</fieldset>

	<!-- Paket 28: optional fields on demand; open when something is entered or wrong -->
	<details class="optional" open={optionalOffen}>
		<summary>Material und Hinweis ergänzen <span class="leise">(optional)</span></summary>
		<div class="optional-felder">
			<div class="feld">
				<label for="material">Material <span class="leise">(optional)</span></label>
				<input
					id="material"
					name="material"
					type="text"
					value={werte.material}
					maxlength="60"
					placeholder="z. B. Matte"
					aria-invalid={fehler.material ? 'true' : undefined}
					aria-describedby={fehler.material ? 'material-fehler' : undefined}
				/>
				{#if fehler.material}<p class="fehler" id="material-fehler">{fehler.material}</p>{/if}
			</div>

			<div class="feld">
				<label for="hinweis">Hinweis des Trainers <span class="leise">(optional)</span></label>
				<textarea
					id="hinweis"
					name="hinweis"
					rows="2"
					maxlength="200"
					placeholder="Worauf soll der Spieler achten?"
					aria-invalid={fehler.hinweis ? 'true' : undefined}
					aria-describedby={fehler.hinweis ? 'hinweis-fehler' : undefined}>{werte.hinweis}</textarea
				>
				{#if fehler.hinweis}<p class="fehler" id="hinweis-fehler">{fehler.hinweis}</p>{/if}
			</div>
		</div>
	</details>

	<p class="leise"><span class="pflicht">*</span> Pflichtfeld</p>

	<div class="aktionen">
		<button type="submit" class="btn btn-primaer">{submitText}</button>
		<a class="btn btn-sekundaer" href={abbrechenHref}>Abbrechen</a>
	</div>
</form>

<style>
	.optional summary::after {
		content: '+';
	}
	.optional[open] summary::after {
		content: '−';
	}
	.optional summary {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 48px;
		color: var(--akzent-text);
		font-weight: 700;
		cursor: pointer;
	}
	.optional-felder {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-top: 0.4rem;
	}
	.fuer {
		margin: 0;
	}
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
	input,
	select,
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
	select[aria-invalid='true'],
	textarea[aria-invalid='true'] {
		border: 2px solid var(--rot);
	}
	.zwei-spalten {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}
	.schritt {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.nummer {
		flex-shrink: 0;
		width: 2rem;
		height: 2rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		background: var(--blau-hell);
		color: var(--akzent-text);
		font-weight: 700;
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
	label .leise {
		white-space: nowrap;
	}
</style>
