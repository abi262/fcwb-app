<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TeamwocheKarte from '#lib/components/TeamwocheKarte.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Vorschau Woche {data.nr} · FCWB Rückrunde</title>
</svelte:head>

{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

<AppHeader
	titel="Vorschau vor Freigabe"
	untertitel="Woche {data.nr} · so sehen es die Spieler"
	zurueckHref={`/trainer/woche/${data.nr}`}
	zurueckText="Zurück zum Bearbeiten"
/>

<main class="inhalt">
	<p class="leise ohne-abstand">
		Der Entwurf ist gespeichert, aber für die Spieler noch nicht sichtbar.
		{#if data.status === 'geaendert'}
			Bis zur Freigabe sehen sie weiterhin die zuletzt freigegebene Fassung.
		{/if}
	</p>

	{#if data.von}
		<p class="leise ohne-abstand">
			Entwurf zuletzt gespeichert von {data.von === 'co' ? 'Co-Trainer' : 'Trainer'}
		</p>
	{/if}

	<TeamwocheKarte woche={data.woche} trainer={data.trainer} system={data.system} vorschau />

	<div class="aktionen">
		<form method="POST" action="?/freigeben" {@attach sperreBeimSenden('Wird freigegeben …')}>
			<input type="hidden" name="rev" value={data.rev} />
			<button type="submit" class="btn btn-primaer">Woche {data.nr} freigeben</button>
		</form>
		<a class="btn btn-sekundaer" href={`/trainer/woche/${data.nr}`}>Weiter bearbeiten</a>
	</div>
	<p class="leise ohne-abstand">
		Der OFV-Spielplan informiert nur. Änderungen an Einheiten gibst du hier frei.
	</p>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
</style>
