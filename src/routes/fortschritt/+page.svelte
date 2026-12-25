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

{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{:else if data.meldung}
	<Meldung oben text={data.meldung} typ="info" schliessenHref="/fortschritt" />
{/if}

<AppHeader titel="Mein Fortschritt" zurueckHref="/" zurueckText="Zur Wochenübersicht" />

<main class="inhalt">
	<LevelKarte level={data.level} serie={data.serie} xpWoche={data.xpWoche} mitLink={false} />

	<!-- Paket 08: diary with minutes per season week and the entries of this week -->
	<section class="karte" aria-labelledby="tagebuch-titel">
		<h2 id="tagebuch-titel">Trainingstagebuch</h2>
		<p class="ohne-abstand">
			<span class="zahl-gross">{data.tagebuch.summe}</span> Minuten in der Rückrunde
		</p>
		<ol class="balken-liste" aria-label="Minuten pro Saisonwoche">
			{#each data.tagebuch.wochen as w (w.nr)}
				<li class="woche woche-{w.status}">
					<span class="woche-nr">W{w.nr}</span>
					<span class="balken" aria-hidden="true">
						<i style:width={`${Math.round((w.minuten / data.tagebuch.max) * 100)}%`}></i>
					</span>
					<span class="woche-min">
						{#if w.status === 'offen'}
							–
						{:else if w.pause && w.minuten === 0}
							Pause
						{:else}
							{w.minuten} Min.
						{/if}
						{#if w.status === 'aktuell'}<span class="sr-only">(diese Woche)</span>{/if}
					</span>
				</li>
			{/each}
		</ol>
		<h3>Diese Woche</h3>
		{#if data.tagebuch.eintraege.length === 0}
			<p class="leise ohne-abstand">
				Noch kein Eintrag. Erledigte und ersetzte Einheiten stehen hier.
			</p>
		{:else}
			<ul class="eintraege">
				{#each data.tagebuch.eintraege as e (e.id)}
					<li>
						<a href={`/einheiten/${e.id}`}>{e.titel}</a>
						<span class="leise">{e.tag} · {e.text}</span>
						{#if e.feedback}<span class="chip">{e.feedback}</span>{/if}
					</li>
				{/each}
			</ul>
		{/if}
	</section>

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
			{#if data.serie.pflichtRegel}
				<!-- Paket 08.5: proposed rule for season plans (to be confirmed by the trainer) -->
				Eine Woche zählt für die Serie, wenn du deine Pflichteinheit erledigt oder ersetzt hast. Die freiwillige
				Einheit bleibt freiwillig. Bist du verletzt oder krank, trag eine Pause ein: Die Serie bleibt
				dann stehen.
			{:else}
				Eine Woche zählt für die Serie, wenn du mindestens 2 Einheiten erledigt oder ersetzt hast.
				Bist du verletzt oder krank, trag eine Pause ein: Die Serie bleibt dann stehen.
			{/if}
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
	.balken-liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.woche {
		display: grid;
		grid-template-columns: 2.4rem 1fr 4.5rem;
		align-items: center;
		gap: 0.5rem;
		font-size: var(--schrift-klein);
	}
	.woche-nr {
		font-weight: 700;
		color: var(--text-leise);
	}
	.woche-aktuell .woche-nr {
		color: var(--eis);
	}
	.woche-min {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	.woche-offen .woche-min {
		color: var(--text-leise);
	}
	h3 {
		margin: 0.5rem 0 0;
	}
	.eintraege {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.eintraege li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.5rem;
	}
	.eintraege a {
		font-weight: 700;
		display: inline-flex;
		align-items: center;
		min-height: 44px;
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
		/* earned badge = rare reward: gold edge on night blue (Paket 08.5) */
		border-color: var(--gelb);
		background: var(--gold-flaeche);
	}
	.symbol {
		font-size: 1.5rem;
		color: var(--text-leise);
	}
	.erreicht .symbol {
		color: var(--akzent-text);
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
