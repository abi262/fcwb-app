<script>
	import {
		FOKUS_LABEL,
		NIVEAU_LABEL,
		ORT_LABEL,
		POSITION_LABEL,
		UNTERROLLE_LABEL
	} from '#lib/planung.js';
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';

	// Player profile (README 4.1.2). Validation on the server (pruefeProfil in #lib/validation.js),
	// errors below the fields, entered values are kept.
	// action/knopf: the introduction (Paket 21) uses the same form with its own action
	let {
		werte,
		fehler = {},
		abbrechenHref = null,
		action = '/profil',
		knopf = 'Profil speichern'
	} = $props();

	let hatFehler = $derived(Object.keys(fehler).length > 0);

	// Same pattern as ErsatzFormular: focus the first invalid group after an error
</script>

{#snippet auswahl(nr, name, legende, optionen, mehrfach = false, hilfe = '')}
	<fieldset class="feld" class:ungueltig={fehler[name]}>
		<legend>
			<!-- Orientation on the first start (finding R1-2) -->
			<span class="frage-nr">Frage {nr} von 4</span>
			{legende} <span class="pflicht">*</span>
		</legend>
		{#if hilfe}<p class="leise hilfe" id={`${name}-hilfe`}>{hilfe}</p>{/if}
		<div
			class="optionen"
			class:einspaltig={Object.values(optionen).some((label) => label.length > 16)}
			role={mehrfach ? 'group' : 'radiogroup'}
			aria-label={legende}
			aria-invalid={fehler[name] ? 'true' : undefined}
			aria-describedby={fehler[name] ? `${name}-fehler` : hilfe ? `${name}-hilfe` : undefined}
		>
			{#each Object.entries(optionen) as [wert, label] (wert)}
				<label class="option">
					<input
						type={mehrfach ? 'checkbox' : 'radio'}
						{name}
						value={wert}
						checked={mehrfach ? werte[name].includes(wert) : werte[name] === wert}
					/>
					{label}
				</label>
			{/each}
		</div>
		{#if fehler[name]}<p class="fehler" id={`${name}-fehler`}>{fehler[name]}</p>{/if}
	</fieldset>
{/snippet}

<!-- Default action of /profil, without a query in the URL (finding G1) -->
<form
	method="POST"
	{action}
	novalidate
	class="formular"
	{@attach fokusAufFehler(fehler, '[aria-invalid="true"] input')}
	{@attach sperreBeimSenden()}
>
	{#if hatFehler}
		<p class="fehler-zusammenfassung" role="alert">
			Bitte prüfe die markierten Felder ({Object.keys(fehler).length}).
		</p>
	{/if}

	{@render auswahl(1, 'position', 'Auf welcher Position spielst du?', POSITION_LABEL)}
	<!-- Paket 21: optional detail, only shown with «Verteidigung» (CSS, works without JavaScript);
	     the server ignores it for every other position -->
	<fieldset class="feld unterrolle">
		<legend>In der Abwehr spiele ich (freiwillig)</legend>
		<div class="optionen">
			{#each Object.entries(UNTERROLLE_LABEL) as [wert, label] (wert)}
				<label class="option">
					<input type="radio" name="unterrolle" value={wert} checked={werte.unterrolle === wert} />
					{label}
				</label>
			{/each}
			<label class="option">
				<input type="radio" name="unterrolle" value="" checked={!werte.unterrolle} />
				Keine Angabe
			</label>
		</div>
	</fieldset>
	{@render auswahl(
		2,
		'orte',
		'Wo kannst du trainieren?',
		ORT_LABEL,
		true,
		'Mehrere Antworten möglich. Ohne Gym-Abo bekommst du keine Gym-Übungen.'
	)}
	{@render auswahl(3, 'niveau', 'Wie fit bist du gerade?', NIVEAU_LABEL)}
	{@render auswahl(4, 'fokus', 'Woran möchtest du vor allem arbeiten?', FOKUS_LABEL)}

	<p class="leise"><span class="pflicht">*</span> Pflichtfeld</p>

	<div class="aktionen">
		<button type="submit" class="btn btn-primaer">{knopf}</button>
		{#if abbrechenHref}
			<a class="btn btn-sekundaer" href={abbrechenHref}>Abbrechen</a>
		{/if}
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
		min-width: 0; /* default is min-content: the page became wider than the phone */
		border: none;
		padding: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 0.3rem;
		font-weight: 600;
	}
	.unterrolle {
		display: none;
	}
	.formular:has(input[name='position'][value='verteidigung']:checked) .unterrolle {
		display: flex;
	}
	.frage-nr {
		display: block;
		font-size: var(--schrift-klein);
		color: var(--text-leise);
	}
	.optionen {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
	}
	/* long labels ("Mittelfeld/Zentrum", "Verletzungsprävention") do not fit in half a phone width */
	.einspaltig {
		grid-template-columns: minmax(0, 1fr);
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
		cursor: pointer;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.option input {
		width: 1.2rem;
		height: 1.2rem;
		margin: 0;
		accent-color: var(--blau);
	}
	.ungueltig .option {
		border-color: var(--rot);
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
