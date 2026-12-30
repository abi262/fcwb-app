<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import Hueftheben from '#lib/components/Hueftheben.svelte';
	import { HUEFTHEBEN } from '#lib/uebungsvideos.js';
	import Gesundheitshinweis from '#lib/components/Gesundheitshinweis.svelte';
	import { onDestroy, tick } from 'svelte';
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';
	import { laufzeitSekunden, trainierteMinuten, zeitText } from '#lib/timer.js';

	let { data, form } = $props();
	let einheit = $derived(data.einheit);

	// Timer state (only in the browser; nothing is saved until "Eintragen")
	let startMs = $state(null);
	let pausiertMs = $state(0);
	let pauseSeitMs = $state(null);
	let jetztMs = $state(0);
	let fertig = $state(false);

	let sekunden = $derived(laufzeitSekunden({ startMs, jetztMs, pausiertMs, pauseSeitMs }));
	let geplantSek = $derived(einheit.dauer * 60);
	let restSek = $derived(Math.max(0, geplantSek - sekunden));

	// Codex review P8: the clock ticks only while the timer runs. It is started and stopped by the
	// buttons themselves (no $effect) and always stopped when the page is left.
	let takt = null;
	function taktStarten() {
		taktStoppen();
		takt = setInterval(() => {
			jetztMs = Date.now();
			if (laufzeitSekunden({ startMs, jetztMs, pausiertMs }) >= geplantSek) beenden();
		}, 500);
	}
	function taktStoppen() {
		if (takt !== null) clearInterval(takt);
		takt = null;
	}
	onDestroy(taktStoppen);

	// the pressed button is replaced by the next one: the keyboard focus moves along with it
	let knoepfe;
	async function fokusMitnehmen() {
		await tick();
		knoepfe?.querySelector('button')?.focus();
	}

	function starten() {
		startMs = Date.now();
		jetztMs = startMs;
		taktStarten();
		fokusMitnehmen();
	}
	function pause() {
		taktStoppen();
		pauseSeitMs = Date.now();
		jetztMs = pauseSeitMs;
		fokusMitnehmen();
	}
	function fortsetzen() {
		const nun = Date.now();
		pausiertMs += nun - pauseSeitMs;
		pauseSeitMs = null;
		jetztMs = nun;
		taktStarten();
		fokusMitnehmen();
	}

	// Step by step (Paket 08, like the clickable prototype): the current step is shown big, the
	// guide time per step is the planned time divided evenly; moving on is up to the player
	let schritt = $state(0);
	let anzahlSchritte = $derived(einheit.schritte.length);
	let richtSek = $derived(Math.round(geplantSek / Math.max(1, anzahlSchritte)));

	// Minutes field: typed value, else the value after an error, else the planned duration
	let eingabe = $state(null);
	let minutenWert = $derived(eingabe ?? form?.werte?.minuten ?? String(einheit.dauer));
	let minutenFeld;

	function beenden() {
		if (pauseSeitMs !== null) {
			pausiertMs += Date.now() - pauseSeitMs;
			pauseSeitMs = null;
		}
		taktStoppen();
		jetztMs = Date.now();
		fertig = true;
		eingabe = String(trainierteMinuten(laufzeitSekunden({ startMs, jetztMs, pausiertMs })));
		minutenFeld?.focus();
	}
</script>

<svelte:head>
	<title>Training · {einheit.titel} · FCWB Rückrunde</title>
</svelte:head>

{#if form?.allgemein}
	<Meldung oben typ="fehler" text={form.allgemein} />
{/if}

<AppHeader
	titel={einheit.titel}
	untertitel="Training mit Timer"
	zurueckHref={`/einheiten/${einheit._id}`}
	zurueckText="Ohne Speichern zurück"
/>

<main class="inhalt">
	<section class="karte timer" aria-labelledby="timer-titel">
		<h2 id="timer-titel" class="sr-only">Timer</h2>
		<p class="label-klein">
			{data.kurz ? 'Kurzversion' : 'Geplant'}
			{einheit.dauer} Min. · {einheit.ort}
		</p>
		{#if startMs === null}
			<!-- ARDOR XI (A4): same unit, shorter; links work without JavaScript -->
			<a class="kurz-link" href={data.kurz ? '?' : '?kurz=1'}>
				{data.kurz
					? `Ganze Einheit (${data.dauerVoll} Min.)`
					: `Kurzversion (${Math.max(5, Math.round(einheit.dauer / 2 / 5) * 5)} Min.)`}
			</a>
		{/if}
		<p class="zeit" aria-live="off">{zeitText(restSek)}</p>
		<!-- announced only on state changes, not every second -->
		<p class="zustand" role="status">
			{#if fertig}
				Beendet nach {zeitText(sekunden)}. Prüfe die Minuten und trage sie ein.
			{:else if pauseSeitMs !== null}
				Pausiert. Die Pause zählt nicht zur Trainingszeit.
			{:else if startMs !== null}
				Läuft.
			{:else}
				Bereit. Der Timer zählt die geplanten {einheit.dauer} Minuten herunter.
			{/if}
		</p>
		<div class="knoepfe" bind:this={knoepfe}>
			{#if startMs === null}
				<button type="button" class="btn btn-primaer" onclick={starten}>Timer starten</button>
			{:else if !fertig}
				{#if pauseSeitMs === null}
					<button type="button" class="btn btn-sekundaer" onclick={pause}>Pause</button>
				{:else}
					<button type="button" class="btn btn-primaer" onclick={fortsetzen}>Fortsetzen</button>
				{/if}
				<button type="button" class="btn btn-sekundaer" onclick={beenden}>
					Früher beenden und eintragen
				</button>
			{/if}
		</div>
	</section>

	<section class="karte karte-akzent schritt-karte" aria-labelledby="schritte-titel">
		<h2 id="schritte-titel" class="label-klein">
			Schritt {schritt + 1} von {anzahlSchritte} · Richtwert {zeitText(richtSek)}
		</h2>
		<p class="schritt-text" aria-live="polite">{einheit.schritte[schritt]}</p>
		{#if einheit.uebungId === HUEFTHEBEN.uebung && einheit.schritte[schritt].includes('Hüftheben auf dem Rücken')}
			<details class="bilder">
				<summary>Bewegung in 3 Bildern</summary>
				<Hueftheben />
			</details>
		{/if}
		<div class="schritt-knoepfe">
			<button
				type="button"
				class="btn btn-sekundaer"
				disabled={schritt === 0}
				onclick={() => (schritt -= 1)}
			>
				Zurück
			</button>
			<button
				type="button"
				class="btn btn-sekundaer"
				disabled={schritt >= anzahlSchritte - 1}
				onclick={() => (schritt += 1)}
			>
				Nächster Schritt
			</button>
		</div>
		<ol class="schritte">
			{#each einheit.schritte as text, i (i)}
				<li class:aktiv={i === schritt} aria-current={i === schritt ? 'step' : undefined}>
					{text}
				</li>
			{/each}
		</ol>
	</section>

	<Gesundheitshinweis quelle={einheit.quelle ?? null} />

	<!-- Works without JavaScript too: the form is always there, the timer only proposes the minutes -->
	<form
		method="POST"
		action="?/eintragen"
		novalidate
		class="karte eintragen"
		{@attach sperreBeimSenden('Wird eingetragen …')}
		{@attach fokusAufFehler(form?.fehler)}
	>
		<h2>Training eintragen</h2>
		<div class="feld">
			<label for="minuten">Tatsächlich trainierte Minuten</label>
			<input
				id="minuten"
				name="minuten"
				type="number"
				inputmode="numeric"
				min="1"
				max="240"
				step="1"
				bind:this={minutenFeld}
				value={minutenWert}
				oninput={(e) => (eingabe = e.currentTarget.value)}
				aria-invalid={form?.fehler?.minuten ? 'true' : undefined}
				aria-describedby={form?.fehler?.minuten ? 'minuten-fehler minuten-hilfe' : 'minuten-hilfe'}
			/>
			<p class="leise ohne-abstand" id="minuten-hilfe">
				Nur die wirklich trainierten Minuten, ohne Pausen.
			</p>
			{#if form?.fehler?.minuten}
				<p class="fehler" id="minuten-fehler">{form.fehler.minuten}</p>
			{/if}
		</div>
		<button type="submit" class="btn btn-primaer">Eintragen</button>
	</form>
</main>

<style>
	.bilder summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
		cursor: pointer;
	}
	.kurz-link {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 700;
	}
	.timer {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		text-align: center;
	}
	.label-klein,
	.ohne-abstand {
		margin: 0;
	}
	.zeit {
		margin: 0;
		font-size: 3.2rem;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		letter-spacing: 0.02em;
		color: var(--akzent-text);
	}
	.zustand {
		margin: 0;
	}
	.knoepfe {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.schritt-karte {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.schritt-karte h2 {
		margin: 0;
	}
	.schritt-text {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 700;
	}
	.schritt-knoepfe {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.5rem;
	}
	.schritt-knoepfe .btn:disabled {
		opacity: 0.5;
	}
	.schritte {
		margin: 0;
		padding-left: 1.4rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		color: var(--text-leise);
	}
	.schritte .aktiv {
		color: var(--text);
		font-weight: 700;
	}
	.eintragen {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.eintragen h2 {
		margin: 0;
	}
	.feld {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	label {
		font-weight: 600;
	}
	input {
		width: 100%;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		font: inherit;
		background: var(--weiss);
		color: var(--text);
	}
	input[aria-invalid='true'] {
		border: 2px solid var(--rot);
	}
	.fehler {
		margin: 0;
		color: var(--rot);
		font-size: 0.9rem;
	}
</style>
