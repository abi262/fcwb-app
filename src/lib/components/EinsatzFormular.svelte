<script>
	// Paket 16 (B4): form of an assignment (create and edit). Validation on the server
	// (trainerbereich.js pruefeEinsatz), entered values are kept, the first wrong field gets the focus.
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';

	// spieler: players that can be asked right away (Paket 23, only when creating); vorschlaege: titles
	let {
		arten,
		werte = {},
		fehler = {},
		action,
		id = null,
		rev = 0,
		knopf,
		praefix,
		spieler = [],
		vorschlaege = []
	} = $props();

	const feld = (name) => `${praefix}-${name}`;
	const fehlerId = (name) => (fehler[name] ? `${feld(name)}-fehler` : undefined);
</script>

<form
	method="POST"
	{action}
	class="einsatz-formular"
	novalidate
	{@attach sperreBeimSenden()}
	{@attach fokusAufFehler(fehler)}
>
	{#if id}<input type="hidden" name="id" value={id} />{/if}
	<input type="hidden" name="rev" value={rev} />

	<label for={feld('titel')}>Titel</label>
	<input
		id={feld('titel')}
		name="titel"
		list={vorschlaege.length ? feld('titel-liste') : undefined}
		maxlength="80"
		value={werte.titel ?? ''}
		aria-invalid={fehler.titel ? 'true' : undefined}
		aria-describedby={fehlerId('titel')}
	/>
	{#if vorschlaege.length}
		<datalist id={feld('titel-liste')}>
			{#each vorschlaege as v (v)}<option value={v}></option>{/each}
		</datalist>
	{/if}
	{#if fehler.titel}<p class="fehler" id={fehlerId('titel')}>{fehler.titel}</p>{/if}

	<label for={feld('art')}>Art</label>
	<select
		id={feld('art')}
		name="art"
		aria-invalid={fehler.art ? 'true' : undefined}
		aria-describedby={fehlerId('art')}
	>
		<option value="">Bitte wählen</option>
		{#each Object.entries(arten) as [wert, text] (wert)}
			<option value={wert} selected={werte.art === wert}>{text}</option>
		{/each}
	</select>
	{#if fehler.art}<p class="fehler" id={fehlerId('art')}>{fehler.art}</p>{/if}

	<div class="reihe">
		<div>
			<label for={feld('datum')}>Datum</label>
			<input
				id={feld('datum')}
				name="datum"
				type="date"
				value={werte.datum ?? ''}
				aria-invalid={fehler.datum ? 'true' : undefined}
				aria-describedby={fehlerId('datum')}
			/>
			{#if fehler.datum}<p class="fehler" id={fehlerId('datum')}>{fehler.datum}</p>{/if}
		</div>
		<div>
			<label for={feld('plaetze')}>Plätze</label>
			<input
				id={feld('plaetze')}
				name="plaetze"
				type="number"
				min="1"
				max="30"
				inputmode="numeric"
				value={werte.plaetze ?? ''}
				aria-invalid={fehler.plaetze ? 'true' : undefined}
				aria-describedby={fehlerId('plaetze')}
			/>
			{#if fehler.plaetze}<p class="fehler" id={fehlerId('plaetze')}>{fehler.plaetze}</p>{/if}
		</div>
	</div>
	<div class="reihe">
		<div>
			<label for={feld('von')}>Von</label>
			<input
				id={feld('von')}
				name="von"
				type="time"
				value={werte.von ?? ''}
				aria-invalid={fehler.von ? 'true' : undefined}
				aria-describedby={fehlerId('von')}
			/>
			{#if fehler.von}<p class="fehler" id={fehlerId('von')}>{fehler.von}</p>{/if}
		</div>
		<div>
			<label for={feld('bis')}>Bis</label>
			<input
				id={feld('bis')}
				name="bis"
				type="time"
				value={werte.bis ?? ''}
				aria-invalid={fehler.bis ? 'true' : undefined}
				aria-describedby={fehlerId('bis')}
			/>
			{#if fehler.bis}<p class="fehler" id={fehlerId('bis')}>{fehler.bis}</p>{/if}
		</div>
	</div>

	<label for={feld('ort')}>Ort oder Treffpunkt (optional)</label>
	<input
		id={feld('ort')}
		name="ort"
		maxlength="80"
		value={werte.ort ?? ''}
		aria-invalid={fehler.ort ? 'true' : undefined}
		aria-describedby={fehlerId('ort')}
	/>
	{#if fehler.ort}<p class="fehler" id={fehlerId('ort')}>{fehler.ort}</p>{/if}

	<label for={feld('hinweis')}>Hinweis (optional)</label>
	<textarea
		id={feld('hinweis')}
		name="hinweis"
		maxlength="300"
		rows="2"
		aria-invalid={fehler.hinweis ? 'true' : undefined}
		aria-describedby={fehlerId('hinweis')}>{werte.hinweis ?? ''}</textarea
	>
	{#if fehler.hinweis}<p class="fehler" id={fehlerId('hinweis')}>{fehler.hinweis}</p>{/if}

	{#if spieler.length}
		<details class="direkt" open={Boolean(fehler.anfragen || werte.anfragen?.length)}>
			<summary>
				<strong>Spieler direkt anfragen</strong> <span class="leise">freiwillig</span>
			</summary>
			<fieldset aria-describedby={fehlerId('anfragen')}>
				<legend class="sr-only">Spieler direkt anfragen</legend>
				{#each spieler as s (s.id)}
					<label class="haken">
						<input
							type="checkbox"
							name="anfragen"
							value={s.id}
							checked={werte.anfragen?.includes(s.id)}
						/>
						{s.name}
					</label>
				{/each}
			</fieldset>
		</details>
		{#if fehler.anfragen}<p class="fehler" id={fehlerId('anfragen')}>{fehler.anfragen}</p>{/if}
	{/if}

	<button class="btn btn-primaer">{knopf}</button>
</form>

<style>
	.einsatz-formular {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.reihe {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
	}
	.reihe > div {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		min-width: 0;
	}
	label {
		font-weight: 700;
	}
	.direkt {
		padding: 0 0.7rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
	}
	.direkt summary {
		min-height: 48px;
		padding: 0.7rem 0;
		cursor: pointer;
	}
	fieldset {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 9.5rem), 1fr));
		gap: 0 0.5rem;
		margin: 0;
		padding: 0 0 0.6rem;
		border: 0;
	}
	.haken {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		font-weight: 400;
	}
	.haken input {
		flex: none;
		width: 22px;
		min-height: 22px;
	}
	input,
	select,
	textarea {
		min-height: 48px;
		width: 100%;
		box-sizing: border-box;
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
	}
	[aria-invalid='true'] {
		border-color: var(--rot);
	}
	.fehler {
		margin: 0;
		color: var(--rot);
		font-size: var(--schrift-klein);
	}
	button {
		margin-top: 0.4rem;
	}
</style>
