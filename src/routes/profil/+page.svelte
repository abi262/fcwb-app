<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import ProfilFormular from '#lib/components/ProfilFormular.svelte';
	import Gesundheitshinweis from '#lib/components/Gesundheitshinweis.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import OptionZeile from '#lib/components/OptionZeile.svelte';
	import { profilZuWerten } from '#lib/validation.js';

	let { data, form } = $props();

	const BEREICHE = [
		{ href: '/fortschritt', titel: 'Verlauf', text: 'Deine Wochen, XP und Serie', icon: 'verlauf' },
		{
			href: '/kabine',
			titel: 'Kabine',
			text: 'Saisonpunkte, Trikots, Wochenabschluss',
			icon: 'pokal'
		},
		{ href: '/mehr', titel: 'Einstellungen', text: 'Bewegung und weitere Seiten', icon: 'info' },
		{ href: '/trainer', titel: 'Trainer-Bereich', text: 'Nur mit Trainer-Code', icon: 'schloss' }
	];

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
	{#if data.karte}
		<a class="karte karte-akzent spielerkarte" href="/kabine">
			<img src={data.karte.bild} alt="Trikot {data.karte.trikot}" width="96" height="96" />
			<span class="infos">
				<span class="label-klein">
					{data.karte.position}{#if data.karte.typ}&nbsp;· {data.karte.typ}{/if}
				</span>
				<span class="name">{data.spieler.name}</span>
				<span>Rang {data.karte.rang} · {data.karte.punkte} Saisonpunkte</span>
				{#if data.karte.naechster}
					<span class="leise">
						{data.karte.punkte} von {data.karte.naechster.ab} Punkten bis {data.karte.naechster
							.name}
					</span>
				{/if}
				<span class="weiter">Zur Kabine →</span>
			</span>
		</a>
	{/if}

	<!-- ARDOR XI (A1): the earlier pages of "Verlauf" and "Mehr" belong to Profil now -->
	{#if !erstesMal}
		<nav aria-label="Bereiche im Profil">
			<ul class="bereiche">
				{#each BEREICHE as b (b.href)}
					<li><OptionZeile href={b.href} titel={b.titel} text={b.text} icon={b.icon} /></li>
				{/each}
			</ul>
		</nav>
	{/if}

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
	.bereiche {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.spielerkarte {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		color: var(--text);
		text-decoration: none;
	}
	.spielerkarte img {
		flex: none;
		width: 96px;
		height: 96px;
		object-fit: contain;
		border-radius: var(--radius);
		background: var(--blau-tief);
	}
	.infos {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		min-width: 0;
	}
	.name {
		font: var(--titel-schrift);
		font-size: 1.5rem;
		text-transform: uppercase;
		overflow-wrap: anywhere;
	}
	.weiter {
		color: var(--akzent-text);
		font-weight: 700;
	}
	.spielerkarte:hover .weiter {
		text-decoration: underline;
	}
</style>
