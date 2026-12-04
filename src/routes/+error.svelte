<script>
	import { page } from '$app/state';
	import AppHeader from '#lib/components/AppHeader.svelte';

	// Our own errors (e.g. "Diese Einheit gibt es nicht (mehr).") are already German.
	// SvelteKit's default texts ("Not Found", "Internal Error") are replaced with German ones.
	let text = $derived.by(() => {
		const meldung = page.error?.message;
		if (page.status === 404 && (!meldung || meldung === 'Not Found')) {
			return 'Diese Seite gibt es nicht. Vielleicht ist der Link veraltet oder falsch geschrieben.';
		}
		if (!meldung || meldung === 'Internal Error') {
			return 'Es ist ein unerwarteter Fehler aufgetreten. Bitte versuche es in einem Moment nochmals.';
		}
		return meldung;
	});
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
		<p class="ohne-abstand">{text}</p>
	</div>
	{#if page.status >= 500}
		<!-- e.g. 503: database not reachable – often it works again a moment later -->
		<div class="aktionen">
			<a class="btn btn-primaer" href={page.url.pathname} data-sveltekit-reload>
				Nochmals versuchen
			</a>
			<a class="btn btn-sekundaer" href="/">Zur Wochenübersicht</a>
		</div>
	{:else}
		<a class="btn btn-primaer" href="/">Zur Wochenübersicht</a>
	{/if}
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
</style>
