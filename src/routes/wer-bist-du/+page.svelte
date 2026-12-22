<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let kopien = $derived(data.vorlagen.filter((v) => v.id !== 'neu'));
</script>

<svelte:head>
	<title>Wer bist du? · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Wer bist du?" aktionHref="/trainer" aktionText="Trainer-Bereich" />

{#snippet starten()}
	<form method="POST" action="/demo?/starten" {@attach sperreBeimSenden('Bitte warten …')}>
		<input type="hidden" name="vorlage" value="neu" />
		<button type="submit" class="btn {data.demo ? 'btn-sekundaer' : 'btn-primaer'}">
			Neu starten
		</button>
	</form>
	<p class="leise ohne-abstand">Mit Einführung: Position, Training und Figur. Überspringbar.</p>

	<h3 id="kopie-titel">Oder Beispielprofil wählen</h3>
	<ul class="liste" aria-labelledby="kopie-titel">
		{#each kopien as v (v.id)}
			<li>
				<form method="POST" action="/demo?/starten" {@attach sperreBeimSenden('Bitte warten …')}>
					<input type="hidden" name="vorlage" value={v.id} />
					<button type="submit" class="btn btn-sekundaer vorlage">
						<span>{v.titel}</span>
						<span class="leise zusatz">{v.text}</span>
					</button>
				</form>
			</li>
		{/each}
	</ul>
{/snippet}

{#snippet gemeinsame()}
	<p class="einleitung">
		Wähle deinen Namen. Beim ersten Mal stellst du danach in 4 kurzen Fragen dein Training ein.
	</p>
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
{/snippet}

<main class="inhalt">
	{#if data.beendet}
		<Meldung
			typ="info"
			text="Deine Demo ist abgelaufen oder wurde beendet. Starte einfach eine neue."
		/>
	{/if}
	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}

	{#if data.demoAktiv}
		<section class="karte karte-akzent demo" aria-labelledby="demo-titel">
			<h2 id="demo-titel">Deine eigene Demo</h2>
			<p class="ohne-abstand">
				Dein Spielstand gehört nur dir. Andere Testpersonen sehen und verändern ihn nicht. Ohne
				Registrierung, nur mit Beispieldaten.
			</p>
			{#if data.demo}
				<form method="POST" action="/demo?/fortsetzen" {@attach sperreBeimSenden()}>
					<button type="submit" class="btn btn-primaer">Demo fortsetzen</button>
				</form>
				<p class="leise ohne-abstand">
					{data.demo.titel}. <a href="/demo">Meine Demo verwalten</a>
				</p>
				<details>
					<summary>Neue Demo starten</summary>
					<div class="stapel">
						<p class="ohne-abstand">
							<strong>Deine bisherige Demo wird dabei gelöscht.</strong>
						</p>
						{@render starten()}
					</div>
				</details>
			{:else}
				{@render starten()}
			{/if}
		</section>

		<details class="karte gemeinsam">
			<summary>Gemeinsame Beispielspieler</summary>
			<div class="stapel">
				<p class="leise ohne-abstand">
					Für Team- und Trainertests. Alle Personen teilen sich diese Spieler und ihren Stand.
				</p>
				{@render gemeinsame()}
			</div>
		</details>
	{:else}
		{@render gemeinsame()}
	{/if}

	<p class="leise hinweis">
		Prototyp: Die Auswahl gilt nur auf diesem Gerät und braucht kein Passwort. Es sind nur
		Beispieldaten gespeichert. Gib keine echten Namen oder Gesundheitsangaben ein.
	</p>
</main>

<style>
	.einleitung,
	.hinweis,
	.ohne-abstand {
		margin: 0;
	}
	.demo,
	.stapel {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	h2,
	h3 {
		margin: 0;
	}
	h3 {
		margin-top: 0.4rem;
		font-size: 1.05rem;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	form {
		margin: 0;
	}
	form .btn {
		width: 100%;
	}
	.vorlage {
		flex-direction: column;
		gap: 0.1rem;
	}
	.vorlage .zusatz {
		font-weight: 500;
	}
	summary {
		display: flex;
		align-items: center;
		min-height: 48px;
		cursor: pointer;
		font-weight: 700;
		color: var(--akzent-text);
	}
	summary::before {
		content: '+';
		width: 1.4rem;
	}
	details[open] > summary::before {
		content: '–';
	}
</style>
