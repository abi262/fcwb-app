<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import AuswahlFragen from '#lib/components/AuswahlFragen.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Wochenquiz · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Wochenquiz"
	untertitel={data.nr ? `Saisonwoche ${data.nr} von 12` : 'Saison abgeschlossen'}
	zurueckHref="/"
	zurueckText="Zur Woche"
/>

<main class="inhalt">
	{#if data.meldung}
		<Meldung typ="info" text={data.meldung} schliessenHref="/woche/quiz" />
	{/if}

	{#if data.gutschrift}
		{@const g = data.gutschrift}
		<section class="karte gutschrift" aria-labelledby="gutschrift-titel">
			<h2 id="gutschrift-titel">Wochenquiz abgeschlossen!</h2>
			<p class="plus">+{g.plus} Saisonpunkte</p>
			<p>Dein Stand: {g.vorher} → <strong>{g.nachher} von {g.max}</strong> Saisonpunkten</p>
			<progress aria-label="Saisonpunkte" value={g.nachher} max={g.max}></progress>
			{#if g.naechster}
				<p>Noch {g.naechster.fehlen} Punkte bis zum Trikot «{g.naechster.name}».</p>
			{/if}
			<p class="leise">XP sammelst du mit Trainingsminuten. Das Quiz gibt Saisonpunkte.</p>
		</section>
	{/if}

	{#if data.auswertung}
		<section class="karte" aria-labelledby="ergebnis-titel">
			<p class="label-klein">Woche {data.auswertung.nr} · {data.auswertung.titel}</p>
			<h2 id="ergebnis-titel">Abgegeben</h2>
			<p>
				{data.auswertung.anzahlRichtig} von {data.auswertung.fragen.length} richtig. Das Quiz zählt mit
				{data.punkte} Saisonpunkten, auch mit Fehlern.
			</p>
			<ol class="ergebnisse">
				{#each data.auswertung.fragen as frage (frage.id)}
					<li class:korrekt={frage.korrekt}>
						<p class="frage">{frage.text}</p>
						<p>
							<span class="marke">{frage.korrekt ? '✓ Richtig' : 'Nicht ganz'}</span>
							Deine Antwort: {frage.gewaehlt}
						</p>
						{#if !frage.korrekt}
							<p>Richtig ist: {frage.richtig}</p>
						{/if}
						<p class="leise">{frage.erklaerung}</p>
					</li>
				{/each}
			</ol>
		</section>
	{:else if data.quiz}
		<section class="karte" aria-labelledby="quiz-titel">
			<p class="label-klein">Woche {data.quiz.nr} · {data.punkte} Saisonpunkte</p>
			<h2 id="quiz-titel">{data.quiz.titel}</h2>
			<p class="leise">
				Drei kurze Fragen. Nach der Abgabe siehst du zu jeder Frage eine Erklärung. Fehler kosten
				keine Punkte.
			</p>
			<AuswahlFragen
				fragen={data.quiz.fragen}
				werte={form?.werte}
				fehler={form?.fehler}
				action="?/abgeben"
				woche={data.quiz.nr}
				knopf="Quiz abgeben"
				sperrText="Wird abgegeben …"
			/>
		</section>
	{:else}
		<p class="karte">Die zwölf Saisonwochen sind vorbei. Es gibt kein offenes Quiz mehr.</p>
	{/if}

	<p class="leise quelle">
		Fachliche Referenz für das Aufwärmen: <a href={data.quelle} rel="external">FIFA 11+</a>. Die
		Fragen ersetzen keine persönliche Trainingsfreigabe.
	</p>
	<a class="btn btn-sekundaer" href="/">Zurück zur Woche</a>
</main>

<style>
	.karte {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.karte h2,
	.karte p {
		margin: 0;
	}
	.gutschrift {
		border: 2px solid var(--eis);
		background: radial-gradient(ellipse at top right, #1b4a86, var(--weiss) 70%);
		animation: aufleuchten 0.9s ease-out;
	}
	.plus {
		font-size: 1.7rem;
		font-weight: 900;
		color: var(--eis);
	}
	progress {
		width: 100%;
		height: 10px;
		accent-color: var(--eis);
	}
	@keyframes aufleuchten {
		from {
			box-shadow: 0 0 0 0 var(--eis);
			transform: scale(0.98);
		}
		60% {
			box-shadow: 0 0 28px 2px var(--eis);
		}
	}
	:global(.ohne-bewegung) .gutschrift {
		animation: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.gutschrift {
			animation: none;
		}
	}
	.ergebnisse {
		margin: 0;
		padding-left: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.ergebnisse p {
		margin: 0.15rem 0;
	}
	.frage {
		font-weight: 600;
	}
	.marke {
		display: inline-block;
		margin-right: 0.4rem;
		padding: 0 0.5rem;
		border-radius: var(--radius-rund);
		background: var(--grau-status-hell);
		color: var(--grau-status);
		font-weight: 600;
		font-size: var(--schrift-klein);
	}
	.korrekt .marke {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.quelle {
		font-size: var(--schrift-klein);
	}
</style>
