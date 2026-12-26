<script>
	import { DATENSCHUTZ_HINWEIS } from '#lib/ardor.js';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let werte = $derived(form?.werte ?? data.ziele);
	let fehler = $derived(form?.fehler ?? {});
	const FELDER = [
		{ name: 'haupt', label: 'Hauptziel', index: null },
		{ name: 'neben1', label: 'Nebenziel 1', index: 0 },
		{ name: 'neben2', label: 'Nebenziel 2', index: 1 }
	];
	const wertVon = (w, f) => (f.index === null ? w.haupt : w.neben?.[f.index]);
	const MELDUNG = {
		gespeichert: 'Ziele gespeichert.',
		vorschlag: 'Vorschlag übernommen. Deine Nebenziele bleiben gleich.'
	};
</script>

<svelte:head>
	<title>Meine Ziele · Profil · FCWB Rückrunde</title>
</svelte:head>

{#if MELDUNG[data.meldung]}
	<Meldung oben typ="erfolg" text={MELDUNG[data.meldung]} schliessenHref="/profil/ziele" />
{/if}
{#if fehler.allgemein}
	<Meldung oben typ="fehler" text={fehler.allgemein} />
{/if}

<AppHeader
	titel="Meine Ziele"
	untertitel="Persönlich · nicht in der Teamansicht"
	zurueckHref="/profil"
	zurueckText="Zum Profil"
/>

<main class="inhalt">
	<p class="ohne-abstand">
		Ein Hauptziel und zwei Nebenziele. Sie erscheinen nicht im Bild und geben keine Punkte. Deine
		nächsten Aufgaben zeigen einen Hinweis, wenn sie zu einem Ziel passen. Es kommt keine
		zusätzliche Einheit dazu.
	</p>
	<p class="leise ohne-abstand">{DATENSCHUTZ_HINWEIS}</p>
	{#if !data.gespeichert}
		<p class="leise ohne-abstand">
			Noch nicht gespeichert: Die Vorauswahl passt zu deiner Position.
		</p>
	{/if}

	<form method="POST" action="?/speichern" class="karte" novalidate {@attach sperreBeimSenden()}>
		{#each FELDER as f (f.name)}
			<label class="feld">
				<span>{f.label}</span>
				<select
					name={f.name}
					aria-invalid={fehler[f.name] ? 'true' : undefined}
					aria-describedby={fehler[f.name] ? `${f.name}-fehler` : undefined}
				>
					{#each data.optionen as o (o.id)}
						<option value={o.id} selected={o.id === wertVon(werte, f)}>{o.name}</option>
					{/each}
				</select>
				{#if fehler[f.name]}<span class="fehler" id="{f.name}-fehler">{fehler[f.name]}</span>{/if}
			</label>
		{/each}
		<button class="btn btn-primaer" type="submit">Ziele speichern</button>
	</form>

	{#if data.vorschlag}
		<section class="karte" aria-labelledby="vorschlag-titel">
			<p class="label-klein">Vorschlag aus deinen Daten</p>
			<h2 id="vorschlag-titel">{data.vorschlag.name} als Hauptziel?</h2>
			<p>{data.vorschlag.grund}</p>
			<form method="POST" action="?/vorschlag" {@attach sperreBeimSenden()}>
				<input type="hidden" name="ziel" value={data.vorschlag.ziel} />
				<button class="btn btn-sekundaer" type="submit">{data.vorschlag.name} übernehmen</button>
			</form>
			<a class="beibehalten" href="/profil">Ziele beibehalten</a>
		</section>
	{/if}
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.feld {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.35rem;
		margin-bottom: var(--abstand-3);
		font-weight: 700;
	}
	select {
		width: 100%;
		min-width: 0;
		min-height: 48px;
		padding: 0 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
	}
	.fehler {
		color: var(--rot);
		font-weight: 600;
	}
	.leise {
		color: var(--text-leise);
	}
	h2 {
		margin: 0.2rem 0;
	}
	.beibehalten {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		margin-top: 0.4rem;
		color: var(--akzent-text);
	}
</style>
