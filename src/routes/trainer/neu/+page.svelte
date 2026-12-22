<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import EinheitFormular from '#lib/components/EinheitFormular.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { LEERE_WERTE } from '#lib/validation.js';

	let { form } = $props();

	// After a validation error the server sends back the entered values and the errors
	let werte = $derived(form?.werte ?? LEERE_WERTE);
	let fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head>
	<title>Neue Einheit erfassen · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Neue Einheit erfassen"
	zurueckHref="/trainer?bereich=planung"
	zurueckText="Zum Trainer-Bereich"
/>

<main class="inhalt">
	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	<EinheitFormular {werte} {fehler} action="?/erfassen" submitText="Einheit speichern" />
</main>
