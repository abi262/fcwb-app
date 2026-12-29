<script>
	import { DATENSCHUTZ_HINWEIS } from '#lib/ardor.js';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import ArdorMarke from '#lib/components/ArdorMarke.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import ProfilFormular from '#lib/components/ProfilFormular.svelte';
	import ProfilKarte from '#lib/components/ProfilKarte.svelte';
	import Gesundheitshinweis from '#lib/components/Gesundheitshinweis.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import OptionZeile from '#lib/components/OptionZeile.svelte';
	import KitBild from '#lib/components/KitBild.svelte';
	import ZahlenErklaert from '#lib/components/ZahlenErklaert.svelte';
	import { profilZuWerten } from '#lib/validation.js';
	import { page } from '$app/state';

	let { data, form } = $props();

	const ANSICHTEN = [
		{ id: 'karte', name: 'Karte' },
		{ id: 'ganz', name: 'Ganzkörper' },
		{ id: 'team', name: 'Teamansicht' }
	];

	let erstesMal = $derived(!data.spieler.profil);
	let werte = $derived(form?.werte ?? profilZuWerten(data.spieler.profil));
	let a = $derived(data.ardor);
	// Paket 18: the illustration wears the blue outfield base kit; a goalkeeper's base kit is black,
	// so goalkeepers keep the drawn figure in their real kit
	let bearbeitenOffen = $derived(
		Boolean(form?.allgemein || Object.keys(form?.fehler ?? {}).length) ||
			page.url.searchParams.has('bearbeiten')
	);
	// Paket 29: three groups instead of one long list; the trainer area stays apart
	let gruppen = $derived(
		a
			? [
					{
						titel: 'Meine Entwicklung',
						zeilen: [
							{
								href: '/profil/entwicklung',
								titel: 'Attribute',
								text: '6 Attribute · Simulation',
								icon: 'verlauf'
							},
							{
								href: '/profil/ziele',
								titel: 'Persönliche Ziele · Privat',
								text: a.hauptziel ? `${a.hauptziel} · 2 Nebenziele` : 'Hauptziel und 2 Nebenziele',
								icon: 'stern'
							},
							{
								href: '/fortschritt',
								titel: 'Trainingsverlauf',
								text: 'Deine Wochen, XP und Serie',
								icon: 'kalender'
							},
							...(a.erwachen === 'fertig'
								? [
										{
											href: '/erwachen?schritt=kraefte',
											titel: 'Spielertyp',
											text: 'Ansehen, Figur wechseln, Test wiederholen',
											icon: 'stern'
										}
									]
								: [])
						]
					},
					{
						titel: 'Meine Sammlung',
						zeilen: [
							{
								href: '/kabine',
								titel: 'Kabine',
								text: `${a.punkte} Saisonpunkte · Trikot und Aura anlegen`,
								icon: 'pokal'
							},
							{
								href: '/kabine/trikots',
								titel: 'Trikots',
								text: 'Alle acht Ränge gross ansehen',
								icon: 'trikot'
							},
							{
								href: '/kabine?bereich=sammlung',
								titel: 'Trophäen',
								text: 'Sondereditionen und Erfolge',
								icon: 'pokal'
							},
							{
								href: '/profil/bild',
								titel: 'Spielerkarte speichern',
								text: 'Als Bild auf deinem Gerät, mit Feldern deiner Wahl',
								icon: 'karte'
							}
						]
					},
					{
						titel: 'Mein Account',
						zeilen: [
							...(data.spieler.demo
								? [
										{
											href: '/demo',
											titel: 'Meine Demo',
											text: 'Fortsetzen oder zurücksetzen',
											icon: 'info'
										}
									]
								: []),
							{
								href: '/profil/karte',
								titel: data.spieler.karte ? 'Trainingsstil' : 'Trainingsstil ergänzen (freiwillig)',
								text: a.trainingsstil ?? 'Wie du am liebsten trainierst',
								icon: 'training'
							},
							{
								href: '/profil/sichtbarkeit',
								titel: 'Privatsphäre',
								text: 'Was das Team sieht, Spitzname, Leitspruch, Effekte',
								icon: 'schloss'
							},
							{
								href: '/mehr',
								titel: 'Einstellungen',
								text: 'Bewegung und weitere Seiten',
								icon: 'info'
							},
							{
								href: '/hilfe',
								titel: 'Hilfe',
								text: 'Alle Bereiche und Zahlen kurz erklärt',
								icon: 'karte'
							}
						]
					}
				]
			: []
	);
</script>

<svelte:head>
	<title>Mein Profil · FCWB Rückrunde</title>
</svelte:head>

{#if form?.allgemein}
	<Meldung oben typ="fehler" text={form.allgemein} />
{:else if a?.meldung}
	<Meldung oben typ="erfolg" text={a.meldung} schliessenHref="/profil" />
{/if}

{#if erstesMal}
	<AppHeader
		titel="Mein Profil"
		untertitel={`Hallo ${data.spieler.name}`}
		zurueckHref="/wer-bist-du"
		zurueckText="Anderen Spieler wählen"
	/>
{/if}

<main class="inhalt" class:ardor={a} style:--c={a?.karte.aura?.farbe}>
	{#if a}
		<header class="kopf">
			<ArdorMarke verein="Profil" />
			<a class="zurueck" href="/">Zur Wochenübersicht</a>
		</header>
		<h1 class="sr-only">Mein Profil</h1>

		<nav class="reiter" aria-label="Ansicht der Spielerkarte">
			{#each ANSICHTEN as v (v.id)}
				<a
					href="?ansicht={v.id}"
					class:aktiv={a.ansicht === v.id}
					aria-current={a.ansicht === v.id ? 'page' : undefined}
				>
					{v.name}
				</a>
			{/each}
		</nav>

		{#if a.ansicht === 'ganz'}
			<section class="buehne" aria-label="Ganzkörper">
				<div class="figur-gross">
					<CharakterFigur
						ansicht="koerper"
						figur={a.karte.figur}
						kit={a.karte.figurKit}
						aura={{ haupt: a.karte.aura?.farbe, neben: a.karte.aura?.akzent }}
						effekte={a.effekte}
						beschreibung="Deine Figur im Trikot {a.karte.trikotName ?? a.karte.trikot}"
					/>
				</div>
				<h2>
					{a.karte.titel ?? a.karte.name}{#if a.karte.faehigkeit}&nbsp;· {a.karte.faehigkeit}{/if}
				</h2>
			</section>
			<section class="kasten ausstattung" aria-labelledby="ausstattung-titel">
				<div>
					<h2 id="ausstattung-titel">Angelegte Ausstattung</h2>
					<p>Trikot {a.karte.trikotName ?? a.karte.trikot}</p>
					<p>
						Aura {a.karte.aura?.name ?? 'noch offen'}{#if a.karte.aura?.nebenName}&nbsp;+
							{a.karte.aura.nebenName}{/if}
					</p>
					<p class="leise">
						Hose, Stutzen und Schuhe gehören zur Zeichnung und sind für alle Stufen gleich.
					</p>
					<a class="textlink" href="/kabine">Ausrüstung in der Kabine</a>
				</div>
			</section>
		{:else if a.ansicht === 'team'}
			<ProfilKarte karte={a.team} effekte={a.effekte} />
			<section class="kasten">
				<h2>So sieht dich das Team</h2>
				<p>
					Name und Figur bleiben erkennbar. Alles andere zeigst du nur, wenn du es freigibst.
					{DATENSCHUTZ_HINWEIS}
				</p>
				<a class="btn btn-sekundaer" href="/profil/sichtbarkeit">Sichtbarkeit ändern</a>
			</section>
		{:else}
			<ProfilKarte karte={a.karte} level={a.level} effekte={a.effekte} />
		{/if}

		{#if a.ansicht !== 'team'}
			<section class="kasten" aria-labelledby="stufen-titel">
				<h2 id="stufen-titel">Deine Trikots</h2>
				<p>Tippe auf ein Trikot, um es gross zu sehen.</p>
				<ul class="stufen">
					{#each a.stufen as s (s.id)}
						<li>
							<a
								href="/kabine/trikots?stufe={s.id}"
								class:an={s.zustand === 'angelegt'}
								style:--rang={s.farbe}
								style:--rangfarbe={s.farbe}
							>
								<KitBild kit={s.kit} gesperrt={s.zustand === 'gesperrt'} traege klein />
								<strong>{s.id}<span class="sr-only"> {s.name},</span></strong>
								<span class="zustand">
									{#if s.zustand === 'gesperrt'}
										<span class="sr-only">gesperrt, </span>noch {s.fehlen}
										<span class="sr-only">Punkte</span>
									{:else}
										{s.zustand}
									{/if}
								</span>
							</a>
						</li>
					{/each}
				</ul>
				<p>
					Neue Trikots gibt es mit Saisonpunkten, nicht mit XP. Die Zahl zeigt, wie viele Punkte
					noch fehlen.
				</p>
				<details class="zahlen">
					<summary>Was bedeuten Level, Rang und OVR?</summary>
					<ZahlenErklaert />
				</details>
			</section>
		{/if}

		{#if a.erwachen !== 'fertig'}
			<section class="kasten einladung">
				<p class="tag">Freiwillig · 9 Fragen</p>
				<h2>Dein Erwachen</h2>
				<p>
					Welcher Spielertyp steckt in dir? Entdecke ihn und schalte deine Aura frei. Ohne Test
					fehlt dir nichts: Punkte und Training bleiben gleich.
				</p>
				<a class="btn btn-primaer" href="/erwachen">
					{a.erwachen === 'offen' ? 'Erwachen starten' : 'Erwachen fortsetzen'}
				</a>
			</section>
		{/if}

		<nav class="gruppen" aria-label="Bereiche im Profil">
			{#each gruppen as g (g.titel)}
				<section>
					<h2 class="abschnitt">{g.titel}</h2>
					{#if g.titel === 'Mein Account'}
						<!-- Paket 19: with an existing profile the long questionnaire is folded away (native details,
						     works without JavaScript). It opens on errors and for /profil?bearbeiten=1#trainingsprofil -->
						<details class="profil-bearbeiten" id="trainingsprofil" open={bearbeitenOffen}>
							<summary>
								<span class="titel">Trainingsprofil bearbeiten</span>
								<span class="leise">Position, Trainingsort, Fitness, Schwerpunkt</span>
							</summary>
							{@render fragebogen()}
						</details>
					{/if}
					<ul class="bereiche">
						{#each g.zeilen as b (b.href)}
							<li><OptionZeile href={b.href} titel={b.titel} text={b.text} icon={b.icon} /></li>
						{/each}
					</ul>
				</section>
			{/each}
		</nav>
	{:else}
		{@render fragebogen()}
	{/if}

	{#snippet fragebogen()}
		<p class="einleitung">
			{#if erstesMal}
				Schön, dass du da bist! Beantworte 4 kurze Fragen und speichere dein Profil. Danach siehst
				du deine Woche. Dein Trainer wählt mit deinen Antworten einen Plan, der zu dir passt.
			{:else}
				Hat sich etwas geändert? Dein Trainer sieht die neuen Angaben.
			{/if}
		</p>

		<ProfilFormular {werte} fehler={form?.fehler ?? {}} abbrechenHref={erstesMal ? null : '/'} />
	{/snippet}

	{#if a}
		<!-- another role, so it is not one of the own areas -->
		<div class="trainer-zugang">
			<OptionZeile
				href="/trainer"
				titel="Trainer-Bereich"
				text="Nur mit Trainer-Code"
				icon="taktik"
			/>
		</div>
	{/if}

	<Gesundheitshinweis />
</main>

<style>
	.stufen {
		list-style: none;
		margin: 0.5rem 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.4rem;
	}
	.zahlen summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
		text-decoration: underline;
		cursor: pointer;
	}
	.stufen a {
		display: flex;
		flex-direction: column;
		align-items: center;
		height: 100%;
		padding: 0.25rem 0.2rem 0.4rem;
		border: 1px solid color-mix(in srgb, var(--rang) 55%, transparent);
		border-radius: 12px;
		background: radial-gradient(
			circle at 50% 38%,
			color-mix(in srgb, var(--rang) 26%, transparent),
			transparent 68%
		);
		color: var(--text);
		line-height: 1.2;
		text-align: center;
		text-decoration: none;
	}
	.stufen .an {
		border: 2px solid var(--rang);
		background-color: var(--flaeche);
	}
	.stufen .zustand {
		font-size: 0.75rem;
	}
	.gruppen {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}
	.gruppen section {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.trainer-zugang {
		padding-top: var(--abstand-4);
		border-top: 1px solid var(--rand-leicht);
	}
	.buehne {
		position: relative;
		isolation: isolate;
	}
	.figur-gross,
	.buehne h2,
	.buehne p {
		position: relative;
	}

	.einleitung {
		margin: 0;
	}
	.ardor {
		background: linear-gradient(var(--flaeche), var(--hintergrund) 420px);
	}
	.kopf {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		flex-wrap: wrap;
	}
	.tag {
		color: var(--c, var(--eis));
	}
	.zurueck {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-size: 0.9rem;
	}
	.reiter {
		display: flex;
		gap: 0.4rem;
	}
	.reiter a {
		flex: 1;
		display: grid;
		place-items: center;
		min-height: 44px;
		padding: 0.3rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 12px;
		background: var(--flaeche);
		color: var(--text);
		font-size: 0.85rem;
		font-weight: 650;
		text-decoration: none;
	}
	.reiter a.aktiv {
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	.buehne {
		overflow: hidden;
		padding-bottom: 0.75rem;
		border-radius: 16px;
		background: radial-gradient(ellipse, var(--blau-hell), var(--hintergrund));
		text-align: center;
	}
	.figur-gross {
		width: min(74%, 300px);
		margin: 0 auto;
		padding-top: 1rem;
	}
	.buehne h2 {
		margin: 0.5rem 0 0;
	}
	.profil-bearbeiten {
		margin: 0;
		border: 1px solid var(--rand-leicht);
		border-radius: 16px;
		background: var(--flaeche-tief);
	}
	.profil-bearbeiten > summary {
		display: grid;
		gap: 0.15rem;
		min-height: 48px;
		padding: 0.8rem 2.6rem 0.8rem 1rem;
		position: relative;
		cursor: pointer;
		list-style: none;
	}
	.profil-bearbeiten > summary::-webkit-details-marker {
		display: none;
	}
	.profil-bearbeiten > summary::after {
		content: '+';
		position: absolute;
		right: 1rem;
		top: 50%;
		translate: 0 -50%;
		font-size: 1.4rem;
		color: var(--akzent-text);
	}
	.profil-bearbeiten[open] > summary::after {
		content: '–';
	}
	.profil-bearbeiten > summary .titel {
		font-weight: 700;
	}
	.profil-bearbeiten > :not(summary) {
		margin-inline: 1rem;
	}
	.profil-bearbeiten[open] {
		padding-bottom: 1rem;
	}
	.ausstattung {
		display: flex;
		gap: 0.9rem;
		align-items: center;
	}
	.ausstattung p {
		margin: 0.15rem 0;
	}
	.textlink {
		display: inline-block;
		min-height: 44px;
		padding-top: 0.6rem;
		color: var(--akzent-text);
	}
	.leise {
		color: var(--text-leise);
		font-size: 0.9rem;
	}
	.kasten {
		padding: 0.9rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 16px;
		background: var(--flaeche-tief);
	}
	.kasten h2 {
		margin: 0.2rem 0 0.4rem;
	}
	.kasten p {
		color: var(--text-leise);
	}
	.tag {
		margin: 0;
		font:
			bold 0.72rem Arial,
			sans-serif;
		letter-spacing: 1.6px;
		text-transform: uppercase;
	}
	.abschnitt {
		margin: var(--abstand-3) 0 0;
		font-size: 1.05rem;
	}
	.bereiche {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
</style>
