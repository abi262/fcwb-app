<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import LevelKarte from '#lib/components/LevelKarte.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { LEVEL, XP_MAX_PRO_AKTIVITAET } from '#lib/belohnung.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let anzahlErreicht = $derived(data.abzeichen.filter((a) => a.erreicht).length);
</script>

<svelte:head>
	<title>Mein Fortschritt · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Mein Fortschritt" zurueckHref="/" zurueckText="Zur Wochenübersicht" />

<main class="inhalt">
	<LevelKarte level={data.level} serie={data.serie} xpWoche={data.xpWoche} mitLink={false} />

	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{:else if data.meldung}
		<Meldung text={data.meldung} typ="info" schliessenHref="/fortschritt" />
	{/if}

	<section class="karte" aria-labelledby="xp-titel">
		<h2 id="xp-titel">So sammelst du XP</h2>
		<ul class="regeln">
			<li>1 Minute Training = 1 XP, bei Einheiten und bei eigenen Aktivitäten.</li>
			<li>Höchstens {XP_MAX_PRO_AKTIVITAET} XP pro Aktivität.</li>
			<li>Auslassen kostet nichts: Es gibt nie Abzüge.</li>
		</ul>
	</section>

	<section class="karte" aria-labelledby="serie-titel">
		<h2 id="serie-titel">Wochen-Serie und Pause</h2>
		<p class="ohne-abstand">
			Eine Woche zählt für die Serie, wenn du mindestens 2 Einheiten erledigt oder ersetzt hast.
			Bist du verletzt oder krank, trag eine Pause ein: Die Serie bleibt dann stehen.
		</p>
		<form method="POST" action="?/pause" {@attach sperreBeimSenden('Bitte warten …')}>
			{#if data.serie.pause}
				<input type="hidden" name="pause" value="aus" />
				<button type="submit" class="btn btn-sekundaer">Pause beenden</button>
			{:else}
				<input type="hidden" name="pause" value="an" />
				<button type="submit" class="btn btn-sekundaer">Diese Woche Pause (verletzt/krank)</button>
			{/if}
		</form>
	</section>

	<section aria-labelledby="abzeichen-titel">
		<h2 id="abzeichen-titel">Abzeichen ({anzahlErreicht} von {data.abzeichen.length})</h2>
		<ul class="abzeichen">
			{#each data.abzeichen as a (a.id)}
				<li class="karte abzeichen-eintrag" class:erreicht={a.erreicht}>
					<span class="symbol" aria-hidden="true">{a.erreicht ? '★' : '☆'}</span>
					<div>
						<p class="name">{a.name}</p>
						<p class="leise ohne-abstand">
							{a.erreicht ? 'Erreicht' : 'Noch offen'} – {a.wie}
						</p>
					</div>
				</li>
			{/each}
		</ul>
	</section>

	<section class="karte" aria-labelledby="level-liste-titel">
		<h2 id="level-liste-titel">Alle Level</h2>
		<ol class="level-liste">
			{#each LEVEL as l (l.nr)}
				<li class:aktuell={l.nr === data.level.nr}>
					<span>Level {l.nr} · {l.name}</span>
					<span class="leise">ab {l.ab} XP</span>
				</li>
			{/each}
		</ol>
	</section>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	section.karte h2 {
		margin: 0;
	}
	.regeln {
		margin: 0;
		padding-left: 1.2rem;
	}
	.abzeichen,
	.level-liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.abzeichen-eintrag {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.7rem 1rem;
	}
	.abzeichen-eintrag.erreicht {
		border-color: var(--gelb);
		background: var(--gelb-hell);
	}
	.symbol {
		font-size: 1.5rem;
		color: var(--text-leise);
	}
	.erreicht .symbol {
		color: var(--blau-dunkel);
	}
	.name {
		margin: 0;
		font-weight: 700;
	}
	.level-liste li {
		display: flex;
		justify-content: space-between;
		padding: 0.4rem 0.5rem;
		border-radius: 6px;
	}
	.level-liste li.aktuell {
		background: var(--blau-hell);
		font-weight: 700;
	}
</style>
