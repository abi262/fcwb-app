<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import EinheitFormular from '#lib/components/EinheitFormular.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	let { data, form } = $props();

	// Show the entered values after an error, otherwise the values from the database
	let werte = $derived(form?.werte ?? data.werte);
	let fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head>
	<title>Einheit bearbeiten · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Einheit bearbeiten"
	untertitel={data.einheit.titel}
	zurueckHref="/trainer"
	zurueckText="Zum Trainer-Bereich"
/>

<main class="inhalt">
	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	<EinheitFormular {werte} {fehler} action="?/speichern" submitText="Änderungen speichern" />
</main>
