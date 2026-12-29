<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import EinheitFormular from '#lib/components/EinheitFormular.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	// Show the entered values after an error, otherwise the values from the database
	let werte = $derived(form?.werte ?? data.werte);
	let fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head>
	<title>Einheit bearbeiten · FCWB Rückrunde</title>
</svelte:head>

{#if form?.allgemein}
	<Meldung oben typ="fehler" text={form.allgemein} />
{/if}

<AppHeader
	titel="Einheit bearbeiten"
	untertitel={data.einheit.titel}
	zurueckHref="/trainer?bereich=planung"
	zurueckText="Zur Planung"
/>

<main class="inhalt">
	{#if data.loeschenBestaetigen}
		<!-- Confirmation step: deleting cannot be undone -->
		<section class="karte loeschen-bestaetigen" aria-labelledby="loeschen-titel">
			<h2 id="loeschen-titel">«{data.einheit.titel}» wirklich löschen?</h2>
			<p>
				Das kann nicht rückgängig gemacht werden. Der Status der Einheit geht ebenfalls verloren.
			</p>
			<div class="aktionen">
				<form method="POST" action="?/loeschen" {@attach sperreBeimSenden('Wird gelöscht …')}>
					<button type="submit" class="btn btn-gefahr">Ja, endgültig löschen</button>
				</form>
				<a class="btn btn-sekundaer" href="?">Abbrechen</a>
			</div>
		</section>
	{:else}
		<EinheitFormular
			{werte}
			{fehler}
			fuer={data.fuer}
			action="?/speichern"
			submitText="Änderungen speichern"
		/>

		<section class="loeschen-bereich" aria-labelledby="loeschen-bereich-titel">
			<h2 id="loeschen-bereich-titel">Einheit entfernen</h2>
			<a class="btn btn-gefahr-sekundaer" href="?loeschen=1">Einheit löschen …</a>
		</section>
	{/if}
</main>

<style>
	.loeschen-bestaetigen {
		border: 2px solid var(--rot);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.loeschen-bestaetigen p {
		margin: 0;
	}
	.loeschen-bereich {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rand);
	}
	.btn-gefahr {
		background: var(--rot-knopf);
		border-color: var(--rot);
		color: var(--auf-farbe);
	}
	.btn-gefahr-sekundaer {
		background: var(--weiss);
		border-color: var(--rot);
		color: var(--rot);
	}
</style>
