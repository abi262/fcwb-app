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
	<title>Andere Aktivität eintragen · FCWB Rückrunde</title>
</svelte:head>

{#if form?.allgemein}
	<Meldung oben typ="fehler" text={form.allgemein} />
{/if}

<AppHeader titel="Andere Aktivität" zurueckHref={zurueck} zurueckText="Zur Einheit" />

<main class="inhalt">
	<p class="einleitung">
		Statt «<strong>{data.einheit.titel}</strong>» etwas anderes trainiert? Trag es hier ein. Es
		zählt für deinen Wochenstand, und dein Trainer sieht, was du gemacht hast.
	</p>

	<ErsatzFormular {werte} {fehler} abbrechenHref={zurueck} />
</main>

<style>
	.einleitung {
		margin: 0;
	}
</style>
