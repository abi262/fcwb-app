<script>
	// Paket 22: start page after the approved draft (variant D): motif, slogan and real controls in the
	// first view; everything that is only needed sometimes stays below it.
	import ArdorLogo from '#lib/components/ArdorLogo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import Startbild from '#lib/components/Startbild.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let kopien = $derived(data.vorlagen.filter((v) => v.id !== 'neu'));

	// the opened list starts below the fold on a phone: bring it into view
	const zeigen = (e) => {
		if (e.currentTarget.open) e.currentTarget.scrollIntoView({ block: 'nearest' });
	};
</script>

<svelte:head>
	<title>Einstieg · FCWB Rückrunde</title>
</svelte:head>

{#snippet neueDemo(art)}
	<form method="POST" action="/demo?/starten" {@attach sperreBeimSenden('Bitte warten …')}>
		<input type="hidden" name="vorlage" value="neu" />
		<button type="submit" class="btn {art}">
			<span class="knopf-text">
				Meine Reise starten
				{#if art === 'haupt'}
					<small>Erstelle dein Spielerprofil und entdecke deinen Spielertyp.</small>
				{/if}
			</span>
			{#if art === 'haupt'}{@render pfeil()}{/if}
		</button>
	</form>
{/snippet}

{#snippet pfeil()}
	<svg class="pfeil" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		<path d="M3 12h17M13.5 5.5 20 12l-6.5 6.5" />
	</svg>
{/snippet}

{#snippet beispielprofile()}
	<ul class="liste" aria-label="Beispielprofile">
		{#each kopien as v (v.id)}
			<li>
				<form method="POST" action="/demo?/starten" {@attach sperreBeimSenden('Bitte warten …')}>
					<input type="hidden" name="vorlage" value={v.id} />
					<button type="submit" class="btn btn-sekundaer vorlage">
						<span>{v.titel}</span>
						<span class="leise">{v.text}</span>
					</button>
				</form>
			</li>
		{/each}
	</ul>
{/snippet}

{#snippet gemeinsame()}
	<p class="ohne-abstand">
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

<main>
	<div class="buehne">
		<div class="kopf"><ArdorLogo /></div>
		<div class="motiv"><Startbild /></div>

		<div class="text">
			{#if data.beendet}
				<Meldung
					typ="info"
					text="Deine Demo ist abgelaufen oder wurde beendet. Starte einfach eine neue."
				/>
			{/if}
			{#if form?.fehler}
				<Meldung typ="fehler" text={form.fehler} />
			{/if}
			<!-- Paket 29: a study prototype has to be recognisable before the first tap -->
			<p class="saison">Studienprototyp · Beispieldaten</p>
			<h1>
				<span class="zeile">Dein Spiel.</span>
				<span class="zeile cyan">Dein Aufstieg.</span>
			</h1>
			<p class="unterzeile"><strong>Dein Training. Deine Entwicklung. Dein Team.</strong></p>
			<p class="unterzeile zweck">
				Bereite dich individuell vor und wachse gemeinsam mit deiner Mannschaft.
			</p>

			<div class="knoepfe">
				{#if !data.demoAktiv}
					<a class="btn haupt" href="#spieler">Spieler wählen {@render pfeil()}</a>
				{:else if data.demo}
					<form method="POST" action="/demo?/fortsetzen" {@attach sperreBeimSenden()}>
						<button type="submit" class="btn haupt">Demo fortsetzen {@render pfeil()}</button>
					</form>
					<details class="auswahl" ontoggle={zeigen}>
						<summary class="btn kontur">Neue Demo starten</summary>
						<div class="stapel">
							<p class="ohne-abstand">
								<strong>Deine bisherige Demo wird dabei gelöscht.</strong>
							</p>
							{@render neueDemo('btn-sekundaer')}
							{@render beispielprofile()}
						</div>
					</details>
				{:else}
					{@render neueDemo('haupt')}
					<details class="auswahl" ontoggle={zeigen}>
						<summary class="btn kontur">
							<span class="knopf-text">
								App direkt ausprobieren
								<small>Starte mit einem vorbereiteten Spielerprofil.</small>
							</span>
						</summary>
						<div class="stapel">{@render beispielprofile()}</div>
					</details>
				{/if}
			</div>

			<p class="wege">
				{#if data.demo}
					<a href="/demo">Meine Demo verwalten</a>
				{:else if data.demoAktiv}
					<a href="#mehr">So funktioniert’s</a>
				{/if}
				<a class="trainer" href="/trainer"><Icon name="taktik" groesse={20} /> Trainer-Bereich</a>
			</p>
		</div>
	</div>

	<div class="inhalt" id="mehr">
		{#if data.demoAktiv}
			<section class="karte stapel" aria-labelledby="demo-titel">
				<h2 id="demo-titel">Deine eigene Demo</h2>
				{#if data.demo}
					<p class="ohne-abstand">Du spielst: <strong>{data.demo.titel}</strong></p>
				{/if}
				<p class="ohne-abstand">
					Dein Spielstand gehört nur dir. Andere Testpersonen sehen und verändern ihn nicht. Ohne
					Registrierung, nur mit Beispieldaten.
				</p>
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
			<section class="karte stapel" id="spieler" aria-labelledby="spieler-titel">
				<h2 id="spieler-titel">Wer bist du?</h2>
				{@render gemeinsame()}
			</section>
		{/if}

		<p class="leise ohne-abstand">
			Prototyp: Die Auswahl gilt nur auf diesem Gerät und braucht kein Passwort. Es sind nur
			Beispieldaten gespeichert. Gib keine echten Namen oder Gesundheitsangaben ein.
		</p>
	</div>
</main>

<style>
	main {
		background: linear-gradient(
			var(--hintergrund),
			var(--hintergrund) 60rem,
			var(--hintergrund) 75rem
		);
	}
	/* first view: logo, picture (takes the free height), slogan and controls */
	.buehne {
		display: grid;
		grid-template-rows: auto minmax(11rem, 1fr) auto;
		min-height: 100vh;
		min-height: 100svh;
		max-width: 520px;
		margin: 0 auto;
		padding-top: calc(0.9rem + env(safe-area-inset-top, 0px));
	}
	/* an opened list makes the page longer instead of squeezing the picture (24.2rem = logo and text) */
	.buehne:has(.auswahl[open]) {
		grid-template-rows: auto minmax(11rem, calc(100svh - 24.2rem)) auto;
	}
	.kopf {
		position: relative;
		z-index: 1;
		padding: 0 1rem;
	}
	.motiv {
		display: grid;
		margin: -0.6rem 0 -2.2rem;
	}
	.text {
		position: relative;
		padding: 0 max(1.1rem, env(safe-area-inset-right, 0px)) 0.4rem
			max(1.1rem, env(safe-area-inset-left, 0px));
	}
	.saison {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin: 0;
		color: var(--eis);
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	.saison::before {
		content: '';
		width: 2.2rem;
		height: 2px;
		background: currentcolor;
	}
	h1 {
		margin: 0.15rem 0 0.3rem;
		font:
			italic 900 clamp(1.35rem, 10vw, 3.2rem) / 1.2 Arial,
			Helvetica,
			sans-serif;
		letter-spacing: -0.02em;
		hyphens: manual;
	}
	/* tall letters like the draft, also on devices without a condensed typeface */
	.zeile {
		display: block;
		transform: scaleY(1.16);
	}
	.cyan {
		color: var(--eis);
	}
	.unterzeile {
		margin: 0;
		font-size: clamp(0.9rem, 3.9vw, 1.1rem);
		line-height: 1.35;
	}
	.zweck {
		margin-top: 0.15rem;
		color: var(--text-leise);
		font-size: 0.92rem;
	}
	.knoepfe {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		margin-top: 1rem;
	}
	form {
		margin: 0;
	}
	.haupt,
	.kontur {
		min-height: 52px;
		border-radius: 10px;
		font-size: 1.1rem;
	}
	.haupt {
		justify-content: space-between;
		padding-inline: 1.3rem;
		background: var(--eis);
		border-color: var(--eis);
		color: var(--auf-akzent);
		font-weight: 800;
		text-align: left;
	}
	.kontur {
		background: rgb(4 16 42 / 0.6);
		border: 2px solid #8db8f5;
		color: #fff;
		list-style: none;
	}
	.haupt,
	.kontur {
		padding-block: 0.3rem;
		line-height: 1.25;
	}
	.knopf-text small {
		display: block;
		font-size: 0.8rem;
		font-weight: 500;
	}
	.kontur::-webkit-details-marker {
		display: none;
	}
	.haupt:active,
	.kontur:active {
		filter: brightness(1.15);
	}
	.pfeil {
		flex: none;
		width: 1.6rem;
		fill: none;
		stroke: currentcolor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform var(--dauer-kurz) ease;
	}
	.haupt:active .pfeil {
		transform: translateX(4px);
	}
	@media (hover: hover) {
		.haupt:hover .pfeil {
			transform: translateX(4px);
		}
		.kontur:hover {
			background: var(--blau-hell);
		}
	}
	.auswahl .stapel {
		margin-top: 0.7rem;
	}
	.wege {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 1rem;
		align-items: center;
		margin: 0.5rem 0 0;
	}
	.wege a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-size: 0.95rem;
	}
	.wege .trainer {
		gap: 0.45rem;
		margin-left: auto;
		padding: 0 0.85rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-rund);
		color: var(--text);
		font-weight: 700;
		text-decoration: none;
	}
	.trainer :global(svg) {
		color: var(--eis);
	}
	.stapel {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.stapel h2,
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
	.vorlage {
		flex-direction: column;
		gap: 0.1rem;
	}
	.vorlage .leise {
		font-weight: 500;
	}
	.gemeinsam summary {
		display: flex;
		align-items: center;
		min-height: 48px;
		cursor: pointer;
		font-weight: 700;
		color: var(--akzent-text);
	}
	.gemeinsam summary::before {
		content: '+';
		width: 1.4rem;
	}
	.gemeinsam[open] > summary::before {
		content: '–';
	}

	/* low phones: tighter, so picture, slogan, both buttons and the trainer link fit on one screen */
	@media (max-height: 700px) and (max-width: 899px) {
		/* one line each, also with the wide system fonts of some phones: a wrapped line pushes the links out */
		.saison {
			gap: 0.5rem;
			font-size: 0.8rem;
			letter-spacing: 0.02em;
			text-transform: none;
		}
		.unterzeile {
			font-size: 0.82rem;
		}
		.wege {
			column-gap: 0.5rem;
		}
		.wege a {
			font-size: 0.85rem;
		}
		.zweck {
			font-size: 0.85rem;
			line-height: 1.3;
		}
		.buehne,
		.buehne:has(.auswahl[open]) {
			grid-template-rows: auto minmax(9rem, 1fr) auto;
		}
		h1 {
			font-size: clamp(1.35rem, 9.2vw, 2.4rem);
		}
		.knoepfe {
			gap: 0.5rem;
			margin-top: 0.6rem;
		}
		.haupt,
		.kontur {
			min-height: 48px;
			padding-block: 0.5rem;
		}
	}
	/* very low phones (320 × 568): the short claim says enough, the picture gets smaller */
	@media (max-height: 600px) and (max-width: 899px) {
		.zweck,
		.knopf-text small {
			display: none;
		}
		.buehne,
		.buehne:has(.auswahl[open]) {
			grid-template-rows: auto minmax(7.5rem, 1fr) auto;
		}
	}
	/* desktop: picture on the left, slogan and controls on the right */
	@media (min-width: 900px) {
		.buehne,
		.buehne:has(.auswahl[open]) {
			grid-template: 'motiv kopf' 1fr 'motiv text' 1.6fr / minmax(0, 1.1fr) minmax(22rem, 1fr);
			column-gap: 2.5rem;
			max-width: 1100px;
			height: 100vh;
			min-height: 40rem;
			max-height: 56rem;
			padding-block: 1.5rem;
		}
		.buehne:has(.auswahl[open]) {
			height: auto;
			max-height: none;
		}
		.buehne:has(.auswahl[open]) .motiv {
			max-height: calc(100vh - 3rem);
		}
		.kopf {
			grid-area: kopf;
			align-self: center;
		}
		.motiv {
			grid-area: motiv;
			margin: 0;
		}
		.text {
			grid-area: text;
		}
	}

	/* the slogan follows eye light and aura; it is only uncovered, so its contrast never changes */
	@media (prefers-reduced-motion: no-preference) {
		:global(.app:not(.ohne-bewegung)) .zeile {
			animation: aufdecken 0.7s ease-out 1.5s backwards;
		}
		:global(.app:not(.ohne-bewegung)) .zeile.cyan {
			animation-delay: 1.8s;
		}
	}
	@keyframes aufdecken {
		from {
			clip-path: inset(-20% 100% -20% 0);
		}
		to {
			clip-path: inset(-20% -5% -20% 0);
		}
	}
</style>
