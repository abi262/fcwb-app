<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import ErsatzFormular from '#lib/components/ErsatzFormular.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { LEERER_ERSATZ } from '#lib/validation.js';

	let { data, form } = $props();

	let werte = $derived(form?.werte ?? LEERER_ERSATZ);
	let fehler = $derived(form?.fehler ?? {});
	let zurueck = $derived(`/einheiten/${data.einheit._id}`);
</script>

<svelte:head>
	<title>Eigene Aktivität eintragen · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Eigene Aktivität" zurueckHref={zurueck} zurueckText="Zur Einheit" />

<main class="inhalt">
	<p class="einleitung">
		Statt «<strong>{data.einheit.titel}</strong>» etwas anderes trainiert? Trag es hier ein. Es
		zählt für deinen Wochenstand, und dein Trainer sieht, was du gemacht hast.
	</p>

	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	<ErsatzFormular {werte} {fehler} abbrechenHref={zurueck} />
</main>

<style>
	.einleitung {
		margin: 0;
	}
</style>
