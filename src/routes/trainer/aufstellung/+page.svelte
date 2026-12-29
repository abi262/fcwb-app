<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { datumKurz } from '#lib/spielplan.js';

	let { data, form } = $props();

	let t = $derived(data.termin);
	// swapping only makes sense when at least one position is taken (K3)
	let jemandAufgestellt = $derived(data.spots.some((s) => s.spielerId));
	let gewaehlt = $derived(data.spots.find((s) => s.id === data.wahl) ?? null);
	const basis = (spiel) => `/trainer/aufstellung?spiel=${spiel}`;
	const STUFE = {
		passt: 'Passende Stammposition',
		positionsfremd: 'Positionsfremd',
		eingesetzt: 'Bereits eingesetzt (nur wenn nötig)'
	};
</script>

<svelte:head>
	<title>Aufstellung · Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben typ="erfolg" text={data.meldung} schliessenHref={basis(t.terminId)} />
{/if}
{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

<AppHeader
	titel="Aufstellung"
	untertitel="Taktiktafel · {t.gegner}, {datumKurz(t.datum)}, {t.zeit} Uhr"
	zurueckHref="/trainer?bereich=spieltag"
	zurueckText="Zum Spieltag"
/>

<main class="inhalt">
	<div class="karte wahl-zeile">
		<form method="GET" class="inline">
			<label for="spiel-wahl">Spiel</label>
			<select id="spiel-wahl" name="spiel" value={t.terminId}>
				{#each data.spiele as s (s.id)}
					<option value={s.id}>{s.text}</option>
				{/each}
			</select>
			<button class="btn btn-sekundaer">Spiel öffnen</button>
		</form>
		<form method="POST" action="?/formation" class="inline" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<input type="hidden" name="rev" value={data.rev} />
			<label for="formation">Formation</label>
			<select id="formation" name="formation" value={data.formation}>
				{#each data.formationen as f (f)}
					<option value={f}>{f}</option>
				{/each}
			</select>
			<button class="btn btn-sekundaer">Formation übernehmen</button>
		</form>
	</div>

	{#if data.aufgebot === 0}
		<p class="karte ohne-abstand">
			Noch kein Aufgebot.
			<a href="/trainer/team?spiel={t.terminId}#aufgebot-titel">Zuerst Spieler aufbieten.</a>
		</p>
	{:else if data.balken}
		<p class="karte ohne-abstand">
			Zugesagt <strong>{data.balken.zugesagt}</strong> · Unsicher
			<strong>{data.balken.unsicher}</strong> · Abgesagt <strong>{data.balken.abgesagt}</strong> ·
			Offen <strong>{data.balken.offen}</strong>
			<br /><a href="/trainer/team?spiel={t.terminId}#rueck-titel">Aufgebot und Rückmeldungen</a>
		</p>
	{/if}

	<section class="karte" aria-labelledby="feld-titel">
		<h2 id="feld-titel">Spielfeld {data.formation}</h2>
		<p class="leise ohne-abstand">
			Position antippen, dann Spieler wählen oder mit einer anderen Position tauschen.
		</p>
		<div class="feld">
			<span class="linie mitte" aria-hidden="true"></span>
			<span class="linie strafraum" aria-hidden="true"></span>
			<ul>
				{#each data.spots as s (s.id)}
					<li style:left="{s.x}%" style:top="{(s.y / 140) * 100}%">
						<a
							class="spot"
							class:leer={!s.name}
							class:fremd={s.fremd}
							class:abgesagt={s.abgesagt}
							class:gewaehlt={data.wahl === s.id}
							href="{basis(t.terminId)}&wahl={s.id}#auswahl-titel"
							aria-current={data.wahl === s.id ? 'true' : undefined}
						>
							<span class="kurz">{s.kurz}</span>
							<span class="name">{s.name ?? 'offen'}</span>
							<span class="sr-only">
								{s.fremd ? ', positionsfremd' : ''}{s.abgesagt ? ', hat abgesagt' : ''}
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<p class="legende leise ohne-abstand">
			<span class="punkt fremd" aria-hidden="true"></span> positionsfremd ·
			<span class="punkt abgesagt" aria-hidden="true"></span> hat abgesagt
		</p>
	</section>

	{#if gewaehlt}
		<section class="karte" aria-labelledby="auswahl-titel">
			<h2 id="auswahl-titel">Position {gewaehlt.kurz}: {gewaehlt.name ?? 'offen'}</h2>
			{#if gewaehlt.abgesagt}
				<p class="warnung ohne-abstand">{gewaehlt.name} hat abgesagt: Bitte ersetzen.</p>
			{/if}
			<h3>Ersatzvorschläge</h3>
			{#if data.aufgebot === 0}
				<p class="ohne-abstand">
					Noch kein Aufgebot.
					<a class="schliessen" href="/trainer/team?spiel={t.terminId}#aufgebot-titel">
						Spieler für diese Position aufbieten
					</a>
				</p>
			{:else if data.vorschlaege.length === 0}
				<p class="leise ohne-abstand">Kein verfügbarer Spieler im Aufgebot.</p>
			{:else}
				<ul class="vorschlaege">
					{#each data.vorschlaege as v (v.id)}
						<li>
							<form method="POST" action="?/setzen" {@attach sperreBeimSenden()}>
								<input type="hidden" name="spiel" value={t.terminId} />
								<input type="hidden" name="rev" value={data.rev} />
								<input type="hidden" name="spot" value={gewaehlt.id} />
								<button class="btn btn-sekundaer vorschlag" name="spieler" value={v.id}>
									<span>{v.name}</span>
									<span class="stufe {v.stufe}">
										{STUFE[v.stufe]}{v.position ? ` · ${v.position}` : ''}{v.hinweis
											? ` · ${v.hinweis}`
											: ''}
									</span>
								</button>
							</form>
						</li>
					{/each}
				</ul>
			{/if}
			{#if jemandAufgestellt}
				<h3>Mit anderer Position tauschen</h3>
				<form method="POST" action="?/tauschen" class="inline" {@attach sperreBeimSenden()}>
					<input type="hidden" name="spiel" value={t.terminId} />
					<input type="hidden" name="rev" value={data.rev} />
					<input type="hidden" name="spot" value={gewaehlt.id} />
					<label for="tausch-mit">Tauschen mit</label>
					<select id="tausch-mit" name="mit">
						{#each data.feldspieler as f (f.id)}
							<option value={f.id}>{f.kurz} · {f.name}</option>
						{/each}
					</select>
					<button class="btn btn-sekundaer">Tauschen</button>
				</form>
			{/if}
			{#if gewaehlt.name}
				<form method="POST" action="?/setzen" {@attach sperreBeimSenden()}>
					<input type="hidden" name="spiel" value={t.terminId} />
					<input type="hidden" name="rev" value={data.rev} />
					<input type="hidden" name="spot" value={gewaehlt.id} />
					<button class="btn btn-sekundaer" name="spieler" value="">Auf die Bank setzen</button>
				</form>
			{/if}
			<a class="schliessen" href={basis(t.terminId)}>Auswahl schliessen</a>
		</section>
	{/if}

	<section class="karte" aria-labelledby="bank-titel">
		<h2 id="bank-titel">Ersatzbank ({data.bank.length})</h2>
		{#if data.bank.length === 0}
			<p class="leise ohne-abstand">Niemand auf der Bank.</p>
		{:else}
			<ul class="bank">
				{#each data.bank as b (b.id)}
					<li class:abgesagt={b.abgesagt}>
						<strong>{b.name}</strong> · {b.position} · <span class="leise">{b.antwort}</span>
					</li>
				{/each}
			</ul>
		{/if}
	</section>

	<section class="karte" aria-labelledby="hinweis-titel">
		<h2 id="hinweis-titel">Taktischer Hinweis</h2>
		<form method="POST" action="?/hinweis" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<input type="hidden" name="rev" value={data.rev} />
			<label for="hinweis">Hinweis für das Team</label>
			<textarea id="hinweis" name="hinweis" maxlength="300" rows="3">{data.hinweis}</textarea>
			<button class="btn btn-sekundaer">Hinweis speichern</button>
		</form>
	</section>

	<section class="karte" aria-labelledby="pub-titel">
		<h2 id="pub-titel">Veröffentlichen</h2>
		<p class="ohne-abstand">
			{#if !data.veroeffentlicht}
				Die Spieler sehen noch keine Aufstellung.
			{:else if data.veroeffentlicht.gleich}
				Veröffentlicht. Die Spieler sehen genau diesen Stand.
			{:else}
				Es gibt Änderungen seit der Veröffentlichung. Die Spieler sehen noch den alten Stand.
			{/if}
		</p>
		{#if data.von}
			<p class="leise ohne-abstand">
				Entwurf zuletzt gespeichert von {data.von === 'co' ? 'Co-Trainer' : 'Trainer'}
			</p>
		{/if}
		{#if data.rev > 0 && !data.veroeffentlicht?.gleich}
			<form method="POST" action="?/veroeffentlichen" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<input type="hidden" name="rev" value={data.rev} />
				<button class="btn btn-primaer">Aufstellung veröffentlichen</button>
			</form>
		{/if}
	</section>
</main>

<style>
	.schliessen {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}
	.ohne-abstand {
		margin: 0;
	}
	h2 {
		margin: 0 0 0.4rem;
	}
	h3 {
		margin: 0.8rem 0 0.4rem;
		font-size: 1rem;
	}
	.wahl-zeile {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.inline {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}
	/* long game names must never widen the page at 360 px */
	.inline select {
		flex: 1 1 10rem;
		min-width: 0;
		max-width: 100%;
	}
	.inline label {
		font-weight: 700;
	}
	select,
	textarea {
		min-height: 44px;
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
	}
	textarea {
		width: 100%;
		box-sizing: border-box;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.feld {
		position: relative;
		width: 100%;
		max-width: 26rem;
		margin: 0.6rem auto 0.4rem;
		aspect-ratio: 100 / 140;
		border-radius: var(--radius);
		background: linear-gradient(180deg, #0d3b2a, #0a2e21);
		border: 2px solid #2f7a59;
		overflow: hidden;
	}
	.linie {
		position: absolute;
		border: 1px solid rgba(255, 255, 255, 0.35);
	}
	.linie.mitte {
		left: 0;
		right: 0;
		top: 50%;
		border-width: 1px 0 0;
	}
	.linie.strafraum {
		left: 25%;
		right: 25%;
		bottom: 0;
		height: 14%;
		border-bottom: 0;
	}
	.feld ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.feld li {
		position: absolute;
		transform: translate(-50%, -50%);
	}
	.spot {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-width: 48px;
		min-height: 48px;
		max-width: 5.2rem;
		padding: 0.15rem 0.3rem;
		border-radius: 12px;
		background: var(--flaeche-tief);
		border: 2px solid var(--akzent-text);
		color: var(--text);
		text-decoration: none;
		text-align: center;
		line-height: 1.1;
	}
	.spot .kurz {
		font-weight: 800;
		font-size: 0.8rem;
		color: var(--akzent-text);
	}
	.spot .name {
		font-size: 0.72rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		max-width: 4.6rem;
	}
	.spot.leer {
		border-style: dashed;
		opacity: 0.85;
	}
	.spot.fremd {
		border-color: var(--gelb);
	}
	.spot.abgesagt {
		border-color: var(--rot);
	}
	.spot.gewaehlt {
		background: var(--akzent-text);
		color: var(--auf-akzent);
	}
	.spot.gewaehlt .kurz {
		color: var(--auf-akzent);
	}
	.legende {
		font-size: var(--schrift-klein);
	}
	.punkt {
		display: inline-block;
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		vertical-align: middle;
	}
	.punkt.fremd {
		background: var(--gelb);
	}
	.punkt.abgesagt {
		background: var(--rot);
	}
	.vorschlaege,
	.bank {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.vorschlag {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		text-align: left;
	}
	.stufe {
		font-size: var(--schrift-klein);
		font-weight: 600;
	}
	.stufe.passt {
		color: var(--gruen);
	}
	.stufe.positionsfremd,
	.stufe.eingesetzt {
		color: var(--gelb);
	}
	.bank li.abgesagt {
		text-decoration: line-through;
	}
	.warnung {
		color: var(--gelb);
		font-weight: 700;
	}
</style>
