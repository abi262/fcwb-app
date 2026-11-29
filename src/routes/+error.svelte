<script>
	import { page } from '$app/state';
	import AppHeader from '#lib/components/AppHeader.svelte';
</script>

<svelte:head>
	<title>Fehler · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel={page.status === 404 ? 'Seite nicht gefunden' : 'Etwas ist schiefgelaufen'}
	zurueckHref="/"
	zurueckText="Zur Wochenübersicht"
/>

<main class="inhalt">
	<div class="karte">
		<p class="ohne-abstand">{page.error?.message ?? 'Unbekannter Fehler.'}</p>
	</div>
	<a class="btn btn-primaer" href="/">Zur Wochenübersicht</a>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
</style>
