<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TrikotKarte from '#lib/components/TrikotKarte.svelte';
	import { PUNKTE, PUNKTE_PRO_WOCHE } from '#lib/kabine.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let prozent = $derived(Math.round((data.punkte / data.punkteMax) * 100));
</script>

<svelte:head>
	<title>Kabine · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Kabine"
	untertitel="Figur und Trikot von {data.spielerName}"
	zurueckHref="/"
	zurueckText="Zur Wochenübersicht"
/>

<main class="inhalt">
	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{:else if data.meldung}
		<Meldung text={data.meldung} schliessenHref="/kabine" />
	{/if}

	<section class="karte" aria-labelledby="an-titel">
		<h2 id="an-titel">Dein Trikot</h2>
		<TrikotKarte
			rang={data.ausgeruestet}
			bild={data.ausgeruestet.bild}
			gross
			hinweis="Angelegt · {data.ausgeruestet.lore}"
		/>
		<div class="stand">
			<p class="ohne-abstand">
				<strong>{data.punkte} von {data.punkteMax} Saisonpunkten</strong> · höchster Rang
				{data.rang.id} «{data.rang.name}»
			</p>
			<div
				class="balken"
				role="progressbar"
				aria-label="Saisonpunkte"
				aria-valuemin="0"
				aria-valuemax={data.punkteMax}
				aria-valuenow={data.punkte}
			>
				<span style="width: {prozent}%"></span>
			</div>
			<p class="leise ohne-abstand">
				{#if data.naechster}
					<!-- Paket 08: e.g. «160 von 200 Punkten bis Mondwächter» -->
					<strong class="bis">
						{data.punkte} von {data.naechster.rang.ab} Punkten bis {data.naechster.rang.name}
					</strong>
					<br />Noch {data.naechster.fehlen} Punkte bis {data.naechster.rang.id} «{data.naechster
						.rang.name}».
				{:else}
					Höchste Stufe erreicht.
				{/if}
			</p>
		</div>
	</section>

	{#if data.neuFrei}
		<section class="karte neu" aria-labelledby="neu-titel">
			<h2 id="neu-titel">Neu freigeschaltet: {data.neuFrei.id} «{data.neuFrei.name}»</h2>
			<form method="POST" action="?/anlegen" {@attach sperreBeimSenden('Wird angelegt …')}>
				<input type="hidden" name="rang" value={data.neuFrei.id} />
				<button type="submit" class="btn btn-primaer">Jetzt anlegen</button>
			</form>
		</section>
	{/if}

	<section aria-labelledby="alle-titel">
		<h2 id="alle-titel">Alle Trikots</h2>
		<ul class="raster">
			{#each data.raenge as r (r.id)}
				<li>
					<TrikotKarte
						rang={r}
						bild={r.bild}
						gesperrt={!r.frei}
						hinweis={r.id === data.ausgeruestet.id ? 'Angelegt' : 'Freigeschaltet'}
					/>
					{#if r.frei && r.id !== data.ausgeruestet.id}
						<form method="POST" action="?/anlegen" {@attach sperreBeimSenden('Wird angelegt …')}>
							<input type="hidden" name="rang" value={r.id} />
							<button type="submit" class="btn btn-sekundaer">Anlegen</button>
						</form>
					{:else if !r.frei}
						<p class="leise ohne-abstand">Noch {r.fehlen} Punkte</p>
					{/if}
				</li>
			{/each}
		</ul>
	</section>

	<section class="karte" aria-labelledby="regeln-titel">
		<h2 id="regeln-titel">So kommst du weiter</h2>
		<ul class="regeln">
			<li>
				{PUNKTE.status} Saisonpunkte für deinen Wochenstatus: erledigt, Ersatzaktivität oder Pause zählen
				gleich viel, einmal pro Woche. «Ausgelassen» gibt keine Statuspunkte und zieht auch keine ab.
			</li>
			<li>
				{PUNKTE.quiz} Punkte für das abgegebene Wochenquiz (auch mit Fehlern) und {PUNKTE.rueckblick}
				Punkte für den gespeicherten Rückblick.
			</li>
			<li>
				Höchstens {PUNKTE_PRO_WOCHE} Punkte pro Woche. Mehr Einheiten in derselben Woche geben keine zusätzlichen
				Saisonpunkte.
			</li>
			<li>Saisonpunkte sind getrennt von deinen XP. Ansehen und Anlegen ändert keine Punkte.</li>
		</ul>
		<a class="btn btn-sekundaer" href="/kabine/trikots">Trikot-Show ansehen</a>
	</section>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	section h2 {
		margin: 0;
	}
	.stand {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.balken {
		height: 10px;
		border-radius: var(--radius-rund);
		background: var(--blau-hell);
		overflow: hidden;
	}
	.balken span {
		display: block;
		height: 100%;
		background: var(--blau);
	}
	.bis {
		color: var(--akzent-text);
	}
	.neu {
		/* newly unlocked jersey = rare reward: gold edge on night blue (Paket 08.5) */
		border-color: var(--gelb);
		background: var(--gold-flaeche);
	}
	.raster {
		list-style: none;
		margin: 0.75rem 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}
	.raster li {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.regeln {
		margin: 0;
		padding-left: 1.2rem;
	}
</style>
