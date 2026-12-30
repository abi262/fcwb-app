<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import FeedbackFormular from '#lib/components/FeedbackFormular.svelte';
	import UebungsDetails from '#lib/components/UebungsDetails.svelte';
	import Hueftheben from '#lib/components/Hueftheben.svelte';
	import { HUEFTHEBEN } from '#lib/uebungsvideos.js';
	import Gesundheitshinweis from '#lib/components/Gesundheitshinweis.svelte';
	import { STATUS, WOCHENTAG_LANG, ersatzText, zaehltAlsErledigt } from '#lib/status.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let einheit = $derived(data.einheit);
	// Feedback form: after an error the entered values, otherwise the saved feedback (can be changed)
	let feedbackWerte = $derived(
		form?.feedbackWerte ?? {
			bewertung: einheit.feedback?.bewertung ?? '',
			kommentar: einheit.feedback?.kommentar ?? ''
		}
	);
</script>

<svelte:head>
	<title>{einheit.titel} · FCWB Rückrunde</title>
</svelte:head>

{#if data.feedbackGespeichert}
	<Meldung
		oben
		text={`Danke! Dein Feedback zu «${einheit.titel}» ist beim Trainer.`}
		schliessenHref={`/einheiten/${einheit._id}`}
	/>
{/if}

{#if data.veraltet}
	<Meldung
		oben
		typ="info"
		text="Diese Einheit war nicht mehr offen. Es gilt der gespeicherte Stand."
	/>
{/if}
{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

<AppHeader titel={einheit.titel} zurueckHref="/" zurueckText="Zur Wochenübersicht" />

<main class="inhalt">
	<div class="status-zeile">
		<span class="leise">Geplant am {WOCHENTAG_LANG[einheit.wochentag] ?? einheit.wochentag}</span>
		<StatusBadge status={einheit.status} />
	</div>

	<dl class="fakten karte">
		<div>
			<dt>Dauer</dt>
			<dd>
				{#if einheit.istDauer}
					{einheit.istDauer} Min. trainiert
					<span class="leise">(geplant {einheit.dauer})</span>
				{:else}
					{einheit.dauer} Min.
				{/if}
			</dd>
		</div>
		<div>
			<dt>Ort</dt>
			<dd>{einheit.ort}</dd>
		</div>
		<div>
			<dt>Material</dt>
			<dd>{einheit.material}</dd>
		</div>
	</dl>

	<section class="karte" aria-labelledby="ziel-titel">
		<h2 id="ziel-titel">Ziel</h2>
		<p class="ohne-abstand">{einheit.ziel}</p>
	</section>

	<section class="karte" aria-labelledby="schritte-titel">
		<h2 id="schritte-titel">So gehst du vor</h2>
		<ol class="schritte">
			{#each einheit.schritte as schritt, i (i)}
				<li>{schritt}</li>
			{/each}
		</ol>
		<!-- Timer page (README 4.1.10): navigation only, the status changes only with "Eintragen" -->
		{#if einheit.status === STATUS.OFFEN}
			<a class="btn btn-sekundaer timer-link" href={`/einheiten/${einheit._id}/training`}>
				Mit Timer trainieren
			</a>
		{/if}
	</section>

	{#if einheit.uebungId === HUEFTHEBEN.uebung}
		<section class="karte" aria-labelledby="bilder-titel">
			<h2 id="bilder-titel">Hüftheben in 3 Bildern</h2>
			<Hueftheben />
		</section>
	{/if}

	<UebungsDetails
		uebungId={einheit.uebungId}
		schritte={einheit.schritte}
		ohneBild={einheit.uebungId === HUEFTHEBEN.uebung}
	/>

	{#if data.clips.length > 0}
		<!-- Paket 08: released clips open directly from the unit; text stays the default -->
		<section class="karte clips" aria-labelledby="clips-titel">
			<h2 id="clips-titel">So sieht die Bewegung aus</h2>
			{#each data.clips as clip (clip.id)}
				<figure>
					<!-- svelte-ignore a11y_media_has_caption -->
					<video
						src={clip.video.src}
						poster={clip.video.poster}
						controls
						preload="none"
						playsinline
						aria-label={`Clip: ${clip.titel}`}
					></video>
					<figcaption><strong>{clip.titel}</strong> · {clip.kurztext}</figcaption>
				</figure>
			{/each}
		</section>
	{/if}

	{#if einheit.hinweis}
		<aside class="hinweis" aria-label="Hinweis des Trainers">
			<p class="label-klein">
				{einheit.herkunft === 'plan' ? 'Hinweis zur Übung' : `Hinweis von ${data.trainer}`}
			</p>
			<p class="ohne-abstand">{einheit.hinweis}</p>
		</aside>
	{/if}

	<Gesundheitshinweis quelle={einheit.quelle ?? null} />

	{#if einheit.status === STATUS.ERSETZT && einheit.ersatz}
		<section class="karte ersatz" aria-labelledby="ersatz-titel">
			<h2 id="ersatz-titel">Andere Aktivität</h2>
			<p class="ohne-abstand"><strong>{ersatzText(einheit.ersatz)}</strong></p>
			{#if einheit.ersatz.notiz}
				<p class="ohne-abstand leise">{einheit.ersatz.notiz}</p>
			{/if}
		</section>
	{/if}

	<!-- Optional feedback for the trainer, only after the unit counts as done (README 4.1.1) -->
	{#if zaehltAlsErledigt(einheit.status)}
		<FeedbackFormular werte={feedbackWerte} fehler={form?.feedbackFehler ?? {}} />
	{/if}

	<!-- Actions directly below the content (learning from the mockup tests, Übung 10).
	     On small screens they stay visible at the bottom while scrolling (sticky) and sit
	     side by side, so "Als erledigt markieren" can be reached without scrolling. -->
	<section
		class="aktionen aktionen-fix"
		class:nebeneinander={einheit.status === STATUS.OFFEN}
		aria-label="Status ändern"
	>
		{#if einheit.status === STATUS.OFFEN}
			<form method="POST" action="?/erledigt" {@attach sperreBeimSenden()}>
				<!-- P2 (#54): short visible label, the full action stays in the name for screen readers -->
				<button type="submit" class="btn btn-primaer">
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
						<path d="M5 12.5l4.5 4.5L19 7.5" />
					</svg>
					<span class="sr-only">Als&nbsp;</span><span class="gross">erledigt</span><span
						class="sr-only"
					>
						&nbsp;markieren
					</span>
				</button>
			</form>
			<!-- Own activity instead of the planned unit (README 4.1.1): navigation only, no status change -->
			<!-- Same size and colour as «Erledigt» and right next to it: T2 (Runde 2) and the expert review
			     E1 #11 did not see it as an equal choice -->
			<a class="btn btn-primaer" href={`/einheiten/${einheit._id}/ersatz`}>
				<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" />
				</svg>
				<span>Andere Aktivität</span><span class="sr-only">&nbsp;eintragen</span>
			</a>
			<form method="POST" action="?/auslassen" {@attach sperreBeimSenden()}>
				<button type="submit" class="btn btn-sekundaer">
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12h12" /></svg>
					<span>{data.istHeute ? 'Heute auslassen' : 'Auslassen'}</span>
				</button>
			</form>
		{:else}
			<p class="status-info status-info-{einheit.status}">
				{#if einheit.status === STATUS.ERLEDIGT}
					<span aria-hidden="true">✓</span> Als erledigt markiert
				{:else if einheit.status === STATUS.ERSETZT}
					<span aria-hidden="true">✓</span> Ersetzt durch andere Aktivität
				{:else}
					<span aria-hidden="true">–</span> Ausgelassen
				{/if}
			</p>
			<form method="POST" action="?/offen" {@attach sperreBeimSenden()}>
				<button type="submit" class="btn btn-sekundaer">Wieder als offen markieren</button>
			</form>
		{/if}
	</section>
</main>

<style>
	.status-zeile {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}
	.fakten {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
		margin: 0;
	}
	.fakten dt {
		font-size: 0.8rem;
		color: var(--text-leise);
	}
	.fakten dd {
		margin: 0;
		font-weight: 600;
		overflow-wrap: anywhere;
	}
	.ohne-abstand {
		margin: 0;
	}
	.schritte {
		margin: 0;
		padding-left: 1.4rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.clips {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.clips h2,
	figure {
		margin: 0;
	}
	video {
		display: block;
		width: 100%;
		max-height: 60vh;
		border-radius: var(--radius);
		background: #000;
	}
	figcaption {
		margin-top: 0.35rem;
		font-size: 0.9rem;
		color: var(--text-leise);
	}
	.timer-link {
		margin-top: 0.75rem;
	}
	.hinweis {
		padding: 0.9rem 1rem;
		/* a hint, not a warning: ice blue (Paket 08.5) */
		background: var(--blau-hell);
		border-left: 4px solid var(--kante);
		border-radius: var(--radius);
	}
	.status-info {
		margin: 0;
		padding: 0.75rem 1rem;
		border-radius: var(--radius);
		font-weight: 600;
		text-align: center;
	}
	.status-info-erledigt,
	.status-info-ersetzt {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.ersatz {
		border-left: 5px solid var(--gruen);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.ersatz h2 {
		margin: 0;
	}
	.status-info-ausgelassen {
		background: var(--grau-status-hell);
		color: var(--grau-status);
	}
	/* Sticky action bar: stays at the bottom of the screen while the content is longer than
	   the screen; at the end of the page it sits directly below the content as in the mockup */
	/* On the phone it sits directly above the main navigation at the bottom (--nav-unten in app.css),
	   so the navigation never covers «Erledigen», «Auslassen» or «Andere Aktivität eintragen». */
	.aktionen-fix {
		position: sticky;
		bottom: var(--nav-unten);
		z-index: 1;
		margin: 0 -1rem calc(-2.5rem - var(--platz-unten));
		/* extra space below the buttons for the Netlify badge (see --platz-unten in app.css); the
		   home indicator is below the navigation where there is one, else below the buttons */
		padding: 0.75rem 1rem calc(0.75rem + var(--platz-unten) + var(--sicher-unten));
		background: var(--hintergrund);
		border-top: 1px solid var(--rand);
	}
	.nebeneinander {
		display: grid;
		/* three equal columns; with very large text the buttons wrap below each other */
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 5.5rem), 1fr));
		gap: 0.5rem;
	}
	.nebeneinander form {
		display: flex;
	}
	.nebeneinander .btn {
		height: 100%;
		flex-direction: column;
		gap: 0.25rem;
		min-height: 72px;
		padding: 0.5rem 0.35rem;
		font-size: 0.9rem;
		line-height: 1.2;
		text-align: center;
	}
	/* «Als erledigt markieren» in the text, only «Erledigt» visible */
	.gross {
		display: inline-block;
	}
	.gross::first-letter {
		text-transform: uppercase;
	}
	.nebeneinander svg {
		width: 20px;
		height: 20px;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
