<script>
	import { onDestroy, onMount } from 'svelte';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Vereinsabzeichen from '#lib/components/Vereinsabzeichen.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { spielMinute } from '#lib/live.js';
	import { datumKurz } from '#lib/spielplan.js';

	let { data, form } = $props();

	let t = $derived(data.termin);
	let live = $derived(data.live);
	// after an error the form keeps what was entered (Paket 30)
	let werte = $derived(form?.werte ?? {});
	let art = $derived(form?.werte?.art ?? 'tor');

	// the clock only shows the server time stamps; it never stores anything in the browser
	let jetzt = $state(new Date());
	let takt;
	onMount(() => {
		takt = setInterval(() => (jetzt = new Date()), 15000);
	});
	onDestroy(() => clearInterval(takt));
	let uhr = $derived(
		live?.abschnitt && live.status === 'laeuft'
			? spielMinute({ abschnitte: [live.abschnitt] }, jetzt)
			: live?.uhr
	);
	const ART_ICON = {
		tor: 'spiel',
		gegentor: 'spiel',
		wechsel: 'wechsel',
		karte: 'karte-rot',
		standard: 'fahne',
		beobachtung: 'info'
	};
	const ereignisText = (e) =>
		[
			data.arten[e.art] +
				(e.spieler ? `: ${e.spieler}` : '') +
				(e.assist ? ` (Vorlage ${e.assist})` : '') +
				(e.raus ? `: ${e.raus} raus, ${e.rein} rein` : ''),
			e.farbe,
			e.standard,
			e.text
		]
			.filter(Boolean)
			.join(' · ');
	const STATUS = { laeuft: 'läuft', halbzeit: 'Halbzeit', beendet: 'beendet' };
	const VERLAUF = { aufgeholt: 'Rückstand aufgeholt', verspielt: 'Führung verspielt' };
	const basis = (spiel) => `/trainer/live?spiel=${spiel}`;
</script>

<svelte:head>
	<title>Live · Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben typ="erfolg" text={data.meldung} schliessenHref={basis(t.terminId)} />
{/if}
{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

<AppHeader
	titel="Live-Modus"
	untertitel="{t.gegner} · {datumKurz(t.datum)}, {t.zeit} Uhr"
	zurueckHref="/trainer?bereich=spieltag"
	zurueckText="Zum Spieltag"
/>

<main class="inhalt">
	<form method="GET" class="karte inline">
		<label for="spiel-wahl">Spiel</label>
		<select id="spiel-wahl" name="spiel" value={t.terminId}>
			{#each data.spiele as s (s.id)}
				<option value={s.id}>{s.text}</option>
			{/each}
		</select>
		<button class="btn btn-sekundaer">Spiel öffnen</button>
	</form>

	{#if !live}
		<section class="karte" aria-labelledby="start-titel">
			<h2 id="start-titel">Noch nicht angepfiffen</h2>
			<p class="ohne-abstand">
				<strong>FCWB – {t.gegner}</strong><br />{datumKurz(t.datum)}, {t.zeit} Uhr
			</p>
			<p class="ohne-abstand">
				Die Uhr läuft ab dem Anpfiff auf dem Server. Neuladen oder ein zweites Gerät zeigen dieselbe
				Minute.
			</p>
			<form method="POST" action="?/starten" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<input type="hidden" name="formularId" value={data.formularId} />
				<button class="btn btn-primaer">Anpfiff</button>
			</form>
		</section>
	{:else}
		<section class="karte anzeige" aria-labelledby="stand-titel">
			<h2 id="stand-titel" class="sr-only">Spielstand</h2>
			<p class="stand" aria-live="polite">
				<span class="mannschaft"><Vereinsabzeichen groesse={42} />FCWB</span>
				<strong>{data.vorschau.toreFuer} : {data.vorschau.toreGegen}</strong>
				<span class="mannschaft">
					<svg viewBox="0 0 40 46" width="40" height="46" aria-hidden="true" focusable="false">
						<path d="M20 2 37 7v16c0 11-8 17-17 21C11 40 3 34 3 23V7Z" />
					</svg>
					{t.gegner}
				</span>
			</p>
			<p class="uhr ohne-abstand">
				<span class="minute">{uhr?.text ?? '–'}</span>
				<span class="leise">
					{uhr?.abschnitt === 2 ? '2. Halbzeit' : '1. Halbzeit'} · {STATUS[live.status]}
				</span>
			</p>
			<div class="knoepfe">
				{#if live.status === 'laeuft' && uhr?.abschnitt === 1}
					<form method="POST" action="?/halbzeit" {@attach sperreBeimSenden()}>
						<input type="hidden" name="spiel" value={t.terminId} />
						<input type="hidden" name="formularId" value={data.formularId} />
						<input type="hidden" name="rev" value={live.rev} />
						<button class="btn btn-sekundaer">Halbzeit</button>
					</form>
				{/if}
				{#if live.status === 'halbzeit'}
					<form method="POST" action="?/zweite" {@attach sperreBeimSenden()}>
						<input type="hidden" name="spiel" value={t.terminId} />
						<input type="hidden" name="formularId" value={data.formularId} />
						<input type="hidden" name="rev" value={live.rev} />
						<button class="btn btn-primaer">2. Halbzeit anpfeifen</button>
					</form>
				{/if}
				{#if live.status !== 'beendet'}
					<form method="POST" action="?/abpfiff" {@attach sperreBeimSenden()}>
						<input type="hidden" name="spiel" value={t.terminId} />
						<input type="hidden" name="formularId" value={data.formularId} />
						<input type="hidden" name="rev" value={live.rev} />
						<label for="spielende">Spielende (leer: 90. Minute)</label>
						<input
							id="spielende"
							class="kurzfeld"
							name="spielende"
							inputmode="numeric"
							autocomplete="off"
						/>
						<button class="btn btn-sekundaer">Abpfiff</button>
					</form>
				{/if}
			</div>
		</section>

		<details class="karte" open={!live.startelfBestaetigt && data.aufgebot.length >= 11}>
			<summary>
				<strong>Startelf</strong>
				<span class="leise">
					{live.startelfBestaetigt ? 'bestätigt' : `${live.startelf.length} von 11 gewählt`}
				</span>
			</summary>
			<p class="leise">
				Wer stand wirklich auf dem Feld? Daraus rechnet die App die Einsatzminuten.
			</p>
			<form method="POST" action="?/startelf" class="formular" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<input type="hidden" name="formularId" value={data.formularId} />
				<input type="hidden" name="rev" value={live.rev} />
				<fieldset class="elf">
					<legend class="sr-only">Tatsächliche Startelf</legend>
					{#each data.aufgebot as s (s.id)}
						<label class="art">
							<input
								type="checkbox"
								name="startelf"
								value={s.id}
								checked={live.startelf.includes(s.id)}
							/>
							{s.name}
						</label>
					{/each}
				</fieldset>
				<button class="btn btn-sekundaer">Startelf bestätigen</button>
			</form>
		</details>

		<section class="karte" aria-labelledby="erfassen-titel">
			<h2 id="erfassen-titel">Ereignis erfassen</h2>
			<form method="POST" action="?/ereignis" class="formular" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<input type="hidden" name="formularId" value={data.formularId} />
				<fieldset class="arten">
					<legend>Art</legend>
					{#each Object.entries(data.arten) as [id, label] (id)}
						<label class="art gross {id}">
							<input type="radio" name="art" value={id} bind:group={art} />
							<Icon name={ART_ICON[id]} groesse={26} />
							{label}
						</label>
					{/each}
				</fieldset>

				{#if art === 'tor' || art === 'karte'}
					<label for="ev-spieler">{art === 'tor' ? 'Torschütze' : 'Spieler'}</label>
					<select id="ev-spieler" name="spieler" value={werte.spieler || ''}>
						<option value="">{art === 'tor' ? 'Unbekannt' : 'Bitte wählen'}</option>
						{#each data.aufgebot as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
					</select>
				{/if}
				{#if art === 'tor'}
					<label for="ev-assist">Vorbereiter</label>
					<select id="ev-assist" name="assist" value={werte.assist || ''}>
						<option value="">Keiner</option>
						{#each data.aufgebot as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
					</select>
				{/if}
				{#if art === 'wechsel'}
					<label for="ev-raus">Raus</label>
					<select id="ev-raus" name="raus" value={werte.raus || ''}>
						<option value="">Bitte wählen</option>
						{#each data.aufgebot as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
					</select>
					<label for="ev-rein">Rein</label>
					<select id="ev-rein" name="rein" value={werte.rein || ''}>
						<option value="">Bitte wählen</option>
						{#each data.aufgebot as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
					</select>
				{/if}
				{#if art === 'karte'}
					<label for="ev-farbe">Karte</label>
					<select id="ev-farbe" name="farbe" value={werte.farbe || undefined}>
						{#each Object.entries(data.karten) as [id, label] (id)}
							<option value={id}>{label}</option>
						{/each}
					</select>
				{/if}
				{#if art === 'tor' || art === 'gegentor' || art === 'standard'}
					<label for="ev-standard">{art === 'standard' ? 'Standard' : 'Nach Standard'}</label>
					<select id="ev-standard" name="standard" value={werte.standard || undefined}>
						{#if art !== 'standard'}<option value="">Aus dem Spiel</option>{/if}
						{#each Object.entries(data.standards) as [id, label] (id)}
							<option value={id}>{label}</option>
						{/each}
					</select>
				{/if}
				{#if art === 'standard'}
					<label for="ev-fuer">Für</label>
					<select id="ev-fuer" name="fuer" value={werte.fuer || undefined}>
						<option value="fcwb">FCWB</option>
						<option value="gegner">{t.gegner}</option>
					</select>
				{/if}
				<label for="ev-text">{art === 'beobachtung' ? 'Beobachtung' : 'Notiz (freiwillig)'}</label>
				<input
					id="ev-text"
					name="text"
					value={werte.text ?? ''}
					maxlength="140"
					autocomplete="off"
				/>
				<label for="ev-minute">Minute (leer: aktuelle Spielminute)</label>
				<input
					id="ev-minute"
					name="minute"
					value={werte.minute ?? ''}
					inputmode="numeric"
					autocomplete="off"
				/>
				<button class="btn btn-primaer">Speichern</button>
			</form>
		</section>

		<section class="karte" aria-labelledby="zeit-titel">
			<h2 id="zeit-titel">Zeitachse ({live.ereignisse.length})</h2>
			{#if live.ereignisse.length === 0}
				<p class="leise ohne-abstand">Noch keine Ereignisse.</p>
			{:else}
				<ol class="zeitachse">
					{#each live.ereignisse as e (e.id)}
						<li>
							<p class="ohne-abstand">
								<strong>{e.minute}'</strong>
								{ereignisText(e)}
								{#if e.korrigiert}<span class="leise">(korrigiert)</span>{/if}
							</p>
							<details class="korrektur">
								<summary>Korrigieren</summary>
								<div class="inline">
									<form
										method="POST"
										action="?/korrigieren"
										class="inline"
										{@attach sperreBeimSenden()}
									>
										<input type="hidden" name="spiel" value={t.terminId} />
										<input type="hidden" name="formularId" value={data.formularId} />
										<input type="hidden" name="id" value={e.id} />
										<label for="min-{e.id}" class="sr-only">Minute korrigieren</label>
										<input
											id="min-{e.id}"
											class="kurzfeld"
											name="minute"
											inputmode="numeric"
											value={e.minute}
										/>
										<button class="btn btn-sekundaer">Minute ändern</button>
									</form>
									<form method="POST" action="?/loeschen" {@attach sperreBeimSenden()}>
										<input type="hidden" name="spiel" value={t.terminId} />
										<input type="hidden" name="formularId" value={data.formularId} />
										<input type="hidden" name="id" value={e.id} />
										<button class="btn btn-sekundaer">Löschen</button>
									</form>
								</div>
							</details>
						</li>
					{/each}
				</ol>
			{/if}
		</section>

		{#if live.status === 'beendet'}
			<section class="karte" aria-labelledby="bericht-titel">
				<h2 id="bericht-titel">Spielbericht</h2>
				<dl class="bericht">
					<dt>Resultat</dt>
					<dd>FCWB {data.vorschau.toreFuer} : {data.vorschau.toreGegen} {t.gegner}</dd>
					<dt>Torschützen</dt>
					<dd>{data.vorschau.torschuetzen.join(', ') || '–'}</dd>
					<dt>Vorbereiter</dt>
					<dd>{data.vorschau.vorbereiter.join(', ') || '–'}</dd>
					<dt>Gegentore</dt>
					<dd>{data.vorschau.zuNull ? 'Ohne Gegentor' : data.vorschau.gegentore.join(', ')}</dd>
					{#if data.vorschau.verlauf}
						<dt>Verlauf</dt>
						<dd>{VERLAUF[data.vorschau.verlauf]}</dd>
					{/if}
					<dt>Formation</dt>
					<dd>{data.vorschau.formation ?? 'Keine veröffentlichte Aufstellung'}</dd>
					<dt>Einsatzminuten</dt>
					<dd>
						{#if data.vorschau.zuverlaessig}
							{data.vorschau.minuten.map((m) => `${m.name} ${m.minuten}'`).join(', ')}
						{:else}
							Nicht zuverlässig: {data.vorschau.minutenFehler ??
								'Die bestätigte Startelf mit elf Spielern fehlt.'} Minuten werden nicht gezählt.
						{/if}
					</dd>
				</dl>
				{#if data.bericht?.bestaetigt}
					<p class="ohne-abstand">Bestätigt: Der Bericht zählt in der Statistik.</p>
				{:else if data.bericht}
					<p class="warnung ohne-abstand">
						{data.bericht.korrigiert
							? 'Geändert nach der Bestätigung: Bitte neu bestätigen.'
							: 'Entwurf: Er zählt erst nach der Bestätigung.'}
					</p>
				{/if}
				<div class="knoepfe">
					<form method="POST" action="?/bericht" {@attach sperreBeimSenden()}>
						<input type="hidden" name="spiel" value={t.terminId} />
						<input type="hidden" name="rev" value={data.bericht?.rev ?? 0} />
						<button class="btn btn-sekundaer">
							{data.bericht ? 'Bericht aus Zeitachse aktualisieren' : 'Bericht erstellen'}
						</button>
					</form>
					{#if data.bericht && !data.bericht.bestaetigt}
						<form method="POST" action="?/bestaetigen" {@attach sperreBeimSenden()}>
							<input type="hidden" name="spiel" value={t.terminId} />
							<input type="hidden" name="rev" value={data.bericht.rev} />
							<button class="btn btn-primaer">Bericht bestätigen</button>
						</form>
					{/if}
				</div>
			</section>
		{/if}
	{/if}

	<section class="karte" aria-labelledby="hinweis-titel">
		<h2 id="hinweis-titel">Trainingshinweis</h2>
		<p class="ohne-abstand">{data.hinweis.text}</p>
		<p class="leise ohne-abstand">Grundlage: {data.hinweis.grundlage}</p>
	</section>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	h2 {
		margin: 0 0 0.4rem;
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
	input:not([type='radio'], [type='checkbox']) {
		min-height: 44px;
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
		box-sizing: border-box;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}
	.formular label {
		font-weight: 700;
	}
	.arten {
		border: 0;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.4rem;
	}
	.arten legend {
		font-weight: 700;
		margin-bottom: 0.3rem;
	}
	.art {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		font-weight: 600 !important;
	}
	.anzeige {
		text-align: center;
	}
	.stand {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: center;
		gap: 0.6rem;
		margin: 0 0 0.3rem;
	}
	.mannschaft {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		min-width: 0;
		font-weight: 700;
	}
	.mannschaft svg {
		fill: var(--flaeche-tief);
		stroke: var(--text-leise);
		stroke-width: 1.6;
	}
	.gross {
		position: relative;
		min-height: 60px;
		font-weight: 800 !important;
	}
	.gross input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
	}
	.gross:has(input:checked) {
		border-color: var(--eis);
		background: var(--blau-hell);
		box-shadow: inset 0 0 0 1px var(--eis);
	}
	.gross:has(input:focus-visible) {
		outline: 3px solid var(--akzent-text);
		outline-offset: 2px;
	}
	.gross.tor :global(svg) {
		color: var(--gruen);
	}
	.gross.gegentor :global(svg),
	.gross.karte :global(svg) {
		color: var(--rot);
	}
	.korrektur summary {
		display: flex;
		align-items: center;
		width: fit-content;
		color: var(--akzent-text);
		font-weight: 700;
	}
	.stand strong {
		font: var(--titel-schrift);
		font-size: 3rem;
	}
	.minute {
		font-size: 1.4rem;
		font-weight: 800;
		color: var(--akzent-text);
		margin-right: 0.4rem;
	}
	.knoepfe {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	.zeitachse {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.zeitachse li {
		border-left: 3px solid var(--akzent-text);
		padding-left: 0.6rem;
	}
	.elf {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 9.5rem), 1fr));
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		border: 0;
	}
	summary {
		min-height: 44px;
		padding: 0.5rem 0;
		cursor: pointer;
	}
	.kurzfeld {
		width: 4.5rem;
	}
	.bericht {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 0.3rem 0.8rem;
		margin: 0 0 0.6rem;
	}
	.bericht dt {
		font-weight: 700;
	}
	.bericht dd {
		margin: 0;
	}
	.warnung {
		color: var(--gelb);
		font-weight: 700;
	}
</style>
