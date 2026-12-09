<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Wer bist du? · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Wer bist du?" />

<main class="inhalt">
	<p class="einleitung">Wähle deinen Namen, damit du deine eigenen Einheiten siehst.</p>

	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}

	<ul class="liste">
		{#each data.spieler as s (s._id)}
			<li>
				<form method="POST" action="/wer-bist-du" {@attach sperreBeimSenden('Bitte warten …')}>
					<input type="hidden" name="id" value={s._id} />
					<button type="submit" class="btn btn-sekundaer" aria-current={s._id === data.aktuellId}>
						{s.name}{#if s._id === data.aktuellId}<span class="leise zusatz">(aktuell)</span>{/if}
					</button>
				</form>
			</li>
		{/each}
	</ul>

	<p class="leise hinweis">
		Prototyp: Die Auswahl gilt nur auf diesem Gerät und braucht kein Passwort. Es sind nur
		Beispieldaten gespeichert.
	</p>

	<footer class="fuss">
		<a href="/trainer">Zum Trainer-Bereich</a>
	</footer>
</main>

<style>
	.einleitung,
	.hinweis {
		margin: 0;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.liste form {
		margin: 0;
	}
	.liste .btn {
		width: 100%;
	}
	.fuss {
		text-align: center;
		font-size: 0.9rem;
	}
	.fuss a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.6rem;
	}
</style>
