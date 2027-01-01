<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import AuswahlFragen from '#lib/components/AuswahlFragen.svelte';
	import Gutschrift from '#lib/components/Gutschrift.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Wochenrückblick · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben typ="info" text={data.meldung} schliessenHref="/woche/rueckblick" />
{/if}

<AppHeader
	titel="Wochenrückblick"
	untertitel={data.nr ? `Saisonwoche ${data.nr} von 12` : 'Saison abgeschlossen'}
	zurueckHref="/"
	zurueckText="Zur Woche"
/>

<main class="inhalt">
	{#if data.gutschrift}
		<Gutschrift titel="Wochenrückblick gespeichert!" g={data.gutschrift} was="Der Rückblick" />
	{/if}

	{#if data.gespeichert}
		<section class="karte" aria-labelledby="gespeichert-titel">
			<p class="label-klein">Woche {data.nr} · gespeichert</p>
			<h2 id="gespeichert-titel">Dein Rückblick</h2>
			<dl>
				{#each data.gespeichert as eintrag (eintrag.frage)}
					<dt>{eintrag.frage}</dt>
					<dd>{eintrag.antwort}</dd>
				{/each}
			</dl>
			<p class="leise">Der Rückblick zählt mit {data.punkte} Saisonpunkten.</p>
		</section>
	{:else if data.fragen}
		<section class="karte" aria-labelledby="rueckblick-titel">
			<p class="label-klein">Woche {data.nr} · {data.punkte} Saisonpunkte</p>
			<h2 id="rueckblick-titel">Wie lief deine Woche?</h2>
			<p class="leise">
				Zwei Auswahlfragen, ohne Freitext. Der Rückblick zählt immer, auch nach einer Pause oder
				einer ausgelassenen Einheit.
			</p>
			<AuswahlFragen
				fragen={data.fragen}
				werte={form?.werte}
				fehler={form?.fehler}
				action="?/speichern"
				woche={data.nr}
				knopf="Rückblick speichern"
			/>
		</section>
	{:else}
		<p class="karte">Die zwölf Saisonwochen sind vorbei. Es gibt keinen offenen Rückblick mehr.</p>
	{/if}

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
	dl {
		margin: 0;
	}
	dt {
		font-weight: 600;
	}
	dd {
		margin: 0.15rem 0 0.75rem;
	}
</style>
