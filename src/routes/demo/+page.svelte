<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let bis = $derived(
		new Date(data.ablauf).toLocaleDateString('de-CH', {
			day: 'numeric',
			month: 'long',
			timeZone: 'Europe/Zurich'
		})
	);
</script>

<svelte:head>
	<title>Meine Demo · FCWB Rückrunde</title>
</svelte:head>

{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{:else if data.zurueckgesetzt}
	<Meldung oben text="Deine Demo ist wieder wie am Anfang." schliessenHref="/demo" />
{/if}

<AppHeader
	titel="Meine Demo"
	untertitel={data.titel}
	zurueckHref="/wer-bist-du"
	zurueckText="Zur Auswahl"
/>

<main class="inhalt">
	{#if data.bestaetigen}
		<!-- confirmation step: cannot be undone (same pattern as in the trainer area) -->
		<section class="karte gefahr" aria-labelledby="reset-titel">
			<h2 id="reset-titel">Meine Demo wirklich zurücksetzen?</h2>
			<p>
				Training, Punkte, Quiz, Figur, Ziele und Ausrüstung dieser Demo gehen verloren. Andere
				Personen sind nicht betroffen.
			</p>
			<form
				method="POST"
				action="?/zuruecksetzen"
				{@attach sperreBeimSenden('Wird zurückgesetzt …')}
			>
				<button type="submit" class="btn btn-gefahr">Ja, meine Demo zurücksetzen</button>
			</form>
			<a class="btn btn-sekundaer" href="/demo">Abbrechen</a>
		</section>
	{:else}
		<form method="POST" action="?/fortsetzen" {@attach sperreBeimSenden()}>
			<button type="submit" class="btn btn-primaer">Demo fortsetzen</button>
		</form>
		<section class="karte" aria-labelledby="info-titel">
			<h2 id="info-titel">So funktioniert deine Demo</h2>
			<ul>
				<li>Dein Spielstand ist von allen anderen getrennt.</li>
				<li>Du kannst auf diesem Gerät und in diesem Browser weitermachen, bis {bis}.</li>
				<li>Das Team siehst du nur an. Antworten und Abstimmen gehören zum gemeinsamen Team.</li>
				<li>Es gibt kein Konto und kein Passwort.</li>
			</ul>
		</section>
		<a class="btn btn-gefahr-sekundaer" href="/demo?zuruecksetzen=1">Meine Demo zurücksetzen …</a>
	{/if}
</main>

<style>
	.karte {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	h2,
	p,
	form {
		margin: 0;
	}
	form .btn {
		width: 100%;
	}
	ul {
		margin: 0;
		padding-left: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.gefahr {
		border: 2px solid var(--rot);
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
