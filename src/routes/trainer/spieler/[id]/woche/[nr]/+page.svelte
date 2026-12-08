<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { KATEGORIE_LABEL, NIVEAU_LABEL, ORT_KURZ } from '#lib/planung.js';
	import { WOCHENTAG_LANG } from '#lib/status.js';

	let { data, form } = $props();

	let fehler = $derived(form?.fehler ?? {});
	let werte = $derived(form?.werte ?? { ziel: '', uebungId: '' });
	let zurueck = $derived(`/trainer/spieler/${data.spieler._id}`);
	// Days without a planned unit can get an additional exercise
	const EXTRA_TAGE = ['Di', 'Do', 'Sa'];

	// Focus the first invalid group after an error (same pattern as the other forms)
	let formular;
	$effect(() => {
		if (Object.keys(fehler).length === 0) return;
		formular?.querySelector('[aria-invalid="true"] input')?.focus();
	});
</script>

<svelte:head>
	<title>Woche {data.nr} anpassen · {data.spieler.name} · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel={`Woche ${data.nr} anpassen`}
	untertitel={`${data.spieler.name} · ${data.vorlageName}`}
	zurueckHref={zurueck}
	zurueckText="Zum Trainingsplan"
/>

<main class="inhalt">
	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	<section class="karte" aria-labelledby="geplant-titel">
		<h2 id="geplant-titel">Geplant · {data.slots[0]?.phase}</h2>
		<ul class="geplant">
			{#each data.slots as s (s.slot)}
				<li>
					<strong>{WOCHENTAG_LANG[s.wochentag]}:</strong>
					{s.name ?? `Keine passende Übung (${KATEGORIE_LABEL[s.kategorie]})`}{#if s.extra}<span
							class="leise zusatz"
						>
							(ergänzt)
						</span>{/if}
				</li>
			{/each}
		</ul>
	</section>

	<!-- Search in the library: GET form, results are filtered on the server -->
	<form method="GET" class="karte suche" role="search" aria-label="Übungen suchen">
		<h2>Übungsbibliothek</h2>
		<div class="feld">
			<label for="q">Suche nach Name oder Ziel</label>
			<input id="q" name="q" type="search" value={data.filter.suche} placeholder="z. B. Sprint" />
		</div>
		<div class="feld">
			<label for="kategorie">Kategorie</label>
			<select id="kategorie" name="kategorie">
				<option value="" selected={!data.filter.kategorie}>Alle Kategorien</option>
				{#each Object.entries(KATEGORIE_LABEL) as [wert, label] (wert)}
					<option value={wert} selected={data.filter.kategorie === wert}>{label}</option>
				{/each}
			</select>
		</div>
		<label class="checkbox">
			<input type="checkbox" name="alle" value="1" checked={data.filter.alle} />
			Auch Übungen zeigen, die nicht zum Trainingsort passen
		</label>
		<button type="submit" class="btn btn-sekundaer">Suchen</button>
	</form>

	<form
		method="POST"
		action="?/uebernehmen"
		novalidate
		class="formular"
		bind:this={formular}
		{@attach sperreBeimSenden()}
	>
		{#if Object.keys(fehler).length > 0}
			<p class="fehler-zusammenfassung" role="alert">
				Bitte prüfe die markierten Felder ({Object.keys(fehler).length}).
			</p>
		{/if}

		<fieldset class="feld" class:ungueltig={fehler.ziel}>
			<legend>Was willst du ändern? <span class="pflicht">*</span></legend>
			<div
				class="optionen"
				role="radiogroup"
				aria-label="Was willst du ändern?"
				aria-invalid={fehler.ziel ? 'true' : undefined}
				aria-describedby={fehler.ziel ? 'ziel-fehler' : undefined}
			>
				{#each data.slots.filter((s) => !s.extra) as s (s.slot)}
					<label class="option">
						<input type="radio" name="ziel" value={s.slot} checked={werte.ziel === s.slot} />
						{WOCHENTAG_LANG[s.wochentag]} ersetzen
						<span class="leise">({s.name ?? 'leer'})</span>
					</label>
				{/each}
				{#each EXTRA_TAGE as tag (tag)}
					<label class="option">
						<input
							type="radio"
							name="ziel"
							value={`extra-${tag}`}
							checked={werte.ziel === `extra-${tag}`}
						/>
						Zusätzlich am {WOCHENTAG_LANG[tag]}
					</label>
				{/each}
			</div>
			{#if fehler.ziel}<p class="fehler" id="ziel-fehler">{fehler.ziel}</p>{/if}
		</fieldset>

		<fieldset class="feld" class:ungueltig={fehler.uebungId}>
			<legend>Welche Übung? <span class="pflicht">*</span> ({data.treffer.length} Treffer)</legend>
			{#if data.treffer.length === 0}
				<p class="leise ohne-abstand">Keine Übung gefunden. Ändere die Suche oder den Filter.</p>
			{/if}
			<div
				class="optionen"
				role="radiogroup"
				aria-label="Welche Übung?"
				aria-invalid={fehler.uebungId ? 'true' : undefined}
				aria-describedby={fehler.uebungId ? 'uebung-fehler' : undefined}
			>
				{#each data.treffer as u (u.id)}
					<label class="option">
						<input type="radio" name="uebungId" value={u.id} checked={werte.uebungId === u.id} />
						<span class="uebung">
							<strong>{u.name}</strong>
							<span class="leise">
								{KATEGORIE_LABEL[u.kategorie]} · {u.dauer} Min. · {u.orte
									.map((o) => ORT_KURZ[o])
									.join(', ')} · ab {NIVEAU_LABEL[u.niveau]}
							</span>
							{#if !u.passt}
								<span class="warnung">Passt nicht ganz zum Profil (Ort, Niveau oder Position)</span>
							{/if}
						</span>
					</label>
				{/each}
			</div>
			{#if fehler.uebungId}<p class="fehler" id="uebung-fehler">{fehler.uebungId}</p>{/if}
		</fieldset>

		<div class="aktionen">
			<button type="submit" class="btn btn-primaer">Übernehmen</button>
			<a class="btn btn-sekundaer" href={zurueck}>Abbrechen</a>
		</div>
	</form>
</main>

<style>
	h2 {
		margin: 0 0 0.5rem;
	}
	.ohne-abstand {
		margin: 0;
	}
	.geplant {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.suche,
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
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
	label,
	legend {
		font-weight: 600;
	}
	legend {
		padding: 0;
		margin-bottom: 0.3rem;
	}
	input[type='search'],
	select {
		width: 100%;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--rand);
		border-radius: 8px;
		font: inherit;
		background: var(--weiss);
		color: var(--text);
	}
	.checkbox {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		font-weight: 500;
	}
	.checkbox input {
		width: 1.2rem;
		height: 1.2rem;
		accent-color: var(--blau);
	}
	.optionen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.option {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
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
	.option input {
		width: 1.2rem;
		height: 1.2rem;
		margin: 0.15rem 0 0;
		flex-shrink: 0;
		accent-color: var(--blau);
	}
	.ungueltig .option {
		border-color: var(--rot);
	}
	.uebung {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}
	.warnung {
		color: var(--rot);
		font-size: 0.85rem;
	}
	.pflicht,
	.fehler {
		color: var(--rot);
	}
	.fehler {
		margin: 0;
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
