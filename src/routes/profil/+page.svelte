<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import ProfilFormular from '#lib/components/ProfilFormular.svelte';
	import Gesundheitshinweis from '#lib/components/Gesundheitshinweis.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { profilZuWerten } from '#lib/validation.js';

	let { data, form } = $props();

	let erstesMal = $derived(!data.spieler.profil);
	let werte = $derived(form?.werte ?? profilZuWerten(data.spieler.profil));
</script>

<svelte:head>
	<title>Mein Profil · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Mein Profil"
	untertitel={`Hallo ${data.spieler.name}`}
	zurueckHref={erstesMal ? '/wer-bist-du' : '/'}
	zurueckText={erstesMal ? 'Anderen Spieler wählen' : 'Zur Wochenübersicht'}
/>

<main class="inhalt">
	<p class="einleitung">
		{#if erstesMal}
			Schön, dass du da bist! Beantworte 4 kurze Fragen und speichere dein Profil. Danach siehst du
			deine Woche. Dein Trainer wählt mit deinen Antworten einen Plan, der zu dir passt.
		{:else}
			Hat sich etwas geändert? Passe dein Profil an. Dein Trainer sieht die neuen Angaben.
		{/if}
	</p>

	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	<ProfilFormular {werte} fehler={form?.fehler ?? {}} abbrechenHref={erstesMal ? null : '/'} />

	<!-- Player card (README 4.1.11): optional second part, only once the profile exists -->
	{#if !erstesMal}
		<a class="btn btn-sekundaer" href="/profil/karte">
			{data.spieler.karte
				? 'Spielerkarte ansehen und ändern'
				: 'Spielerkarte ergänzen (freiwillig)'}
		</a>
	{/if}

	<Gesundheitshinweis />
</main>

<style>
	.einleitung {
		margin: 0;
	}
</style>
