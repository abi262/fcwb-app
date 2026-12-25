<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import AuswahlFragen from '#lib/components/AuswahlFragen.svelte';
	import Gutschrift from '#lib/components/Gutschrift.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Wochenquiz · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben typ="info" text={data.meldung} schliessenHref="/woche/quiz" />
{/if}

<AppHeader
	titel="Wochenquiz"
	untertitel={data.nr ? `Saisonwoche ${data.nr} von 12` : 'Saison abgeschlossen'}
	zurueckHref="/"
	zurueckText="Zur Woche"
/>

<main class="inhalt">
	{#if data.gutschrift}
		<Gutschrift titel="Wochenquiz abgeschlossen!" g={data.gutschrift} was="Das Quiz" />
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
