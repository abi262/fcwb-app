<script>
	import { DATENSCHUTZ_HINWEIS } from '#lib/ardor.js';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import AnimeGanz from '#lib/components/AnimeGanz.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import ProfilFormular from '#lib/components/ProfilFormular.svelte';
	import ProfilKarte from '#lib/components/ProfilKarte.svelte';
	import Gesundheitshinweis from '#lib/components/Gesundheitshinweis.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import OptionZeile from '#lib/components/OptionZeile.svelte';
	import { profilZuWerten } from '#lib/validation.js';
	import { page } from '$app/state';

	let { data, form } = $props();

	let weitere = $derived([
		...(data.spieler.demo
			? [{ href: '/demo', titel: 'Meine Demo', text: 'Fortsetzen oder zurücksetzen', icon: 'info' }]
			: []),
		{ href: '/fortschritt', titel: 'Verlauf', text: 'Deine Wochen, XP und Serie', icon: 'verlauf' },
		{ href: '/mehr', titel: 'Einstellungen', text: 'Bewegung und weitere Seiten', icon: 'info' },
		{
			href: '/hilfe',
			titel: 'Wo finde ich was?',
			text: 'Alle Bereiche auf einen Blick',
			icon: 'karte'
		},
		{ href: '/trainer', titel: 'Trainer-Bereich', text: 'Nur mit Trainer-Code', icon: 'schloss' }
	]);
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
	let torwart = $derived(data.spieler.profil?.position === 'torwart');
	let bearbeitenOffen = $derived(
		Boolean(form?.allgemein || Object.keys(form?.fehler ?? {}).length) ||
			page.url.searchParams.has('bearbeiten')
	);
	let bereiche = $derived(
		a
			? [
					{
						href: '/profil/entwicklung',
						titel: 'Entwicklung',
						text: '6 Attribute · Simulation',
						icon: 'verlauf'
					},
					{
						href: '/profil/ziele',
						titel: 'Meine Ziele · Privat',
						text: a.hauptziel ? `${a.hauptziel} · 2 Nebenziele` : 'Hauptziel und 2 Nebenziele',
						icon: 'stern'
					},
					{
						href: '/kabine',
						titel: 'Kabine & Sammlung',
						text: `${a.punkte} Saisonpunkte · Trikots, Aura, Trophäen`,
						icon: 'pokal'
					},
					{
						href: '/profil/sichtbarkeit',
						titel: 'Privatsphäre & Effekte',
						text: 'Spitzname, Leitspruch, Teamkarte, Effekte',
						icon: 'schloss'
					},
					{
						href: '/profil/bild',
						titel: 'Karte als Bild speichern',
						text: 'PNG mit Feldern deiner Wahl, nur lokal',
						icon: 'karte'
					}
				]
			: []
	);
</script>

<svelte:head>
	<title>Mein Profil · FCWB Rückrunde</title>
</svelte:head>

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
			<p class="marke">ARDOR <i>XI</i> · Profil</p>
			<a class="zurueck" href="/">Zur Wochenübersicht</a>
		</header>
		<h1 class="sr-only">Mein Profil</h1>

		{#if a.meldung}
			<Meldung typ="erfolg" text={a.meldung} schliessenHref="/profil" />
		{/if}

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
				<div class="kulisse" aria-hidden="true">
					<CharakterFigur figur={a.karte.figur} ansicht="portrait" effekte={0} />
				</div>
				<div class="figur-gross">
					<AnimeGanz
						figur={a.karte.figur}
						nurVektor={torwart}
						beschreibung={torwart
							? `Deine Figur im Trikot ${a.karte.trikotName ?? a.karte.trikot}`
							: 'Illustration deiner Figur im blauen Basistrikot'}
						kit={torwart ? a.karte.trikot : 'E'}
					/>
				</div>
				{#if !torwart}
					<p class="leise bildhinweis">Illustration · Basistrikot für alle Stufen</p>
				{/if}
				<h2>
					{a.karte.titel ?? a.karte.name}{#if a.karte.faehigkeit}&nbsp;· {a.karte.faehigkeit}{/if}
				</h2>
			</section>
			<section class="kasten ausstattung" aria-labelledby="ausstattung-titel">
				<div class="figur-klein">
					<CharakterFigur
						figur={a.karte.figur}
						kit={a.karte.trikot}
						aura={{ haupt: a.karte.aura?.farbe, neben: a.karte.aura?.akzent }}
						effekte={a.effekte}
						beschreibung="Deine Figur im Trikot {a.karte.trikotName ?? a.karte.trikot}"
					/>
				</div>
				<div>
					<h2 id="ausstattung-titel">Angelegte Ausstattung</h2>
					<p>Trikot {a.karte.trikotName ?? a.karte.trikot}</p>
					<p>
						Aura {a.karte.aura?.name ?? 'noch offen'}{#if a.karte.aura?.nebenName}&nbsp;+
							{a.karte.aura.nebenName}{/if}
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
				<ul class="stufen">
					{#each a.stufen as s (s.id)}
						<li>
							<a
								href="/kabine"
								class:an={s.zustand === 'angelegt'}
								class:zu={s.zustand.startsWith('gesperrt')}
								style:--rang={s.farbe}
								title="{s.name}: {s.zustand}"
							>
								<strong>{s.id}</strong>
								<span class="sr-only">{s.name}, {s.zustand}</span>
								<span aria-hidden="true">
									{s.zustand === 'angelegt' ? '✓' : s.zustand === 'frei' ? 'frei' : '🔒'}
								</span>
							</a>
						</li>
					{/each}
				</ul>
				<p>Neue Trikots gibt es mit Saisonpunkten. Anlegen kannst du sie in der Kabine.</p>
			</section>
		{/if}

		{#if a.erwachen !== 'fertig'}
			<section class="kasten einladung">
				<p class="tag">Freiwillig · 9 oder 12 Fragen</p>
				<h2>Dein Erwachen</h2>
				<p>
					Neun Entscheidungen zeigen deinen Spielertyp, deine Aura und deinen Titel. Ohne Test fehlt
					dir nichts: Punkte und Training bleiben gleich.
				</p>
				<a class="btn btn-primaer" href="/erwachen">
					{a.erwachen === 'offen' ? 'Erwachen starten' : 'Erwachen fortsetzen'}
				</a>
			</section>
		{/if}

		<nav aria-label="Bereiche im Profil">
			<ul class="bereiche">
				{#each bereiche as b (b.href)}
					<li><OptionZeile href={b.href} titel={b.titel} text={b.text} icon={b.icon} /></li>
				{/each}
				{#if a.erwachen === 'fertig'}
					<li>
						<OptionZeile
							href="/erwachen?schritt=kraefte"
							titel="Spielertyp & Erwachen"
							text="Deine zwei Kräfte, Figur wechseln, Test wiederholen"
							icon="stern"
						/>
					</li>
				{/if}
			</ul>
		</nav>

		<h2 class="abschnitt">Weitere Bereiche</h2>
		<ul class="bereiche">
			{#each weitere as b (b.href)}
				<li><OptionZeile href={b.href} titel={b.titel} text={b.text} icon={b.icon} /></li>
			{/each}
		</ul>

		<!-- Paket 19: with an existing profile the long questionnaire is folded away (native details, works
		     without JavaScript and with the keyboard). It opens on errors and for the direct link
		     /profil?bearbeiten=1#trainingsprofil. -->
		<details class="profil-bearbeiten" id="trainingsprofil" open={bearbeitenOffen}>
			<summary>
				<span class="titel">Trainingsprofil bearbeiten</span>
				<span class="leise">Position, Trainingsort, Fitness, Schwerpunkt</span>
			</summary>
			{@render fragebogen()}
		</details>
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

		{#if form?.allgemein}
			<Meldung typ="fehler" text={form.allgemein} />
		{/if}

		<ProfilFormular {werte} fehler={form?.fehler ?? {}} abbrechenHref={erstesMal ? null : '/'} />
	{/snippet}

	<!-- Player card of Paket 06 (README 4.1.11): now called «Trainingsstil» (decision W3), data unchanged -->
	{#if !erstesMal}
		<a class="btn btn-sekundaer" href="/profil/karte">
			{data.spieler.karte
				? `Trainingsstil ansehen und ändern${a?.trainingsstil ? ` (${a.trainingsstil})` : ''}`
				: 'Trainingsstil ergänzen (freiwillig)'}
		</a>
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
	.stufen a {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.3rem;
		min-height: 44px;
		border: 1px solid var(--rang);
		border-radius: 10px;
		color: var(--text);
		font-size: var(--schrift-klein);
		text-decoration: none;
	}
	.stufen .an {
		background: #122e57;
		border-width: 2px;
	}
	.stufen .zu {
		border-style: dashed;
		color: var(--text-leise);
	}
	.kulisse {
		position: absolute;
		inset: 0 0 0 auto;
		width: 65%;
		pointer-events: none;
		mask-image: linear-gradient(120deg, transparent 16%, #000 72%);
		opacity: 0.36;
		filter: saturate(0.75);
	}
	.buehne {
		position: relative;
		isolation: isolate;
	}
	.buehne .kulisse {
		bottom: 26%;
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
		background: linear-gradient(#102748, #060d1d 420px);
	}
	.kopf {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		flex-wrap: wrap;
	}
	.marke {
		margin: 0;
		font:
			italic 900 1.2rem Arial,
			sans-serif;
	}
	.marke i,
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
		border: 1px solid #304c70;
		border-radius: 12px;
		background: #162d4b;
		color: var(--text);
		font-size: 0.85rem;
		font-weight: 650;
		text-decoration: none;
	}
	.reiter a.aktiv {
		border-color: #67d4ff;
		background: #17488a;
	}
	.buehne {
		overflow: hidden;
		padding-bottom: 0.75rem;
		border-radius: 16px;
		background: radial-gradient(ellipse, #123566, #020a1b);
		text-align: center;
	}
	.figur-gross {
		height: min(57vh, 480px);
		max-width: 300px;
		margin: 0 auto;
	}
	.buehne h2 {
		margin: 0.5rem 0 0;
	}
	.profil-bearbeiten {
		margin: 1.25rem 0 0.75rem;
		border: 1px solid #243e61;
		border-radius: 16px;
		background: #101e35;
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
	.bildhinweis {
		margin: 0.25rem 0 0;
	}
	.ausstattung {
		display: flex;
		gap: 0.9rem;
		align-items: center;
	}
	.ausstattung p {
		margin: 0.15rem 0;
	}
	.figur-klein {
		flex: none;
		width: 72px;
		height: 128px;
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
		border: 1px solid #243e61;
		border-radius: 16px;
		background: #101e35;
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
