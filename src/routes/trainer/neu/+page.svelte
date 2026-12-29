<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import EinheitFormular from '#lib/components/EinheitFormular.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { LEERE_WERTE } from '#lib/validation.js';

	let { data, form } = $props();

	// After a validation error the server sends back the entered values and the errors
	let werte = $derived(form?.werte ?? LEERE_WERTE);
	let fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head>
	<title>Neue Einheit erfassen · FCWB Rückrunde</title>
</svelte:head>

{#if form?.allgemein}
	<Meldung oben typ="fehler" text={form.allgemein} />
{/if}

<AppHeader
	titel="Neue Einheit erfassen"
	zurueckHref="/trainer?bereich=planung"
	zurueckText="Zur Planung"
/>

<main class="inhalt">
	<EinheitFormular
		{werte}
		{fehler}
		fuer={data.fuer}
		action="?/erfassen"
		submitText="Einheit speichern"
	/>
</main>
