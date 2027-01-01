<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data } = $props();

	// ARDOR XI (A1): this page is reached from Profil; Team and Training are in the main navigation
	const BEREICHE = [
		{ href: '/hilfe', titel: 'Wo finde ich was?', text: 'Alle Bereiche und Zahlen kurz erklärt' },
		{ href: '/kabine', titel: 'Kabine', text: 'Saisonpunkte, Trikots und dein Wochenabschluss' },
		{ href: '/fortschritt', titel: 'Verlauf', text: 'Deine Wochen, XP und Serie' },
		{
			href: '/team/spielplan',
			titel: 'Spielplan',
			text: 'Spiele und Tabelle der 4. Liga, Gruppe 7'
		},
		{ href: '/uebungen', titel: 'Übungen', text: 'Übungsbibliothek mit Anleitung' },
		{ href: '/trainer', titel: 'Trainer-Bereich', text: 'Pläne, Teamwochen und Freigaben' }
	];
</script>

<svelte:head>
	<title>Mehr · FCWB Rückrunde</title>
</svelte:head>

{#if data.gespeichert}
	<Meldung oben text="Einstellung gespeichert." schliessenHref="/mehr" />
{/if}

<AppHeader titel="Mehr" zurueckHref="/profil" zurueckText="Zum Profil" />

<main class="inhalt">
	<ul class="liste">
		{#each BEREICHE as b (b.href)}
			<li>
				<a class="karte zeile" href={b.href}>
					<span class="titel">{b.titel}</span>
					<span class="leise">{b.text}</span>
				</a>
			</li>
		{/each}
	</ul>

	<section class="karte" aria-labelledby="einstellungen-titel">
		<h2 id="einstellungen-titel">Ton und Bewegung</h2>
		<p class="leise ohne-abstand">
			Die App spielt nie von selbst Töne ab. Bewegungen sind kurz; hier schaltest du sie ganz aus.
			Eine Einstellung «Bewegung reduzieren» im Handy gilt immer.
		</p>
		<form method="POST" class="aktionen" {@attach sperreBeimSenden()}>
			{#if data.ohneBewegung}
				<p class="ohne-abstand"><strong>Bewegung: aus</strong></p>
				<button class="btn btn-sekundaer" name="bewegung" value="an">Bewegung einschalten</button>
			{:else}
				<p class="ohne-abstand"><strong>Bewegung: an</strong></p>
				<button class="btn btn-sekundaer" name="bewegung" value="aus">Bewegung ausschalten</button>
			{/if}
		</form>
	</section>
</main>

<style>
	.ohne-abstand {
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
	.zeile {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		min-height: 48px;
		color: var(--text);
		text-decoration: none;
	}
	.titel {
		font-weight: 800;
		color: var(--akzent-text);
	}
	.zeile:hover .titel {
		text-decoration: underline;
	}
	.aktionen {
		margin-top: 0.75rem;
	}
</style>
