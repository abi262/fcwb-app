<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let werte = $derived(form?.werte ?? data.werte);
	let fehler = $derived(form?.fehler ?? {});
	let anzahlFehler = $derived(Object.keys(fehler).length);

	let formular;
	$effect(() => {
		if (anzahlFehler) formular?.querySelector('[aria-invalid="true"]')?.focus();
	});
</script>

<svelte:head>
	<title>Teamwoche {data.nr} bearbeiten · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Woche {data.nr} planen"
	untertitel={data.system}
	zurueckHref="/trainer/woche"
	zurueckText="Zu den Teamwochen"
/>

<main class="inhalt">
	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	<section class="karte kopf">
		<p class="label-klein">
			Woche {data.nr} · {data.vorlage.titel} · Belastung {data.vorlage.belastung}
		</p>
		<p class="ohne-abstand">Stand: <strong>{data.statusLabel}</strong></p>
		<p class="leise ohne-abstand">Beobachtung: {data.vorlage.beobachtung}</p>
		{#each data.spiele as spiel (spiel)}
			<p class="ohne-abstand"><strong>Spiel in dieser Woche:</strong> {spiel}</p>
		{/each}
		{#if data.spielwoche}
			<p class="leise ohne-abstand">
				Spielwoche: Die Einheiten aus dem Saisonplan sind noch nicht auf das Spiel abgestimmt.
			</p>
		{/if}
	</section>

	<form
		method="POST"
		action="?/speichern"
		novalidate
		class="formular"
		bind:this={formular}
		{@attach sperreBeimSenden()}
	>
		{#if anzahlFehler}
			<p class="fehler-zusammenfassung" role="alert">
				Bitte prüfe die markierten Felder ({anzahlFehler}).
			</p>
		{/if}

		<div class="feld">
			<label for="schwerpunkt">Schwerpunkt der Woche <span class="pflicht">*</span></label>
			<input
				id="schwerpunkt"
				name="schwerpunkt"
				type="text"
				maxlength="80"
				value={werte.schwerpunkt}
				aria-invalid={fehler.schwerpunkt ? 'true' : undefined}
				aria-describedby={fehler.schwerpunkt ? 'schwerpunkt-fehler' : undefined}
			/>
			{#if fehler.schwerpunkt}<p class="fehler" id="schwerpunkt-fehler">
					{fehler.schwerpunkt}
				</p>{/if}
		</div>

		<div class="feld">
			<label for="hinweis">Hinweis für alle <span class="leise">(optional)</span></label>
			<textarea
				id="hinweis"
				name="hinweis"
				rows="2"
				maxlength="200"
				aria-invalid={fehler.hinweis ? 'true' : undefined}
				aria-describedby={fehler.hinweis ? 'hinweis-fehler' : undefined}>{werte.hinweis}</textarea
			>
			{#if fehler.hinweis}<p class="fehler" id="hinweis-fehler">{fehler.hinweis}</p>{/if}
		</div>

		{#each [['dienstag', 'Dienstag · 90 Min.'], ['donnerstag', 'Donnerstag · 90 Min.']] as [name, label] (name)}
			<div class="feld">
				<label for={name}>{label} <span class="pflicht">*</span></label>
				<p class="leise ohne-abstand" id={`${name}-hilfe`}>Eine Zeile pro Übung, höchstens 5.</p>
				<textarea
					id={name}
					{name}
					rows="5"
					aria-invalid={fehler[name] ? 'true' : undefined}
					aria-describedby={fehler[name] ? `${name}-fehler` : `${name}-hilfe`}
					>{werte[name]}</textarea
				>
				{#if fehler[name]}<p class="fehler" id={`${name}-fehler`}>{fehler[name]}</p>{/if}
			</div>
		{/each}

		<p class="leise ohne-abstand"><span class="pflicht">*</span> Pflichtfeld</p>
		<div class="aktionen">
			<button type="submit" class="btn btn-primaer">Entwurf speichern und Vorschau ansehen</button>
			<a class="btn btn-sekundaer" href="/trainer/woche">Abbrechen</a>
		</div>
	</form>
</main>

<style>
	.kopf {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.ohne-abstand,
	.label-klein {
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
	}
	label {
		font-weight: 600;
	}
	input,
	textarea {
		width: 100%;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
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
